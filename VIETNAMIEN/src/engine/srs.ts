import type { SRSItemState } from '../types';

/**
 * SuperMemo 2 (SM-2) Spaced Repetition Algorithm
 * Rating Scale:
 * 5 - Perfect recall with zero hesitation
 * 4 - Correct response after brief pause
 * 3 - Correct response with significant effort
 * 2 - Incorrect response, but remembered easily upon reveal
 * 1 - Incorrect response, remembered vaguely
 * 0 - Complete blackout
 */
export function calculateNextSRSState(
  currentState: SRSItemState | undefined,
  rating: number,
  todayStr: string = new Date().toISOString().split('T')[0]
): SRSItemState {
  const q = Math.max(0, Math.min(5, Math.round(rating)));
  let repetition = currentState?.repetitionCount ?? 0;
  let interval = currentState?.intervalDays ?? 0;
  let easeFactor = currentState?.easeFactor ?? 2.5;

  if (q >= 3) {
    if (repetition === 0) {
      interval = 1;
    } else if (repetition === 1) {
      interval = 6;
    } else {
      interval = Math.round(interval * easeFactor);
    }
    repetition += 1;
  } else {
    repetition = 0;
    interval = 1;
  }

  // Calculate new Ease Factor: EF' = EF + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
  easeFactor = easeFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  if (easeFactor < 1.3) {
    easeFactor = 1.3;
  }

  const nextDate = new Date();
  nextDate.setDate(nextDate.getDate() + interval);
  const nextReviewDate = nextDate.toISOString().split('T')[0];

  const history = currentState?.history ? [...currentState.history] : [];
  history.push({ date: todayStr, rating: q });

  return {
    itemId: currentState?.itemId || '',
    repetitionCount: repetition,
    intervalDays: interval,
    easeFactor: Number(easeFactor.toFixed(2)),
    nextReviewDate,
    lastReviewedDate: todayStr,
    history
  };
}

export function isItemDueForReview(itemState?: SRSItemState, todayStr: string = new Date().toISOString().split('T')[0]): boolean {
  if (!itemState) return false;
  return itemState.nextReviewDate <= todayStr;
}
