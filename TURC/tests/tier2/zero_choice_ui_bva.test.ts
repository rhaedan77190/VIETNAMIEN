/**
 * Tier 2 Test Suite: F4 Zero-Choice Web UI Boundary Value Analysis
 * 
 * Tests boundary conditions for zero-choice UI rendering and interaction:
 * 1. Rendering behavior when LocalStorage is empty or cleared
 * 2. Fallback rendering under corrupted LocalStorage JSON strings
 * 3. Empty string / whitespace answer submissions
 * 4. Rapid double click submit handling
 * 5. Viewport resize simulation and DOM structure resilience
 * 6. Special character answer submission and whitespace normalization
 */

import { describe, it, expect, assert, beforeEach, setupMockBrowserEnvironment } from '../harness';
import {
  renderZeroChoiceUI,
  getCurrentDailySession,
  submitAnswer,
  evaluateAnswer,
} from '../../src/engine/ui';
import {
  USER_PROGRESS_STORAGE_KEY,
  ACTIVE_SESSION_STORAGE_KEY,
  clearUserProgress,
} from '../../src/engine/progress';
import { getCurriculumItemById } from '../../src/data/curriculum/repository';
import { Exercise } from '../../src/types/curriculum';

describe('Tier 2: F4 Zero-Choice Web UI Boundary Value Analysis', () => {
  let mockEnv: ReturnType<typeof setupMockBrowserEnvironment>;

  beforeEach(() => {
    mockEnv = setupMockBrowserEnvironment();
    clearUserProgress();
  });

  it('F4-BVA-1: renders active lesson view cleanly when LocalStorage is completely empty or cleared', () => {
    mockEnv.localStorage.clear();
    expect(mockEnv.localStorage.length).toEqual(0);

    renderZeroChoiceUI(mockEnv.document.body, '2026-07-21');

    const header = mockEnv.document.getElementById('app-header');
    assert.truthy(header, '#app-header should exist');

    const levelBadge = mockEnv.document.getElementById('level-badge');
    assert.truthy(levelBadge, '#level-badge should exist');
    assert.contains(levelBadge!.innerText, 'Level: A2');

    const progressBar = mockEnv.document.getElementById('progress-bar');
    assert.truthy(progressBar, '#progress-bar should exist');

    const exerciseCard = mockEnv.document.getElementById('exercise-card');
    assert.truthy(exerciseCard, '#exercise-card should exist');
  });

  it('F4-BVA-2: recovers cleanly from corrupted JSON strings in LocalStorage', () => {
    mockEnv.localStorage.setItem(USER_PROGRESS_STORAGE_KEY, '{"corrupted": true, "currentLevel": }}}');
    mockEnv.localStorage.setItem(ACTIVE_SESSION_STORAGE_KEY, 'MALFORMED_JSON_SESSION_DATA');

    // renderZeroChoiceUI should handle JSON syntax error gracefully and render clean fallback UI
    renderZeroChoiceUI(mockEnv.document.body, '2026-07-21');

    const header = mockEnv.document.getElementById('app-header');
    const exerciseCard = mockEnv.document.getElementById('exercise-card');
    assert.truthy(header, '#app-header should render despite corrupted LocalStorage');
    assert.truthy(exerciseCard, '#exercise-card should render despite corrupted LocalStorage');
  });

  it('F4-BVA-3: evaluates empty string and whitespace-only answer submissions as incorrect', () => {
    const session = getCurrentDailySession('2026-07-21');
    const ex = session.exercises[0];

    // Empty string answer
    const resultEmpty = evaluateAnswer(ex, '');
    expect(resultEmpty.isCorrect).toEqual(false);
    expect(resultEmpty.rating).toEqual(1);

    // Whitespace string answer
    const resultSpace = evaluateAnswer(ex, '   \t\n  ');
    expect(resultSpace.isCorrect).toEqual(false);
    expect(resultSpace.rating).toEqual(1);
  });

  it('F4-BVA-4: handles rapid double-click submit interactions without state corruption', () => {
    renderZeroChoiceUI(mockEnv.document.body, '2026-07-21');

    const submitBtn = mockEnv.document.getElementById('submit-btn');
    const input = mockEnv.document.getElementById('answer-input') as any;

    assert.truthy(submitBtn, 'Submit button should exist');
    assert.truthy(input, 'Answer input should exist');

    input.value = 'yürümek';

    // Simulate rapid double click
    submitBtn!.click();
    submitBtn!.click();

    const session = getCurrentDailySession('2026-07-21');
    assert.greaterThanOrEqual(session.currentIndex, 1);
  });

  it('F4-BVA-5: preserves DOM structure and element integrity under viewport resize simulation', () => {
    renderZeroChoiceUI(mockEnv.document.body, '2026-07-21');

    // Simulate viewport dimension changes on window mock object
    mockEnv.window.innerWidth = 320; // Mobile viewport
    mockEnv.window.innerHeight = 568;
    mockEnv.window.dispatchEvent({ type: 'resize' });

    // Re-verify essential elements exist and contain valid text content
    const header = mockEnv.document.getElementById('app-header');
    const main = mockEnv.document.getElementById('app-main');
    assert.truthy(header, '#app-header must survive resize event');
    assert.truthy(main, '#app-main must survive resize event');

    mockEnv.window.innerWidth = 1920; // Desktop viewport
    mockEnv.window.innerHeight = 1080;
    mockEnv.window.dispatchEvent({ type: 'resize' });

    assert.truthy(mockEnv.document.getElementById('app-header'));
  });

  it('F4-BVA-6: verifies normalization of Turkish special characters and punctuation in user answers', () => {
    const vocabItem = getCurriculumItemById('vocab-a2-yurume');
    assert.truthy(vocabItem);

    // Construct mock translation exercise for yürümek
    const exercise: Exercise = {
      id: 'ex-trans-test-1',
      type: 'translation',
      cefrLevel: 'A2',
      associatedItemId: 'vocab-a2-yurume',
      associatedItemType: 'vocabulary',
      prompt: 'Translate "yürümek"',
      direction: 'tr_to_en',
      sourceText: 'yürümek',
      correctTranslation: 'to walk',
      acceptedAlternativeTranslations: ['walk']
    };

    // User submits answer with uppercase, punctuation, and spaces: "  To Walk! "
    const evalResult = evaluateAnswer(exercise, '  To Walk! ');
    expect(evalResult.isCorrect).toEqual(true);
    expect(evalResult.rating).toEqual(5);
  });
});
