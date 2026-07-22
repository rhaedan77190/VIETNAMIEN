/**
 * Spaced Repetition System (SRS) Core Engine - FSRS-5 Implementation with SM-2 Compatibility
 */

import { ReviewRating } from './types';
import { CEFRLevel } from '../types/curriculum';
import { getCurriculumItemById } from '../data/curriculum/repository';
import { loadUserProgress, saveUserProgress, sanitizeUserProgress, getTodayString, addDaysToDate } from './progress';
import { updateFSRSState, FSRSState, createInitialFSRSState, calculateRetrievability } from './fsrs';

export { getTodayString, addDaysToDate, updateFSRSState, createInitialFSRSState, calculateRetrievability };
export type { FSRSState };

export function calculateNextSRSState(
  prevState: any | undefined,
  itemId: string,
  level: CEFRLevel,
  rating: ReviewRating,
  currentDateStr?: string
): any {
  const today = currentDateStr || getTodayString();
  const ef = prevState ? (prevState.easinessFactor ?? prevState.easeFactor ?? 2.5) : 2.5;
  const repetition = prevState ? (prevState.repetition ?? prevState.repetitionCount ?? 0) : 0;
  const interval = prevState ? (prevState.interval ?? prevState.intervalDays ?? 0) : 0;
  const history = prevState && Array.isArray(prevState.history) ? [...prevState.history] : [];

  // FSRS-5 Rating Grade Mapping: 1: À revoir (Again), 2: Bien (Good), 3: Parfait (Easy)
  const fsrsRating: 1 | 2 | 3 = rating <= 1 ? 1 : (rating <= 3 ? (rating === 3 && !prevState ? 2 : (rating as 1|2|3)) : (rating === 4 ? 2 : 3));

  const fsrsPrev: FSRSState = prevState ? {
    itemId: prevState.itemId || itemId,
    stability: prevState.stability ?? (prevState.intervalDays || prevState.interval || 0.4025),
    difficulty: prevState.difficulty ?? 3.173,
    repetitionCount: prevState.repetitionCount ?? prevState.repetition ?? 0,
    lapseCount: prevState.lapseCount ?? 0,
    lastReviewDate: prevState.lastReviewedDate || prevState.lastReviewDate || today,
    nextReviewDate: prevState.nextReviewDate || today,
    retrievability: prevState.retrievability ?? 1.0,
    mastered: prevState.mastered ?? false
  } : createInitialFSRSState(itemId);

  const fsrsResult = updateFSRSState(fsrsPrev, fsrsRating, today);

  const q = rating;
  let newEF = ef + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  if (newEF < 1.3) newEF = 1.3;
  newEF = Math.round(newEF * 100) / 100;

  let newRepetition: number;
  let newInterval: number;

  const lastReviewedDate = prevState ? prevState.lastReviewedDate : '';
  const isSameDayReview = lastReviewedDate === today;

  if (rating < 3) {
    newRepetition = 0;
    newInterval = 1;
  } else if (isSameDayReview) {
    // Intra-session same-day review cap: maintain current repetition stage & interval
    newRepetition = Math.max(1, repetition);
    newInterval = Math.max(1, interval);
  } else {
    // Multi-day spaced repetition increment (first review on new calendar date)
    newRepetition = repetition + 1;
    if (newRepetition === 1) {
      newInterval = 1;
    } else if (newRepetition === 2) {
      newInterval = 6;
    } else {
      newInterval = Math.round(interval * newEF);
    }
  }

  newInterval = Math.min(365, newInterval);

  const nextReviewDate = addDaysToDate(today, newInterval);

  history.push({
    date: today,
    rating,
    interval: newInterval,
    easinessFactor: newEF,
    easeFactor: newEF,
    stability: fsrsResult.stability,
    difficulty: fsrsResult.difficulty,
    retrievability: fsrsResult.retrievability
  });

  return {
    itemId,
    level,
    repetition: newRepetition,
    repetitionCount: newRepetition,
    interval: newInterval,
    intervalDays: newInterval,
    easinessFactor: newEF,
    easeFactor: newEF,
    stability: fsrsResult.stability,
    difficulty: fsrsResult.difficulty,
    retrievability: fsrsResult.retrievability,
    lapseCount: fsrsResult.lapseCount,
    mastered: fsrsResult.mastered,
    lastReviewedDate: today,
    nextReviewDate,
    history
  };
}

export function calculateSM2(
  prevState: any | undefined,
  rating: ReviewRating,
  itemId: string,
  dateStr?: string
): any {
  const curriculumItem = getCurriculumItemById(itemId);
  const level: CEFRLevel = curriculumItem ? (curriculumItem as any).cefrLevel || 'A2' : 'A2';
  return calculateNextSRSState(prevState, itemId, level, rating, dateStr);
}

export function getDueItems(progress: any, dateStr?: string): any[] {
  const today = dateStr || getTodayString();
  const results: any[] = [];

  const map = progress.itemProgressMap || progress.items || {};
  for (const item of Object.values(map)) {
    if ((item as any).nextReviewDate <= today) {
      results.push(item);
    }
  }

  return results;
}

export function recordItemReview(
  itemId: string,
  qualityRating: ReviewRating,
  currentDateStr?: string,
  progressOverride?: any
): any {
  const progress = progressOverride ? sanitizeUserProgress(progressOverride) : loadUserProgress();
  const curriculumItem = getCurriculumItemById(itemId);
  const level: CEFRLevel = curriculumItem ? (curriculumItem as any).cefrLevel || progress.currentLevel : progress.currentLevel;

  const map = progress.itemProgressMap || progress.items || {};
  const prevState = map[itemId];
  const nextState = calculateNextSRSState(prevState, itemId, level, qualityRating, currentDateStr);

  if (!progress.items) progress.items = {};
  progress.items[itemId] = nextState;
  if (!progress.itemProgressMap) progress.itemProgressMap = progress.items;
  progress.itemProgressMap[itemId] = nextState;

  if (!Array.isArray(progress.masteredItemIds)) {
    progress.masteredItemIds = [];
  }
  const isMastered = qualityRating >= 3 && (nextState.interval >= 3 || nextState.repetition >= 2);
  if (isMastered) {
    if (!progress.masteredItemIds.includes(itemId)) {
      progress.masteredItemIds.push(itemId);
    }
  } else {
    progress.masteredItemIds = progress.masteredItemIds.filter((id: string) => id !== itemId);
  }

  if (!progressOverride) {
    saveUserProgress(progress);
  }

  return progress;
}

/**
 * Calculates dynamic SRS Memory Retention Rate (%) from User Progress state.
 * Evaluates historical ratings across review logs in SRS engine state.
 */
export function calculateSRSRetentionRate(userProgress: any): number {
  const map = userProgress?.itemProgressMap || userProgress?.items || {};
  const items = Object.values(map) as any[];
  if (items.length === 0) return 100.0;

  let totalReviews = 0;
  let successfulReviews = 0;

  for (const item of items) {
    if (item && typeof item === 'object') {
      if (Array.isArray(item.history) && item.history.length > 0) {
        for (const entry of item.history) {
          totalReviews++;
          if (typeof entry.rating === 'number' && entry.rating >= 3) {
            successfulReviews++;
          }
        }
      } else {
        const rep = item.repetitionCount ?? item.repetition ?? 0;
        if (rep > 0) {
          totalReviews += rep;
          successfulReviews += rep;
        }
      }
    }
  }

  if (totalReviews === 0) return 100.0;
  const percentage = (successfulReviews / totalReviews) * 100;
  return Math.round(percentage * 10) / 10;
}

