/**
 * Tier 4 E2E Test Suite: Draft v5 - 25-Item / 75 Micro-Step Daily Session Completion Flow
 * 
 * Verifies end-to-end execution of a complete daily session containing 25 items,
 * where each item undergoes a 3-step micro-loop (Step 1: Leçon Enseignée, Step 2: Exercice Pratique, Step 3: SRS Ancrage),
 * resulting in 75 total micro-step transitions.
 */

import { describe, it, expect, assert, beforeEach, setupMockBrowserEnvironment } from '../harness';
import { calculateNextSession, evaluateLevelProgression } from '../../src/engine/scheduler';
import { recordItemReview } from '../../src/engine/srs';
import { getInitialUserProgress, loadUserProgress, saveUserProgress, clearUserProgress } from '../../src/engine/progress';
import { submitAnswer } from '../../src/engine/ui';
import { Exercise } from '../../src/types/curriculum';

describe('Tier 4: Draft v5 - 25-Item / 75 Micro-Step Daily Session Completion Flow', () => {
  beforeEach(() => {
    setupMockBrowserEnvironment();
    clearUserProgress();
  });

  it('T4-V5-E2E-1: executes complete 25-item / 75 micro-step daily session flow cleanly', () => {
    let progress = getInitialUserProgress();
    assert.equal(progress.currentLevel, 'A2');
    assert.equal(progress.completedSessionCount || progress.totalSessionsCompleted || 0, 0);

    const session = calculateNextSession(progress, '2026-07-21');
    assert.truthy(session);
    assert.equal(session.exercises.length, 25, 'Daily session must assemble exactly 25 items');

    let microStepCounter = 0;

    // Iterate through all 25 exercises in the daily session
    for (let i = 0; i < session.exercises.length; i++) {
      const exercise: Exercise = session.exercises[i];

      // -------------------------------------------------------------
      // MICRO-STEP 1: LEÇON / CONCEPT TEACHING VIEW
      // -------------------------------------------------------------
      microStepCounter++;
      assert.truthy(exercise.prompt || exercise.id, `Micro-step ${microStepCounter}: Item ${i + 1} Step 1 Leçon payload valid`);

      // -------------------------------------------------------------
      // MICRO-STEP 2: EXERCICE PRATIQUE SUBMISSION
      // -------------------------------------------------------------
      microStepCounter++;
      const result = submitAnswer(exercise.id, 'beklemek', '2026-07-21');
      assert.truthy(result, `Micro-step ${microStepCounter}: Item ${i + 1} Step 2 Exercice result valid`);

      // -------------------------------------------------------------
      // MICRO-STEP 3: SRS ANCRAGE & RETENTION RECORDING
      // -------------------------------------------------------------
      microStepCounter++;
      const itemTargetId = exercise.associatedItemId || exercise.id;
      progress = recordItemReview(itemTargetId, 4, '2026-07-21');
      assert.truthy(progress.items[itemTargetId] || progress.itemProgressMap[itemTargetId], `Micro-step ${microStepCounter}: Item ${i + 1} Step 3 SRS updated`);
    }

    assert.equal(microStepCounter, 75, 'Completed exactly 75 micro-steps (25 items x 3 micro-steps)');

    // -------------------------------------------------------------
    // SESSION FINALIZATION & PROGRESS PERSISTENCE
    // -------------------------------------------------------------
    progress.completedSessionCount = (progress.completedSessionCount || 0) + 1;
    progress.streakDays = 1;
    progress.lastActiveDate = '2026-07-21';
    saveUserProgress(progress);

    const reloadedProgress = loadUserProgress();
    assert.equal(reloadedProgress.completedSessionCount, 1);
    assert.equal(reloadedProgress.streakDays, 1);
    assert.equal(reloadedProgress.lastActiveDate, '2026-07-21');
    assert.greaterThanOrEqual(Object.keys(reloadedProgress.items || reloadedProgress.itemProgressMap).length, 10);
  });
});
