/**
 * Tier 2 Boundary Value & Corner Case Verification Suite for Draft v4 Features:
 * - Empty inputs across Immersion, Agglutination, Gemini, and Audio Speech
 * - Invalid morpheme order attempts in Agglutination
 * - Missing API keys & fallback in Gemini service
 * - Audio fallback when Web Speech API is unavailable
 */

import { describe, it, expect, assert } from '../harness';
import {
  breakdownSentenceToTokens,
  parseMorphologicalBreakdown,
  validateImmersionArticle
} from '../../src/data/curriculum/immersion';
import {
  getAgglutinationExerciseById,
  validateAgglutinationOrder,
  validateMorphemeCategoryOrder
} from '../../src/data/curriculum/agglutination';
import {
  sendConversationMessage,
  formatGeminiPrompt,
  parseGeminiResponse,
  getFallbackResponse
} from '../../src/services/gemini';
import { speakTurkish, isSpeechSynthesisSupported } from '../../src/utils/speech';

describe('Tier 2: Draft v4 - Boundary & Corner Cases (BVA)', () => {
  const sampleScenario = {
    id: 'cafe-istanbul-a2',
    title: 'Ordering Food in an Istanbul Cafe',
    level: 'A2',
    roleplayContext: 'Waiter in Istanbul cafe.',
    aiPersona: 'Ahmet Bey'
  };

  // 1. EMPTY INPUTS
  it('T2-BVA-1: handles empty & whitespace-only inputs cleanly across all features', async () => {
    // Immersion breakdown with empty input
    const emptyTokens = breakdownSentenceToTokens('   ');
    assert.equal(emptyTokens.length, 0);

    const emptyParsed = parseMorphologicalBreakdown([]);
    assert.equal(emptyParsed.suffixes.length, 0);
    assert.equal(emptyParsed.roles.length, 0);

    // Agglutination empty selection
    const exercise = getAgglutinationExerciseById('agglut-a2-gelmedim')!;
    const agglutRes = validateAgglutinationOrder([], exercise);
    assert.falsy(agglutRes.isValidOrder);
    assert.falsy(agglutRes.isCorrect);
    assert.contains(agglutRes.feedbackFr!, 'Aucun morphème');

    // Gemini prompt & response empty input
    const emptyMsgRes = await sendConversationMessage('', [], sampleScenario);
    assert.contains(emptyMsgRes.replyText, 'Lütfen bir şeyler yazın');

    const emptyParseRes = parseGeminiResponse('');
    assert.truthy(emptyParseRes.replyText);

    // Audio speak with empty input
    const audioRes = speakTurkish('   ');
    assert.falsy(audioRes);
  });

  // 2. INVALID MORPHEME ORDER ATTEMPTS
  it('T2-BVA-2: rejects invalid morpheme order attempts in Agglutination builder', () => {
    const exercise = getAgglutinationExerciseById('agglut-a2-gelmedim')!;

    // Case A: Suffix before Root ('gel-neg' -> 'gel-root')
    const invertedOrder = ['gel-neg', 'gel-root', 'gel-tense', 'gel-person'];
    const resA = validateAgglutinationOrder(invertedOrder, exercise);
    assert.falsy(resA.isValidOrder);
    assert.falsy(resA.isCorrect);
    assert.contains(resA.feedbackFr!, 'Ordre morphologique incorrect');

    // Case B: Person agreement before Tense aspect ('gel-root' -> 'gel-neg' -> 'gel-person' -> 'gel-tense')
    const wrongSuffixOrder = ['gel-root', 'gel-neg', 'gel-person', 'gel-tense'];
    const resB = validateAgglutinationOrder(wrongSuffixOrder, exercise);
    assert.falsy(resB.isValidOrder);
    assert.falsy(resB.isCorrect);

    // Case C: Non-existent morpheme chip ID
    const invalidIdOrder = ['gel-root', 'invalid-chip-id'];
    const resC = validateAgglutinationOrder(invalidIdOrder, exercise);
    assert.falsy(resC.isValidOrder);
    assert.falsy(resC.isCorrect);
  });

  // 3. MISSING API KEYS
  it('T2-BVA-3: handles missing or empty API keys gracefully via offline fallback', async () => {
    // Calling sendConversationMessage with empty API key should trigger fallback instead of throwing unhandled exception
    const res = await sendConversationMessage(
      'ben istemek çay',
      [],
      sampleScenario,
      '' // Empty API key
    );

    assert.truthy(res.replyText);
    assert.truthy(res.replyText.length > 0);
    // Should contain intelligent fallback correction or response
    assert.truthy(res.correction !== undefined);
  });

  // 4. AUDIO FALLBACK WHEN WEB SPEECH IS UNAVAILABLE
  it('T2-BVA-4: handles audio fallback gracefully when Web Speech API is unsupported or errors', () => {
    // Backup global window
    const originalWindow = globalThis.window;

    try {
      // Simulate environment without Web Speech API
      (globalThis as any).window = {
        speechSynthesis: undefined
      };

      let errorCallbackInvoked = false;
      const result = speakTurkish('Merhaba', {
        onError: (err) => {
          errorCallbackInvoked = true;
        }
      });

      assert.falsy(result);
      assert.truthy(errorCallbackInvoked);
    } finally {
      // Restore window
      (globalThis as any).window = originalWindow;
    }
  });
});
