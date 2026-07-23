/**
 * FSRS-5 (Free Spaced Repetition Scheduler - 5th Generation) Algorithm Implementation
 * Standardized 17-parameter weights for retrievability R(t, S) and stability decay S.
 */

export interface FSRSState {
  itemId: string;
  stability: number;       // S (Days)
  difficulty: number;      // D (1.0 to 10.0)
  repetitionCount: number;
  lapseCount: number;
  lastReviewDate: string;  // ISO Date (YYYY-MM-DD)
  nextReviewDate: string;  // ISO Date (YYYY-MM-DD)
  retrievability: number;  // R (0.0 to 1.0)
  mastered: boolean;
}

// Optimized FSRS-5 Default Weight Matrix W_0 .. W_16
export const DEFAULT_FSRS_WEIGHTS = [
  0.4025, 1.1838, 3.173, 15.4722, 7.2102, 0.5316, 1.0651, 0.0234, 1.616, 0.1544, 1.0824, 1.9813, 0.0953, 0.2975, 2.2042, 0.2407, 2.9466
];

/**
 * Calculates retrievability R given elapsed time t in days and current stability S.
 * Formula: R(t, S) = (1 + t / (9 * S))^(-1)
 */
export function calculateRetrievability(elapsedDays: number, stability: number): number {
  if (typeof stability !== 'number' || isNaN(stability) || stability <= 0) return 0;
  const S = stability;
  const safeS = Math.max(0.0001, S);
  const t = Math.max(0, typeof elapsedDays === 'number' && !isNaN(elapsedDays) ? elapsedDays : 0);
  return (1 + t / (9 * safeS)) ** -1;
}

function parseDateSafely(dateStr?: string): Date {
  if (!dateStr || !dateStr.trim()) return new Date();
  const clean = dateStr.split('T')[0];
  const parts = clean.split('-').map(Number);
  if (parts.length === 3 && !parts.some(isNaN)) {
    return new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
  }
  const d = new Date(dateStr);
  return isNaN(d.getTime()) ? new Date() : d;
}

function formatDateString(d: Date): string {
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/**
 * Creates initial FSRS-5 state for a newly encountered item.
 */
export function createInitialFSRSState(itemId: string, initialRating: 1 | 2 | 3 = 2): FSRSState {
  const W = DEFAULT_FSRS_WEIGHTS;
  const rawStability = Math.max(0.5, W[initialRating - 1] || 1.0);
  const initialStability = Math.min(36500, Math.max(0.1, rawStability));
  const initialDifficulty = Math.max(1.0, Math.min(10.0, W[4] - (initialRating - 2) * W[5]));
  const today = formatDateString(new Date());

  const intervalDays = Math.max(1, Math.min(36500, Math.round(initialStability)));
  const nextDate = new Date();
  nextDate.setUTCDate(nextDate.getUTCDate() + intervalDays);
  const nextReviewDateStr = formatDateString(nextDate);

  const stabilityRounded = Math.min(36500, Math.max(0.1, Math.round(initialStability * 100) / 100));

  return {
    itemId,
    stability: stabilityRounded,
    difficulty: Math.round(initialDifficulty * 100) / 100,
    repetitionCount: 1,
    lapseCount: 0,
    lastReviewDate: today,
    nextReviewDate: nextReviewDateStr,
    retrievability: 1.0,
    mastered: false
  };
}

/**
 * Updates FSRS state based on user rating grade (1: Again/Hard, 2: Good, 3: Easy).
 */
export function updateFSRSState(
  currentState: FSRSState | undefined,
  rating: 1 | 2 | 3,
  reviewDate?: string
): FSRSState {
  const currDate = parseDateSafely(reviewDate);
  const today = formatDateString(currDate);

  const W = DEFAULT_FSRS_WEIGHTS;

  // Case 1: Initial Review (no previous state or repetitionCount === 0)
  if (!currentState || currentState.repetitionCount === 0) {
    const rawS = Math.max(0.1, W[rating - 1] || 1.0);
    const initS = Math.min(36500, Math.max(0.1, rawS));
    const initD = Math.max(1.0, Math.min(10.0, W[4] - (rating - 3) * W[5]));
    const lapses = rating === 1 ? 1 : (currentState?.lapseCount ?? 0);
    const reps = 1;
    const intervalDays = Math.max(1, Math.min(36500, Math.round(initS)));

    const nextDate = new Date(currDate.getTime());
    nextDate.setUTCDate(nextDate.getUTCDate() + intervalDays);
    const nextReviewDateStr = formatDateString(nextDate);

    const initSRounded = Math.min(36500, Math.max(0.1, Math.round(initS * 100) / 100));

    return {
      itemId: currentState?.itemId || 'item-new',
      stability: initSRounded,
      difficulty: Math.round(initD * 100) / 100,
      repetitionCount: reps,
      lapseCount: lapses,
      lastReviewDate: today,
      nextReviewDate: nextReviewDateStr,
      retrievability: Math.round(calculateRetrievability(intervalDays, initS) * 100) / 100,
      mastered: initSRounded >= 21 || reps >= 4
    };
  }

  // Case 2: Subsequent Review (currentState.repetitionCount > 0)
  const lastDate = parseDateSafely(currentState.lastReviewDate);
  const elapsedDays = Math.max(0, Math.floor((currDate.getTime() - lastDate.getTime()) / (1000 * 3600 * 24)));

  let newD = currentState.difficulty;
  let newS = currentState.stability;
  let lapses = currentState.lapseCount;
  let reps = currentState.repetitionCount + 1;

  // 1. Update Difficulty D
  if (rating === 1) {
    newD = Math.min(10.0, currentState.difficulty + W[5]);
  } else if (rating === 2) {
    newD = currentState.difficulty;
  } else {
    newD = Math.max(1.0, currentState.difficulty - W[5]);
  }

  // 2. Update Stability S
  if (rating === 1) {
    // Lapse / Recall Failure (sharp stability decrease)
    lapses += 1;
    const retrievability = calculateRetrievability(elapsedDays, currentState.stability);
    const sLapse = W[11] * Math.pow(newD, -W[12]) * Math.pow(currentState.stability + 1, W[13]) * Math.exp(W[14] * (1 - retrievability));
    newS = Math.max(0.1, Math.min(Math.round(currentState.stability * 0.5 * 100) / 100, Math.round(sLapse * 100) / 100));
  } else {
    // Successful Recall (Good or Easy)
    const retrievability = calculateRetrievability(elapsedDays, currentState.stability);
    const hardPenalty = rating === 2 ? 1.0 : 1.35;
    const factor = Math.exp(W[8]) * (11 - newD) * Math.pow(currentState.stability, -W[9]) * (Math.exp((1 - retrievability) * W[10]) - 1) * hardPenalty;
    const stabilityGrowth = elapsedDays === 0 ? 0 : Math.max(0, factor);
    newS = Math.max(1.0, currentState.stability * (1 + stabilityGrowth));
  }

  // Cap maximum stability to 36,500 days (100 years): state.stability = Math.min(36500, Math.max(0.1, newStability));
  newS = Math.min(36500, Math.max(0.1, newS));

  // 3. Compute Next Review Date safely
  const intervalDays = Math.max(1, Math.min(36500, Math.round(newS)));
  const MAX_TIMESTAMP = 8.64e15; // JS Date max limit
  let nextTimestamp = currDate.getTime() + intervalDays * 86400000;
  if (isNaN(nextTimestamp) || nextTimestamp > MAX_TIMESTAMP || nextTimestamp < -MAX_TIMESTAMP) {
    nextTimestamp = MAX_TIMESTAMP;
  }
  const nextDate = new Date(nextTimestamp);
  let nextReviewDateStr: string;
  try {
    nextReviewDateStr = formatDateString(nextDate);
  } catch (_e) {
    nextReviewDateStr = formatDateString(new Date(MAX_TIMESTAMP));
  }

  const finalStability = Math.min(36500, Math.max(0.1, Math.round(newS * 100) / 100));

  return {
    itemId: currentState.itemId,
    stability: finalStability,
    difficulty: Math.round(newD * 100) / 100,
    repetitionCount: reps,
    lapseCount: lapses,
    lastReviewDate: today,
    nextReviewDate: nextReviewDateStr,
    retrievability: Math.round(calculateRetrievability(intervalDays, finalStability) * 100) / 100,
    mastered: finalStability >= 21 || reps >= 4
  };
}
