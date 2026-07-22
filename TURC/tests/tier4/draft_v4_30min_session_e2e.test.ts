/**
 * Tier 4 E2E Workload Verification Suite for Draft v4:
 * Complete 30-Minute Daily Session Flow Containing:
 * 1. Immersion Reader Steps
 * 2. AI Dialogue Steps
 * 3. Agglutination Builder Steps
 * 4. SRS State Recording & Session Completion Lifecycle
 */

import { describe, it, expect, assert } from '../harness';
import {
  calculateNextSession,
  recordItemReview,
  loadUserProgress,
  saveUserProgress,
  clearUserProgress
} from '../../src/engine';
import {
  IMMERSION_ARTICLES,
  getImmersionArticlesByLevel,
  breakdownSentenceToTokens
} from '../../src/data/curriculum/immersion';
import {
  SCENARIO_PRESETS,
  getScenarioById
} from '../../src/data/curriculum/scenarios';
import {
  AGGLUTINATION_EXERCISES,
  getAgglutinationExerciseById,
  validateAgglutinationOrder
} from '../../src/data/curriculum/agglutination';
import {
  sendConversationMessage,
  getFallbackResponse
} from '../../src/services/gemini';

describe('Tier 4: Draft v4 - 30-Minute Daily Session E2E Flow', () => {
  it('T4-E2E-1: executes complete 30-minute daily session flow across Immersion, AI Dialogue, and Agglutination', async () => {
    clearUserProgress();

    // -------------------------------------------------------------
    // PHASE 1: SESSION INITIALIZATION & SCHEDULE SELECTION
    // -------------------------------------------------------------
    let userProgress = loadUserProgress();
    assert.equal(userProgress.currentLevel, 'A2');
    assert.equal(userProgress.streakDays, 0);

    const session = calculateNextSession(userProgress);
    assert.truthy(session);
    assert.greaterThan(session.exercises.length, 0);

    // -------------------------------------------------------------
    // PHASE 2: IMMERSION READER STEP
    // -------------------------------------------------------------
    const immersionArticles = getImmersionArticlesByLevel('A2');
    assert.greaterThan(immersionArticles.length, 0);
    const activeArticle = immersionArticles[0];

    // Read sentence & breakdown tokens
    const firstSentence = activeArticle.paragraphs[0].sentences[0];
    const sentenceTokens = breakdownSentenceToTokens(firstSentence.turkish);
    assert.greaterThan(sentenceTokens.length, 0);

    // Submit Immersion comprehension review in SRS (Rating 5)
    userProgress = recordItemReview(activeArticle.id, 5);
    assert.truthy(userProgress.items[activeArticle.id]);
    assert.equal(userProgress.items[activeArticle.id].repetition, 1);

    // -------------------------------------------------------------
    // PHASE 3: AI DIALOGUE CONVERSATION STEP
    // -------------------------------------------------------------
    const scenario = SCENARIO_PRESETS[0]; // Cafe scenario
    assert.equal(scenario.level, 'A2');

    // Simulate user sending conversation message
    const userMessage = 'Bir demleme çay alabilir miyim?';
    const dialogueResult = await sendConversationMessage(
      userMessage,
      [],
      scenario
    );

    assert.truthy(dialogueResult.replyText);
    assert.truthy(dialogueResult.replyText.length > 0);

    // Submit AI Dialogue practice review in SRS (Rating 4)
    userProgress = recordItemReview(scenario.id, 4);
    assert.truthy(userProgress.items[scenario.id]);

    // -------------------------------------------------------------
    // PHASE 4: AGGLUTINATION BUILDER STEP
    // -------------------------------------------------------------
    const agglutExercise = getAgglutinationExerciseById('agglut-a2-gelmedim')!;
    assert.truthy(agglutExercise);

    // User selects morpheme chips in correct order
    const selectedChipIds = ['gel-root', 'gel-neg', 'gel-tense', 'gel-person'];
    const agglutResult = validateAgglutinationOrder(selectedChipIds, agglutExercise);

    assert.truthy(agglutResult.isValidOrder);
    assert.truthy(agglutResult.isCorrect);
    assert.equal(agglutResult.constructedText, 'gelmedim');

    // Submit Agglutination exercise review in SRS (Rating 5)
    userProgress = recordItemReview(agglutExercise.id, 5);
    assert.truthy(userProgress.items[agglutExercise.id]);

    // -------------------------------------------------------------
    // PHASE 5: SESSION COMPLETION & PROGRESS PERSISTENCE
    // -------------------------------------------------------------
    // Record regular daily session exercises
    for (const ex of session.exercises) {
      userProgress = recordItemReview(ex.associatedItemId || ex.id, 4);
    }

    // Update streak and last active date
    const todayStr = new Date().toISOString().split('T')[0];
    userProgress.streakDays = 1;
    userProgress.lastActiveDate = todayStr;
    saveUserProgress(userProgress);

    // Reload progress state from LocalStorage to verify end-to-end persistence
    const finalProgress = loadUserProgress();

    assert.equal(finalProgress.streakDays, 1);
    assert.equal(finalProgress.lastActiveDate, todayStr);
    assert.truthy(finalProgress.items[activeArticle.id]);
    assert.truthy(finalProgress.items[scenario.id]);
    assert.truthy(finalProgress.items[agglutExercise.id]);
  });
});
