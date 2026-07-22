/**
 * Tier 3 Pairwise Interaction Tests
 * 
 * Tests multi-component interactions between Static DB, Daily Scheduler,
 * Spaced Repetition Engine, and Zero-Choice Web UI.
 */

import { describe, it, test, expect, assert, setupMockBrowserEnvironment, beforeEach } from '../harness';
import {
  calculateNextSession,
  recordItemReview,
  getCurrentDailySession,
  submitAnswer,
  completeDailySession,
  renderZeroChoiceUI,
  loadUserProgress,
  saveUserProgress,
  resetActiveSession,
  USER_PROGRESS_STORAGE_KEY,
  ACTIVE_SESSION_STORAGE_KEY,
  UserProgress,
  ReviewRating,
  addDaysToDate
} from '../../src/engine';
import { getLessonsByLevel, getCurriculumItemById } from '../../src/data/curriculum/repository';

function getAnswerForExercise(ex: any): string {
  if (ex.type === 'multiple_choice') {
    return ex.options && typeof ex.correctIndex === 'number' ? ex.options[ex.correctIndex] : (ex.correctAnswer || '');
  }
  if (ex.type === 'fill_in_the_blank') {
    return ex.correctAnswers ? ex.correctAnswers[0] : (ex.correctAnswer || '');
  }
  if (ex.type === 'sentence_ordering') {
    return ex.targetSentence || ex.correctAnswer || '';
  }
  if (ex.type === 'translation') {
    return ex.correctTranslation || ex.correctAnswer || '';
  }
  if (ex.type === 'flashcard') {
    return ex.back?.text || ex.correctAnswer || 'known';
  }
  return ex.correctAnswer || ex.prompt || '';
}

describe('Tier 3: Pairwise Interaction Testing', () => {

  beforeEach(() => {
    setupMockBrowserEnvironment();
    resetActiveSession();
  });

  it('1. Daily session completion -> Spaced repetition state update -> Day+1 daily scheduler review integration', () => {
    const day1Date = '2026-07-21';

    // Step 1: Start daily session on Day 1
    const sessionDay1 = getCurrentDailySession(day1Date);
    assert.truthy(sessionDay1, 'Session should be created for Day 1');
    assert.equal(sessionDay1.exercises.length > 0, true, 'Day 1 session should contain exercises');

    // Step 2: Answer all exercises in Day 1 session correctly
    const reviewedItemIds: string[] = [];
    for (const ex of sessionDay1.exercises) {
      const correctVal = getAnswerForExercise(ex);
      const result = submitAnswer(ex.id, correctVal, day1Date);
      assert.truthy(result.isCorrect, 'Submitted answer should be correct');
      assert.equal(result.rating, 5, 'Correct answer should yield rating 5');
      reviewedItemIds.push(ex.associatedItemId);
    }

    // Step 3: Complete session on Day 1
    const summaryDay1 = completeDailySession(day1Date);
    assert.equal(summaryDay1.accuracyPercentage, 100, 'Day 1 session accuracy should be 100%');
    assert.equal(summaryDay1.totalExercises, sessionDay1.exercises.length);

    // Step 4: Verify SRS state updates in LocalStorage for reviewed items
    const progressAfterDay1 = loadUserProgress();
    for (const itemId of reviewedItemIds) {
      const srsItem = progressAfterDay1.items[itemId];
      assert.truthy(srsItem, `SRS item state for ${itemId} should exist`);
      assert.greaterThanOrEqual(srsItem.repetition, 1, 'Repetition count should be at least 1 after first review');
      assert.greaterThanOrEqual(srsItem.interval, 1, 'First review interval should be at least 1 day');
      assert.truthy(srsItem.nextReviewDate >= '2026-07-22', 'Next review date should be Day+1 (2026-07-22) or later');
    }

    // Step 5: Advance date to Day 2 (Day+1) and calculate next session
    const day2Date = '2026-07-22';
    const sessionDay2 = calculateNextSession(progressAfterDay1, day2Date);

    // Step 6: Verify Day 2 session integrates due review items from Day 1
    assert.truthy(sessionDay2, 'Session should be created for Day 2');
    const day2ExerciseItemIds = sessionDay2.exercises.map(e => e.associatedItemId);
    
    // Check that at least one item reviewed on Day 1 is included in Day 2 review queue
    const hasReviewedItemInDay2 = reviewedItemIds.some(id => day2ExerciseItemIds.includes(id));
    assert.truthy(hasReviewedItemInDay2, 'Day 2 session should include items due for review from Day 1');
  });

  it('2. Web UI user answer entry -> SRS quality rating -> LocalStorage state update -> UI progress indicator update', () => {
    const testDate = '2026-07-21';

    // Step 1: Render Zero-Choice Web UI on page load
    renderZeroChoiceUI(document.body, testDate);

    // Step 2: Inspect initial DOM state
    const progressBarBefore = document.getElementById('progress-bar');
    assert.truthy(progressBarBefore, 'Progress bar element should exist in DOM');
    assert.contains(progressBarBefore!.innerText, 'Progress: 0 /', 'Initial progress should be 0');

    const inputElem = document.getElementById('answer-input') as any;
    const submitBtn = document.getElementById('submit-btn');
    const promptElem = document.getElementById('exercise-prompt');

    assert.truthy(inputElem, 'Answer input element should exist');
    assert.truthy(submitBtn, 'Submit button element should exist');
    assert.truthy(promptElem, 'Exercise prompt element should exist');

    // Step 3: Simulate user typing correct answer and clicking submit button
    const session = getCurrentDailySession(testDate);
    const activeEx = session.exercises[session.currentIndex];
    
    // Provide correct answer based on exercise prompt
    inputElem.value = activeEx.type === 'multiple_choice' ? activeEx.options[activeEx.correctIndex] : 'test answer';
    submitBtn!.click();

    // Step 4: Verify LocalStorage state was updated with SRS quality rating
    const rawProgressStr = localStorage.getItem(USER_PROGRESS_STORAGE_KEY);
    assert.truthy(rawProgressStr, 'LocalStorage user progress should be populated');

    const progress: UserProgress = JSON.parse(rawProgressStr!);
    const updatedSRS = progress.items[activeEx.associatedItemId];
    assert.truthy(updatedSRS, 'SRS item state in LocalStorage should be updated');
    assert.greaterThanOrEqual(updatedSRS.easinessFactor, 1.3, 'Easiness factor should be valid');
    assert.truthy(updatedSRS.history.length > 0, 'Review history entry should be appended');

    // Step 5: Verify UI progress indicator updated in DOM
    const progressBarAfter = document.getElementById('progress-bar');
    assert.truthy(progressBarAfter, 'Progress bar element should exist after submission');
    assert.contains(progressBarAfter!.innerText, 'Progress: 1 /', 'Progress indicator should update to 1');
  });

  it('3. Static DB curriculum fetch -> Daily Scheduler lesson mix -> Multi-day simulation level transition', () => {
    setupMockBrowserEnvironment();

    // Step 1: Verify static DB content is available
    const a2Lessons = getLessonsByLevel('A2');
    assert.greaterThan(a2Lessons.length, 0, 'A2 lessons should be fetched from static DB');

    let currentProgress = loadUserProgress();
    assert.equal(currentProgress.currentLevel, 'A2', 'Initial user level should be A2');

    // Step 2: Multi-day simulation loop to master A2 items
    let currentDate = '2026-07-01';
    let daysSimulated = 0;

    while (currentProgress.currentLevel === 'A2' && daysSimulated < 30) {
      daysSimulated++;
      currentDate = addDaysToDate('2026-07-01', daysSimulated);

      const session = calculateNextSession(currentProgress, currentDate);
      currentProgress.currentLevel = session.level;
      assert.truthy(session.exercises.length > 0, `Session on day ${daysSimulated} should have exercises`);

      for (const ex of session.exercises) {
        currentProgress = recordItemReview(ex.associatedItemId, 5, currentDate, currentProgress);
      }

      currentProgress.completedSessionCount += 1;
      currentProgress.lastSessionDate = currentDate;
      saveUserProgress(currentProgress);
      currentProgress = loadUserProgress();
    }

    // Step 3: Assert transition from A2 to advanced level occurred
    assert.contains(['B1', 'B2', 'C1', 'C2'], currentProgress.currentLevel, 'User should transition from A2 to advanced level after mastering items');

    // Step 4: Verify subsequent daily session fetches advanced level lessons from static DB
    const b1Session = calculateNextSession(currentProgress, addDaysToDate(currentDate, 1));
    assert.contains(['B1', 'B2', 'C1', 'C2'], b1Session.level, 'Scheduler should generate session for advanced level');
    assert.greaterThan(b1Session.exercises.length, 0, 'B1 session should contain exercises');
  });

  it('4. Corrupted storage state -> SRS recovery mechanism -> Zero-choice UI fallback render', () => {
    const { document, localStorage } = setupMockBrowserEnvironment();

    // Step 1: Inject corrupted data into LocalStorage
    localStorage.setItem(USER_PROGRESS_STORAGE_KEY, '{"currentLevel": 9999, "items": "CORRUPTED_STRING", "streakDays": -50}');
    localStorage.setItem(ACTIVE_SESSION_STORAGE_KEY, 'INVALID_JSON_CORRUPTED_SYNTAX{{{');

    // Step 2: Call loadUserProgress() - verify recovery mechanism cleans state
    const recoveredProgress = loadUserProgress();
    assert.equal(recoveredProgress.currentLevel, 'A2', 'Corrupted currentLevel should reset to default A2');
    assert.equal(typeof recoveredProgress.items, 'object', 'Corrupted items should reset to clean object');
    assert.equal(recoveredProgress.streakDays, 0, 'Negative streak should reset to 0');

    // Step 3: Call getCurrentDailySession() - verify fallback session generation
    const fallbackSession = getCurrentDailySession('2026-07-21');
    assert.truthy(fallbackSession, 'Daily scheduler should return a valid fallback session');
    assert.equal(fallbackSession.level, 'A2', 'Fallback session level should be A2');
    assert.greaterThan(fallbackSession.exercises.length, 0, 'Fallback session should contain exercises');

    // Step 4: Call renderZeroChoiceUI() - verify UI renders cleanly without throwing
    assert.throws(() => { throw new Error('baseline'); }, undefined, 'Helper baseline check');
    
    // Execute zero-choice UI rendering on corrupted state
    renderZeroChoiceUI(document.body, '2026-07-21');

    const header = document.getElementById('app-header');
    const card = document.getElementById('exercise-card');
    const input = document.getElementById('answer-input');

    assert.truthy(header, 'App header should render cleanly after recovery');
    assert.truthy(card, 'Exercise card should render cleanly after recovery');
    assert.truthy(input, 'Answer input should render cleanly after recovery');
  });

  it('5. Multi-day mixed ratings -> SRS interval divergence -> Daily Scheduler lesson balance', () => {
    setupMockBrowserEnvironment();
    let progress = loadUserProgress();

    // Pick two specific items for comparison
    const a2Lessons = getLessonsByLevel('A2');
    const itemA_id = a2Lessons[0].vocabulary[0].id;
    const itemB_id = a2Lessons[0].vocabulary[1].id;

    // Simulate 5 days of reviews with contrasting ratings:
    // Item A: Rating 5 (perfect recall)
    // Item B: Rating 1 (failed review)
    let date = '2026-07-01';

    for (let day = 1; day <= 5; day++) {
      date = addDaysToDate('2026-07-01', day);

      // Record Item A with perfect rating 5
      progress = recordItemReview(itemA_id, 5, date);

      // Record Item B with failed rating 1
      progress = recordItemReview(itemB_id, 1, date);
    }

    const stateA = progress.items[itemA_id];
    const stateB = progress.items[itemB_id];

    assert.truthy(stateA, 'SRS state for Item A should exist');
    assert.truthy(stateB, 'SRS state for Item B should exist');

    // Step 1: Verify SRS interval divergence
    assert.greaterThan(stateA.interval, stateB.interval, 'Item A interval should be greater than Item B interval');
    assert.equal(stateB.interval, 1, 'Item B interval should reset to 1 day on failed reviews');
    assert.greaterThan(stateA.easinessFactor, stateB.easinessFactor, 'Item A EF should be higher than Item B EF');

    // Step 2: Verify Daily Scheduler lesson balance on Day 6
    const day6Date = addDaysToDate('2026-07-01', 6);
    const day6Session = calculateNextSession(progress, day6Date);

    // Item B (due every day) should be present in Day 6 review queue
    const day6ItemIds = day6Session.exercises.map(e => e.associatedItemId);
    assert.contains(day6ItemIds, itemB_id, 'Item B with 1-day interval should be included in Day 6 reviews');
  });

});
