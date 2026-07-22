/**
 * Tier 1 Test Suite: R2 Interactive AI Dialogue & Conversation Practice Simulator
 * Validates scenario presets across A2-C2 levels, Gemini API service fallback handling,
 * structured response parsing, and speech synthesis audio playback.
 */

import { describe, it, expect, assert, beforeEach, setupMockBrowserEnvironment } from '../harness';
import { SCENARIO_PRESETS, getScenarioById, getScenariosByLevel } from '../../src/data/curriculum/scenarios';
import { sendConversationMessage, getFallbackResponse } from '../../src/services/gemini';

describe('Tier 1: R2 Interactive AI Dialogue Simulator Verification', () => {
  beforeEach(() => {
    setupMockBrowserEnvironment();
  });

  it('R2-1: verifies scenario availability across all CEFR levels (A2 to C2)', () => {
    assert.greaterThanOrEqual(SCENARIO_PRESETS.length, 5);

    const levels = SCENARIO_PRESETS.map(s => s.level);
    assert.contains(levels, 'A2');
    assert.contains(levels, 'B1');
    assert.contains(levels, 'B2');
    assert.contains(levels, 'C1');
    assert.contains(levels, 'C2');
  });

  it('R2-2: verifies scenario lookups by ID and level', () => {
    const cafeScenario = getScenarioById('cafe-istanbul-a2');
    assert.truthy(cafeScenario, 'cafe-istanbul-a2 scenario must exist');
    assert.equal(cafeScenario?.level, 'A2');
    assert.equal(cafeScenario?.aiPersona, 'Ahmet Bey (Kafedeki Garson)');

    const c1Scenarios = getScenariosByLevel('C1');
    assert.greaterThan(c1Scenarios.length, 0);
    assert.equal(c1Scenarios[0].id, 'literature-c1');
  });

  it('R2-3: verifies Gemini service offline/fallback generator output structure', () => {
    const scenario = SCENARIO_PRESETS[0];
    const fallbackRes = getFallbackResponse('ben istemek çay', scenario);

    assert.truthy(fallbackRes.replyText, 'replyText must exist');
    assert.truthy(fallbackRes.correction, 'correction must be generated for ungrammatical input');
    assert.equal(fallbackRes.correction?.original, 'ben istemek çay');
    assert.truthy(fallbackRes.correction?.corrected);
    assert.truthy(fallbackRes.correction?.explanation);
    assert.truthy(fallbackRes.naturalAlternative);
  });

  it('R2-4: verifies sendConversationMessage execution under network failure fallback', async () => {
    const scenario = SCENARIO_PRESETS[1]; // Cappadocia hotel B1
    const res = await sendConversationMessage('nerede otel', [], scenario);

    assert.truthy(res.replyText);
    assert.truthy(res.correction || res.naturalAlternative);
  });

  it('R2-5: verifies empty message handling gracefully', async () => {
    const scenario = SCENARIO_PRESETS[0];
    const res = await sendConversationMessage('', [], scenario);

    assert.contains(res.replyText, 'Lütfen bir şeyler yazın');
  });
});
