/**
 * Tier 2 Test Suite: F2 Daily Lesson Scheduler Boundary Value Analysis
 * 
 * Tests boundary conditions for the autonomous lesson scheduler:
 * 1. Day 0 empty user progress history initialization
 * 2. 100% completed curriculum state (C2 top level boundary)
 * 3. Rapid repeated session requests & deterministic idempotency
 * 4. Mid-session abandon & resume state preservation
 * 5. Maximum daily exercise quota limits
 * 6. Invalid / unrecognized currentLevel recovery
 */

import { describe, it, expect, assert, beforeEach, setupMockBrowserEnvironment } from '../harness';
import { calculateNextSession, evaluateLevelProgression } from '../../src/engine/scheduler';
import { getCurrentDailySession, submitAnswer } from '../../src/engine/ui';
import { getInitialUserProgress, saveUserProgress, loadUserProgress, clearUserProgress } from '../../src/engine/progress';
import { UserProgress } from '../../src/types/engine';
import { CEFRLevel } from '../../src/types/curriculum';

describe('Tier 2: F2 Daily Scheduler Boundary Value Analysis', () => {
  beforeEach(() => {
    setupMockBrowserEnvironment();
    clearUserProgress();
  });

  it('F2-BVA-1: handles Day 0 empty history boundary cleanly', () => {
    const emptyProgress = getInitialUserProgress();
    expect(emptyProgress.currentLevel).toEqual('A2');
    expect(emptyProgress.streakDays).toEqual(0);
    expect(emptyProgress.completedSessionCount).toEqual(0);

    const session = calculateNextSession(emptyProgress, '2026-07-21');

    assert.truthy(session.id || (session as any).sessionId, 'Session should have a valid ID');
    expect(session.level).toEqual('A2');
    assert.greaterThan(session.exercises.length, 0, 'Should assemble exercises for initial session');
    expect(session.currentIndex).toEqual(0);
    expect(session.completed).toEqual(false);
  });

  it('F2-BVA-2: handles 100% completed curriculum state without exceeding C2 boundary', () => {
    const maxProgress: UserProgress = {
      currentLevel: 'C2',
      items: {},
      completedSessionCount: 500,
      streakDays: 100,
      masteredItemIds: []
    };

    // Evaluate level progression at max boundary 'C2'
    const evalLevel = evaluateLevelProgression(maxProgress);
    expect(evalLevel).toEqual('C2');

    // Calculate next session when all levels are completed
    const session = calculateNextSession(maxProgress, '2026-07-21');
    expect(session.level).toEqual('C2');
    assert.greaterThan(session.exercises.length, 0, 'Fallback exercises should be selected at C2 boundary');
  });

  it('F2-BVA-3: maintains idempotency under rapid repeated session requests', () => {
    const progress = getInitialUserProgress();
    const dateStr = '2026-07-21';

    const sessions = [];
    for (let i = 0; i < 20; i++) {
      sessions.push(calculateNextSession(progress, dateStr));
    }

    const firstExerciseIds = sessions[0].exercises.map(e => e.id);
    for (let i = 1; i < sessions.length; i++) {
      expect(sessions[i].level).toEqual(sessions[0].level);
      expect(sessions[i].exercises.map(e => e.id)).toDeepEqual(firstExerciseIds);
    }
  });

  it('F2-BVA-4: preserves session state during session abandon and resume boundary', () => {
    const dateStr = '2026-07-21';
    
    // Start session and answer 2 exercises
    const session1 = getCurrentDailySession(dateStr);
    assert.greaterThanOrEqual(session1.exercises.length, 2);

    const ex1 = session1.exercises[0];
    const ex2 = session1.exercises[1];

    submitAnswer(ex1.id, 'yürümek', dateStr);
    submitAnswer(ex2.id, 'görmek', dateStr);

    // Simulate session reload/resume
    const resumedSession = getCurrentDailySession(dateStr);

    expect(resumedSession.currentIndex).toEqual(2);
    expect(resumedSession.completed).toEqual(false);
    expect(resumedSession.results.length).toEqual(2);
    expect(resumedSession.results[0].exerciseId).toEqual(ex1.id);
  });

  it('F2-BVA-5: caps daily session exercise count at target maximum quota (25 exercises)', () => {
    // Populate user history with 30 due items
    const progress = getInitialUserProgress();
    for (let i = 1; i <= 30; i++) {
      const itemId = `vocab-a2-due-item-${i}`;
      (progress.items as any)[itemId] = {
        itemId,
        level: 'A2',
        repetition: 1,
        interval: 1,
        easinessFactor: 2.5,
        nextReviewDate: '2026-07-20',
        lastReviewedDate: '2026-07-19',
        history: []
      };
    }

    const session = calculateNextSession(progress, '2026-07-21');

    // Exercise count must not exceed maximum daily target (5)
    assert.greaterThanOrEqual(25, session.exercises.length);
    expect(session.exercises.length).toEqual(25);
  });

  it('F2-BVA-6: recovers safely when progress state contains invalid currentLevel', () => {
    const invalidLevelProgress: any = {
      currentLevel: 'UNKNOWN_LEVEL',
      items: {},
      completedSessionCount: 0,
      streakDays: 0
    };

    const session = calculateNextSession(invalidLevelProgress, '2026-07-21');
    assert.truthy(session, 'Session should be generated');
    assert.truthy(['A2', 'B1', 'B2', 'C1', 'C2'].includes(session.level), 'Level should be valid CEFR level');
  });
});
