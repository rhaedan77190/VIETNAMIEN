/**
 * User Progress LocalStorage State Manager & Recovery Handler
 */

import { CEFRLevel } from '../types/curriculum';
import { ExerciseHistoryLogEntry } from './types';

export const USER_PROGRESS_STORAGE_KEY = 'turkish_app_user_progress';
export const ACTIVE_SESSION_STORAGE_KEY = 'turkish_app_active_session';

export function getTodayString(): string {
  return new Date().toISOString().split('T')[0];
}

export function addDaysToDate(dateStr: string, days: number): string {
  const numDays = typeof days === 'number' && !isNaN(days) && isFinite(days) ? Math.round(days) : 0;
  const cleanDate = (dateStr || getTodayString()).split('T')[0];
  const parts = cleanDate.split('-').map(Number);
  if (parts.length === 3 && !parts.some(isNaN)) {
    const year = parts[0];
    const month = parts[1] - 1;
    const day = parts[2];
    const d = new Date(Date.UTC(year, month, day + numDays));
    return d.toISOString().split('T')[0];
  }
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + numDays);
  return d.toISOString().split('T')[0];
}

export function getInitialUserProgress(): any {
  return {
    currentLevel: 'A2',
    streakCount: 0,
    streakDays: 0,
    lastActiveDate: '',
    lastSessionDate: '',
    itemProgressMap: {},
    items: {},
    completedLessonIds: [],
    totalSessionsCompleted: 0,
    completedSessionCount: 0,
    masteredItemIds: [],
    exerciseHistoryLog: []
  };
}

export function sanitizeUserProgress(raw: any): any {
  const initial = getInitialUserProgress();
  if (!raw || typeof raw !== 'object') return initial;

  const validLevels: CEFRLevel[] = ['A2', 'B1', 'B2', 'C1', 'C2'];
  const currentLevel: CEFRLevel = validLevels.includes(raw.currentLevel) ? raw.currentLevel : 'A2';
  
  const streakCountNum = (typeof raw.streakCount === 'number' && raw.streakCount > 0) ? Math.floor(raw.streakCount) : 0;
  const streakDaysNum = (typeof raw.streakDays === 'number' && raw.streakDays > 0) ? Math.floor(raw.streakDays) : 0;
  const streakVal = Math.max(streakCountNum, streakDaysNum);
  
  const lastActiveDate = (typeof raw.lastActiveDate === 'string' && raw.lastActiveDate)
    ? raw.lastActiveDate
    : ((typeof raw.lastSessionDate === 'string' && raw.lastSessionDate) ? raw.lastSessionDate : '');
  const lastSessionDate = (typeof raw.lastSessionDate === 'string' && raw.lastSessionDate)
    ? raw.lastSessionDate
    : lastActiveDate;
  
  const completedLessonIds = Array.isArray(raw.completedLessonIds) ? raw.completedLessonIds.filter((id: any) => typeof id === 'string') : [];
  
  const totalSessionsCompleted = Math.max(
    typeof raw.totalSessionsCompleted === 'number' && raw.totalSessionsCompleted >= 0 ? Math.floor(raw.totalSessionsCompleted) : 0,
    typeof raw.completedSessionCount === 'number' && raw.completedSessionCount >= 0 ? Math.floor(raw.completedSessionCount) : 0
  );

  const itemProgressMap: Record<string, any> = {};

  const sourceMap = (raw.itemProgressMap && typeof raw.itemProgressMap === 'object' && !Array.isArray(raw.itemProgressMap))
    ? raw.itemProgressMap
    : ((raw.items && typeof raw.items === 'object' && !Array.isArray(raw.items)) ? raw.items : {});

  for (const [key, val] of Object.entries(sourceMap)) {
    if (val && typeof val === 'object') {
      const item = val as any;
      const itemId = (typeof item.itemId === 'string' && item.itemId) ? item.itemId : key;
      const rep = typeof item.repetitionCount === 'number' ? item.repetitionCount : (typeof item.repetition === 'number' ? item.repetition : 0);
      const interval = typeof item.intervalDays === 'number' ? item.intervalDays : (typeof item.interval === 'number' ? item.interval : 0);
      const ef = typeof item.easeFactor === 'number' && !isNaN(item.easeFactor) ? Math.max(1.3, item.easeFactor) : (typeof item.easinessFactor === 'number' && !isNaN(item.easinessFactor) ? Math.max(1.3, item.easinessFactor) : 2.5);
      const nextDate = typeof item.nextReviewDate === 'string' ? item.nextReviewDate : getTodayString();
      const lastDate = typeof item.lastReviewedDate === 'string' ? item.lastReviewedDate : getTodayString();

      const obj = {
        itemId: itemId,
        level: validLevels.includes(item.level) ? item.level : 'A2',
        repetitionCount: rep,
        repetition: rep,
        intervalDays: interval,
        interval: interval,
        easeFactor: ef,
        easinessFactor: ef,
        lastReviewedDate: lastDate,
        nextReviewDate: nextDate,
        history: Array.isArray(item.history) ? item.history : []
      };
      itemProgressMap[key] = obj;
    }
  }

  const masteredItemIds = Array.isArray(raw.masteredItemIds) ? raw.masteredItemIds.filter((id: any) => typeof id === 'string') : [];
  const exerciseHistoryLog: ExerciseHistoryLogEntry[] = Array.isArray(raw.exerciseHistoryLog) ? raw.exerciseHistoryLog : [];

  return {
    currentLevel,
    streakCount: streakVal,
    streakDays: streakVal,
    lastActiveDate,
    lastSessionDate,
    itemProgressMap,
    items: itemProgressMap,
    completedLessonIds,
    totalSessionsCompleted,
    completedSessionCount: totalSessionsCompleted,
    masteredItemIds,
    exerciseHistoryLog
  };
}

export function loadUserProgress(): any {
  try {
    if (typeof localStorage === 'undefined' || typeof localStorage.getItem !== 'function') return getInitialUserProgress();
    const data = localStorage.getItem(USER_PROGRESS_STORAGE_KEY);
    if (!data) return getInitialUserProgress();
    return sanitizeUserProgress(JSON.parse(data));
  } catch {
    return getInitialUserProgress();
  }
}

export function saveUserProgress(progress: any): void {
  if (typeof localStorage === 'undefined' || typeof localStorage.setItem !== 'function') return;
  try {
    const sanitized = sanitizeUserProgress(progress);
    localStorage.setItem(USER_PROGRESS_STORAGE_KEY, JSON.stringify(sanitized));
  } catch {}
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
  const updatedProgress = {
    ...current,
    exerciseHistoryLog: updatedLogs
  };
  saveUserProgress(updatedProgress);
}

export function clearUserProgress(): void {
  if (typeof localStorage === 'undefined' || typeof localStorage.removeItem !== 'function') return;
  try {
    localStorage.removeItem(USER_PROGRESS_STORAGE_KEY);
    localStorage.removeItem(ACTIVE_SESSION_STORAGE_KEY);
  } catch {}
}
