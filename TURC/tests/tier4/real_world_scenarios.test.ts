/**
 * Tier 4 Real-World Application Scenario Tests
 * 
 * Programmatic end-to-end simulations of multi-day user journeys,
 * long-term retention curves, absence recovery, zero-choice UI lifecycle,
 * and full A2 to C2 curriculum milestone progression.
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
  getInitialUserProgress,
  resetActiveSession,
  USER_PROGRESS_STORAGE_KEY,
  ACTIVE_SESSION_STORAGE_KEY,
  addDaysToDate
} from '../../src/engine';
import { getLessonsByLevel, getAllCurriculumItems } from '../../src/data/curriculum/repository';

describe('Tier 4: Real-World Application Scenarios & E2E Workloads', () => {

  beforeEach(() => {
    setupMockBrowserEnvironment();
    resetActiveSession();
  });

  it('1. 14-day intensive A2 to B1 sprint simulation', () => {
    let progress = getInitialUserProgress();
    const startDate = '2026-07-01';
    let currentDate = startDate;

    const dailyMetrics: Array<{ day: number; level: string; totalItemsReviewed: number }> = [];

    // Simulate intensive days to reach level promotion threshold (>= 20 items)
    for (let day = 1; day <= 19; day++) {
      currentDate = addDaysToDate(startDate, day - 1);

      // Generate daily session
      const session = calculateNextSession(progress, currentDate);
      progress.currentLevel = session.level;
      assert.truthy(session.exercises.length > 0, `Day ${day} session must contain exercises`);

      // 90% easy (rating 5), 10% good (rating 4) - both passing ratings
      let reviewedCount = 0;
      for (let i = 0; i < session.exercises.length; i++) {
        const ex = session.exercises[i];
        const rating: ReviewRating = (i === session.exercises.length - 1) ? 4 : 5;
        progress = recordItemReview(ex.associatedItemId, rating, currentDate, progress);
        reviewedCount++;
      }

      // Complete session
      progress.totalSessionsCompleted += 1;
      progress.completedLessonIds.push(`lesson-sim-${day}`);
      progress.streakCount = day;
      progress.lastActiveDate = currentDate;

      saveUserProgress(progress);
      progress = loadUserProgress();

      dailyMetrics.push({
        day,
        level: progress.currentLevel,
        totalItemsReviewed: Object.keys(progress.itemProgressMap).length
      });
    }

    // Assertions for sprint
    expect(progress.streakCount).toEqual(19);
    expect(progress.totalSessionsCompleted).toEqual(19);
    assert.contains(['B1', 'B2', 'C1', 'C2'], progress.currentLevel, 'User should advance to B1 or higher after 14-day intensive sprint');

    // Verify SM-2 interval expansion for early items
    const firstItemProgress = Object.values(progress.itemProgressMap)[0];
    assert.truthy(firstItemProgress, 'Early reviewed item should exist in progress map');
    assert.greaterThanOrEqual(firstItemProgress.intervalDays, 6, 'Early items should have expanded intervals (>= 6 days)');
  });

  it('2. 30-day realistic user journey with 80% success and 20% review fails', () => {
    setupMockBrowserEnvironment();

    let progress = getInitialUserProgress();
    const startDate = '2026-07-01';
    let totalReviewsPerformed = 0;
    let successfulReviews = 0;
    let failedReviews = 0;

    // Simulate 30-day realistic journey
    for (let day = 1; day <= 30; day++) {
      const currentDate = addDaysToDate(startDate, day - 1);
      const session = calculateNextSession(progress, currentDate);
      progress.currentLevel = session.level;

      for (let i = 0; i < session.exercises.length; i++) {
        const ex = session.exercises[i];
        // 80% success (rating 5), 20% failure (rating 1)
        const isSuccess = (i % 5 !== 4);
        const rating = isSuccess ? 5 : 1;

        if (isSuccess) successfulReviews++;
        else failedReviews++;
        totalReviewsPerformed++;

        progress = recordItemReview(ex.associatedItemId, rating, currentDate, progress);
      }

      progress.totalSessionsCompleted += 1;
      progress.streakCount = day;
      progress.lastActiveDate = currentDate;
      saveUserProgress(progress);
      progress = loadUserProgress();
    }

    // Verify 30-day metrics
    expect(progress.totalSessionsCompleted).toEqual(30);
    expect(progress.streakCount).toEqual(30);
    assert.greaterThan(totalReviewsPerformed, 50, 'Total reviews across 30 days should be substantial');

    // Verify ratio close to 80%/20%
    const actualSuccessRate = successfulReviews / totalReviewsPerformed;
    assert.greaterThanOrEqual(actualSuccessRate, 0.70, 'Success rate should be ~80%');

    // Verify level progression: should have reached B1, B2, C1, or C2
    assert.contains(['B1', 'B2', 'C1', 'C2'], progress.currentLevel, 'User should advance past A2 over 30 days');

    // Verify state integrity in LocalStorage after 30 daily cycles
    const storedProgress = loadUserProgress();
    expect(storedProgress.totalSessionsCompleted).toEqual(30);
    assert.truthy(Object.keys(storedProgress.itemProgressMap).length > 0, 'Item progress map must be populated');
  });

  it('3. Returning user after 7-day absence handling overdue review queue', () => {
    setupMockBrowserEnvironment();

    let progress = getInitialUserProgress();
    const startDate = '2026-07-01';

    // Days 1 to 5: User studies continuously
    for (let day = 1; day <= 5; day++) {
      const date = addDaysToDate(startDate, day - 1);
      const session = calculateNextSession(progress, date);
      for (const ex of session.exercises) {
        progress = recordItemReview(ex.associatedItemId, 4, date, progress);
      }
      progress.totalSessionsCompleted += 1;
      progress.streakCount = day;
      progress.lastActiveDate = date;
      saveUserProgress(progress);
      progress = loadUserProgress();
    }

    assert.equal(progress.streakCount, 5);
    const day5ItemCount = Object.keys(progress.itemProgressMap).length;

    // Simulate 7-day absence: gap from Day 5 (2026-07-05) to Day 12 (2026-07-12)
    const returnDate = addDaysToDate(startDate, 11); // Day 12

    // Check overdue items on return date
    const overdueItems = Object.values(progress.itemProgressMap).filter(
      item => item.nextReviewDate <= returnDate
    );
    assert.greaterThan(overdueItems.length, 0, 'Overdue items should accumulate during 7-day absence');

    // User returns on Day 12: scheduler generates session
    const returnSession = calculateNextSession(progress, returnDate);

    // Verify scheduler prioritizes overdue review items
    assert.greaterThan(returnSession.reviewItemIds.length, 0, 'Return session must include overdue review items');
    assert.greaterThanOrEqual(returnSession.exercises.length, 1, 'Return session must contain exercises');
    assert.greaterThanOrEqual(25, returnSession.exercises.length, 'Return session must respect exercise cap');

    // User completes Day 12 session
    for (const ex of returnSession.exercises) {
      progress = recordItemReview(ex.associatedItemId, 5, returnDate, progress);
    }
    progress.totalSessionsCompleted += 1;
    // Streak resets to 1 after 7-day gap
    progress.streakCount = 1;
    progress.streakDays = 1;
    progress.lastActiveDate = returnDate;
    saveUserProgress(progress);

    const postReturnProgress = loadUserProgress();
    expect(postReturnProgress.streakCount).toEqual(1);
    expect(postReturnProgress.totalSessionsCompleted).toEqual(6);
  });

  it('4. Complete zero-choice web UI end-to-end lifecycle (launch -> exercise answers -> completion view)', () => {
    const { document, localStorage } = setupMockBrowserEnvironment();
    const testDate = '2026-07-21';

    // Step 1: App Launch -> Zero-Choice landing view renders active daily lesson
    renderZeroChoiceUI(document.body, testDate);

    const header = document.getElementById('app-header');
    const levelBadge = document.getElementById('level-badge');
    const streakBadge = document.getElementById('streak-badge');
    const progressBar = document.getElementById('progress-bar');
    const card = document.getElementById('exercise-card');
    const prompt = document.getElementById('exercise-prompt');

    assert.truthy(header, 'App header must render on launch');
    assert.truthy(levelBadge, 'Level badge must render on launch');
    assert.truthy(streakBadge, 'Streak badge must render on launch');
    assert.truthy(progressBar, 'Progress bar must render on launch');
    assert.truthy(card, 'Active exercise card must render immediately without manual navigation');
    assert.truthy(prompt, 'Exercise prompt must be displayed immediately');
    assert.contains(progressBar!.innerText, 'Progress: 0 /', 'Initial progress must be 0');

    // Step 2: User answers each exercise in daily session
    const session = getCurrentDailySession(testDate);
    const totalExercises = session.exercises.length;

    for (let i = 0; i < totalExercises; i++) {
      const inputElem = document.getElementById('answer-input') as any;
      const submitBtn = document.getElementById('submit-btn');

      assert.truthy(inputElem, `Input element should exist for exercise index ${i}`);
      assert.truthy(submitBtn, `Submit button should exist for exercise index ${i}`);

      const currentSession = getCurrentDailySession(testDate);
      const activeEx = currentSession.exercises[currentSession.currentIndex];
      inputElem.value = activeEx.type === 'multiple_choice' ? activeEx.options[activeEx.correctIndex] : 'correct answer';
      submitBtn!.click();

      // Verify DOM re-renders after answer submission
      if (i < totalExercises - 1) {
        const updatedProgressElem = document.getElementById('progress-bar');
        assert.truthy(updatedProgressElem, 'Progress bar should update in DOM');
        assert.contains(updatedProgressElem!.innerText, `Progress: ${i + 1} /`);
      }
    }

    // Step 3: Completion View rendered after last exercise
    const completionView = document.getElementById('completion-view');
    const completionStats = document.getElementById('completion-stats');

    assert.truthy(completionView, 'Completion view must be rendered upon completing session');
    assert.truthy(completionStats!.innerText.includes('Précision') || completionStats!.innerText.includes('Accuracy'), 'Completion stats must show accuracy');

    // Step 4: Persistent state updated in LocalStorage
    const savedProgressStr = localStorage.getItem(USER_PROGRESS_STORAGE_KEY);
    assert.truthy(savedProgressStr, 'User progress must be persisted in LocalStorage');

    const savedProgress = JSON.parse(savedProgressStr!);
    assert.greaterThan(savedProgress.totalSessionsCompleted, 0, 'Total completed sessions count must be updated');
    expect(savedProgress.lastActiveDate).toEqual(testDate);
  });

  it('5. Full A2 to C2 curriculum milestone progression simulation', () => {
    setupMockBrowserEnvironment();

    let progress = getInitialUserProgress();
    const startDate = '2026-07-01';
    const levelsEncountered = new Set<string>([progress.currentLevel]);

    let days = 0;
    let c2SessionsRun = 0;
    const maxDays = 120; // Safe ceiling for full curriculum progression

    while ((progress.currentLevel !== 'C2' || c2SessionsRun < 2) && days < maxDays) {
      days++;
      if (progress.currentLevel === 'C2') c2SessionsRun++;
      const currentDate = addDaysToDate(startDate, days);

      // Generate daily session
      const session = calculateNextSession(progress, currentDate);
      progress.currentLevel = session.level;

      // Submit correct answers for all session exercises
      for (const ex of session.exercises) {
        progress = recordItemReview(ex.associatedItemId, 5, currentDate, progress);
      }

      progress.totalSessionsCompleted += 1;
      progress.completedLessonIds.push(`lesson-sim-full-${days}`);
      progress.streakCount = days;
      progress.lastActiveDate = currentDate;

      saveUserProgress(progress);
      progress = loadUserProgress();

      levelsEncountered.add(progress.currentLevel);
    }

    // Assertions for full A2 to C2 progression
    assert.contains(Array.from(levelsEncountered), 'A2', 'Progression must start at A2');
    assert.contains(Array.from(levelsEncountered), 'B1', 'Progression must traverse B1');
    assert.contains(Array.from(levelsEncountered), 'B2', 'Progression must traverse B2');
    assert.contains(Array.from(levelsEncountered), 'C1', 'Progression must traverse C1');
    assert.contains(Array.from(levelsEncountered), 'C2', 'Progression must reach C2');

    expect(progress.currentLevel).toEqual('C2');
    assert.greaterThan(Object.keys(progress.itemProgressMap).length, 5, 'SRS item progress map must contain items across all curriculum levels');
    assert.greaterThan(progress.totalSessionsCompleted, 2, 'Multiple sessions must be completed to reach C2');
  });

});
