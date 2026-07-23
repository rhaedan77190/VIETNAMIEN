import type { UserProgressState, CEFRLevel, ExerciseHistoryLogEntry } from '../types';
import type { DailySession } from './types';

const STORAGE_KEY = 'vietnamien_nord_user_progress_v1';
export const ACTIVE_SESSION_STORAGE_KEY = 'vietnamien_nord_active_session_v1';

export function loadActiveSession(): DailySession | null {
  try {
    if (typeof localStorage === 'undefined' || typeof localStorage.getItem !== 'function') return null;
    const raw = localStorage.getItem(ACTIVE_SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && Array.isArray(parsed.exercises) && typeof parsed.currentIndex === 'number') {
      return parsed as DailySession;
    }
    return null;
  } catch (e) {
    return null;
  }
}

export function saveActiveSession(session: DailySession): void {
  try {
    if (typeof localStorage !== 'undefined' && typeof localStorage.setItem === 'function') {
      localStorage.setItem(ACTIVE_SESSION_STORAGE_KEY, JSON.stringify(session));
    }
  } catch (e) {
    console.error('Failed to save active session', e);
  }
}

export function clearActiveSession(): void {
  try {
    if (typeof localStorage !== 'undefined' && typeof localStorage.removeItem === 'function') {
      localStorage.removeItem(ACTIVE_SESSION_STORAGE_KEY);
    }
  } catch (e) {}
}

export function getInitialUserProgress(): UserProgressState {
  return {
    currentLevel: 'A1',
    streakCount: 1,
    streakDays: 1,
    lastActiveDate: new Date().toISOString().split('T')[0],
    lastSessionDate: new Date().toISOString().split('T')[0],
    itemProgressMap: {},
    items: {},
    completedLessonIds: [],
    totalSessionsCompleted: 0,
    completedSessionCount: 0,
    totalExercisesCompleted: 0,
    masteredItemIds: [],
    exerciseHistoryLog: []
  };
}

export const getDefaultUserProgress = getInitialUserProgress;

export function loadUserProgress(): UserProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getInitialUserProgress();
    const parsed = JSON.parse(raw);
    return {
      currentLevel: parsed.currentLevel || 'A1',
      streakCount: parsed.streakCount || parsed.streakDays || 0,
      streakDays: parsed.streakDays || parsed.streakCount || 0,
      lastActiveDate: parsed.lastActiveDate || '',
      lastSessionDate: parsed.lastSessionDate || parsed.lastActiveDate || '',
      itemProgressMap: parsed.itemProgressMap || {},
      items: parsed.items || parsed.itemProgressMap || {},
      completedLessonIds: parsed.completedLessonIds || [],
      totalSessionsCompleted: parsed.totalSessionsCompleted || 0,
      completedSessionCount: parsed.completedSessionCount || parsed.totalSessionsCompleted || 0,
      totalExercisesCompleted: parsed.totalExercisesCompleted || 0,
      masteredItemIds: parsed.masteredItemIds || [],
      exerciseHistoryLog: parsed.exerciseHistoryLog || []
    };
  } catch (e) {
    return getInitialUserProgress();
  }
}

export function saveUserProgress(progress: UserProgressState): void {
  try {
    if (typeof localStorage !== 'undefined' && typeof localStorage.setItem === 'function') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    }
  } catch (e) {
    console.error('Failed to save progress', e);
  }
}

export function updateStreak(progress: UserProgressState): UserProgressState {
  const today = new Date().toISOString().split('T')[0];
  const lastDate = progress.lastActiveDate;

  if (lastDate === today) return progress;

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split('T')[0];

  let newStreak = progress.streakCount || 0;
  if (lastDate === yesterdayStr) {
    newStreak += 1;
  } else if (!lastDate) {
    newStreak = 1;
  } else {
    newStreak = 1;
  }

  const updated: UserProgressState = {
    ...progress,
    streakCount: newStreak,
    streakDays: newStreak,
    lastActiveDate: today,
    lastSessionDate: today
  };

  saveUserProgress(updated);
  return updated;
}

export function logExerciseToHistory(entry: Omit<ExerciseHistoryLogEntry, 'id' | 'timestamp' | 'dateStr'>): void {
  const current = loadUserProgress();
  const now = new Date();
  const newLog: ExerciseHistoryLogEntry = {
    ...entry,
    id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: now.toISOString(),
    dateStr: now.toISOString().split('T')[0]
  };
  const updatedLogs = [...(current.exerciseHistoryLog || []), newLog];
  const updatedProgress: UserProgressState = {
    ...current,
    totalExercisesCompleted: (current.totalExercisesCompleted || 0) + 1,
    exerciseHistoryLog: updatedLogs
  };
  saveUserProgress(updatedProgress);
}
