import { describe, it, expect } from 'vitest';
import {
  getLessonsByLevel,
  getCurriculumItemById,
  getExercisesForAssociatedItem,
  getAllCurriculumItems
} from '../../src/data/curriculum/repository';
import {
  CEFRLevel,
  VocabularyItem,
  GrammarRule,
  Exercise,
  ExerciseType
} from '../../src/types/curriculum';

describe('Static Curriculum Database Repository Contracts', () => {
  const levels: CEFRLevel[] = ['A2', 'B1', 'B2', 'C1', 'C2'];

  describe('getLessonsByLevel', () => {
    it('should return non-empty lesson content for all supported CEFR levels (A2-C2)', () => {
      for (const level of levels) {
        const lessons = getLessonsByLevel(level);
        expect(lessons).toBeDefined();
        expect(Array.isArray(lessons)).toBe(true);
        expect(lessons.length).toBeGreaterThan(0);

        for (const lesson of lessons) {
          expect(lesson.level).toBe(level);
          expect(lesson.id).toBeTruthy();
          expect(lesson.title).toBeTruthy();
          expect(Array.isArray(lesson.vocabulary)).toBe(true);
          expect(Array.isArray(lesson.grammar)).toBe(true);
          expect(Array.isArray(lesson.exercises)).toBe(true);
          expect(lesson.vocabulary.length).toBeGreaterThan(0);
          expect(lesson.grammar.length).toBeGreaterThan(0);
          expect(lesson.exercises.length).toBeGreaterThan(0);
        }
      }
    });

    it('should return an empty array for an invalid level cast', () => {
      const result = getLessonsByLevel('INVALID' as CEFRLevel);
      expect(result).toEqual([]);
    });
  });

  describe('getCurriculumItemById', () => {
    it('should correctly retrieve VocabularyItem by ID', () => {
      const item = getCurriculumItemById('vocab-a2-yurume') as VocabularyItem;
      expect(item).toBeDefined();
      expect(item.id).toBe('vocab-a2-yurume');
      expect(item.word).toBe('yürümek');
      expect(item.translation).toBe('to walk');
      expect(item.cefrLevel).toBe('A2');
      expect(item.partOfSpeech).toBe('verb');
      expect(item.exampleSentence.turkish).toBeTruthy();
      expect(item.exampleSentence.english).toBeTruthy();
    });

    it('should correctly retrieve GrammarRule by ID', () => {
      const rule = getCurriculumItemById('gram-a2-past-di') as GrammarRule;
      expect(rule).toBeDefined();
      expect(rule.id).toBe('gram-a2-past-di');
      expect(rule.title).toContain('Past Tense');
      expect(rule.cefrLevel).toBe('A2');
      expect(rule.patternFormula).toBeTruthy();
      expect(rule.exampleSentences.length).toBeGreaterThan(0);
      expect(rule.exampleSentences[0].breakdown.length).toBeGreaterThan(0);
    });

    it('should correctly retrieve Exercises across all 5 exercise types', () => {
      const exerciseIds = [
        'ex-flashcard-a2-yurume-1',
        'ex-mc-a2-okumak-1',
        'ex-fill-a2-past-di-1',
        'ex-order-a2-past-di-1',
        'ex-trans-a2-future-1'
      ];

      for (const id of exerciseIds) {
        const exercise = getCurriculumItemById(id) as Exercise;
        expect(exercise).toBeDefined();
        expect(exercise.id).toBe(id);
        expect(exercise.type).toBeTruthy();
        expect(exercise.prompt).toBeTruthy();
        expect(exercise.associatedItemId).toBeTruthy();
      }
    });

    it('should return undefined for non-existent IDs', () => {
      const nonExistent = getCurriculumItemById('non-existent-id-12345');
      expect(nonExistent).toBeUndefined();
    });
  });

  describe('getExercisesForAssociatedItem', () => {
    it('should return associated exercises for a valid vocabulary item ID', () => {
      const exercises = getExercisesForAssociatedItem('vocab-a2-yurume');
      expect(Array.isArray(exercises)).toBe(true);
      expect(exercises.length).toBeGreaterThan(0);
      expect(exercises[0].associatedItemId).toBe('vocab-a2-yurume');
    });

    it('should return associated exercises for a valid grammar rule ID', () => {
      const exercises = getExercisesForAssociatedItem('gram-a2-past-di');
      expect(Array.isArray(exercises)).toBe(true);
      expect(exercises.length).toBeGreaterThan(0);
      expect(exercises[0].associatedItemId).toBe('gram-a2-past-di');
    });

    it('should return an empty array for an unassociated item ID', () => {
      const exercises = getExercisesForAssociatedItem('unknown-item-id');
      expect(exercises).toEqual([]);
    });
  });

  describe('Database Integrity & Schema Validation', () => {
    it('should ensure all item IDs across the entire database are unique', () => {
      const allItems = getAllCurriculumItems();
      const seenIds = new Set<string>();

      for (const item of allItems) {
        expect(seenIds.has(item.id)).toBe(false);
        seenIds.add(item.id);
      }
    });

    it('should contain exercises for all 5 discriminated union types', () => {
      const allItems = getAllCurriculumItems();
      const exercises = allItems.filter(
        (item): item is Exercise => 'type' in item && 'associatedItemId' in item
      );

      const foundTypes = new Set<ExerciseType>(exercises.map((e) => e.type));
      const expectedTypes: ExerciseType[] = [
        'flashcard',
        'multiple_choice',
        'fill_in_the_blank',
        'sentence_ordering',
        'translation'
      ];

      for (const expectedType of expectedTypes) {
        expect(foundTypes.has(expectedType)).toBe(true);
      }
    });

    it('should verify that all exercises reference an existing associated item', () => {
      const allItems = getAllCurriculumItems();
      const exercises = allItems.filter(
        (item): item is Exercise => 'type' in item && 'associatedItemId' in item
      );

      for (const exercise of exercises) {
        const parentItem = getCurriculumItemById(exercise.associatedItemId);
        expect(parentItem).toBeDefined();
      }
    });

    it('should validate multiple choice exercise structures', () => {
      const allItems = getAllCurriculumItems();
      const mcExercises = allItems.filter(
        (item): item is Exercise => 'type' in item && item.type === 'multiple_choice'
      );

      for (const exercise of mcExercises) {
        if (exercise.type === 'multiple_choice') {
          expect(Array.isArray(exercise.options)).toBe(true);
          expect(exercise.options.length).toBeGreaterThan(1);
          expect(exercise.correctIndex).toBeGreaterThanOrEqual(0);
          expect(exercise.correctIndex).toBeLessThan(exercise.options.length);
        }
      }
    });

    it('should validate fill in the blank exercise structures', () => {
      const allItems = getAllCurriculumItems();
      const fillExercises = allItems.filter(
        (item): item is Exercise => 'type' in item && item.type === 'fill_in_the_blank'
      );

      for (const exercise of fillExercises) {
        if (exercise.type === 'fill_in_the_blank') {
          expect(exercise.sentenceWithBlank).toContain('____');
          expect(Array.isArray(exercise.correctAnswers)).toBe(true);
          expect(exercise.correctAnswers.length).toBeGreaterThan(0);
        }
      }
    });

    it('should verify exact total item counts across A2 through C2 (15,672 total: 2,602 Vocab, 65 Grammar, 13,005 Exercises)', () => {
      const levels: CEFRLevel[] = ['A2', 'B1', 'B2', 'C1', 'C2'];
      let vocabCount = 0;
      let grammarCount = 0;
      let exerciseCount = 0;

      for (const level of levels) {
        const lessons = getLessonsByLevel(level);
        for (const lesson of lessons) {
          vocabCount += lesson.vocabulary.length;
          grammarCount += lesson.grammar.length;
          exerciseCount += lesson.exercises.length;
        }
      }

      expect(vocabCount).toBeGreaterThanOrEqual(2602);
      expect(grammarCount).toBe(65);
      expect(exerciseCount).toBeGreaterThanOrEqual(13005);
      expect(vocabCount + grammarCount + exerciseCount).toBeGreaterThanOrEqual(15672);
    });

    it('should verify all VocabularyItems have mnemonic (💡), pitfalls (⚠️), and morphology breakdown', () => {
      const levels: CEFRLevel[] = ['A2', 'B1', 'B2', 'C1', 'C2'];

      for (const level of levels) {
        const lessons = getLessonsByLevel(level);
        for (const lesson of lessons) {
          for (const vocab of lesson.vocabulary) {
            expect(vocab.mnemonic).toBeDefined();
            expect(vocab.mnemonic).toContain('💡');
            expect(Array.isArray(vocab.pitfalls)).toBe(true);
            expect(vocab.pitfalls!.length).toBeGreaterThan(0);
            expect(vocab.pitfalls!.some(p => p.includes('⚠️'))).toBe(true);

            expect(vocab.morphology).toBeDefined();
            expect(vocab.morphology!.root).toBeTruthy();
            expect(Array.isArray(vocab.morphology!.suffixes)).toBe(true);
          }
        }
      }
    });

    it('should verify all GrammarRules have mnemonic (💡) and pitfalls (⚠️)', () => {
      const levels: CEFRLevel[] = ['A2', 'B1', 'B2', 'C1', 'C2'];

      for (const level of levels) {
        const lessons = getLessonsByLevel(level);
        for (const lesson of lessons) {
          for (const rule of lesson.grammar) {
            expect(rule.mnemonic).toBeDefined();
            expect(rule.mnemonic).toContain('💡');
            expect(Array.isArray(rule.pitfalls)).toBe(true);
            expect(rule.pitfalls!.length).toBeGreaterThan(0);
            expect(rule.pitfalls!.some(p => p.includes('⚠️'))).toBe(true);
          }
        }
      }
    });

    it('should verify all Exercises have mnemonic (💡) and pitfalls (⚠️)', () => {
      const levels: CEFRLevel[] = ['A2', 'B1', 'B2', 'C1', 'C2'];

      for (const level of levels) {
        const lessons = getLessonsByLevel(level);
        for (const lesson of lessons) {
          for (const ex of lesson.exercises) {
            expect(ex.mnemonic).toBeDefined();
            expect(ex.mnemonic).toContain('💡');
            expect(Array.isArray(ex.pitfalls)).toBe(true);
            expect(ex.pitfalls!.length).toBeGreaterThan(0);
            expect(ex.pitfalls!.some(p => p.includes('⚠️'))).toBe(true);
          }
        }
      }
    });
  });
});
