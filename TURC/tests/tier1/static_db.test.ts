/**
 * Tier 1 Test Suite: F1 Static Database
 * Validates CEFR curriculum availability (A2-C2), item field structures, lookups, exercise schema, and content integrity.
 */

import { describe, it, expect, assert } from '../harness';
import {
  getLessonsByLevel,
  getCurriculumItemById,
  getExercisesForAssociatedItem,
  getAllCurriculumItems,
} from '../../src/data/curriculum/repository';
import {
  CEFRLevel,
  VocabularyItem,
  GrammarRule,
  Exercise,
  ExerciseType,
} from '../../src/types/curriculum';

describe('Tier 1: F1 Static Database Verification', () => {
  const levels: CEFRLevel[] = ['A2', 'B1', 'B2', 'C1', 'C2'];

  it('F1-1: verifies curriculum availability across all 5 CEFR levels (A2, B1, B2, C1, C2)', () => {
    for (const level of levels) {
      const lessons = getLessonsByLevel(level);
      assert.truthy(Array.isArray(lessons), `Lessons for ${level} should be an array`);
      assert.greaterThan(lessons.length, 0, `Lessons for ${level} should not be empty`);

      for (const lesson of lessons) {
        expect(lesson.level).toEqual(level);
        assert.truthy(lesson.id, 'Lesson must have an id');
        assert.truthy(lesson.title, 'Lesson must have a title');
        assert.greaterThan(lesson.vocabulary.length, 0, `Lesson ${lesson.id} must have vocabulary items`);
        assert.greaterThan(lesson.grammar.length, 0, `Lesson ${lesson.id} must have grammar rules`);
        assert.greaterThan(lesson.exercises.length, 0, `Lesson ${lesson.id} must have exercises`);
      }
    }
  });

  it('F1-2: verifies field structures for vocabulary items and grammar rules', () => {
    const a2Lessons = getLessonsByLevel('A2');
    const firstVocab = a2Lessons[0].vocabulary[0];
    const firstGrammar = a2Lessons[0].grammar[0];

    // VocabularyItem field assertions
    assert.truthy(firstVocab.id);
    assert.truthy(firstVocab.word);
    assert.truthy(firstVocab.translation);
    expect(firstVocab.cefrLevel).toEqual('A2');
    assert.truthy(firstVocab.partOfSpeech);
    assert.truthy(firstVocab.exampleSentence.turkish);
    assert.truthy(firstVocab.exampleSentence.english);
    assert.truthy(Array.isArray(firstVocab.tags));

    // GrammarRule field assertions
    assert.truthy(firstGrammar.id);
    assert.truthy(firstGrammar.title);
    expect(firstGrammar.cefrLevel).toEqual('A2');
    assert.truthy(firstGrammar.explanation);
    assert.truthy(firstGrammar.patternFormula);
    assert.greaterThan(firstGrammar.exampleSentences.length, 0);
    assert.truthy(firstGrammar.exampleSentences[0].turkish);
    assert.truthy(firstGrammar.exampleSentences[0].english);
    assert.truthy(Array.isArray(firstGrammar.prerequisites));
  });

  it('F1-3: verifies vocabulary & grammar item lookups via getCurriculumItemById', () => {
    const vocabItem = getCurriculumItemById('vocab-a2-yurume') as VocabularyItem;
    assert.truthy(vocabItem, 'Should retrieve vocab item by ID');
    expect(vocabItem.id).toEqual('vocab-a2-yurume');
    expect(vocabItem.word).toEqual('yürümek');
    expect(vocabItem.translation).toEqual('to walk');

    const grammarRule = getCurriculumItemById('gram-a2-past-di') as GrammarRule;
    assert.truthy(grammarRule, 'Should retrieve grammar rule by ID');
    expect(grammarRule.id).toEqual('gram-a2-past-di');
    assert.contains(grammarRule.title, 'Past Tense');

    const nonExistent = getCurriculumItemById('invalid-non-existent-id-999');
    expect(nonExistent).toEqual(undefined);
  });

  it('F1-4: verifies exercise schema across all 5 exercise types', () => {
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
      'translation',
    ];

    for (const type of expectedTypes) {
      assert.truthy(foundTypes.has(type), `Exercise type ${type} must exist in static database`);
    }

    for (const ex of exercises) {
      assert.truthy(ex.id, 'Exercise must have an ID');
      assert.truthy(ex.prompt, 'Exercise must have a prompt');
      assert.truthy(ex.associatedItemId, 'Exercise must reference an associated item ID');
      assert.truthy(ex.cefrLevel, 'Exercise must have a CEFR level');
    }
  });

  it('F1-5: verifies content integrity (unique IDs, associated item existence, valid options)', () => {
    const allItems = getAllCurriculumItems();
    const seenIds = new Set<string>();

    for (const item of allItems) {
      assert.falsy(seenIds.has(item.id), `Duplicate ID found in curriculum database: ${item.id}`);
      seenIds.add(item.id);
    }

    const exercises = allItems.filter(
      (item): item is Exercise => 'type' in item && 'associatedItemId' in item
    );

    for (const ex of exercises) {
      const parentItem = getCurriculumItemById(ex.associatedItemId);
      assert.truthy(
        parentItem,
        `Exercise ${ex.id} references non-existent parent item ${ex.associatedItemId}`
      );

      if (ex.type === 'multiple_choice') {
        assert.greaterThan(ex.options.length, 1, `Multiple choice ${ex.id} must have >1 options`);
        assert.greaterThanOrEqual(ex.correctIndex, 0, `Multiple choice ${ex.id} correctIndex out of bounds`);
        assert.greaterThan(ex.options.length, ex.correctIndex, `Multiple choice ${ex.id} correctIndex out of bounds`);
      } else if (ex.type === 'fill_in_the_blank') {
        assert.contains(ex.sentenceWithBlank, '____', `Fill-in-blank ${ex.id} missing blank line`);
        assert.greaterThan(ex.correctAnswers.length, 0, `Fill-in-blank ${ex.id} missing correct answers`);
      }
    }
  });

  it('F1-6: verifies getExercisesForAssociatedItem lookup consistency', () => {
    const exercises = getExercisesForAssociatedItem('vocab-a2-yurume');
    assert.greaterThan(exercises.length, 0, 'Should return exercises for vocab-a2-yurume');
    for (const ex of exercises) {
      expect(ex.associatedItemId).toEqual('vocab-a2-yurume');
    }

    const unassociated = getExercisesForAssociatedItem('non-existent-item');
    expect(unassociated).toDeepEqual([]);
  });
});
