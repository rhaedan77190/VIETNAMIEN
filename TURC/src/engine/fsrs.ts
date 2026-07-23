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

/**
 * Creates initial FSRS-5 state for a newly encountered item.
 */
export function createInitialFSRSState(itemId: string, initialRating: 1 | 2 | 3 = 2): FSRSState {
  const W = DEFAULT_FSRS_WEIGHTS;
  const initialStability = Math.max(0.5, W[initialRating - 1] || 1.0);
  const initialDifficulty = Math.max(1.0, Math.min(10.0, W[4] - (initialRating - 3) * W[5]));
  const today = new Date().toISOString().split('T')[0];

  const nextDate = new Date();
  nextDate.setDate(nextDate.getDate() + Math.max(1, Math.round(initialStability)));
  const nextReviewDateStr = nextDate.toISOString().split('T')[0];

  return {
    itemId,
    stability: Math.round(initialStability * 100) / 100,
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

export function updateFSRSState(
  currentState: FSRSState | undefined,
  rating: 1 | 2 | 3,
  reviewDate?: string
): FSRSState {
  const currDate = parseDateSafely(reviewDate);
  const today = formatDateString(currDate);

  if (!currentState) {
    currentState = createInitialFSRSState('item-new');
  }

  const lastDate = parseDateSafely(currentState.lastReviewDate);
  const elapsedDays = Math.max(0, Math.floor((currDate.getTime() - lastDate.getTime()) / (1000 * 3600 * 24)));
  const W = DEFAULT_FSRS_WEIGHTS;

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
    // Lapse / Recall Failure (stability reduction strictly below S_old)
    lapses += 1;
    const sLapse = W[11] * Math.pow(newD, -W[12]) * Math.pow(currentState.stability + 1, W[13]);
    newS = Math.max(0.5, Math.min(Math.round(currentState.stability * 0.5 * 100) / 100, Math.round(sLapse * 100) / 100));
  } else {
    // Successful Recall (Good or Easy)
    const retrievability = calculateRetrievability(elapsedDays, currentState.stability);
    const hardPenalty = rating === 2 ? 1 : 1.3;
    const factor = Math.exp(W[8]) * (11 - newD) * Math.pow(currentState.stability, -W[9]) * (Math.exp((1 - retrievability) * W[10]) - 1) * hardPenalty;
    newS = Math.min(36500, Math.max(1.0, currentState.stability * (1 + factor)));
  }

  // 3. Compute Next Review Date
  const intervalDays = Math.min(36500, Math.max(1, Math.round(newS)));
  const nextDate = new Date(currDate.getTime());
  nextDate.setUTCDate(nextDate.getUTCDate() + intervalDays);
  const nextReviewDateStr = formatDateString(nextDate);

  const mastered = newS >= 21 || reps >= 4;

  return {
    itemId: currentState.itemId,
    stability: Math.round(newS * 100) / 100,
    difficulty: Math.round(newD * 100) / 100,
    repetitionCount: reps,
    lapseCount: lapses,
    lastReviewDate: today,
    nextReviewDate: nextReviewDateStr,
    retrievability: Math.round(calculateRetrievability(intervalDays, newS) * 100) / 100,
    mastered
  };
}
