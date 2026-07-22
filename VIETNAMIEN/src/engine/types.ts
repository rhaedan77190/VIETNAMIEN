/**
 * Engine Domain Models & Interface Contracts for Spaced Repetition, Daily Scheduler, and Zero-Choice UI
 */

import type { CEFRLevel, VocabularyItem, GrammarRule, Exercise, DenseLessonModule } from '../types/curriculum';

export type ReviewRating = 0 | 1 | 2 | 3 | 4 | 5;
export type SessionPhase = 'teaching' | 'exercises' | 'srs_review' | 'completed';

export interface ExerciseHistoryLogEntry {
  id: string;
  timestamp: string; // ISO String
  dateStr: string;   // YYYY-MM-DD
  exerciseId: string;
  prompt: string;
  targetAnswer: string;
  userAnswer: string;
  isCorrect: boolean;
  rating: 1 | 2 | 3;
  level: CEFRLevel;
}

export interface SRSItemProgress {
  itemId: string;
  level: CEFRLevel;
  repetitionCount: number;
  repetition?: number;
  intervalDays: number;
  interval?: number;
  easeFactor: number;
  easinessFactor?: number;
  lastReviewedDate: string;
  nextReviewDate: string;
  history: Array<{
    date: string;
    rating: ReviewRating;
    interval?: number;
    easeFactor?: number;
    easinessFactor?: number;
  }>;
}

export type SRSItemState = SRSItemProgress;

export interface UserProgressState {
  currentLevel: CEFRLevel;
  streakCount: number;
  streakDays?: number;
  lastActiveDate: string;
  lastSessionDate?: string;
  itemProgressMap: Record<string, SRSItemProgress>;
  items?: Record<string, SRSItemProgress>;
  completedLessonIds: string[];
  totalSessionsCompleted: number;
  completedSessionCount?: number;
  totalExercisesCompleted: number;
  masteredItemIds?: string[];
  exerciseHistoryLog?: ExerciseHistoryLogEntry[];
}

export type UserProgress = UserProgressState;

export interface DailySession {
  sessionId: string;
  id?: string;
  date: string;
  level: CEFRLevel;
  phase?: SessionPhase;
  denseLesson?: DenseLessonModule;
  vocabularyItems: VocabularyItem[];
  grammarRules: GrammarRule[];
  exercises: Exercise[];
  srsReviewExercises?: Exercise[];
  reviewItemIds?: string[];
  newItemIds?: string[];
  currentIndex: number;
  isCompleted: boolean;
  completed?: boolean;
  results: ExerciseResult[];
}

export interface ExerciseResult {
  exerciseId: string;
  isCorrect: boolean;
  userAnswer: string;
  correctAnswer: string;
  explanation?: string;
  qualityRating?: ReviewRating;
  rating?: ReviewRating;
  feedback?: string;
  srsState?: any;
}

export interface SessionCompletionSummary {
  sessionId: string;
  id?: string;
  date?: string;
  totalExercises: number;
  correctCount: number;
  accuracyPercentage: number;
  streakCount?: number;
  streakDays?: number;
  newItemsLearned?: number;
  reviewsCompleted?: number;
  level: CEFRLevel;
  completedAt?: string;
  nextLevelUnlocked?: CEFRLevel;
}
