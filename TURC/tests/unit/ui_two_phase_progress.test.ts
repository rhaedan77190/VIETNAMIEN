// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest';
import { calculateSRSRetentionRate } from '../../src/engine/srs';
import { getVocabularyMasteryStats, getAllVocabularyItems } from '../../src/data/curriculum/repository';
import { renderZeroChoiceUI } from '../../src/engine/ui';
import { clearUserProgress, getInitialUserProgress } from '../../src/engine/progress';

describe('Draft v2 UI Two-Phase & Premium Visual Progress Tracking Unit Tests', () => {
  beforeEach(() => {
    clearUserProgress();
  });

  describe('calculateSRSRetentionRate', () => {
    it('should return 100.0% when user progress map is empty', () => {
      const progress = getInitialUserProgress();
      const rate = calculateSRSRetentionRate(progress);
      expect(rate).toEqual(100.0);
    });

    it('should dynamically calculate accurate SRS memory retention percentage from review history logs', () => {
      const progress = getInitialUserProgress();
      progress.itemProgressMap = {
        'item-1': {
          itemId: 'item-1',
          history: [
            { rating: 5 },
            { rating: 4 },
            { rating: 1 },
            { rating: 5 }
          ]
        },
        'item-2': {
          itemId: 'item-2',
          history: [
            { rating: 5 }
          ]
        }
      };

      // 4 out of 5 reviews had rating >= 3 => 80.0%
      const rate = calculateSRSRetentionRate(progress);
      expect(rate).toEqual(80.0);
    });
  });

  describe('getVocabularyMasteryStats', () => {
    it('should return 0 mastered items out of total vocabulary quota for a new user', () => {
      const progress = getInitialUserProgress();
      const stats = getVocabularyMasteryStats(progress);
      const expectedTotal = getAllVocabularyItems().length;
      expect(stats.masteredCount).toEqual(0);
      expect(stats.totalCount).toEqual(expectedTotal);
    });

    it('should correctly aggregate mastered item IDs and SRS interval milestone items', () => {
      const progress = getInitialUserProgress();
      progress.masteredItemIds = ['vocab-a2-yurume', 'vocab-a2-okumak'];
      progress.itemProgressMap = {
        'vocab-a2-yazmak': { itemId: 'vocab-a2-yazmak', intervalDays: 6, repetitionCount: 2 }
      };

      const stats = getVocabularyMasteryStats(progress);
      const expectedTotal = getAllVocabularyItems().length;
      expect(stats.masteredCount).toEqual(3);
      expect(stats.totalCount).toEqual(expectedTotal);
    });
  });

  describe('renderZeroChoiceUI Phase 1 & 2 DOM Integration', () => {
    it('should render all premium progress badges and Phase 1 / Phase 2 DOM elements', () => {
      const container = document.createElement('div');
      renderZeroChoiceUI(container, '2026-07-21');

      const levelBadge = container.querySelector('#level-badge');
      expect(levelBadge).not.toBeNull();
      expect(levelBadge?.textContent).toContain('Level: A2');

      const srsBadge = container.querySelector('#srs-retention-badge');
      expect(srsBadge).not.toBeNull();
      expect(srsBadge?.getAttribute('data-testid')).toEqual('srs-retention-rate');

      const vocabBadge = container.querySelector('#vocab-mastery-counter');
      expect(vocabBadge).not.toBeNull();
      expect(vocabBadge?.getAttribute('data-testid')).toEqual('vocab-mastery-counter');

      const progressBar = container.querySelector('#progress-bar');
      expect(progressBar).not.toBeNull();

      const phase1View = container.querySelector('#teaching-concept-view');
      expect(phase1View).not.toBeNull();

      const startExercisesBtn = container.querySelector('#start-exercises-btn');
      expect(startExercisesBtn).not.toBeNull();

      const exerciseCard = container.querySelector('#exercise-card');
      expect(exerciseCard).not.toBeNull();
    });
  });
});
