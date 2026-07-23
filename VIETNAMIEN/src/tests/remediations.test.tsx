import { describe, it, expect } from 'vitest';
import { synonymMatcher, evaluateVietnameseAnswer } from '../components/cards/ExerciseCard';
import { ACTIVE_SESSION_STORAGE_KEY } from '../engine/progress';
import { EVERYDAY_VIETNAMESE_PHRASES } from '../components/DailyEverydayRepetitionStudio';
import expandedVocabData from '../data/curriculum/expanded_vocab.json';

describe('R1-R4 Remediations Unit & Integration Tests', () => {
  describe('R1: Pedagogical Harmonization & Synonym Matcher', () => {
    it('synonymMatcher matches primary target answer', () => {
      expect(synonymMatcher('Saluer', 'Saluer')).toBe(true);
      expect(synonymMatcher('saluer', 'Saluer')).toBe(true);
    });

    it('synonymMatcher matches slash-separated target answers flexibly', () => {
      expect(synonymMatcher('Bonjour', 'Saluer / Bonjour')).toBe(true);
      expect(synonymMatcher('saluer', 'Saluer / Bonjour')).toBe(true);
      expect(synonymMatcher('Saluer / Bonjour', 'Saluer / Bonjour')).toBe(true);
    });

    it('synonymMatcher matches synonyms passed in array', () => {
      expect(synonymMatcher('Excusez-moi', 'Pardon', ['Excusez-moi'])).toBe(true);
      expect(synonymMatcher('pardon', 'Pardon', ['Excusez-moi'])).toBe(true);
      expect(synonymMatcher('remercier', 'remercier', ['merci'])).toBe(true);
      expect(synonymMatcher('merci', 'remercier', ['merci'])).toBe(true);
    });

    it('synonymMatcher handles C2 French translation token flexibility', () => {
      expect(synonymMatcher('Je vous remercie beaucoup', 'Je vous remercie', ['Merci beaucoup'])).toBe(true);
    });

    it('evaluateVietnameseAnswer delegates to synonymMatcher', () => {
      expect(evaluateVietnameseAnswer('merci', 'remercier', ['merci'])).toBe(true);
    });

    it('handles null/undefined and strips zero-width spaces in synonymMatcher', () => {
      expect(synonymMatcher(null as any, 'Saluer')).toBe(false);
      expect(synonymMatcher(undefined as any, 'Saluer')).toBe(false);
      expect(synonymMatcher('\u200BSaluer\uFEFF', 'Saluer')).toBe(true);
    });

    it('expanded_vocab.json primary translations do not contain raw slashes', () => {
      let slashCount = 0;
      expandedVocabData.forEach(item => {
        if (item.translation && item.translation.includes('/')) {
          slashCount++;
        }
      });
      expect(slashCount).toBe(0);
    });
  });

  describe('R3: Persistence Session Storage Key', () => {
    it('ACTIVE_SESSION_STORAGE_KEY is strictly vietnamien_nord_active_session_v1', () => {
      expect(ACTIVE_SESSION_STORAGE_KEY).toBe('vietnamien_nord_active_session_v1');
    });
  });

  describe('R4: Everyday Repetition Studio Typo Fix', () => {
    it('item evp-1 contains "một ly" instead of "bir ly"', () => {
      const itemEvp1 = EVERYDAY_VIETNAMESE_PHRASES.find(p => p.id === 'evp-1');
      expect(itemEvp1).toBeDefined();
      expect(itemEvp1?.vietnamese).toContain('một ly');
      expect(itemEvp1?.vietnamese).not.toContain('bir ly');
    });
  });
});
