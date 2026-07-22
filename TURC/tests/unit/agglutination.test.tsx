// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import {
  AgglutinationBuilder,
  validateMorphemeSequence,
  assembleTurkishString,
  getFrenchTranslationPreview,
  MORPHEME_CATEGORY_RANKS,
  MORPHEME_CATEGORY_CONFIG,
} from '../../src/components/AgglutinationBuilder';
import {
  getAllAgglutinationExercises,
  getAgglutinationExerciseById,
  validateMorphemeCategoryOrder,
  validateAgglutinationOrder,
} from '../../src/data/curriculum/agglutination';
import { MorphemeChip, AgglutinationExercise } from '../../src/types/curriculum';

import { evaluateAnswer } from '../../src/engine/ui';

describe('Milestone 3: R3 Advanced Agglutination & Sentence Building Engine', () => {
  const sampleExercise: AgglutinationExercise = {
    id: 'test-agglut-gelmedim',
    type: 'agglutination',
    cefrLevel: 'A2',
    associatedItemId: 'vocab-a2-gelmedim',
    associatedItemType: 'grammar',
    prompt: "Construisez le verbe : 'Je ne suis pas venu(e)'",
    hint: "Racine + Négation + Passé + Personne",
    targetTurkish: 'gelmedim',
    targetFrench: 'Je ne suis pas venu(e)',
    availableMorphemes: [
      {
        id: 'chip-root',
        text: 'gel',
        cleanText: 'gel',
        category: 'root',
        labelFr: 'Racine (Venir)',
      },
      {
        id: 'chip-neg',
        text: '-me',
        cleanText: 'me',
        category: 'negation',
        labelFr: 'Négation (Ne... pas)',
      },
      {
        id: 'chip-tense',
        text: '-di',
        cleanText: 'di',
        category: 'tense_aspect',
        labelFr: 'Passé (-di)',
      },
      {
        id: 'chip-person',
        text: '-m',
        cleanText: 'm',
        category: 'person_agreement',
        labelFr: 'Personne (Je)',
      },
      {
        id: 'chip-distractor-case',
        text: '-de',
        cleanText: 'de',
        category: 'case_ending',
        labelFr: 'Locatif (Dans)',
      },
    ],
    correctSequenceIds: ['chip-root', 'chip-neg', 'chip-tense', 'chip-person'],
    partialTranslations: {
      'gel': 'Venir',
      'gelme': 'Ne pas venir',
      'gelmedi': "N'est pas venu(e)",
      'gelmedim': 'Je ne suis pas venu(e)',
    },
  };

  describe('1. Morpheme Categories & Color Coding Configuration', () => {
    it('should define all 7 required morpheme categories with distinct color codes', () => {
      const requiredCategories = [
        'root',
        'negation',
        'passive_causative',
        'tense_aspect',
        'person_agreement',
        'case_ending',
        'modal_particle',
      ];

      requiredCategories.forEach(cat => {
        const config = MORPHEME_CATEGORY_CONFIG[cat as keyof typeof MORPHEME_CATEGORY_CONFIG];
        expect(config).toBeDefined();
        expect(config.name).toBeTruthy();
        expect(config.bg).toBeTruthy();
        expect(config.border).toBeTruthy();
        expect(config.text).toBeTruthy();
      });
    });

    it('should assign correct numerical ranks for sequence validation', () => {
      expect(MORPHEME_CATEGORY_RANKS.root).toBe(1);
      expect(MORPHEME_CATEGORY_RANKS.passive_causative).toBe(2);
      expect(MORPHEME_CATEGORY_RANKS.negation).toBe(2);
      expect(MORPHEME_CATEGORY_RANKS.tense_aspect).toBe(3);
      expect(MORPHEME_CATEGORY_RANKS.person_agreement).toBe(4);
      expect(MORPHEME_CATEGORY_RANKS.case_ending).toBe(5);
      expect(MORPHEME_CATEGORY_RANKS.modal_particle).toBe(6);
    });
  });

  describe('2. Strict Linguistic Validation Engine', () => {
    const rootChip: MorphemeChip = {
      id: 'root-1',
      text: 'gel',
      category: 'root',
      labelFr: 'Racine',
    };
    const negChip: MorphemeChip = {
      id: 'neg-1',
      text: '-me',
      category: 'negation',
      labelFr: 'Négation',
    };
    const tenseChip: MorphemeChip = {
      id: 'tense-1',
      text: '-di',
      category: 'tense_aspect',
      labelFr: 'Passé',
    };
    const personChip: MorphemeChip = {
      id: 'person-1',
      text: '-m',
      category: 'person_agreement',
      labelFr: 'Personne',
    };

    it('should reject non-root morpheme when assembly is empty', () => {
      const res = validateMorphemeSequence([], negChip);
      expect(res.isValid).toBe(false);
      expect(res.errorMessage).toContain('doit impérativement commencer par une Racine');
    });

    it('should accept root morpheme when assembly is empty', () => {
      const res = validateMorphemeSequence([], rootChip);
      expect(res.isValid).toBe(true);
      expect(res.errorMessage).toBeUndefined();
    });

    it('should reject placing a second root in the assembly', () => {
      const res = validateMorphemeSequence([rootChip], rootChip);
      expect(res.isValid).toBe(false);
      expect(res.errorMessage).toContain('déjà une Racine');
    });

    it('should accept valid linguistic sequence: Root -> Negation -> Tense -> Person', () => {
      const step1 = validateMorphemeSequence([], rootChip);
      expect(step1.isValid).toBe(true);

      const step2 = validateMorphemeSequence([rootChip], negChip);
      expect(step2.isValid).toBe(true);

      const step3 = validateMorphemeSequence([rootChip, negChip], tenseChip);
      expect(step3.isValid).toBe(true);

      const step4 = validateMorphemeSequence([rootChip, negChip, tenseChip], personChip);
      expect(step4.isValid).toBe(true);
    });

    it('should reject out-of-order sequence (e.g. Negation after Tense)', () => {
      const res = validateMorphemeSequence([rootChip, tenseChip], negChip);
      expect(res.isValid).toBe(false);
      expect(res.errorMessage).toContain('ne peut pas être placé après');
    });

    it('should validate category order via validateMorphemeCategoryOrder helper', () => {
      expect(validateMorphemeCategoryOrder(['root', 'negation', 'tense_aspect', 'person_agreement'])).toBe(true);
      expect(validateMorphemeCategoryOrder(['root', 'tense_aspect', 'negation'])).toBe(false);
    });

    it('should validate full agglutination order via validateAgglutinationOrder helper', () => {
      const validRes = validateAgglutinationOrder(['chip-root', 'chip-neg', 'chip-tense', 'chip-person'], sampleExercise);
      expect(validRes.isValidOrder).toBe(true);
      expect(validRes.isCorrect).toBe(true);
      expect(validRes.constructedText).toBe('gelmedim');

      const invalidOrderRes = validateAgglutinationOrder(['chip-root', 'chip-tense', 'chip-neg'], sampleExercise);
      expect(invalidOrderRes.isValidOrder).toBe(false);
      expect(invalidOrderRes.isCorrect).toBe(false);
    });
  });

  describe('3. Turkish Word Agglutination & French Preview Utilities', () => {
    it('should assemble morpheme texts into combined Turkish string', () => {
      const chips: MorphemeChip[] = [
        { id: '1', text: 'gel', category: 'root', labelFr: 'Venir' },
        { id: '2', text: '-me', category: 'negation', labelFr: 'Négation' },
        { id: '3', text: '-di', category: 'tense_aspect', labelFr: 'Passé' },
        { id: '4', text: '-m', category: 'person_agreement', labelFr: 'Personne' },
      ];
      expect(assembleTurkishString(chips)).toBe('gelmedim');
    });

    it('should insert a space before modal particle morphemes', () => {
      const chips: MorphemeChip[] = [
        { id: '1', text: 'git', category: 'root', labelFr: 'Aller' },
        { id: '2', text: '-me', category: 'negation', labelFr: 'Négation' },
        { id: '3', text: '-yecek', category: 'tense_aspect', labelFr: 'Futur' },
        { id: '4', text: 'mi', category: 'modal_particle', labelFr: 'Question' },
      ];
      expect(assembleTurkishString(chips)).toBe('gitmeyecek mi');
    });

    it('should retrieve live French translation preview from exercise partial translations', () => {
      const chips: MorphemeChip[] = [
        { id: 'chip-root', text: 'gel', category: 'root', labelFr: 'Venir' },
        { id: 'chip-neg', text: '-me', category: 'negation', labelFr: 'Négation' },
      ];
      const preview = getFrenchTranslationPreview(sampleExercise, chips);
      expect(preview).toBe('Ne pas venir');
    });
  });

  describe('4. Agglutination Dataset Integrity', () => {
    it('should contain exercises across A2, B1, B2, C1, C2 levels', () => {
      const exercises = getAllAgglutinationExercises();
      expect(exercises.length).toBeGreaterThan(5);

      const levels = exercises.map(e => e.cefrLevel);
      expect(levels).toContain('A2');
      expect(levels).toContain('B1');
      expect(levels).toContain('B2');
      expect(levels).toContain('C1');
      expect(levels).toContain('C2');
    });

    it('should have valid correctSequenceIds for every exercise matching availableMorphemes', () => {
      const exercises = getAllAgglutinationExercises();
      exercises.forEach(ex => {
        expect(ex.availableMorphemes.length).toBeGreaterThan(0);
        expect(ex.correctSequenceIds.length).toBeGreaterThan(0);

        const morphemeMap = new Map(ex.availableMorphemes.map(m => [m.id, m]));
        const correctChips: MorphemeChip[] = [];

        ex.correctSequenceIds.forEach(id => {
          const chip = morphemeMap.get(id);
          expect(chip).toBeDefined();
          correctChips.push(chip!);
        });

        const assembledStr = assembleTurkishString(correctChips);
        expect(assembledStr.toLowerCase()).toBe(ex.targetTurkish.toLowerCase());
      });
    });

    it('should evaluate correct answers using evaluateAnswer helper in engine/ui.ts', () => {
      const ex = getAgglutinationExerciseById('agglut-a2-gelmedim')!;
      const evalRes = evaluateAnswer(ex, 'gelmedim');
      expect(evalRes.isCorrect).toBe(true);
      expect(evalRes.rating).toBe(5);

      const incorrectRes = evaluateAnswer(ex, 'geldim');
      expect(incorrectRes.isCorrect).toBe(false);
      expect(incorrectRes.rating).toBe(1);
    });
  });

  describe('5. AgglutinationBuilder React Component Interaction', () => {
    it('should render component, prompt, and morpheme bank chips', () => {
      render(<AgglutinationBuilder exercise={sampleExercise} />);

      expect(screen.getByTestId('agglutination-builder')).toBeDefined();
      expect(screen.getByTestId('exercise-prompt').textContent).toContain('Je ne suis pas venu(e)');
      expect(screen.getByTestId('morpheme-bank')).toBeDefined();

      const rootChipBtn = screen.getByTestId('morpheme-chip-chip-root');
      expect(rootChipBtn).toBeDefined();
    });

    it('should snap morphemes into assembly slots and update live Turkish and French preview', () => {
      render(<AgglutinationBuilder exercise={sampleExercise} />);

      // Click root 'gel'
      fireEvent.click(screen.getByTestId('morpheme-chip-chip-root'));
      expect(screen.getByTestId('live-turkish-preview').textContent).toContain('gel');
      expect(screen.getByTestId('live-french-preview').textContent).toContain('Venir');

      // Click negation '-me'
      fireEvent.click(screen.getByTestId('morpheme-chip-chip-neg'));
      expect(screen.getByTestId('live-turkish-preview').textContent).toContain('gelme');
      expect(screen.getByTestId('live-french-preview').textContent).toContain('Ne pas venir');

      // Click tense '-di'
      fireEvent.click(screen.getByTestId('morpheme-chip-chip-tense'));
      expect(screen.getByTestId('live-turkish-preview').textContent).toContain('gelmedi');

      // Click person '-m'
      fireEvent.click(screen.getByTestId('morpheme-chip-chip-person'));
      expect(screen.getByTestId('live-turkish-preview').textContent).toContain('gelmedim');
      expect(screen.getByTestId('live-french-preview').textContent).toContain('Je ne suis pas venu(e)');
    });

    it('should trigger validation error banner when attempting invalid morpheme sequence', () => {
      render(<AgglutinationBuilder exercise={sampleExercise} />);

      // Attempting to click negation '-me' first (before root)
      fireEvent.click(screen.getByTestId('morpheme-chip-chip-neg'));

      const errorBanner = screen.getByTestId('validation-error-banner');
      expect(errorBanner).toBeDefined();
      expect(errorBanner.textContent).toContain('doit impérativement commencer par une Racine');

      // Live preview should remain empty
      expect(screen.getByTestId('live-turkish-preview').textContent).not.toContain('me');
    });

    it('should unsnap morpheme from assembly slots when clicked', () => {
      render(<AgglutinationBuilder exercise={sampleExercise} />);

      fireEvent.click(screen.getByTestId('morpheme-chip-chip-root'));
      expect(screen.getByTestId('live-turkish-preview').textContent).toContain('gel');

      // Click snapped morpheme #0 to unsnap
      fireEvent.click(screen.getByTestId('snapped-morpheme-0'));
      expect(screen.getByTestId('live-turkish-preview').textContent).not.toContain('gel');
      expect(screen.getByTestId('morpheme-chip-chip-root')).toBeDefined();
    });

    it('should reset assembly when reset button is clicked', () => {
      render(<AgglutinationBuilder exercise={sampleExercise} />);

      fireEvent.click(screen.getByTestId('morpheme-chip-chip-root'));
      fireEvent.click(screen.getByTestId('morpheme-chip-chip-neg'));

      fireEvent.click(screen.getByTestId('reset-assembly-btn'));
      expect(screen.getByTestId('live-turkish-preview').textContent).not.toContain('gelme');
    });

    it('should submit answer when submit button is clicked', () => {
      const onSubmitAnswerMock = vi.fn();
      render(<AgglutinationBuilder exercise={sampleExercise} onSubmitAnswer={onSubmitAnswerMock} />);

      fireEvent.click(screen.getByTestId('morpheme-chip-chip-root'));
      fireEvent.click(screen.getByTestId('morpheme-chip-chip-neg'));
      fireEvent.click(screen.getByTestId('morpheme-chip-chip-tense'));
      fireEvent.click(screen.getByTestId('morpheme-chip-chip-person'));

      fireEvent.click(screen.getByTestId('submit-btn'));

      expect(onSubmitAnswerMock).toHaveBeenCalledWith('test-agglut-gelmedim', 'gelmedim');
    });
  });
});
