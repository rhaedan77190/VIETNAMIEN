/**
 * Tier 2 Test Suite: F5 Multi-Day Simulation Boundary Value Analysis
 * 
 * Tests boundary conditions for multi-day programmatic simulation:
 * 1. Initial 0-day streak boundary state initialization
 * 2. 365-day maximum streak progression simulation
 * 3. Sudden gap in user activity (e.g. 7 days absent streak reset boundary)
 * 4. Instant level jump boundary from A2 to B1
 * 5. Full progress reset simulation and state recovery
 * 6. Leap year multi-day progression boundary tracking (Feb 28 -> Feb 29 -> Mar 1)
 */

import { describe, it, expect, assert, beforeEach, setupMockBrowserEnvironment } from '../harness';
import {
  getCurrentDailySession,
  submitAnswer,
  completeDailySession,
} from '../../src/engine/ui';
import {
  loadUserProgress,
  saveUserProgress,
  clearUserProgress,
  getInitialUserProgress,
  ACTIVE_SESSION_STORAGE_KEY,
} from '../../src/engine/progress';
import { getLessonsByLevel } from '../../src/data/curriculum/repository';
import { addDaysToDate } from '../../src/engine/srs';

describe('Tier 2: F5 Multi-Day Simulation Boundary Value Analysis', () => {
  beforeEach(() => {
    setupMockBrowserEnvironment();
    clearUserProgress();
  });

  it('F5-BVA-1: initializes 0-day streak boundary state and updates to 1 upon initial session completion', () => {
    const progress = loadUserProgress();
    expect(progress.streakDays).toEqual(0);
    expect(progress.completedSessionCount).toEqual(0);

    const day1Date = '2026-07-01';
    const session = getCurrentDailySession(day1Date);
    for (const ex of session.exercises) {
      submitAnswer(ex.id, 'known', day1Date);
    }

    const summary = completeDailySession(day1Date);
    expect(summary.streakCount).toEqual(1);

    const updatedProgress = loadUserProgress();
    expect(updatedProgress.streakDays).toEqual(1);
    expect(updatedProgress.completedSessionCount).toEqual(1);
  });

  it('F5-BVA-2: simulates 365-day maximum streak progression without integer overflow or streak loss', () => {
    let progress = getInitialUserProgress();
    progress.streakDays = 364;
    progress.streakCount = 364;
    progress.lastSessionDate = '2026-12-30';
    progress.completedSessionCount = 364;
    saveUserProgress(progress);

    const day365Date = '2026-12-31';
    localStorage.removeItem(ACTIVE_SESSION_STORAGE_KEY);
    const session = getCurrentDailySession(day365Date);
    for (const ex of session.exercises) {
      submitAnswer(ex.id, 'known', day365Date);
    }

    const summary = completeDailySession(day365Date);
    expect(summary.streakCount).toEqual(365);

    const finalProgress = loadUserProgress();
    expect(finalProgress.streakDays).toEqual(365);
    expect(finalProgress.completedSessionCount).toEqual(365);
  });

  it('F5-BVA-3: resets streak count to 1 after a sudden gap in activity (7 days absent)', () => {
    // Complete session on Day 1
    const day1Date = '2026-07-01';
    const session1 = getCurrentDailySession(day1Date);
    for (const ex of session1.exercises) {
      submitAnswer(ex.id, 'known', day1Date);
    }
    completeDailySession(day1Date);

    let progress = loadUserProgress();
    expect(progress.streakDays).toEqual(1);

    // Skip 7 days and complete session on Day 8
    localStorage.removeItem(ACTIVE_SESSION_STORAGE_KEY);
    const day8Date = '2026-07-08';
    const session8 = getCurrentDailySession(day8Date);
    for (const ex of session8.exercises) {
      submitAnswer(ex.id, 'known', day8Date);
    }
    const summary8 = completeDailySession(day8Date);

    // Streak should reset to 1 due to 7-day gap
    expect(summary8.streakCount).toEqual(1);

    progress = loadUserProgress();
    expect(progress.streakDays).toEqual(1);
    expect(progress.completedSessionCount).toEqual(2);
  });

  it('F5-BVA-4: triggers instant level jump from A2 to B1 when level completion boundary is reached', () => {
    let progress = getInitialUserProgress();
    expect(progress.currentLevel).toEqual('A2');

    const a2Lessons = getLessonsByLevel('A2');
    const realA2ItemIds: string[] = [];
    a2Lessons.forEach(l => [...l.vocabulary, ...l.grammar].forEach(item => realA2ItemIds.push(item.id)));

    progress.masteredItemIds = realA2ItemIds.slice(0, 20);
    // Mark items in progress map with high repetition / interval
    for (const id of progress.masteredItemIds) {
      progress.items[id] = {
        itemId: id,
        level: 'A2',
        repetition: 3,
        interval: 14,
        easinessFactor: 2.5,
        nextReviewDate: '2026-07-20',
        lastReviewedDate: '2026-07-06',
        history: []
      };
    }
    progress.itemProgressMap = progress.items;
    saveUserProgress(progress);

    localStorage.removeItem(ACTIVE_SESSION_STORAGE_KEY);
    const session = getCurrentDailySession('2026-07-21');

    // Level progression engine evaluates level advancement -> transitions to B1
    expect(session.level).toEqual('B1');
  });

  it('F5-BVA-5: restores clean initial state upon progress state reset simulation', () => {
    // Build up substantial progress state
    let progress = getInitialUserProgress();
    progress.streakDays = 15;
    progress.completedSessionCount = 15;
    progress.currentLevel = 'B2';
    progress.lastSessionDate = '2026-07-15';
    saveUserProgress(progress);

    // Execute progress reset simulation
    clearUserProgress();

    // Verify clean initial state is restored
    const resetProgress = loadUserProgress();
    expect(resetProgress.currentLevel).toEqual('A2');
    expect(resetProgress.streakDays).toEqual(0);
    expect(resetProgress.completedSessionCount).toEqual(0);
    expect(Object.keys(resetProgress.items).length).toEqual(0);

    localStorage.removeItem(ACTIVE_SESSION_STORAGE_KEY);
    const freshSession = getCurrentDailySession('2026-07-21');
    expect(freshSession.level).toEqual('A2');
  });

  it('F5-BVA-6: tracks daily streak correctly across leap year boundary (Feb 28 -> Feb 29 -> Mar 1)', () => {
    const dates = ['2024-02-28', '2024-02-29', '2024-03-01'];

    for (let i = 0; i < dates.length; i++) {
      localStorage.removeItem(ACTIVE_SESSION_STORAGE_KEY);
      const dateStr = dates[i];
      const session = getCurrentDailySession(dateStr);
      for (const ex of session.exercises) {
        submitAnswer(ex.id, 'known', dateStr);
      }
      const summary = completeDailySession(dateStr);
      expect(summary.streakCount).toEqual(i + 1);
    }

    const finalProgress = loadUserProgress();
    expect(finalProgress.streakDays).toEqual(3);
    expect(finalProgress.completedSessionCount).toEqual(3);
  });
});
