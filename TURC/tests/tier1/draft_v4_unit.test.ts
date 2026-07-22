/**
 * Tier 1 Unit Verification Suite for Draft v4 Features:
 * - Immersion.ts Data Structures & Morphological Token Breakdown
 * - Gemini Service Prompt Formatter & Parser
 * - Agglutination Order Validator & Category Hierarchy
 */

import { describe, it, expect, assert } from '../harness';
import {
  IMMERSION_ARTICLES,
  getImmersionArticlesByLevel,
  getImmersionArticleById,
  breakdownSentenceToTokens,
  parseMorphologicalBreakdown,
  validateImmersionArticle
} from '../../src/data/curriculum/immersion';
import {
  formatGeminiPrompt,
  parseGeminiResponse,
  DEFAULT_GEMINI_API_KEY
} from '../../src/services/gemini';
import {
  AGGLUTINATION_EXERCISES,
  validateMorphemeCategoryOrder,
  validateAgglutinationOrder,
  getAgglutinationExerciseById
} from '../../src/data/curriculum/agglutination';

describe('Tier 1: Draft v4 - Immersion Data Structures & Morphological Breakdown', () => {
  it('T1-IMM-1: verifies immersion articles exist across CEFR levels A2-C2', () => {
    const levels = ['A2', 'B1', 'B2', 'C1', 'C2'] as const;
    for (const level of levels) {
      const articles = getImmersionArticlesByLevel(level);
      assert.greaterThanOrEqual(articles.length, 1);
      const article = articles[0];
      assert.equal(article.cefrLevel, level);
      assert.truthy(article.title);
      assert.truthy(article.paragraphs.length > 0);
    }
  });

  it('T1-IMM-2: validates immersion article structure via validateImmersionArticle helper', () => {
    const article = getImmersionArticlesByLevel('A2')[0];
    assert.truthy(article);
    const isValid = validateImmersionArticle(article);
    assert.truthy(isValid);
  });

  it('T1-IMM-3: breaks down Turkish sentences into morphological tokens', () => {
    const sentence = 'Ahmet her sabah saat yedide uyanır';
    const tokens = breakdownSentenceToTokens(sentence);
    assert.greaterThan(tokens.length, 3);
    assert.equal(tokens[0].token, 'Ahmet');
    assert.equal(tokens[0].role, 'ROOT');
  });

  it('T1-IMM-4: parses token array into root, suffixes, and roles breakdown', () => {
    const article = getImmersionArticlesByLevel('A2')[0];
    const sentence = article.paragraphs[0].sentences[0];
    const tokens = breakdownSentenceToTokens(sentence.turkish);
    const parsed = parseMorphologicalBreakdown(tokens);

    assert.truthy(parsed.root);
    assert.equal(parsed.root?.token, tokens[0].token);
    assert.greaterThan(parsed.roles.length, 0);
    assert.contains(parsed.roles, 'ROOT');
  });
});

describe('Tier 1: Draft v4 - Gemini Service Prompt Formatter & Parser', () => {
  const sampleScenario = {
    id: 'cafe-istanbul-a2',
    title: 'Ordering Food in an Istanbul Cafe',
    level: 'A2',
    roleplayContext: 'You are Ahmet, waiter at a traditional cafe.',
    aiPersona: 'Ahmet Bey (Garson)'
  };

  it('T1-GEM-1: formats system instruction prompt containing scenario metadata and requirements', () => {
    const prompt = formatGeminiPrompt('Bir çay alabilir miyim?', sampleScenario);
    assert.contains(prompt, 'Ordering Food in an Istanbul Cafe');
    assert.contains(prompt, 'A2');
    assert.contains(prompt, 'Ahmet Bey (Garson)');
    assert.contains(prompt, 'replyText');
    assert.contains(prompt, 'correction');
  });

  it('T1-GEM-2: parses valid JSON string into GeminiConversationResponse', () => {
    const rawJson = JSON.stringify({
      replyText: 'Tabii ki, çayınız hemen geliyor.',
      correction: null,
      naturalAlternative: 'Bir çay alabilir miyim lütfen?'
    });

    const parsed = parseGeminiResponse(rawJson);
    assert.equal(parsed.replyText, 'Tabii ki, çayınız hemen geliyor.');
    assert.equal(parsed.correction, null);
    assert.equal(parsed.naturalAlternative, 'Bir çay alabilir miyim lütfen?');
  });

  it('T1-GEM-3: handles non-JSON plain text candidate responses gracefully', () => {
    const rawText = 'Hoş geldiniz! Ne arzu edersiniz?';
    const parsed = parseGeminiResponse(rawText);
    assert.equal(parsed.replyText, 'Hoş geldiniz! Ne arzu edersiniz?');
    assert.equal(parsed.correction, null);
  });
});

describe('Tier 1: Draft v4 - Agglutination Order Validator', () => {
  it('T1-AGG-1: validates correct morpheme category precedence hierarchy', () => {
    // ROOT (0) -> NEGATION (1) -> TENSE (3) -> PERSON (4)
    const validCategories = ['root', 'negation', 'tense_aspect', 'person_agreement'];
    assert.truthy(validateMorphemeCategoryOrder(validCategories));

    // Invalid order: TENSE (3) -> ROOT (0)
    const invalidCategories = ['tense_aspect', 'root'];
    assert.falsy(validateMorphemeCategoryOrder(invalidCategories));
  });

  it('T1-AGG-2: validates correct agglutination exercise sequence (gelmedim)', () => {
    const exercise = getAgglutinationExerciseById('agglut-a2-gelmedim');
    assert.truthy(exercise);

    const correctSequence = ['gel-root', 'gel-neg', 'gel-tense', 'gel-person'];
    const result = validateAgglutinationOrder(correctSequence, exercise!);

    assert.truthy(result.isValidOrder);
    assert.truthy(result.isCorrect);
    assert.equal(result.constructedText, 'gelmedim');
  });
});
