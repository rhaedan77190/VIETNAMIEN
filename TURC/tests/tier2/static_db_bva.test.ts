/**
 * Tier 2 Test Suite: F1 Static Database Boundary Value & Equivalence Analysis
 * 
 * Tests boundary conditions for static curriculum database lookups:
 * 1. Empty/blank query strings for item lookups & associated exercises
 * 2. Out-of-bound CEFR level requests ('A0', 'C3', invalid string representations)
 * 3. Handling and preservation of Turkish special characters (ç, ğ, ı, ö, ş, ü)
 * 4. Missing / non-existent item ID lookups across repository helper functions
 * 5. Malformed level structures and invalid parameter type inputs
 * 6. Case sensitivity and whitespace padding boundary conditions
 */

import { describe, it, expect, assert } from '../harness';
import {
  getLessonsByLevel,
  getCurriculumItemById,
  getExercisesForAssociatedItem,
  getAllCurriculumItems,
} from '../../src/data/curriculum/repository';
import { CEFRLevel, VocabularyItem, GrammarRule, Exercise } from '../../src/types/curriculum';

describe('Tier 2: F1 Static Database Boundary Value Analysis', () => {
  it('F1-BVA-1: handles empty and whitespace-only query strings gracefully', () => {
    // Empty string ID lookup
    const emptyResult = getCurriculumItemById('');
    expect(emptyResult).toEqual(undefined);

    // Whitespace-only string ID lookup
    const spaceResult = getCurriculumItemById('   ');
    expect(spaceResult).toEqual(undefined);

    // Tab and newline ID lookup
    const newlineResult = getCurriculumItemById('\t\n');
    expect(newlineResult).toEqual(undefined);

    // Empty associated item exercises lookup
    const emptyExercises = getExercisesForAssociatedItem('');
    expect(emptyExercises).toDeepEqual([]);

    // Whitespace associated item exercises lookup
    const spaceExercises = getExercisesForAssociatedItem('   ');
    expect(spaceExercises).toDeepEqual([]);
  });

  it('F1-BVA-2: handles out-of-bound level requests (e.g. A0, C3, invalid levels) cleanly', () => {
    // Level below lower bound (A0)
    const a0Lessons = getLessonsByLevel('A0' as CEFRLevel);
    assert.truthy(Array.isArray(a0Lessons), 'A0 request should return an array');
    expect(a0Lessons.length).toEqual(0);

    // Level above upper bound (C3)
    const c3Lessons = getLessonsByLevel('C3' as CEFRLevel);
    assert.truthy(Array.isArray(c3Lessons), 'C3 request should return an array');
    expect(c3Lessons.length).toEqual(0);

    // Arbitrary invalid string levels
    const invalidLevel1 = getLessonsByLevel('INVALID_LEVEL' as CEFRLevel);
    expect(invalidLevel1).toDeepEqual([]);

    const invalidLevel2 = getLessonsByLevel('B3' as CEFRLevel);
    expect(invalidLevel2).toDeepEqual([]);

    const emptyLevel = getLessonsByLevel('' as CEFRLevel);
    expect(emptyLevel).toDeepEqual([]);
  });

  it('F1-BVA-3: preserves Turkish special characters (ç, ğ, ı, ö, ş, ü) in vocabulary and grammar content', () => {
    // Lookup vocabulary item containing Turkish special characters
    const vocabItem = getCurriculumItemById('vocab-a2-yurume') as VocabularyItem;
    assert.truthy(vocabItem, 'vocab-a2-yurume should exist');
    expect(vocabItem.word).toEqual('yürümek');
    assert.contains(vocabItem.word, 'ü');
    assert.contains(vocabItem.exampleSentence.turkish, 'yürü');

    // Search all items to verify special characters are preserved across the database
    const allItems = getAllCurriculumItems();
    const turkishChars = ['ç', 'ğ', 'ı', 'ö', 'ş', 'ü', 'Ç', 'Ğ', 'İ', 'Ö', 'Ş', 'Ü'];
    
    let itemsWithSpecialCharsCount = 0;
    for (const item of allItems) {
      const itemStr = JSON.stringify(item);
      if (turkishChars.some(char => itemStr.includes(char))) {
        itemsWithSpecialCharsCount++;
      }
    }

    assert.greaterThan(
      itemsWithSpecialCharsCount,
      0,
      'Database must contain items with Turkish special characters'
    );

    // Query non-existent item ID with special characters
    const specialCharMissingId = getCurriculumItemById('vocab-a2-yürümek-nonexistent');
    expect(specialCharMissingId).toEqual(undefined);
  });

  it('F1-BVA-4: returns undefined or empty array for non-existent item and exercise lookups', () => {
    const missingVocab = getCurriculumItemById('vocab-c2-nonexistent-word-999');
    expect(missingVocab).toEqual(undefined);

    const missingGrammar = getCurriculumItemById('gram-a2-fake-rule-12345');
    expect(missingGrammar).toEqual(undefined);

    const missingExercise = getCurriculumItemById('ex-flashcard-fake-999');
    expect(missingExercise).toEqual(undefined);

    const missingAssociatedExercises = getExercisesForAssociatedItem('vocab-unknown-item-id-888');
    expect(missingAssociatedExercises).toDeepEqual([]);
  });

  it('F1-BVA-5: handles malformed level parameter types without unhandled exceptions', () => {
    // Numeric input cast as CEFRLevel
    const numLevel = getLessonsByLevel(123 as any);
    expect(numLevel).toDeepEqual([]);

    // Boolean input cast as CEFRLevel
    const boolLevel = getLessonsByLevel(true as any);
    expect(boolLevel).toDeepEqual([]);

    // Object input cast as CEFRLevel
    const objLevel = getLessonsByLevel({ level: 'A2' } as any);
    expect(objLevel).toDeepEqual([]);

    // Null and undefined input cast as CEFRLevel
    const nullLevel = getLessonsByLevel(null as any);
    expect(nullLevel).toDeepEqual([]);

    const undefinedLevel = getLessonsByLevel(undefined as any);
    expect(undefinedLevel).toDeepEqual([]);
  });

  it('F1-BVA-6: verifies strict level string case and format sensitivity', () => {
    // Lowercase 'a2' should not match 'A2'
    const lowerCaseA2 = getLessonsByLevel('a2' as CEFRLevel);
    expect(lowerCaseA2).toDeepEqual([]);

    // Whitespace padded level ' A2 ' should not match 'A2'
    const paddedA2 = getLessonsByLevel(' A2 ' as CEFRLevel);
    expect(paddedA2).toDeepEqual([]);

    // Exact match 'A2' must succeed
    const validA2 = getLessonsByLevel('A2');
    assert.greaterThan(validA2.length, 0);
  });
});
