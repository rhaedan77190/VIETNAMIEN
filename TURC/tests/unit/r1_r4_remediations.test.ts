import { describe, it, expect } from 'vitest';
import { evaluateAnswer } from '../../src/engine/ui';
import { ACTIVE_SESSION_STORAGE_KEY } from '../../src/engine/progress';
import { Exercise, VocabularyItem } from '../../src/types/curriculum';
import { EXPANDED_VOCABULARY_DATABASE } from '../../src/data/curriculum/expanded_vocab';

describe('R1-R4 Remediations Unit Tests', () => {
  describe('R1: Pedagogical Harmonization & Translation Evaluation', () => {
    it('should evaluate slash-separated options and synonyms in translation exercises', () => {
      const exercise: Exercise = {
        id: 'test-trans-1',
        type: 'translation',
        cefrLevel: 'A2',
        direction: 'tr_to_en',
        prompt: 'Traduisez : göz kulak olmak',
        sourceText: 'göz kulak olmak',
        correctTranslation: 'veiller sur / garder un œil vigilant sur',
        acceptedAlternativeTranslations: ['prendre soin de', 's\'occuper de / surveiller'],
        explanation: 'Traduction'
      };

      // Test primary slash option
      expect(evaluateAnswer(exercise, 'veiller sur').isCorrect).toBe(true);
      // Test secondary slash option
      expect(evaluateAnswer(exercise, 'garder un œil vigilant sur').isCorrect).toBe(true);
      // Test full string
      expect(evaluateAnswer(exercise, 'veiller sur / garder un œil vigilant sur').isCorrect).toBe(true);
      // Test alternative translation
      expect(evaluateAnswer(exercise, 'prendre soin de').isCorrect).toBe(true);
      // Test alternative translation slash option
      expect(evaluateAnswer(exercise, 'surveiller').isCorrect).toBe(true);
      // Test invalid answer
      expect(evaluateAnswer(exercise, 'manger de la soupe').isCorrect).toBe(false);
    });

    it('should handle null/undefined and strip zero-width spaces in evaluateAnswer', () => {
      const exercise: Exercise = {
        id: 'test-trans-zws',
        type: 'translation',
        cefrLevel: 'A1',
        direction: 'tr_to_en',
        prompt: 'Traduisez : merhaba',
        sourceText: 'merhaba',
        correctTranslation: 'bonjour',
        explanation: 'Traduction'
      };

      expect(evaluateAnswer(exercise, null as any).isCorrect).toBe(false);
      expect(evaluateAnswer(exercise, undefined as any).isCorrect).toBe(false);
      expect(evaluateAnswer(exercise, '\u200Bbonjour\uFEFF').isCorrect).toBe(true);
    });

    it('should verify expanded_vocab.json uses French schema keys and clean primary translations', () => {
      const item = EXPANDED_VOCABULARY_DATABASE[0];
      expect(item).toBeDefined();
      expect(item.exampleSentence.french).toBeTruthy();
      expect(item.exampleSentence.french).not.toContain('/');
      expect(item.translation).not.toContain('/');
      expect(Array.isArray(item.alternativeTranslations)).toBe(true);
    });
  });

  describe('R3: FSRS-5 & Session Persistence Key', () => {
    it('should strictly use turc_active_session_v1 as LocalStorage active session key', () => {
      expect(ACTIVE_SESSION_STORAGE_KEY).toBe('turc_active_session_v1');
    });
  });
});
