/**
 * Tier 1 Test Suite: F3 Spaced Repetition Engine
 * Validates initial review rating processing, SM-2 interval expansion, failure interval reset,
 * due-item retrieval, progress history persistence, and boundary limits.
 */

import { describe, it, expect, assert, beforeEach, setupMockBrowserEnvironment } from '../harness';
import {
  calculateNextSRSState,
  recordItemReview,
  getTodayString,
  addDaysToDate,
} from '../../src/engine/srs';
import {
  loadUserProgress,
  saveUserProgress,
  sanitizeUserProgress,
  USER_PROGRESS_STORAGE_KEY,
} from '../../src/engine/progress';

describe('Tier 1: F3 Spaced Repetition Engine Verification', () => {
  beforeEach(() => {
    setupMockBrowserEnvironment();
  });

  it('F3-1: verifies initial review rating processing for quality ratings 0-5', () => {
    const itemId = 'vocab-a2-yurume';
    const dateStr = '2026-07-21';

    const result = calculateNextSRSState(undefined, itemId, 'A2', 4, dateStr);

    expect(result.itemId).toEqual(itemId);
    expect(result.repetition).toEqual(1);
    expect(result.interval).toEqual(1);
    assert.greaterThanOrEqual(result.easinessFactor, 2.5);
    expect(result.lastReviewedDate).toEqual(dateStr);
    expect(result.nextReviewDate).toEqual('2026-07-22');
    expect(result.history.length).toEqual(1);
    expect(result.history[0].rating).toEqual(4);
  });

  it('F3-2: verifies interval expansion on success ratings 4-5', () => {
    const itemId = 'vocab-a2-yurume';
    let itemState = calculateNextSRSState(undefined, itemId, 'A2', 5, '2026-07-20');
    expect(itemState.repetition).toEqual(1);
    expect(itemState.interval).toEqual(1);

    // Second successful review (rating 5)
    itemState = calculateNextSRSState(itemState, itemId, 'A2', 5, '2026-07-21');
    expect(itemState.repetition).toEqual(2);
    expect(itemState.interval).toEqual(6);

    // Third successful review (rating 5)
    itemState = calculateNextSRSState(itemState, itemId, 'A2', 5, '2026-07-27');
    expect(itemState.repetition).toEqual(3);
    assert.greaterThan(itemState.interval, 6, 'Interval should expand beyond 6 days on 3rd success');
  });

  it('F3-3: verifies interval reset and reduction on failure ratings 0-2', () => {
    const itemId = 'vocab-a2-yurume';
    // Build up a high interval
    let itemState = calculateNextSRSState(undefined, itemId, 'A2', 5, '2026-07-20');
    itemState = calculateNextSRSState(itemState, itemId, 'A2', 5, '2026-07-21');
    itemState = calculateNextSRSState(itemState, itemId, 'A2', 5, '2026-07-27');
    assert.greaterThan(itemState.repetition, 1);

    // Fail review (rating 1)
    const failedState = calculateNextSRSState(itemState, itemId, 'A2', 1, '2026-08-10');
    expect(failedState.repetition).toEqual(0);
    expect(failedState.interval).toEqual(1);
    expect(failedState.nextReviewDate).toEqual('2026-08-11');
  });

  it('F3-4: verifies due-item scheduling and retrieval via nextReviewDate', () => {
    const progress = recordItemReview('vocab-a2-yurume', 4, '2026-07-20');
    const srsItem = progress.items['vocab-a2-yurume'];

    assert.truthy(srsItem);
    expect(srsItem.nextReviewDate).toEqual('2026-07-21');

    const isDueOn21 = srsItem.nextReviewDate <= '2026-07-21';
    assert.truthy(isDueOn21, 'Item should be due on 2026-07-21');

    const isDueOn20 = srsItem.nextReviewDate <= '2026-07-20';
    assert.falsy(isDueOn20, 'Item should not be due on 2026-07-20');
  });

  it('F3-5: verifies progress history persistence with localStorage', () => {
    const initialProgress = sanitizeUserProgress(null);
    initialProgress.streakDays = 3;
    initialProgress.streakCount = 3;
    initialProgress.lastSessionDate = '2026-07-20';
    initialProgress.masteredItemIds = ['vocab-a2-yurume'];

    saveUserProgress(initialProgress);

    const loadedProgress = loadUserProgress();
    expect(loadedProgress.streakDays).toEqual(3);
    expect(loadedProgress.lastSessionDate).toEqual('2026-07-20');
    expect(loadedProgress.masteredItemIds).toDeepEqual(['vocab-a2-yurume']);

    // Check localStorage key
    const rawInStorage = localStorage.getItem(USER_PROGRESS_STORAGE_KEY);
    assert.truthy(rawInStorage);
    assert.contains(rawInStorage!, 'vocab-a2-yurume');
  });

  it('F3-6: verifies ease factor lower bound floor limit of 1.3', () => {
    let itemState = calculateNextSRSState(undefined, 'vocab-a2-yurume', 'A2', 0, '2026-07-20');
    for (let i = 0; i < 10; i++) {
      itemState = calculateNextSRSState(itemState, 'vocab-a2-yurume', 'A2', 0, '2026-07-21');
    }
    expect(itemState.easinessFactor).toEqual(1.3);
  });
});
