/**
 * Challenger #2 Empirical Stress Harness
 * Multi-Day SRS Scheduling & LocalStorage Corruption Recovery
 */

import {
  calculateNextSRSState,
  getDueItems
} from '../src/engine/srs.js';

import {
  loadUserProgress,
  saveUserProgress,
  getInitialUserProgress,
  USER_PROGRESS_STORAGE_KEY,
  ACTIVE_SESSION_STORAGE_KEY
} from '../src/engine/progress.js';

import {
  calculateNextSession
} from '../src/engine/scheduler.js';

import {
  getCurrentDailySession,
  resetActiveSession
} from '../src/engine/ui.js';

// Mock localStorage for Node environment if missing or incomplete
const store = new Map<string, string>();
const mockLocalStorage = {
  getItem: (key: string) => store.get(key) || null,
  setItem: (key: string, val: string) => store.set(key, val),
  removeItem: (key: string) => store.delete(key),
  clear: () => store.clear()
};

Object.defineProperty(globalThis, 'localStorage', {
  value: mockLocalStorage,
  writable: true
});

console.log('=== STARTING CHALLENGER #2 EMPIRICAL STRESS TESTS ===\n');

// ----------------------------------------------------
// SECTION 1: SRS Engine Scheduling across Item Types
// ----------------------------------------------------
console.log('--- SECTION 1: Multi-day SRS Engine Scheduling ---');

const itemsToTest = [
  { id: 'agglut-a2-gelmedim', type: 'Agglutination', level: 'A2' },
  { id: 'immersion-a2-dialogue-1', type: 'Immersion', level: 'A2' },
  { id: 'cafe-istanbul-a2', type: 'AI Dialogue', level: 'A2' },
  { id: 'gram-a2-past-di', type: 'Grammar', level: 'A2' },
  { id: 'vocab-a2-0001', type: 'Vocab', level: 'A2' }
];

const dates = ['2026-07-01', '2026-07-02', '2026-07-08', '2026-07-24', '2026-09-01'];

itemsToTest.forEach(item => {
  let state: any = undefined;
  console.log(`\nTesting Item: ${item.id} (${item.type})`);
  
  dates.forEach((dateStr, idx) => {
    const rating = (idx === 3) ? 1 : 5; // Rating 1 (failed) on review #4
    state = calculateNextSRSState(state, item.id, item.level as any, rating as any, dateStr);
    console.log(`  Review #${idx + 1} (${dateStr}, rating ${rating}): rep=${state.repetition}, interval=${state.interval}d, EF=${state.easeFactor}, nextReview=${state.nextReviewDate}`);
  });
});

// Test 1.2: Same-day Intra-session Review Capping
console.log('\n--- SECTION 1.2: Same-Day Intra-Session Review Capping ---');
let sameDayState: any = undefined;
const sameDay = '2026-07-10';
[5, 5, 5, 4, 5].forEach((rating, idx) => {
  sameDayState = calculateNextSRSState(sameDayState, 'immersion-b1-story-1', 'B1', rating as any, sameDay);
  console.log(`  Same-day Review #${idx + 1} (rating ${rating}): rep=${sameDayState.repetition}, interval=${sameDayState.interval}d, EF=${sameDayState.easeFactor}, nextReview=${sameDayState.nextReviewDate}`);
});

// Test 1.3: 365-Day Cap & Ease Factor Floor (1.3)
console.log('\n--- SECTION 1.3: 365-Day Cap & Ease Factor Floor (1.3) ---');
let capState: any = undefined;
let currentDate = '2026-01-01';
for (let i = 0; i < 15; i++) {
  capState = calculateNextSRSState(capState, 'agglut-c2-kitaplarimizdan', 'C2', 5, currentDate);
  currentDate = capState.nextReviewDate;
}
console.log(`  After 15 perfect consecutive reviews: rep=${capState.repetition}, interval=${capState.interval}d (cap 365), EF=${capState.easeFactor}`);

let floorState: any = undefined;
for (let i = 0; i < 20; i++) {
  floorState = calculateNextSRSState(floorState, 'cafe-istanbul-a2', 'A2', 0, `2026-07-${(i % 28) + 1}`);
}
console.log(`  After 20 consecutive failures (rating 0): rep=${floorState.repetition}, interval=${floorState.interval}d, EF=${floorState.easeFactor} (floor 1.3)`);

// Test 1.4: Due Items & Session Resolution
console.log('\n--- SECTION 1.4: Due Items Resolution in Daily Scheduler ---');
let progress = getInitialUserProgress();
progress.itemProgressMap['gram-a2-past-di'] = calculateNextSRSState(undefined, 'gram-a2-past-di', 'A2', 5, '2026-07-01');
progress.itemProgressMap['immersion-a2-dialogue-1'] = calculateNextSRSState(undefined, 'immersion-a2-dialogue-1', 'A2', 5, '2026-07-01');
progress.itemProgressMap['cafe-istanbul-a2'] = calculateNextSRSState(undefined, 'cafe-istanbul-a2', 'A2', 5, '2026-07-01');
progress.itemProgressMap['agglut-a2-gelmedim'] = calculateNextSRSState(undefined, 'agglut-a2-gelmedim', 'A2', 5, '2026-07-01');

const dueItems = getDueItems(progress, '2026-07-10');
console.log(`  Due items count on 2026-07-10: ${dueItems.length}`);
console.log(`  Due item IDs: ${dueItems.map(i => i.itemId).join(', ')}`);

const session = calculateNextSession(progress, '2026-07-10');
console.log(`  Generated DailySession reviewItemIds count: ${session.reviewItemIds.length}`);
console.log(`  Generated DailySession exercises count: ${session.exercises.length}`);

// ----------------------------------------------------
// SECTION 2: LocalStorage Corruption Recovery & Init
// ----------------------------------------------------
console.log('\n--- SECTION 2: LocalStorage Corruption Recovery & Empty State ---');

// Test 2.1: Empty State Initialization
localStorage.clear();
const emptyProgress = loadUserProgress();
console.log('  Empty Storage Load Level:', emptyProgress.currentLevel);
console.log('  Empty Storage Streak:', emptyProgress.streakCount);
console.log('  Empty Storage Items Count:', Object.keys(emptyProgress.itemProgressMap).length);

// Test 2.2: Malformed JSON String in USER_PROGRESS_STORAGE_KEY
localStorage.setItem(USER_PROGRESS_STORAGE_KEY, '{invalid_json_str: true,');
const corruptedProgress = loadUserProgress();
console.log('  Corrupt JSON Recovery Level:', corruptedProgress.currentLevel);
console.log('  Corrupt JSON Recovery Map size:', Object.keys(corruptedProgress.itemProgressMap).length);

// Test 2.3: Type Mismatch & Out-of-Bounds Fields
const dirtyState = {
  currentLevel: 'INVALID_LEVEL_Z9',
  streakCount: -55,
  streakDays: 'one hundred',
  totalSessionsCompleted: 'invalid_num',
  completedLessonIds: [123, null, 'lesson-a2-01', {}],
  itemProgressMap: {
    'item-1': {
      itemId: 'item-1',
      level: 'B1',
      repetitionCount: 'ten',
      easeFactor: NaN,
      intervalDays: -99,
      history: 'not_an_array'
    },
    'item-corrupt': null,
    'item-2': 'corrupt_string_val'
  }
};
localStorage.setItem(USER_PROGRESS_STORAGE_KEY, JSON.stringify(dirtyState));
const sanitized = loadUserProgress();
console.log('  Sanitized currentLevel (from INVALID_LEVEL_Z9):', sanitized.currentLevel);
console.log('  Sanitized streakCount (from -55):', sanitized.streakCount);
console.log('  Sanitized completedLessonIds:', sanitized.completedLessonIds);
console.log('  Sanitized totalSessionsCompleted:', sanitized.totalSessionsCompleted);
console.log('  Sanitized item-1 easeFactor (from NaN):', sanitized.itemProgressMap['item-1'].easeFactor);
console.log('  Sanitized item-1 intervalDays (from -99):', sanitized.itemProgressMap['item-1'].intervalDays);
console.log('  Sanitized item-1 history:', sanitized.itemProgressMap['item-1'].history);
console.log('  Sanitized Map valid keys count:', Object.keys(sanitized.itemProgressMap).length);

// Test 2.4: Active Session Storage Recovery
resetActiveSession();
localStorage.setItem(ACTIVE_SESSION_STORAGE_KEY, '{{corrupt_session_json');
const activeSession = getCurrentDailySession('2026-07-21');
console.log('  Corrupt Active Session Recovery ID:', activeSession.sessionId);
console.log('  Active Session Exercises Count:', activeSession.exercises.length);

// Test 2.5: Quota Exceeded Exception in saveUserProgress
const origSetItem = localStorage.setItem;
localStorage.setItem = () => {
  throw new Error('QuotaExceededError: DOMException 22');
};
let saveError = null;
try {
  saveUserProgress(sanitized);
} catch (e: any) {
  saveError = e;
}
localStorage.setItem = origSetItem;
console.log('  QuotaExceededError handled gracefully without crash:', saveError === null);

console.log('\n=== EMPIRICAL STRESS TESTS COMPLETED SUCCESSFULLY ===');
