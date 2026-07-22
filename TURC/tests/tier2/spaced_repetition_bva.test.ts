/**
 * Tier 2 Test Suite: F3 Spaced Repetition Engine Boundary Value Analysis
 * 
 * Tests boundary conditions for the SM-2 Spaced Repetition algorithm and SRS state management:
 * 1. Rating scale boundary limits (rating 0 = complete blackout, rating 5 = perfect recall)
 * 2. Leap year date calculations and year rollover boundaries
 * 3. Corrupted progress history recovery and schema sanitization
 * 4. Duplicate review submissions on the same date / same second
 * 5. Minimum ease factor floor limit (1.3) and interval decay behavior
 * 6. Out-of-bounds rating value bounds checking
 */

import { describe, it, expect, assert, beforeEach, setupMockBrowserEnvironment } from '../harness';
import {
  calculateNextSRSState,
  recordItemReview,
  addDaysToDate,
  getTodayString,
} from '../../src/engine/srs';
import {
  loadUserProgress,
  saveUserProgress,
  sanitizeUserProgress,
  getInitialUserProgress,
  USER_PROGRESS_STORAGE_KEY,
} from '../../src/engine/progress';
import { ReviewRating, SRSItemState } from '../../src/types/engine';

describe('Tier 2: F3 Spaced Repetition Engine Boundary Value Analysis', () => {
  beforeEach(() => {
    setupMockBrowserEnvironment();
  });

  it('F3-BVA-1: validates rating scale lower (0) and upper (5) boundary limits', () => {
    const itemId = 'vocab-a2-yurume';
    const dateStr = '2026-07-21';

    // Lower rating boundary: 0 (Complete blackout)
    const state0 = calculateNextSRSState(undefined, itemId, 'A2', 0, dateStr);
    expect(state0.repetition).toEqual(0);
    expect(state0.interval).toEqual(1);
    expect(state0.nextReviewDate).toEqual('2026-07-22');
    assert.greaterThanOrEqual(2.5, state0.easinessFactor);
    expect(state0.history[0].rating).toEqual(0);

    // Upper rating boundary: 5 (Perfect recall)
    const state5 = calculateNextSRSState(undefined, itemId, 'A2', 5, dateStr);
    expect(state5.repetition).toEqual(1);
    expect(state5.interval).toEqual(1);
    assert.greaterThan(state5.easinessFactor, 2.5);
    expect(state5.history[0].rating).toEqual(5);
  });

  it('F3-BVA-2: validates leap year date transitions and year rollover boundaries', () => {
    // Leap year boundary: 2024-02-28 + 1 day = 2024-02-29
    const leapFeb28 = addDaysToDate('2024-02-28', 1);
    expect(leapFeb28).toEqual('2024-02-29');

    // Leap year leap day: 2024-02-29 + 1 day = 2024-03-01
    const leapFeb29 = addDaysToDate('2024-02-29', 1);
    expect(leapFeb29).toEqual('2024-03-01');

    // Non-leap year boundary: 2025-02-28 + 1 day = 2025-03-01
    const nonLeapFeb28 = addDaysToDate('2025-02-28', 1);
    expect(nonLeapFeb28).toEqual('2025-03-01');

    // Year rollover boundary: 2026-12-31 + 1 day = 2027-01-01
    const yearEnd = addDaysToDate('2026-12-31', 1);
    expect(yearEnd).toEqual('2027-01-01');

    // Large interval addition across years: 2026-01-01 + 365 days = 2027-01-01
    const fullYear = addDaysToDate('2026-01-01', 365);
    expect(fullYear).toEqual('2027-01-01');

    // Invalid date string fallback
    const invalidDateFallback = addDaysToDate('invalid-date-str', 1);
    assert.truthy(invalidDateFallback, 'Invalid date should fallback to valid date');
  });

  it('F3-BVA-3: recovers safely from corrupted progress history in LocalStorage', () => {
    // Inject severely corrupted JSON string
    localStorage.setItem(USER_PROGRESS_STORAGE_KEY, '{ "currentLevel": 999, "items": "CORRUPTED", "streakDays": -100 }');

    const recovered = loadUserProgress();

    expect(recovered.currentLevel).toEqual('A2');
    expect(typeof recovered.items).toEqual('object');
    expect(recovered.streakDays).toEqual(0);
    expect(Array.isArray(recovered.masteredItemIds)).toEqual(true);

    // Sanitize completely invalid object types
    const sanitizedNull = sanitizeUserProgress(null);
    expect(sanitizedNull.currentLevel).toEqual('A2');

    const sanitizedArray = sanitizeUserProgress([1, 2, 3]);
    expect(sanitizedArray.currentLevel).toEqual('A2');

    const sanitizedPrimitive = sanitizeUserProgress('invalid_string');
    expect(sanitizedPrimitive.currentLevel).toEqual('A2');
  });

  it('F3-BVA-4: handles duplicate review submissions on the same date deterministically', () => {
    const itemId = 'vocab-a2-yurume';
    const dateStr = '2026-07-21';

    let progress = getInitialUserProgress();

    // First review submission
    progress = recordItemReview(itemId, 5, dateStr);
    const itemState1 = progress.items[itemId];
    expect(itemState1.repetition).toEqual(1);
    expect(itemState1.history.length).toEqual(1);

    // Second review submission on same date
    progress = recordItemReview(itemId, 5, dateStr);
    const itemState2 = progress.items[itemId];
    expect(itemState2.repetition).toEqual(1);
    expect(itemState2.interval).toEqual(1);
    expect(itemState2.history.length).toEqual(2);
    expect(itemState2.lastReviewedDate).toEqual(dateStr);
  });

  it('F3-BVA-5: enforces minimum ease factor floor limit of 1.3 under continuous failed reviews', () => {
    const itemId = 'vocab-a2-yurume';
    let state: SRSItemState | undefined = undefined;

    // Execute 15 consecutive failure reviews (rating 0)
    for (let i = 0; i < 15; i++) {
      state = calculateNextSRSState(state, itemId, 'A2', 0, `2026-07-${10 + i}`);
    }

    assert.truthy(state, 'State should exist after reviews');
    expect(state!.easinessFactor).toEqual(1.3);
    expect(state!.repetition).toEqual(0);
    expect(state!.interval).toEqual(1);
  });

  it('F3-BVA-6: handles out-of-bounds rating values safely (e.g. rating < 0 or > 5)', () => {
    const itemId = 'vocab-a2-yurume';
    const dateStr = '2026-07-21';

    // Negative rating (cast to ReviewRating)
    const stateNeg = calculateNextSRSState(undefined, itemId, 'A2', -1 as ReviewRating, dateStr);
    expect(stateNeg.repetition).toEqual(0);
    expect(stateNeg.interval).toEqual(1);

    // Oversized rating (cast to ReviewRating)
    const stateHigh = calculateNextSRSState(undefined, itemId, 'A2', 10 as ReviewRating, dateStr);
    assert.truthy(stateHigh.easinessFactor >= 1.3);
    assert.truthy(stateHigh.repetition === 1);
  });
});
