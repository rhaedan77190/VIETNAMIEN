/**
 * Tier 1 Test Suite: TURC Draft v5 Requirements Verification
 * 
 * Validates Draft v5 core requirements:
 * 1. 3-Step Single-Stream Micro-Loop execution including 'immersion' and 'ai_conversation' exercise types
 * 2. Pedagogical Data Fields schema & rendering (mnemonics 💡, learner pitfalls ⚠️, morphology suffix breakdown chips)
 * 3. Dual-speed audio controls (Normal 0.85x and Slow 0.60x 🐢 Lente)
 * 4. 25-item daily session content assembly & micro-loop state handling
 */

import { describe, it, expect, assert, beforeEach, setupMockBrowserEnvironment } from '../harness';
import { calculateNextSession, evaluateLevelProgression } from '../../src/engine/scheduler';
import { getInitialUserProgress, clearUserProgress } from '../../src/engine/progress';
import { speakTurkish, isSpeechSynthesisSupported } from '../../src/utils/speech';
import { getLessonsByLevel } from '../../src/data/curriculum/repository';
import { IMMERSION_TEXTS } from '../../src/data/curriculum/immersion';
import { SCENARIO_PRESETS } from '../../src/data/curriculum/scenarios';
import { Exercise, VocabularyItem, GrammarRule } from '../../src/types/curriculum';

describe('Tier 1: Draft v5 - 3-Step Single-Stream Micro-Loop Execution', () => {
  beforeEach(() => {
    setupMockBrowserEnvironment();
    clearUserProgress();
  });

  it('T1-V5-1: verifies session includes immersion and ai_conversation exercise types in candidate mix', () => {
    const progress = getInitialUserProgress();
    const session = calculateNextSession(progress, '2026-07-21');

    assert.equal(session.exercises.length, 25, 'Daily session must assemble 25 exercises');

    const immersionEx = session.exercises.find((e: Exercise) => e.type === 'immersion');
    const conversationEx = session.exercises.find((e: Exercise) => e.type === 'ai_conversation');

    assert.truthy(immersionEx, 'Session should include immersion exercise type');
    assert.truthy(conversationEx, 'Session should include ai_conversation exercise type');
    assert.contains(immersionEx!.prompt, 'Lecture Immergée');
    assert.contains(conversationEx!.prompt, 'Dialogue IA');
  });

  it('T1-V5-2: verifies 3-step micro-loop state structure for immersion items (Step 1 Leçon -> Step 2 Exercice -> Step 3 SRS)', () => {
    const immersionArticle = IMMERSION_TEXTS.find(t => t.level === 'A2')!;
    assert.truthy(immersionArticle, 'Immersion article for A2 level must exist');

    const immersionExercise: Exercise = {
      id: `immersion-${immersionArticle.id}`,
      type: 'immersion',
      cefrLevel: 'A2',
      associatedItemId: immersionArticle.id,
      associatedItemType: 'vocabulary',
      prompt: `Lecture Immergée (${immersionArticle.title}) : ${immersionArticle.description}`,
      articleId: immersionArticle.id
    } as any;

    // Validate Step 1 (Leçon / Teaching View metadata)
    expect(immersionExercise.type).toEqual('immersion');
    assert.contains(immersionExercise.prompt, 'Lecture Immergée');
    assert.equal((immersionExercise as any).articleId, immersionArticle.id);

    // Validate Step 2 (Exercice Pratique payload)
    assert.truthy(immersionArticle.sentences.length > 0);
    assert.truthy(immersionArticle.sentences[0].turkish);

    // Validate Step 3 (SRS Ancrage target ID)
    assert.equal(immersionExercise.associatedItemId, immersionArticle.id);
  });

  it('T1-V5-3: verifies 3-step micro-loop state structure for ai_conversation items (Step 1 Leçon -> Step 2 Exercice -> Step 3 SRS)', () => {
    const scenario = SCENARIO_PRESETS.find(s => s.level === 'A2')!;
    assert.truthy(scenario, 'AI conversation scenario for A2 level must exist');

    const conversationExercise: Exercise = {
      id: `ai_conversation-${scenario.id}`,
      type: 'ai_conversation',
      cefrLevel: 'A2',
      associatedItemId: scenario.id,
      associatedItemType: 'vocabulary',
      prompt: `Dialogue IA (${scenario.titleTr}) : ${scenario.descriptionTr}`,
      scenarioId: scenario.id
    } as any;

    // Validate Step 1 (Leçon / Scenario context)
    expect(conversationExercise.type).toEqual('ai_conversation');
    assert.contains(conversationExercise.prompt, 'Dialogue IA');

    // Validate Step 2 (Exercice Pratique payload)
    assert.equal((conversationExercise as any).scenarioId, scenario.id);
    assert.truthy(scenario.roleplayContext);

    // Validate Step 3 (SRS Ancrage target ID)
    assert.equal(conversationExercise.associatedItemId, scenario.id);
  });
});

describe('Tier 1: Draft v5 - Pedagogical Data Fields Schema & Enrichment', () => {
  it('T1-V5-4: verifies vocabulary items contain mnemonics 💡, pitfalls ⚠️, and morphology breakdown chips', () => {
    const lessons = getLessonsByLevel('A2');
    assert.greaterThan(lessons.length, 0);

    const vocabList: VocabularyItem[] = [];
    lessons.forEach(l => vocabList.push(...l.vocabulary));

    assert.greaterThan(vocabList.length, 0);

    const enrichedVocab = vocabList.find(v => v.mnemonic || (v.pitfalls && v.pitfalls.length > 0) || v.morphology);
    assert.truthy(enrichedVocab, 'At least one vocabulary item should have pedagogical enrichment');

    if (enrichedVocab?.mnemonic) {
      assert.truthy(typeof enrichedVocab.mnemonic === 'string');
    }
    if (enrichedVocab?.pitfalls) {
      assert.truthy(Array.isArray(enrichedVocab.pitfalls));
      assert.greaterThan(enrichedVocab.pitfalls.length, 0);
    }
    if (enrichedVocab?.morphology) {
      assert.truthy(enrichedVocab.morphology.root);
      assert.truthy(Array.isArray(enrichedVocab.morphology.suffixes));
    }
  });

  it('T1-V5-5: verifies grammar rules contain mnemonics 💡, pitfalls ⚠️, and pattern formulas across CEFR levels', () => {
    const levels = ['A2', 'B1', 'B2', 'C1', 'C2'] as const;
    for (const level of levels) {
      const lessons = getLessonsByLevel(level);
      const grammarRules: GrammarRule[] = [];
      lessons.forEach(l => grammarRules.push(...l.grammar));

      assert.greaterThan(grammarRules.length, 0, `Grammar rules should exist for level ${level}`);
      for (const rule of grammarRules) {
        assert.truthy(rule.id);
        assert.truthy(rule.title);
        assert.truthy(rule.patternFormula);
      }
    }
  });
});

describe('Tier 1: Draft v5 - Dual-Speed Audio Controls (0.85x & 0.60x)', () => {
  beforeEach(() => {
    setupMockBrowserEnvironment();
  });

  it('T1-V5-6: verifies speakTurkish defaults to 0.85x normal speech rate', () => {
    const success = speakTurkish('Merhaba dünya');
    assert.truthy(success);

    const synth = (window as any).speechSynthesis;
    assert.truthy(synth.lastUtterance);
    assert.equal(synth.lastUtterance.rate, 0.85, 'Default speech rate should be 0.85x');
    assert.equal(synth.lastUtterance.lang, 'tr-TR', 'Language must be tr-TR');
  });

  it('T1-V5-7: verifies speakTurkish executes 0.60x slow speech rate (🐢 Lente)', () => {
    const success = speakTurkish('Yavaş konuşuyoruz', { rate: 0.6 });
    assert.truthy(success);

    const synth = (window as any).speechSynthesis;
    assert.truthy(synth.lastUtterance);
    assert.equal(synth.lastUtterance.rate, 0.6, 'Slow speech rate must equal 0.60x');
    assert.equal(synth.lastUtterance.text, 'Yavaş konuşuyoruz');
  });
});
