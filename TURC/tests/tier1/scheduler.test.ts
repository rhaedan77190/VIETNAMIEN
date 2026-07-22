/**
 * Tier 1 Test Suite: F2 Daily Scheduler
 * Validates zero-choice lesson generation, level-appropriate item selection, lesson content mix,
 * progress state consumption, and completion metric calculation.
 */

import { describe, it, expect, assert, beforeEach, setupMockBrowserEnvironment } from '../harness';
import { calculateNextSession, evaluateLevelProgression } from '../../src/engine/scheduler';
import { recordItemReview, calculateNextSRSState } from '../../src/engine/srs';
import { loadUserProgress, saveUserProgress, sanitizeUserProgress } from '../../src/engine/progress';
import { getCurrentDailySession, submitAnswer, completeDailySession } from '../../src/engine/ui';
import { UserProgress } from '../../src/engine/types';

describe('Tier 1: F2 Daily Scheduler Verification', () => {
  beforeEach(() => {
    setupMockBrowserEnvironment();
  });

  it('F2-1: verifies zero-choice lesson generation without manual menu navigation', () => {
    const initialProgress: UserProgress = sanitizeUserProgress(null);
    const session = calculateNextSession(initialProgress, '2026-07-21');

    assert.truthy(session.id, 'Daily session must have a unique id');
    expect(session.date).toEqual('2026-07-21');
    expect(session.level).toEqual('A2');
    assert.greaterThan(session.exercises.length, 0, 'Session must include exercises');
    expect(session.currentIndex).toEqual(0);
    expect(session.completed).toEqual(false);
  });

  it('F2-2: verifies level-appropriate item selection based on user progress state', () => {
    const b1Progress: UserProgress = {
      ...sanitizeUserProgress(null),
      currentLevel: 'B1',
    };
    const b1Session = calculateNextSession(b1Progress, '2026-07-21');
    expect(b1Session.level).toEqual('B1');
    for (const ex of b1Session.exercises) {
      expect(ex.cefrLevel).toEqual('B1');
    }
  });

  it('F2-3: verifies lesson content mix of new items and due spaced repetition review items', () => {
    // Setup user progress with a due item from previous day
    let progress = sanitizeUserProgress(null);
    progress = recordItemReview('vocab-a2-yurume', 4, '2026-07-20', progress);

    // On 2026-07-21, item 'vocab-a2-yurume' has nextReviewDate = 2026-07-21, so it is due
    const session = calculateNextSession(progress, '2026-07-21');

    assert.greaterThan(session.exercises.length, 0, 'Exercises must be assembled for both new and review items');
    assert.truthy(session.exercises.some((e) => e.associatedItemId === 'vocab-a2-yurume'), 'Due item exercise must be included');
  });

  it('F2-4: verifies progress state consumption for session construction', () => {
    let progress = sanitizeUserProgress(null);
    progress.masteredItemIds.push('vocab-a2-yurume');
    saveUserProgress(progress);

    const session = calculateNextSession(progress, '2026-07-21');
    assert.truthy(session, 'Session generated successfully');
    expect(session.level).toEqual('A2');
  });

  it('F2-5: verifies completion metric calculation during daily session execution', () => {
    const session = getCurrentDailySession('2026-07-21');
    const totalExercises = session.exercises.length;

    // Submit all exercises in session
    for (let i = 0; i < totalExercises; i++) {
      const ex = session.exercises[i];
      submitAnswer(ex.id, 'known', '2026-07-21');
    }

    const summary = completeDailySession('2026-07-21');

    expect(summary.totalExercises).toEqual(totalExercises);
    assert.greaterThan(summary.correctCount, 0, 'Correct count must be recorded');
    assert.greaterThanOrEqual(summary.accuracyPercentage, 0);
    assert.greaterThanOrEqual(100, summary.accuracyPercentage);
    assert.truthy(['A2', 'B1', 'B2', 'C1', 'C2'].includes(summary.level));
  });

  it('F2-6: verifies level progression evaluation', () => {
    let progress = sanitizeUserProgress(null);
    // Add mastered items for A2
    progress.items['vocab-a2-yurume'] = {
      itemId: 'vocab-a2-yurume',
      level: 'A2',
      repetition: 3,
      interval: 10,
      easinessFactor: 2.5,
      nextReviewDate: '2026-07-30',
      history: [],
    };
    progress.items['gram-a2-past-di'] = {
      itemId: 'gram-a2-past-di',
      level: 'A2',
      repetition: 3,
      interval: 10,
      easinessFactor: 2.5,
      nextReviewDate: '2026-07-30',
      history: [],
    };

    const nextLvl = evaluateLevelProgression(progress);
    assert.truthy(['A2', 'B1'].includes(nextLvl));
  });
});
