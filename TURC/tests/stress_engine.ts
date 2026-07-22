import { evaluateAnswer, normalizeString } from '../src/engine/ui';
import { calculateNextSRSState } from '../src/engine/srs';
import { evaluateLevelProgression } from '../src/engine/scheduler';
import { getLessonsByLevel } from '../src/data/curriculum/repository';
import { Exercise } from '../src/types/curriculum';

interface TestResult {
  category: string;
  name: string;
  passed: boolean;
  expected: any;
  actual: any;
  details?: string;
}

const results: TestResult[] = [];

function assert(category: string, name: string, actual: any, expected: any, details?: string) {
  const passed = JSON.stringify(actual) === JSON.stringify(expected);
  results.push({ category, name, passed, expected, actual, details });
  const status = passed ? 'PASS' : 'FAIL';
  console.log(`[${status}] [${category}] ${name}`);
  if (!passed) {
    console.log(`   Expected: ${JSON.stringify(expected)}`);
    console.log(`   Actual:   ${JSON.stringify(actual)}`);
    if (details) console.log(`   Details:  ${details}`);
  }
}

console.log('====================================================');
console.log('   CORE ENGINE STRESS HARNESS - REAL DATA AUDIT      ');
console.log('====================================================\n');

// 1. Turkish Locale Normalization Stress
console.log('--- 1. Turkish Locale Normalization ---');

assert('Normalization', 'Upper İ to lower i', normalizeString('İSTANBUL'), 'istanbul');
assert('Normalization', 'Upper IŞIK to lower ışık', normalizeString('IŞIK'), 'ışık');
assert('Normalization', 'Lower i remains i', normalizeString('istanbul'), 'istanbul');
assert('Normalization', 'Lower ı remains ı', normalizeString('ışık'), 'ışık');
assert('Normalization', 'Turkish uppercase ŞĞÜÖÇ', normalizeString('ŞERİF Ğ AĞA ÜZÜM ÖRDEK ÇAY'), 'şerif ğ ağa üzüm ördek çay');
assert('Normalization', 'Multiple spaces & trimming', normalizeString('  Merhaba    Dünya   '), 'merhaba dünya');
assert('Normalization', 'Punctuation removal', normalizeString('Merhaba, dünya! Nasıl: "iyi" mı?'), 'merhaba dünya nasıl iyi mı');
assert('Normalization', 'Empty string', normalizeString(''), '');

// ASCII English keyboard vs Turkish dotted I
const englishUpperI = 'ISIK';
const turkishUpperI = 'IŞIK';
console.log(`normalizeString('ISIK') (ASCII I): "${normalizeString(englishUpperI)}"`);
console.log(`normalizeString('IŞIK') (TR I):    "${normalizeString(turkishUpperI)}"`);


// 2. Exercise Answer Matching & Rejection Accuracy
console.log('\n--- 2. Exercise Answer Matching & Rejection Accuracy ---');

// Multiple Choice Index Matching Overlap Bug
const mcEx0: Exercise = {
  id: 'mc_0',
  type: 'multiple_choice',
  prompt: 'Select Option 0',
  options: ['Option A (0)', 'Option B (1)', 'Option C (2)'],
  correctIndex: 0,
  associatedItemId: 'v1'
};

const mcEx1: Exercise = {
  id: 'mc_1',
  type: 'multiple_choice',
  prompt: 'Select Option 1',
  options: ['Option A (0)', 'Option B (1)', 'Option C (2)'],
  correctIndex: 1,
  associatedItemId: 'v2'
};

assert('MC-Ambiguity-Bug', 'Input "1" rejected when correctIndex=0 (disambiguated from 1-based index)', evaluateAnswer(mcEx0, '1').isCorrect, false);
assert('MC-Ambiguity-Bug', 'Input "1" matched as 0-based index 1 when correctIndex=1', evaluateAnswer(mcEx1, '1').isCorrect, true);

// Flashcard Front/Prompt Exploitation Bug
const fcEx: Exercise = {
  id: 'fc_1',
  type: 'flashcard',
  prompt: 'Translate: Araba',
  front: { text: 'Araba' },
  back: { text: 'Car' },
  associatedItemId: 'v4'
};

assert('Flashcard-Exploit', 'User copying prompt is REJECTED', evaluateAnswer(fcEx, 'Translate: Araba').isCorrect, false);
assert('Flashcard-Exploit', 'User repeating front text "Araba" is REJECTED', evaluateAnswer(fcEx, 'Araba').isCorrect, false);

// Rejection Accuracy across all exercise types
assert('Rejection-MC', 'MC wrong option rejected', evaluateAnswer(mcEx0, 'Option B (1)').isCorrect, false);
assert('Rejection-MC', 'MC "wrong" text rejected', evaluateAnswer(mcEx0, 'wrong').isCorrect, false);
assert('Rejection-MC', 'MC empty string rejected', evaluateAnswer(mcEx0, '').isCorrect, false);

assert('Rejection-FITB', 'FITB wrong answer rejected', evaluateAnswer({
  id: 'fitb', type: 'fill_in_the_blank', prompt: '', correctAnswers: ['doktor'], associatedItemId: ''
}, 'mühendis').isCorrect, false);
assert('Rejection-FITB', 'FITB "incorrect" rejected', evaluateAnswer({
  id: 'fitb', type: 'fill_in_the_blank', prompt: '', correctAnswers: ['doktor'], associatedItemId: ''
}, 'incorrect').isCorrect, false);
assert('Rejection-FITB', 'FITB empty string rejected', evaluateAnswer({
  id: 'fitb', type: 'fill_in_the_blank', prompt: '', correctAnswers: ['doktor'], associatedItemId: ''
}, '').isCorrect, false);

assert('Rejection-SO', 'SO wrong word order rejected', evaluateAnswer({
  id: 'so', type: 'sentence_ordering', prompt: '', targetSentence: 'Ben gidiyorum.', associatedItemId: ''
}, 'gidiyorum ben').isCorrect, false);
assert('Rejection-SO', 'SO empty string rejected', evaluateAnswer({
  id: 'so', type: 'sentence_ordering', prompt: '', targetSentence: 'Ben gidiyorum.', associatedItemId: ''
}, '').isCorrect, false);

assert('Rejection-Trans', 'Translation wrong answer rejected', evaluateAnswer({
  id: 'tr', type: 'translation', prompt: '', correctTranslation: 'Merhaba', acceptedAlternativeTranslations: [], associatedItemId: ''
}, 'Güle güle').isCorrect, false);
assert('Rejection-Trans', 'Translation empty string rejected', evaluateAnswer({
  id: 'tr', type: 'translation', prompt: '', correctTranslation: 'Merhaba', acceptedAlternativeTranslations: [], associatedItemId: ''
}, '').isCorrect, false);

assert('Rejection-FC', 'Flashcard wrong input "wrong" rejected', evaluateAnswer(fcEx, 'wrong').isCorrect, false);
assert('Rejection-FC', 'Flashcard wrong input "false" rejected', evaluateAnswer(fcEx, 'false').isCorrect, false);
assert('Rejection-FC', 'Flashcard empty string rejected', evaluateAnswer(fcEx, '').isCorrect, false);


// 3. SRS Boundary Math
console.log('\n--- 3. SRS SM-2 Math Verification ---');

let srsState: any = undefined;
srsState = calculateNextSRSState(srsState, 'item_1', 'A2', 5, '2026-07-21');
assert('SRS-Math', 'Step 1 (q=5): rep=1, int=1, EF=2.6', { rep: srsState.repetition, int: srsState.interval, ef: srsState.easinessFactor }, { rep: 1, int: 1, ef: 2.6 });

srsState = calculateNextSRSState(srsState, 'item_1', 'A2', 4, '2026-07-22');
assert('SRS-Math', 'Step 2 (q=4): rep=2, int=6, EF=2.6', { rep: srsState.repetition, int: srsState.interval, ef: srsState.easinessFactor }, { rep: 2, int: 6, ef: 2.6 });

srsState = calculateNextSRSState(srsState, 'item_1', 'A2', 3, '2026-07-28');
assert('SRS-Math', 'Step 3 (q=3): rep=3, int=15, EF=2.46', { rep: srsState.repetition, int: srsState.interval, ef: srsState.easinessFactor }, { rep: 3, int: 15, ef: 2.46 });

srsState = calculateNextSRSState(srsState, 'item_1', 'A2', 2, '2026-08-12');
assert('SRS-Math', 'Step 4 (q=2 fail): rep=0, int=1, EF=2.14', { rep: srsState.repetition, int: srsState.interval, ef: srsState.easinessFactor }, { rep: 0, int: 1, ef: 2.14 });

srsState = calculateNextSRSState(srsState, 'item_1', 'A2', 0, '2026-08-13');
assert('SRS-Math', 'Step 5 (q=0 fail): rep=0, int=1, EF=1.34', { rep: srsState.repetition, int: srsState.interval, ef: srsState.easinessFactor }, { rep: 0, int: 1, ef: 1.34 });

srsState = calculateNextSRSState(srsState, 'item_1', 'A2', 0, '2026-08-14');
assert('SRS-Math', 'Step 6 (q=0 floor): rep=0, int=1, EF=1.3', { rep: srsState.repetition, int: srsState.interval, ef: srsState.easinessFactor }, { rep: 0, int: 1, ef: 1.3 });


// 4. Scheduler Promotion Mastery Threshold Audit
console.log('\n--- 4. Scheduler Promotion Mastery Threshold Audit ---');

const a2Lessons = getLessonsByLevel('A2');
const realA2ItemIds: string[] = [];
a2Lessons.forEach(l => {
  l.vocabulary.forEach(v => realA2ItemIds.push(v.id));
  l.grammar.forEach(g => realA2ItemIds.push(g.id));
});

console.log(`Total real A2 curriculum items: ${realA2ItemIds.length}`);

// Test with 3 REAL A2 items in masteredItemIds:
const mastered3RealItems = realA2ItemIds.slice(0, 3);
const progressWith3RealItems = {
  currentLevel: 'A2',
  completedLessonIds: [],
  totalSessionsCompleted: 1,
  itemProgressMap: {
    [mastered3RealItems[0]]: { repetition: 2, interval: 6, history: [{ rating: 5 }] },
    [mastered3RealItems[1]]: { repetition: 2, interval: 6, history: [{ rating: 5 }] },
    [mastered3RealItems[2]]: { repetition: 2, interval: 6, history: [{ rating: 5 }] }
  },
  masteredItemIds: mastered3RealItems
};

const promotedLevelWith3Real = evaluateLevelProgression(progressWith3RealItems);
console.log(`[REAL TEST] User mastered 3 real A2 items out of ${realA2ItemIds.length} total A2 items (${(3 / realA2ItemIds.length * 100).toFixed(2)}%).`);
console.log(`[REAL TEST] Resulting level: ${promotedLevelWith3Real}`);

assert('Scheduler-Premature-Promotion-Vulnerability', 'Mastering only 3 out of 617 items keeps user at A2 (no premature promotion)', promotedLevelWith3Real, 'A2');

console.log('\n====================================================');
const passedCount = results.filter(r => r.passed).length;
const failedCount = results.filter(r => !r.passed).length;
console.log(`FINAL SUMMARY: Total: ${results.length} | Passed: ${passedCount} | Failed: ${failedCount}`);
console.log('====================================================\n');
