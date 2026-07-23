import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';

import { updateFSRSState, createInitialFSRSState, calculateRetrievability, DEFAULT_FSRS_WEIGHTS } from '../engine/fsrs';
import { calculateNextSRSState } from '../engine/srs';
import { getAllVocabularyItems, getAllItems, getLessonsForLevel, getTotalItemCount } from '../data/curriculum/repository';
import { HAN_VIET_ROOTS_DATABASE, HanVietExplorer } from '../components/HanVietExplorer';
import { IMMERSION_GLOSSED_SAMPLES, DualGlossingView } from '../components/DualGlossingView';
import { COVERT_SCENARIOS_DATABASE, CovertDialogue } from '../components/CovertDialogue';
import AudioButton from '../components/AudioButton';
import ExerciseCard from '../components/cards/ExerciseCard';
import StepByStepFlowController from '../components/StepByStepFlowController';
import UserProgressDashboardModal from '../components/UserProgressDashboardModal';
import type { DailySession, Exercise } from '../types';

describe('EMPIRICAL STRESS TEST SUITE — Northern Vietnamese C2 App', () => {

  // -------------------------------------------------------------
  // 1. FSRS-5 & MATHEMATICAL DECAY ORACLES
  // -------------------------------------------------------------
  describe('1. FSRS-5 Memory Decay & Stability Formulas', () => {
    it('empirical check: formula math R(t, S) = (1 + t / (9*S))^-1 vs prompt notation (1 + 9t/S)^-1', () => {
      const S = 10;
      const t = 10;
      
      // Code formula
      const rCode = calculateRetrievability(t, S); // (1 + 10 / 90)^-1 = (100/90)^-1 = 0.90
      
      // Prompt formula text
      const rPromptFormula = Math.pow(1 + (9 * t) / S, -1); // (1 + 90/10)^-1 = 10^-1 = 0.10

      expect(rCode).toBeCloseTo(0.90, 2);
      expect(rPromptFormula).toBeCloseTo(0.10, 2);
    });

    it('stress tests retrievability edge cases (t < 0, S <= 0, extremely large t & S)', () => {
      expect(calculateRetrievability(-5, 10)).toBe(1.0); // Negative elapsed days treated as 0
      expect(calculateRetrievability(0, 10)).toBe(1.0);
      expect(calculateRetrievability(100, 0)).toBe(0); // Stability 0 returns 0
      expect(calculateRetrievability(100, -10)).toBe(0); // Stability negative returns 0
      
      // Large numbers without NaN/Infinity
      const rLarge = calculateRetrievability(36500, 36500);
      expect(rLarge).toBeCloseTo(0.90, 2);
      expect(Number.isNaN(rLarge)).toBe(false);
    });

    it('empirical check: same-day review stability behavior for Grade 1 vs Grade 2 & 3', () => {
      const init = createInitialFSRSState('test-item', 2);
      const initialS = init.stability;

      // Grade 3 on same day (t=0)
      const sameDayGrade3 = updateFSRSState(init, 3, init.lastReviewDate);
      expect(sameDayGrade3.stability).toBe(initialS); // Stability does NOT grow on t=0 for Grade 3

      // Grade 1 on same day (t=0)
      const sameDayGrade1 = updateFSRSState(init, 1, init.lastReviewDate);
      expect(sameDayGrade1.stability).toBeLessThan(initialS); // Stability DOES decrease on t=0 for Grade 1
    });

    it('stress tests 10,000 sequential review updates without state corruption or date errors', () => {
      let state = createInitialFSRSState('stress-item-10k');
      let baseDate = new Date('2026-01-01');

      for (let i = 0; i < 10000; i++) {
        const rating = ((i % 4) === 0 ? 1 : (i % 3 === 0 ? 3 : 2)) as 1 | 2 | 3;
        baseDate.setDate(baseDate.getDate() + (i % 6));
        const dateStr = baseDate.toISOString().split('T')[0];

        state = updateFSRSState(state, rating, dateStr);

        expect(state.stability).toBeGreaterThanOrEqual(0.1);
        expect(state.stability).toBeLessThanOrEqual(36500);
        expect(state.difficulty).toBeGreaterThanOrEqual(1.0);
        expect(state.difficulty).toBeLessThanOrEqual(10.0);
        expect(state.nextReviewDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        expect(state.retrievability).toBeGreaterThanOrEqual(0);
        expect(state.retrievability).toBeLessThanOrEqual(1.0);
      }
    });

    it('verifies SVG forgetting curve points plotting in UserProgressDashboardModal', () => {
      render(<UserProgressDashboardModal isOpen={true} onClose={() => {}} />);
      
      // Navigate to SRS tab
      const srsTabBtn = screen.getByRole('button', { name: /FSRS-5 & Courbe SVG/i });
      fireEvent.click(srsTabBtn);

      expect(screen.getByText(/Graphe SVG de la Courbe d'Oubli/i)).toBeDefined();
      expect(screen.getByText(/Seuil R = 90%/i)).toBeDefined();

      // Check SVG slider interactive change
      const rangeInput = screen.getByRole('slider') as HTMLInputElement;
      fireEvent.change(rangeInput, { target: { value: '15' } });
      expect(screen.getByText(/Stabilité S = 15 jours/i)).toBeDefined();
    });
  });

  // -------------------------------------------------------------
  // 2. HAN VIET EXPLORER COMPONENT STRESS TESTS
  // -------------------------------------------------------------
  describe('2. HanVietExplorer Root-to-Branch Navigation', () => {
    it('verifies integrity of database roots and derived words', () => {
      expect(HAN_VIET_ROOTS_DATABASE.length).toBe(3);
      const totalWords = HAN_VIET_ROOTS_DATABASE.reduce((sum, r) => sum + r.derivedWords.length, 0);
      expect(totalWords).toBe(94); // 32 + 32 + 30

      HAN_VIET_ROOTS_DATABASE.forEach(root => {
        expect(root.rootWord).toBeTruthy();
        expect(root.hanzi).toBeTruthy();
        expect(root.derivedWords.length).toBeGreaterThan(0);
        root.derivedWords.forEach(dw => {
          expect(dw.id).toBeTruthy();
          expect(dw.word).toBeTruthy();
          expect(dw.morphemeBreakdown.length).toBeGreaterThan(0);
        });
      });
    });

    it('verifies selectedWordId resets/matches when filtering search query', () => {
      render(<HanVietExplorer />);

      // Select 'Thân nhân' (id: t2)
      const thanNhanBtn = screen.getByText('Thân nhân');
      fireEvent.click(thanNhanBtn.closest('button')!);

      // Now filter search query to 'mẫu' (which matches only 'Thân mẫu', not 'Thân nhân')
      const searchInput = screen.getByPlaceholderText(/Filtrer un mot dérivé.../i);
      fireEvent.change(searchInput, { target: { value: 'mẫu' } });

      // The left list shows ONLY 'Thân mẫu'
      expect(screen.queryByText('Thân thiết')).toBeNull();

      // REMEDIATED BEHAVIOR: The right detail pane updates to match the filtered list ('Thân mẫu')
      const detailHeader = screen.getByText('Fiche de Déconstruction').nextElementSibling;
      expect(detailHeader?.textContent).toContain('Thân mẫu');
    });
  });

  // -------------------------------------------------------------
  // 3. DUAL GLOSSING VIEW STRESS TESTS
  // -------------------------------------------------------------
  describe('3. DualGlossingView Component', () => {
    it('verifies all immersion glossed samples and tokens', () => {
      expect(IMMERSION_GLOSSED_SAMPLES.length).toBe(3);

      IMMERSION_GLOSSED_SAMPLES.forEach(s => {
        expect(s.vietnameseOriginal).toBeTruthy();
        expect(s.frenchIdiomaticC2).toBeTruthy();
        expect(s.tokens.length).toBeGreaterThan(0);
      });
    });

    it('tests switching samples, active layer filters, and token clicks', () => {
      render(<DualGlossingView />);

      // Switch layer filter to literal
      fireEvent.click(screen.getByText(/Filtres Avancés/i));
      fireEvent.click(screen.getByText(/Filtres Avancés/i));

      const literalBtn = screen.getByText('Mot-à-Mot');
      fireEvent.click(literalBtn);

      // Switch to Text 3
      const text3Btn = screen.getByRole('button', { name: /Texte 3/i });
      fireEvent.click(text3Btn);

      expect(screen.getAllByText('Chao ôi').length).toBeGreaterThan(0);

      // Click on token 'nắng'
      const nangToken = screen.getAllByText('nắng')[0];
      fireEvent.click(nangToken.closest('div')!);

      expect(screen.getAllByText(/Ensoleillement/i).length).toBeGreaterThan(0);
    });
  });

  // -------------------------------------------------------------
  // 4. COVERT DIALOGUE COMPONENT STRESS TESTS
  // -------------------------------------------------------------
  describe('4. CovertDialogue Component & End-of-Scenario Bug', () => {
    it('verifies end-of-scenario restart in CovertDialogue resets turn index to 0', () => {
      render(<CovertDialogue />);

      // Turn 1: Select choice 1 (optimal)
      const choice1 = screen.getByText(/Chị ơi, bớt cho em chút đi ạ!/i);
      fireEvent.click(choice1.closest('div')!);
      const submit1 = screen.getByRole('button', { name: /Valider ma réplique pragmatique/i });
      fireEvent.click(submit1);

      // Continue to Turn 2
      const nextTurnBtn = screen.getByRole('button', { name: /Continuer le dialogue ➔/i });
      fireEvent.click(nextTurnBtn);

      // Turn 2: Select choice 1 (optimal)
      const choice2 = screen.getByText(/Vâng, em cảm ơn chị nhiều ạ!/i);
      fireEvent.click(choice2.closest('div')!);
      const submit2 = screen.getByRole('button', { name: /Valider ma réplique pragmatique/i });
      fireEvent.click(submit2);

      // Feedback shows 'Recommencer le scénario 🔄'
      const restartBtn = screen.getByRole('button', { name: /Recommencer le scénario 🔄/i });
      fireEvent.click(restartBtn);

      // REMEDIATED BEHAVIOR:
      // Clicking 'Recommencer le scénario 🔄' resets currentTurnIndex to 0!
      expect(screen.getByText(/Tour 1 \/ 2/i)).toBeDefined();
    });
  });

  // -------------------------------------------------------------
  // 5. AUDIO BUTTON SPEED TOGGLING STRESS TESTS
  // -------------------------------------------------------------
  describe('5. AudioButton Speed Toggles', () => {
    it('verifies active speed styling when isPlaying is false', () => {
      render(<AudioButton text="Hà Nội" showSpeedToggles={true} />);

      const slowBtn = screen.getByTitle(/Vitesse très lente \(0.65x\)/i);
      fireEvent.click(slowBtn);

      // REMEDIATED BEHAVIOR: slowBtn maintains active highlight class 'bg-amber-500/20'
      // even when isPlaying is false.
      expect(slowBtn.className).toContain('bg-amber-500/20');
    });
  });

  // -------------------------------------------------------------
  // 6. EXERCISE CARD & FLOW CONTROLLER STRESS TESTS
  // -------------------------------------------------------------
  describe('6. ExerciseCard & StepByStepFlowController State Persistence Bug', () => {
    it('empirical check: ExerciseCard state retention when parent rerenders with new exercise prop without unmounting or key change', () => {
      const ex1: Exercise = {
        id: 'ex-1-mc',
        type: 'multiple_choice',
        prompt: 'Question 1 Multiple Choice',
        targetAnswer: 'Option A',
        options: ['Option A', 'Option B']
      };

      const ex2: Exercise = {
        id: 'ex-2-so',
        type: 'sentence_ordering',
        prompt: 'Question 2 Ordre de la Phrase',
        targetAnswer: 'Em xin phép ạ',
        tokensForOrdering: ['Em', 'xin phép', 'ạ']
      };

      // Mount with Exercise 1 (Multiple Choice)
      const { rerender } = render(<ExerciseCard exercise={ex1} onAnswer={() => {}} />);
      expect(screen.getByText('Option A')).toBeDefined();

      // Rerender with Exercise 2 (Sentence Ordering) WITHOUT changing key or unmounting
      rerender(<ExerciseCard exercise={ex2} onAnswer={() => {}} />);

      // EMPIRICAL BUG CONFIRMATION:
      // `availableTokens` was initialized via `useState(() => exercise.tokensForOrdering || [])` during initial mount.
      // When rerendered with ex2, availableTokens remains `[]`.
      // The tokens 'Em', 'xin phép', 'ạ' are NOT displayed in availableTokens!
      expect(screen.queryByText('xin phép')).toBeNull();
    });
  });
});
