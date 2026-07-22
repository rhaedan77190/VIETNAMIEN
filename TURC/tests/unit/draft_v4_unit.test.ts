import { describe, it, expect } from 'vitest';
import {
  getImmersionArticlesByLevel,
  getImmersionArticleById,
  breakdownSentenceToTokens,
  parseMorphologicalBreakdown
} from '../../src/data/curriculum/immersion';
import {
  formatGeminiPrompt,
  parseGeminiResponse
} from '../../src/services/gemini';
import {
  validateMorphemeCategoryOrder,
  validateAgglutinationOrder,
  getAgglutinationExerciseById
} from '../../src/data/curriculum/agglutination';


describe('Draft v4 Vitest Unit Test Suite', () => {
  describe('Immersion Module', () => {
    it('should retrieve articles across CEFR levels', () => {
      const a2Articles = getImmersionArticlesByLevel('A2');
      expect(a2Articles.length).toBeGreaterThan(0);
      expect(a2Articles[0].cefrLevel).toBe('A2');
    });

    it('should breakdown sentence into morphological tokens', () => {
      const sentence = 'Ahmet her sabah saat yedide uyanır';
      const tokens = breakdownSentenceToTokens(sentence);
      expect(tokens.length).toBeGreaterThan(0);
      expect(tokens[0].token).toBe('Ahmet');
    });

    it('should parse morphological tokens into root and suffixes', () => {
      const article = getImmersionArticleById('immersion-a2-article-1')!;
      const tokens = article.paragraphs[0].sentences[0].tokens;
      const parsed = parseMorphologicalBreakdown(tokens as any);
      expect(parsed.root?.token).toBeDefined();
      expect(parsed.roles.length).toBeGreaterThan(0);
    });
  });

  describe('Gemini Service Module', () => {
    const scenario = {
      id: 'cafe-istanbul-a2',
      title: 'Ordering Food in an Istanbul Cafe',
      level: 'A2',
      roleplayContext: 'Waiter in Istanbul cafe',
      aiPersona: 'Ahmet Bey'
    };

    it('should format system prompt with scenario context', () => {
      const prompt = formatGeminiPrompt('Bir çay lütfen', scenario);
      expect(prompt).toContain('Ordering Food in an Istanbul Cafe');
      expect(prompt).toContain('Ahmet Bey');
    });

    it('should parse JSON response candidate text', () => {
      const rawJson = JSON.stringify({
        replyText: 'Çayınız geliyor',
        correction: null,
        naturalAlternative: null
      });
      const parsed = parseGeminiResponse(rawJson);
      expect(parsed.replyText).toBe('Çayınız geliyor');
    });
  });

  describe('Agglutination Order Validator', () => {
    it('should validate morpheme category hierarchy order', () => {
      expect(validateMorphemeCategoryOrder(['root', 'negation', 'tense_aspect', 'person_agreement'])).toBe(true);
      expect(validateMorphemeCategoryOrder(['tense_aspect', 'root'])).toBe(false);
    });

    it('should validate agglutination sequence correctness', () => {
      const exercise = getAgglutinationExerciseById('agglut-a2-gelmedim')!;
      const result = validateAgglutinationOrder(['gel-root', 'gel-neg', 'gel-tense', 'gel-person'], exercise);
      expect(result.isValidOrder).toBe(true);
      expect(result.isCorrect).toBe(true);
      expect(result.constructedText).toBe('gelmedim');
    });
  });
});
