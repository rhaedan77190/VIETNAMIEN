/**
 * Draft v3 Empirical Stress & Challenge Test Suite (Vitest-Compatible)
 * 
 * Objective: Empirically challenge and stress-test Draft v3 implementation across:
 * 1. Multi-day SRS interval calculation and level promotion under the 3-step micro-loop.
 * 2. Web Speech API error boundaries and fallback handling when window.speechSynthesis is absent or throws errors.
 * 3. State machine integrity across multi-item sessions and edge cases (rapid step clicking, zero items, level transitions).
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { calculateNextSRSState, calculateSRSRetentionRate } from '../../src/engine/srs';
import { calculateNextSession, evaluateLevelProgression } from '../../src/engine/scheduler';
import { getCurrentDailySession, submitAnswer, completeDailySession, resetActiveSession } from '../../src/engine/ui';
import { loadUserProgress, saveUserProgress, clearUserProgress, getInitialUserProgress, ACTIVE_SESSION_STORAGE_KEY } from '../../src/engine/progress';
import { speakTurkish, isSpeechSynthesisSupported } from '../../src/utils/speech';

describe('Draft v3 Empirical Stress & Challenge Suite', () => {
  beforeEach(() => {
    clearUserProgress();
    resetActiveSession();
  });

  // =========================================================================
  // SECTION 1: Multi-day SRS Interval Calculation & Level Promotion
  // =========================================================================
  describe('SECTION 1: Multi-day SRS & Level Promotion Stress', () => {
    it('SRS-1.1: Multi-day interval expansion sequence (Day 1: 1d, Day 2: 6d, Day 8: 17d, Day 25: 49d)', () => {
      let state: any = undefined;

      // Day 1: First review, rating 5
      state = calculateNextSRSState(state, 'item-test-1', 'A2', 5, '2026-07-01');
      expect(state.repetition).toBe(1);
      expect(state.interval).toBe(1);
      expect(state.nextReviewDate).toBe('2026-07-02');

      // Day 2: Second review on new calendar date, rating 5
      state = calculateNextSRSState(state, 'item-test-1', 'A2', 5, '2026-07-02');
      expect(state.repetition).toBe(2);
      expect(state.interval).toBe(6);
      expect(state.nextReviewDate).toBe('2026-07-08');

      // Day 8: Third review, rating 5 (EF = 2.8, interval = round(6 * 2.8) = round(16.8) = 17)
      state = calculateNextSRSState(state, 'item-test-1', 'A2', 5, '2026-07-08');
      expect(state.repetition).toBe(3);
      expect(state.interval).toBe(17);
      expect(state.nextReviewDate).toBe('2026-07-25');

      // Day 25: Fourth review, rating 5 (EF = 2.9, interval = round(17 * 2.9) = round(49.3) = 49)
      state = calculateNextSRSState(state, 'item-test-1', 'A2', 5, '2026-07-25');
      expect(state.repetition).toBe(4);
      expect(state.interval).toBe(49);
      expect(state.nextReviewDate).toBe('2026-09-12');
    });

    it('SRS-1.2: Intra-session same-day review cap vs multi-day progression', () => {
      let state: any = undefined;

      // Review 1 on 2026-07-01 (Rating 5)
      state = calculateNextSRSState(state, 'item-same-day', 'A2', 5, '2026-07-01');
      expect(state.repetition).toBe(1);
      expect(state.interval).toBe(1);

      // Review 2 on SAME day 2026-07-01 (Rating 5)
      state = calculateNextSRSState(state, 'item-same-day', 'A2', 5, '2026-07-01');
      expect(state.repetition).toBe(1);
      expect(state.interval).toBe(1);

      // Review 3 on SAME day 2026-07-01 (Rating 5)
      state = calculateNextSRSState(state, 'item-same-day', 'A2', 5, '2026-07-01');
      expect(state.repetition).toBe(1);
      expect(state.interval).toBe(1);

      // Review 4 on NEXT day 2026-07-02 (Rating 5)
      state = calculateNextSRSState(state, 'item-same-day', 'A2', 5, '2026-07-02');
      expect(state.repetition).toBe(2);
      expect(state.interval).toBe(6);
    });

    it('SRS-1.3: 365-day interval ceiling hard cap under perfect reviews over 180 days', () => {
      let state: any = undefined;
      let currentDate = '2026-01-01';

      for (let i = 0; i < 20; i++) {
        state = calculateNextSRSState(state, 'cap-item', 'A2', 5, currentDate);
        currentDate = state.nextReviewDate;
      }

      expect(state.interval).toBeLessThanOrEqual(365);
      expect(state.interval).toBe(365);
    });

    it('SRS-1.4: Ease Factor floor (1.3) under continuous failure ratings (0-2)', () => {
      let state: any = undefined;
      for (let i = 0; i < 100; i++) {
        state = calculateNextSRSState(state, 'fail-item', 'A2', 0, `2026-07-${(i % 28) + 1}`);
      }

      expect(state.easinessFactor).toBeGreaterThanOrEqual(1.3);
      expect(state.repetition).toBe(0);
      expect(state.interval).toBe(1);
    });

    it('SRS-1.5: Multi-day 3-step micro-loop level promotion (A2 -> B1)', () => {
      let progress = getInitialUserProgress();
      expect(progress.currentLevel).toBe('A2');

      // Populate 20 mastered items for A2 level
      for (let i = 1; i <= 20; i++) {
        const itemId = `vocab-a2-item-${i.toString().padStart(4, '0')}`;
        progress.itemProgressMap[itemId] = {
          itemId,
          level: 'A2',
          repetitionCount: 2,
          intervalDays: 6,
          easinessFactor: 2.5,
          lastReviewedDate: '2026-07-01',
          nextReviewDate: '2026-07-07',
          history: [{ date: '2026-07-01', rating: 5 }]
        };
        progress.masteredItemIds.push(itemId);
      }

      saveUserProgress(progress);

      // Trigger level evaluation via calculateNextSession
      const nextSession = calculateNextSession(progress, '2026-07-02');
      expect(nextSession.level).toBe('B1');

      const updatedProgress = loadUserProgress();
      expect(updatedProgress.currentLevel).toBe('B1');
    });

    it('SRS-1.6: Calculate SRS retention rate accuracy across mixed review history', () => {
      const mockUserProgress = {
        items: {
          item1: { history: [{ rating: 5 }, { rating: 4 }, { rating: 5 }] }, // 3/3 pass
          item2: { history: [{ rating: 1 }, { rating: 5 }] },               // 1/2 pass
          item3: { history: [{ rating: 2 }, { rating: 2 }] }                // 0/2 pass
        }
      };

      const retention = calculateSRSRetentionRate(mockUserProgress);
      expect(retention).toBe(57.1);
    });
  });

  // =========================================================================
  // SECTION 2: Web Speech API Error Boundaries & Fallback Handling
  // =========================================================================
  describe('SECTION 2: Web Speech API Error Boundaries Stress', () => {
    it('SPEECH-2.1: Handling when window/speechSynthesis is unsupported or fails', () => {
      let errorCalled = false;
      let errorMessage = '';
      
      const win = typeof window !== 'undefined' ? window : (globalThis as any);
      const originalSynth = win.speechSynthesis;
      delete win.speechSynthesis;

      const supported = isSpeechSynthesisSupported();
      expect(supported).toBe(false);

      const result = speakTurkish('Merhaba', {
        onError: (err) => {
          errorCalled = true;
          errorMessage = String(err);
        }
      });

      expect(result).toBe(false);
      expect(errorCalled).toBe(true);
      expect(errorMessage).toContain('unsupported');

      if (originalSynth !== undefined) {
        win.speechSynthesis = originalSynth;
      }
    });

    it('SPEECH-2.2: Handling when speechSynthesis.speak throws an exception', () => {
      let errorPassedToCallback: any = null;
      
      const win = typeof window !== 'undefined' ? window : (globalThis as any);
      const originalSynth = win.speechSynthesis;
      const originalUtterance = win.SpeechSynthesisUtterance;

      win.speechSynthesis = {
        cancel: () => {},
        speak: () => {
          throw new Error('NotAllowedError: Speech synthesis user gesture required.');
        },
        getVoices: () => []
      };
      win.SpeechSynthesisUtterance = class MockUtterance {
        lang = '';
        rate = 1;
        pitch = 1;
        text = '';
        constructor(text: string) { this.text = text; }
      };

      expect(isSpeechSynthesisSupported()).toBe(true);

      const result = speakTurkish('Teşekkür ederim', {
        onError: (err) => {
          errorPassedToCallback = err;
        }
      });

      expect(result).toBe(false);
      expect(errorPassedToCallback).not.toBeNull();
      expect(errorPassedToCallback.message).toContain('NotAllowedError');

      if (originalSynth !== undefined) win.speechSynthesis = originalSynth;
      else delete win.speechSynthesis;
      if (originalUtterance !== undefined) win.SpeechSynthesisUtterance = originalUtterance;
      else delete win.SpeechSynthesisUtterance;
    });

    it('SPEECH-2.3: Resilience when speechSynthesis.getVoices throws an exception', () => {
      const win = typeof window !== 'undefined' ? window : (globalThis as any);
      const originalSynth = win.speechSynthesis;
      const originalUtterance = win.SpeechSynthesisUtterance;

      win.speechSynthesis = {
        cancel: () => {},
        speak: () => {},
        getVoices: () => {
          throw new Error('Speech synthesis engine disconnected');
        }
      };
      win.SpeechSynthesisUtterance = class MockUtterance {
        lang = '';
        constructor() {}
      };

      let caughtError: any = null;
      const result = speakTurkish('Günaydın', {
        onError: (err) => { caughtError = err; }
      });

      expect(result).toBe(false);
      expect(caughtError).not.toBeNull();

      if (originalSynth !== undefined) win.speechSynthesis = originalSynth;
      else delete win.speechSynthesis;
      if (originalUtterance !== undefined) win.SpeechSynthesisUtterance = originalUtterance;
      else delete win.SpeechSynthesisUtterance;
    });
  });

  // =========================================================================
  // SECTION 3: State Machine Integrity & Edge Cases
  // =========================================================================
  describe('SECTION 3: State Machine Integrity & Edge Cases Stress', () => {
    it('STATE-3.1: Zero-item daily session handling', () => {
      const emptySession: any = {
        sessionId: 'empty-session',
        id: 'empty-session',
        date: '2026-07-21',
        level: 'A2',
        vocabularyItems: [],
        grammarRules: [],
        exercises: [],
        currentIndex: 0,
        isCompleted: true,
        completed: true,
        results: []
      };

      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(ACTIVE_SESSION_STORAGE_KEY, JSON.stringify(emptySession));
      }

      const session = getCurrentDailySession('2026-07-21');
      expect(session.exercises.length).toBe(0);

      const summary = completeDailySession('2026-07-21');
      expect(summary.totalExercises).toBe(0);
      expect(summary.accuracyPercentage).toBe(100);
    });

    it('STATE-3.2: Rapid out-of-order and duplicate answer submissions', () => {
      const session = getCurrentDailySession('2026-07-21');
      expect(session.exercises.length).toBeGreaterThan(0);

      const firstExId = session.exercises[0].id;

      const res1 = submitAnswer(firstExId, 'test-answer-1', '2026-07-21');
      expect(res1.exerciseId).toBe(firstExId);

      const res2 = submitAnswer(firstExId, 'test-answer-2', '2026-07-21');
      expect(res2.exerciseId).toBe(firstExId);

      const updatedSession = getCurrentDailySession('2026-07-21');
      expect(updatedSession.currentIndex).toBeLessThanOrEqual(updatedSession.exercises.length);
    });

    it('STATE-3.3: Storage recovery on corrupted JSON and invalid level strings', () => {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('turkish_app_user_progress', '{ invalid json: true, ');
        localStorage.setItem(ACTIVE_SESSION_STORAGE_KEY, 'CORRUPT_SESSION');
      }

      const progress = loadUserProgress();
      expect(progress.currentLevel).toBe('A2');

      const session = getCurrentDailySession('2026-07-21');
      expect(session.level).toBe('A2');
    });

    it('STATE-3.4: Invalid level string fallback (e.g. "Z9", null, empty)', () => {
      const badProgress: any = getInitialUserProgress();
      badProgress.currentLevel = 'INVALID_LEVEL_Z9';
      saveUserProgress(badProgress);

      const level = evaluateLevelProgression(badProgress);
      expect(level).toBe('A2');

      const session = calculateNextSession(badProgress, '2026-07-21');
      expect(session.level).toBe('A2');
    });

    it('STATE-3.5: Full multi-step session completion lifecycle', () => {
      let session = getCurrentDailySession('2026-07-21');
      const totalEx = session.exercises.length;
      expect(totalEx).toBe(25);

      for (let i = 0; i < totalEx; i++) {
        const ex = session.exercises[i];
        const correctAns = ex.type === 'multiple_choice'
          ? ex.options[ex.correctIndex]
          : (ex.type === 'fill_in_the_blank' ? ex.correctAnswers[0]
          : (ex.type === 'sentence_ordering' ? ex.targetSentence
          : (ex.type === 'translation' ? ex.correctTranslation
          : 'known')));

        const result = submitAnswer(ex.id, correctAns, '2026-07-21');
        expect(result.isCorrect).toBe(true);
      }

      const summary = completeDailySession('2026-07-21');
      expect(summary.accuracyPercentage).toBe(100);
      expect(summary.correctCount).toBe(totalEx);
      expect(summary.streakCount).toBe(1);
    });
  });
});
