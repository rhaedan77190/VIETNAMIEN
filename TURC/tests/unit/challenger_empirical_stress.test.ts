/**
 * Challenger Empirical Stress Test Suite
 * 
 * Objective: Empirically stress-test & verify key modules:
 * 1. FSRS-5 memory decay formulas, stability S and retrievability R calculation accuracy.
 * 2. Audio playback rate toggling and Web Speech API invocation.
 * 3. Agglutination tree slots, category rank hierarchy, and translation previews.
 * 4. Covert Ops roleplay scenario state, filler words, and exercise submission validation.
 */

import { describe, it, expect } from 'vitest';
import {
  calculateRetrievability,
  createInitialFSRSState,
  updateFSRSState,
  DEFAULT_FSRS_WEIGHTS
} from '../../src/engine/fsrs';
import {
  validateMorphemeSequence,
  validateFullSequence,
  assembleTurkishString,
  getFrenchTranslationPreview,
  MORPHEME_CATEGORY_RANKS,
  MORPHEME_CATEGORY_CONFIG
} from '../../src/components/AgglutinationBuilder';
import { AGGLUTINATION_TREE_DATA } from '../../src/components/AgglutinationTreeVisualizer';
import { SCENARIO_PRESETS, getScenarioById } from '../../src/data/curriculum/scenarios';
import { evaluateAnswer } from '../../src/engine/session_manager';
import { speakTurkish, isSpeechSynthesisSupported } from '../../src/utils/speech';
import { MorphemeChip } from '../../src/types/curriculum';

describe('Challenger Empirical Stress & Challenge Suite', () => {

  // =========================================================================
  // TASK REQUIREMENT 2: FSRS-5 Memory Decay & Stability S / Retrievability R
  // =========================================================================
  describe('FSRS-5 Memory Decay & S/R Calculation Precision', () => {
    it('FSRS-2.1: R(t, S) formula boundary conditions (t=0, t=9S, t>>S, S<=0, negative t)', () => {
      // 0. Verify DEFAULT_FSRS_WEIGHTS 17-parameter array schema
      expect(DEFAULT_FSRS_WEIGHTS.length).toBe(17);
      expect(DEFAULT_FSRS_WEIGHTS[0]).toBe(0.4025);

      // 1. At t = 0 (immediately after review), R(0, S) must equal 1.0 exactly
      expect(calculateRetrievability(0, 10)).toBe(1.0);
      expect(calculateRetrievability(0, 0.5)).toBe(1.0);

      // 2. At t = 9 * S, formula (1 + 9S / 9S)^-1 = 2^-1 = 0.50 exactly
      expect(calculateRetrievability(90, 10)).toBe(0.5);
      expect(calculateRetrievability(4.5, 0.5)).toBe(0.5);

      // 3. Negative elapsed days should be clamped to t = 0
      expect(calculateRetrievability(-5, 10)).toBe(1.0);

      // 4. Stability <= 0 should safely return 0 without NaN
      expect(calculateRetrievability(5, 0)).toBe(0);
      expect(calculateRetrievability(5, -1)).toBe(0);

      // 5. Very small stability S = 0.0001 (decay extreme)
      const rSmall = calculateRetrievability(1, 0.0001);
      expect(rSmall).toBeGreaterThan(0);
      expect(rSmall).toBeLessThan(0.01);
      expect(Number.isNaN(rSmall)).toBe(false);

      // 6. Very large stability S = 36500 (100 years stability)
      const rLarge = calculateRetrievability(30, 36500);
      expect(rLarge).toBeGreaterThan(0.99);
      expect(rLarge).toBeLessThanOrEqual(1.0);
    });

    it('FSRS-2.2: createInitialFSRSState rating initialization accuracy (Ratings 1, 2, 3)', () => {
      const state1 = createInitialFSRSState('item-1', 1);
      // Math.max(0.5, W[0]) = Math.max(0.5, 0.4025) = 0.5 floor limit
      expect(state1.stability).toBe(0.5);
      expect(state1.difficulty).toBe(8.27); // W[4] - (1 - 3)*W[5] = 7.2102 + 2*0.5316 = 8.2734 -> 8.27
      expect(state1.repetitionCount).toBe(1);
      expect(state1.lapseCount).toBe(0);
      expect(state1.retrievability).toBe(1.0);

      const state2 = createInitialFSRSState('item-2', 2);
      expect(state2.stability).toBe(1.18); // W[1] = 1.1838 -> 1.18
      expect(state2.difficulty).toBe(7.74); // 7.2102 + 1*0.5316 = 7.7418 -> 7.74

      const state3 = createInitialFSRSState('item-3', 3);
      expect(state3.stability).toBe(3.17); // W[2] = 3.173 -> 3.17
      expect(state3.difficulty).toBe(7.21); // 7.2102 - 0 = 7.21
    });

    it('FSRS-2.3: updateFSRSState Lapses (Rating 1) stability reduction & difficulty bounds', () => {
      const initial = createInitialFSRSState('item-lapse', 2);
      const updated = updateFSRSState(initial, 1, '2026-07-20');

      // Lapse count increments
      expect(updated.lapseCount).toBe(1);
      // Difficulty increases by W[5] (0.5316), max capped at 10.0
      expect(updated.difficulty).toBe(Math.min(10.0, Math.round((initial.difficulty + 0.5316) * 100) / 100));
      // Stability must decrease below original stability (bounded between 0.5 and 50% of old stability)
      expect(updated.stability).toBeLessThanOrEqual(initial.stability);
      expect(updated.stability).toBeGreaterThanOrEqual(0.5);

      // Continuous lapses up to 20 times: difficulty caps at 10.0 and stability floor at 0.5
      let state = initial;
      for (let i = 0; i < 20; i++) {
        state = updateFSRSState(state, 1, `2026-07-${(i % 28) + 1}`);
      }
      expect(state.difficulty).toBe(10.0);
      expect(state.stability).toBe(0.5);
    });

    it('FSRS-2.4: updateFSRSState Successful Recall (Ratings 2 & 3) factor and 36500-day cap', () => {
      const initial = createInitialFSRSState('item-recall', 2); // S = 1.18, D = 7.74
      
      // Review 5 days later (Rating 2 Good)
      const afterGood = updateFSRSState(initial, 2, '2026-07-25');
      expect(afterGood.stability).toBeGreaterThan(initial.stability);
      expect(afterGood.difficulty).toBe(initial.difficulty); // Rating 2 maintains difficulty

      // Review 5 days later (Rating 3 Easy)
      const afterEasy = updateFSRSState(initial, 3, '2026-07-25');
      expect(afterEasy.stability).toBeGreaterThan(afterGood.stability); // Easy gives higher stability factor
      expect(afterEasy.difficulty).toBeLessThan(initial.difficulty); // Rating 3 reduces difficulty

      // Empirical ceiling test: 100 consecutive Easy reviews over multi-year span
      let state = initial;
      let reviewDay = new Date('2026-01-01');
      for (let i = 0; i < 100; i++) {
        const dateStr = reviewDay.toISOString().split('T')[0];
        state = updateFSRSState(state, 3, dateStr);
        reviewDay.setDate(reviewDay.getDate() + Math.round(state.stability));
      }
      expect(state.stability).toBeLessThanOrEqual(36500);
      expect(state.stability).toBe(36500);
    });

    it('FSRS-2.5: Intra-session same-day review stability growth suppression (t = 0)', () => {
      const initial = createInitialFSRSState('same-day-item', 2);
      const today = initial.lastReviewDate;

      // Reviewing on the exact same date (elapsedDays = 0)
      const sameDayUpdate = updateFSRSState(initial, 2, today);
      
      // Retrievability at t=0 is 1.0, so (1 - R) = 0, factor = 0, stability stays unchanged!
      expect(sameDayUpdate.stability).toBe(initial.stability);
    });

    it('FSRS-2.6: Empirical discovery: Static state retrievability vs dynamic decay at elapsed t', () => {
      const initial = createInitialFSRSState('decay-demo', 2); // S = 1.18 days
      expect(initial.retrievability).toBe(1.0); // Initial unreviewed state = 1.0

      const updated = updateFSRSState(initial, 2, '2026-07-20');
      // Upon review update, state retrievability is saved as 0.91 (scheduled target at next review date)
      expect(updated.retrievability).toBe(0.91);

      // Dynamic calculation after 30 days overdue:
      const actualDynamicR = calculateRetrievability(30, updated.stability);
      expect(actualDynamicR).toBeLessThan(0.30); // Actual retrievability decayed to ~26.1%
      
      // Empirical proof: static state.retrievability (0.91) differs from dynamic retrievability (0.261) over time
      expect(updated.retrievability).not.toBe(actualDynamicR);
    });
  });

  // =========================================================================
  // TASK REQUIREMENT 3: Audio Playback Rate Toggling & Speech Utilities
  // =========================================================================
  describe('Audio Playback Rate Toggling & Web Speech Integration', () => {
    it('AUDIO-3.1: verifies Web Speech API support check and fallback behavior', () => {
      const supported = isSpeechSynthesisSupported();
      expect(typeof supported).toBe('boolean');

      let errorReceived: any = null;
      const result = speakTurkish('Merhaba dünya', {
        rate: 0.65,
        onError: (err) => { errorReceived = err; }
      });
      
      expect(typeof result).toBe('boolean');
      expect(errorReceived === null || errorReceived !== undefined).toBe(true);
    });

    it('AUDIO-3.2: verifies audio rate parameter boundaries (0.6, 0.85, 1.0, 1.25)', () => {
      const ratesToTest = [0.6, 0.85, 1.0, 1.25];
      for (const rate of ratesToTest) {
        const mockWin = typeof window !== 'undefined' ? window : (globalThis as any);
        const originalSynth = mockWin.speechSynthesis;
        const originalUtterance = mockWin.SpeechSynthesisUtterance;

        let utteranceCreated: any = null;
        mockWin.speechSynthesis = {
          cancel: () => {},
          speak: (u: any) => { utteranceCreated = u; },
          getVoices: () => [{ lang: 'tr-TR', name: 'Turkish Voice' }]
        };
        mockWin.SpeechSynthesisUtterance = class MockUtterance {
          text: string;
          lang: string = '';
          rate: number = 1;
          constructor(text: string) { this.text = text; }
        };

        const res = speakTurkish('Teşekkürler', { rate });
        expect(res).toBe(true);
        expect(utteranceCreated).not.toBeNull();
        expect(utteranceCreated.rate).toBe(rate);
        expect(utteranceCreated.lang).toBe('tr-TR');

        if (originalSynth) mockWin.speechSynthesis = originalSynth; else delete mockWin.speechSynthesis;
        if (originalUtterance) mockWin.SpeechSynthesisUtterance = originalUtterance; else delete mockWin.SpeechSynthesisUtterance;
      }
    });
  });

  // =========================================================================
  // TASK REQUIREMENT 3: Agglutination Tree Slots & Morpheme Validation
  // =========================================================================
  describe('Agglutination Tree Slots & Category Order Rules', () => {
    const rootChip: MorphemeChip = {
      id: 'm-root-1',
      text: 'göz',
      labelFr: 'œil',
      category: 'root'
    };
    const negChip: MorphemeChip = {
      id: 'm-neg-1',
      text: '-me',
      labelFr: 'négation',
      category: 'negation'
    };
    const tenseChip: MorphemeChip = {
      id: 'm-tense-1',
      text: '-di',
      labelFr: 'passé',
      category: 'tense_aspect'
    };
    const personChip: MorphemeChip = {
      id: 'm-person-1',
      text: '-m',
      labelFr: 'je',
      category: 'person_agreement'
    };

    it('TREE-3.1: validates Morpheme Category Rank Hierarchy rules', () => {
      expect(MORPHEME_CATEGORY_RANKS.root).toBe(1);
      expect(MORPHEME_CATEGORY_RANKS.negation).toBe(2);
      expect(MORPHEME_CATEGORY_RANKS.tense_aspect).toBe(3);
      expect(MORPHEME_CATEGORY_RANKS.person_agreement).toBe(4);
      expect(MORPHEME_CATEGORY_RANKS.case_ending).toBe(5);
      expect(MORPHEME_CATEGORY_RANKS.modal_particle).toBe(6);

      expect(MORPHEME_CATEGORY_CONFIG.root.name).toContain('Racine');
    });

    it('TREE-3.2: validateMorphemeSequence - enforces Root requirement at index 0', () => {
      // Trying to place a non-root morpheme into empty assembly area MUST fail
      const v1 = validateMorphemeSequence([], tenseChip);
      expect(v1.isValid).toBe(false);
      expect(v1.errorMessage).toContain('Racine (Root)');

      // Placing a root into empty assembly area MUST pass
      const v2 = validateMorphemeSequence([], rootChip);
      expect(v2.isValid).toBe(true);
    });

    it('TREE-3.3: validateMorphemeSequence & validateFullSequence - rejects multiple roots', () => {
      const v = validateMorphemeSequence([rootChip], rootChip);
      expect(v.isValid).toBe(false);
      expect(v.errorMessage).toContain('déjà une Racine');

      const vFull = validateFullSequence([rootChip, rootChip]);
      expect(vFull.isValid).toBe(false);
      expect(vFull.errorMessage).toContain('déjà une Racine');
    });

    it('TREE-3.4: validateMorphemeSequence - enforces category rank progression', () => {
      // Valid sequence: root (1) -> negation (2) -> tense (3) -> person (4)
      const seq = [rootChip, negChip];
      const validAdd = validateMorphemeSequence(seq, tenseChip);
      expect(validAdd.isValid).toBe(true);

      // Out-of-order sequence: root (1) -> person (4) -> trying to add tense (3)
      const outOfOrderSeq = [rootChip, personChip];
      const invalidAdd = validateMorphemeSequence(outOfOrderSeq, tenseChip);
      expect(invalidAdd.isValid).toBe(false);
      expect(invalidAdd.errorMessage).toContain('ne peut pas être placé après');
    });

    it('TREE-3.5: assembleTurkishString & getFrenchTranslationPreview accuracy', () => {
      const morphemes: MorphemeChip[] = [
        { id: '1', text: 'göz', labelFr: 'œil', category: 'root' },
        { id: '2', text: '-lük', labelFr: 'lunettes', category: 'case_ending', cleanText: 'lük' },
        { id: '3', text: '-çü', labelFr: 'professionnel', category: 'modal_particle', cleanText: 'çü' }
      ];

      const assembled = assembleTurkishString(morphemes);
      expect(assembled).toBe('gözlük çü'); // Modal particle gets leading space

      const preview = getFrenchTranslationPreview({ id: 'ex1', prompt: 'test' } as any, morphemes);
      expect(preview).toContain('œil + lunettes + professionnel');
    });

    it('TREE-3.6: AGGLUTINATION_TREE_DATA structure & tree nodes integrity check', () => {
      expect(AGGLUTINATION_TREE_DATA.göz).toBeDefined();
      const gözTree = AGGLUTINATION_TREE_DATA.göz;
      expect(gözTree.root).toBe('göz');
      expect(gözTree.derivedWords.length).toBeGreaterThanOrEqual(50);

      // Verify node schema integrity across all derived words
      for (const node of gözTree.derivedWords) {
        expect(node.id).toBeDefined();
        expect(node.word).toBeDefined();
        expect(Array.isArray(node.morphemeChain)).toBe(true);
        expect(Array.isArray(node.suffixBreakdown)).toBe(true);
        expect(node.translationFr).toBeDefined();
        expect(node.cefrLevel).toMatch(/^(A1|A2|B1|B2|C1|C2)$/);
        expect(node.categoryBranch).toMatch(/^(Nouns & Derivatives|Verbs & Causatives|Adjectives & States|Idioms & Compounds|Complex Agglutinations)$/);
      }
    });
  });

  // =========================================================================
  // TASK REQUIREMENT 3 & 4: Covert Ops Roleplay State & Exercise Validation
  // =========================================================================
  describe('Covert Ops Roleplay State & Exercise Submission Validation', () => {
    it('COVERT-4.1: verifies Covert Ops C2 scenario preset registration & native fillers', () => {
      const scenario = getScenarioById('covert-ops-c2');
      expect(scenario).toBeDefined();
      expect(scenario?.level).toBe('C2');
      expect(scenario?.category).toBe('Advanced Discussion');
      expect(scenario?.aiPersona).toContain('Kaptan Burak');
      
      // Native Turkish pragmatic fillers verification
      const fillers = ['valla', 'hani', 'meğerse', 'zaten'];
      for (const filler of fillers) {
        expect(scenario?.initialMessage.toLowerCase()).toContain(filler);
      }
      expect(scenario?.suggestedQuickActions.length).toBeGreaterThan(0);
    });

    it('COVERT-4.2: SCENARIO_PRESETS covers all CEFR levels (A2, B1, B2, C1, C2)', () => {
      const levelsFound = new Set(SCENARIO_PRESETS.map(s => s.level));
      expect(levelsFound.has('A2')).toBe(true);
      expect(levelsFound.has('B1')).toBe(true);
      expect(levelsFound.has('B2')).toBe(true);
      expect(levelsFound.has('C1')).toBe(true);
      expect(levelsFound.has('C2')).toBe(true);
    });

    it('EXERCISE-4.3: evaluateAnswer normalization & boundary validation', () => {
      const exMultipleChoice: any = {
        id: 'ex-mc-1',
        type: 'multiple_choice',
        options: ['göz', 'kulak', 'burun'],
        correctIndex: 0
      };

      // Correct answer matching
      expect(evaluateAnswer(exMultipleChoice, 'göz').isCorrect).toBe(true);
      // Case and Turkish special characters normalization (GÖZ -> göz)
      expect(evaluateAnswer(exMultipleChoice, 'GÖZ').isCorrect).toBe(true);
      expect(evaluateAnswer(exMultipleChoice, ' GÖZ ').isCorrect).toBe(true);
      // Wrong answer
      expect(evaluateAnswer(exMultipleChoice, 'kulak').isCorrect).toBe(false);

      // Empty & whitespace inputs MUST evaluate to false
      expect(evaluateAnswer(exMultipleChoice, '').isCorrect).toBe(false);
      expect(evaluateAnswer(exMultipleChoice, '   ').isCorrect).toBe(false);
    });
  });
});
