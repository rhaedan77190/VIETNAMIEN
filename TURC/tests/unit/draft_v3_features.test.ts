// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest';
import { speakTurkish, isSpeechSynthesisSupported } from '../../src/utils/speech';
import { getAllVocabularyItems, getVocabularyMasteryStats } from '../../src/data/curriculum/repository';
import { clearUserProgress, getInitialUserProgress, saveUserProgress, loadUserProgress } from '../../src/engine/progress';
import { evaluateLevelProgression } from '../../src/engine/scheduler';
import { renderZeroChoiceUI } from '../../src/engine/ui';

describe('Draft v3 Core Feature Unit Tests', () => {
  beforeEach(() => {
    clearUserProgress();
  });

  describe('R2: Web Speech API Audio Pronunciation Utility', () => {
    it('should confirm SpeechSynthesis support and trigger Turkish utterance with tr-TR locale', () => {
      expect(isSpeechSynthesisSupported()).toBe(true);

      const result = speakTurkish('Merhaba dünya');
      expect(result).toBe(true);

      const synth = (window as any).speechSynthesis;
      expect(synth.lastUtterance).not.toBeNull();
      expect(synth.lastUtterance.text).toEqual('Merhaba dünya');
      expect(synth.lastUtterance.lang).toEqual('tr-TR');
    });

    it('should safely return false when empty text is provided', () => {
      const result = speakTurkish('   ');
      expect(result).toBe(false);
    });
  });

  describe('R4: Vocabulary Vault Data Pipeline & Filter Logic', () => {
    it('should load all curriculum vocabulary items and calculate stats correctly', () => {
      const allVocab = getAllVocabularyItems();
      expect(allVocab.length).toBeGreaterThan(50);

      const progress = getInitialUserProgress();
      const stats = getVocabularyMasteryStats(progress);
      expect(stats.masteredCount).toEqual(0);
      expect(stats.totalCount).toEqual(allVocab.length);
    });

    it('should correctly flag items as mastered when intervalDays >= 3', () => {
      const progress = getInitialUserProgress();
      progress.itemProgressMap = {
        'vocab-a2-yurume': {
          itemId: 'vocab-a2-yurume',
          intervalDays: 6,
          repetitionCount: 2
        }
      };
      saveUserProgress(progress);

      const stats = getVocabularyMasteryStats(loadUserProgress());
      expect(stats.masteredCount).toEqual(1);
    });
  });

  describe('R3: CEFR Level Progression & Streak Flame Data', () => {
    it('should evaluate level progression from A2 to B1 when milestone threshold is reached', () => {
      const progress = getInitialUserProgress();
      progress.currentLevel = 'A2';
      // Fill mastered items to satisfy level advancement
      const allA2Vocab = getAllVocabularyItems().filter(i => i.cefrLevel === 'A2');
      progress.masteredItemIds = allA2Vocab.map(i => i.id);
      saveUserProgress(progress);

      const nextLevel = evaluateLevelProgression(progress);
      expect(nextLevel).toEqual('B1');
    });
  });

  describe('R1: 3-Step Micro-Loop DOM Elements', () => {
    it('should render all 3-step micro-loop components and controls', () => {
      const container = document.createElement('div');
      renderZeroChoiceUI(container, '2026-07-21');

      const appHeader = container.querySelector('#app-header');
      expect(appHeader).not.toBeNull();

      const levelBadge = container.querySelector('#level-badge');
      expect(levelBadge).not.toBeNull();

      const streakBadge = container.querySelector('#streak-badge');
      expect(streakBadge).not.toBeNull();

      const vaultBtn = container.querySelector('#open-vault-btn');
      expect(vaultBtn).not.toBeNull();

      const exerciseCard = container.querySelector('#exercise-card');
      expect(exerciseCard).not.toBeNull();

      const audioBtn = container.querySelector('#audio-btn');
      expect(audioBtn).not.toBeNull();
    });
  });
});
