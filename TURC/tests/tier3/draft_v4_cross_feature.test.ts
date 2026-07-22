/**
 * Tier 3 Cross-Feature & State Persistence Verification Suite for Draft v4 Features:
 * - Progress state persistence across Immersion reader, AI Dialogue, and Agglutination exercises
 * - Integration with SM-2 Spaced Repetition Engine (recordItemReview & calculateNextSession)
 */

import { describe, it, expect, assert, MockLocalStorage } from '../harness';
import {
  recordItemReview,
  calculateNextSession,
  loadUserProgress,
  saveUserProgress,
  clearUserProgress
} from '../../src/engine';
import { getImmersionArticleById, getImmersionArticlesByLevel } from '../../src/data/curriculum/immersion';
import { getAgglutinationExerciseById } from '../../src/data/curriculum/agglutination';
import { SCENARIO_PRESETS } from '../../src/data/curriculum/scenarios';

describe('Tier 3: Draft v4 - Cross-Feature & SRS Persistence Integration', () => {
  it('T3-CROSS-1: persists progress state across Immersion, AI Dialogue, and Agglutination items', () => {
    clearUserProgress();

    // 1. Immersion Reader Item Review
    const immersionArticles = getImmersionArticlesByLevel('A2');
    assert.greaterThan(immersionArticles.length, 0);
    const immersionArticle = immersionArticles[0];
    const immersionItemId = immersionArticle.id;

    // Record review rating 5 (perfect recall)
    const progress1 = recordItemReview(immersionItemId, 5);
    assert.truthy(progress1.items[immersionItemId]);
    assert.equal(progress1.items[immersionItemId].repetition, 1);
    assert.equal(progress1.items[immersionItemId].interval, 1);

    // 2. AI Dialogue Scenario Item Review
    const scenario = SCENARIO_PRESETS[0];
    const scenarioItemId = scenario.id;

    // Record review rating 4 (good recall)
    const progress2 = recordItemReview(scenarioItemId, 4);
    assert.truthy(progress2.items[scenarioItemId]);
    assert.equal(progress2.items[scenarioItemId].repetition, 1);

    // 3. Agglutination Exercise Item Review
    const agglutExercise = getAgglutinationExerciseById('agglut-a2-gelmedim')!;
    const agglutItemId = agglutExercise.id;

    // Record review rating 5
    const progress3 = recordItemReview(agglutItemId, 5);
    assert.truthy(progress3.items[agglutItemId]);

    // Verify all 3 item types persist in loaded UserProgress state
    const loadedProgress = loadUserProgress();
    assert.truthy(loadedProgress.items[immersionItemId]);
    assert.truthy(loadedProgress.items[scenarioItemId]);
    assert.truthy(loadedProgress.items[agglutItemId]);
  });

  it('T3-CROSS-2: updates SRS interval and ease factor across consecutive cross-feature reviews', () => {
    clearUserProgress();

    const agglutItemId = 'agglut-a2-gelmedim';

    // Day 1: Initial review on 2026-07-01 (Rating 5)
    let p = recordItemReview(agglutItemId, 5, '2026-07-01');
    assert.equal(p.items[agglutItemId].repetition, 1);
    assert.equal(p.items[agglutItemId].interval, 1);

    // Day 2: Second review on 2026-07-02 (Rating 5 -> Interval expands to 6)
    p = recordItemReview(agglutItemId, 5, '2026-07-02');
    assert.equal(p.items[agglutItemId].repetition, 2);
    assert.equal(p.items[agglutItemId].interval, 6);

    // Day 8: Third review on 2026-07-08 (Rating 2 -> Failure resets repetition & interval to 1)
    p = recordItemReview(agglutItemId, 2, '2026-07-08');
    assert.equal(p.items[agglutItemId].repetition, 0);
    assert.equal(p.items[agglutItemId].interval, 1);

    // Verify persisted state matches updated SRS parameters
    const reloaded = loadUserProgress();
    assert.equal(reloaded.items[agglutItemId].repetition, 0);
    assert.equal(reloaded.items[agglutItemId].interval, 1);
  });
});
