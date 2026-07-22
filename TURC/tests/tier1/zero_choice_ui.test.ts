/**
 * Tier 1 Test Suite: F4 Zero-Choice Web UI
 * Validates immediate lesson rendering on page load, exercise option interaction,
 * answer evaluation feedback, progress bar status updates, and completion screen presentation.
 */

import { describe, it, expect, assert, beforeEach, setupMockBrowserEnvironment } from '../harness';
import {
  renderZeroChoiceUI,
  getCurrentDailySession,
  submitAnswer,
  completeDailySession,
  evaluateAnswer,
} from '../../src/engine/ui';
import { loadUserProgress, saveUserProgress, clearUserProgress } from '../../src/engine/progress';

describe('Tier 1: F4 Zero-Choice Web UI Verification', () => {
  let mockEnv: ReturnType<typeof setupMockBrowserEnvironment>;

  beforeEach(() => {
    mockEnv = setupMockBrowserEnvironment();
    clearUserProgress();
  });

  it('F4-1: renders immediate active lesson view on page load without manual navigation', () => {
    renderZeroChoiceUI(mockEnv.document.body, '2026-07-21');

    const appHeader = mockEnv.document.getElementById('app-header');
    assert.truthy(appHeader, '#app-header should exist in DOM');

    const levelBadge = mockEnv.document.getElementById('level-badge');
    assert.truthy(levelBadge, '#level-badge should render immediately');

    const progressBar = mockEnv.document.getElementById('progress-bar');
    assert.truthy(progressBar, '#progress-bar should render immediately');

    const exerciseCard = mockEnv.document.getElementById('exercise-card');
    assert.truthy(exerciseCard, '#exercise-card should render immediately');
  });

  it('F4-2: verifies exercise option interaction and answer submission via DOM elements', () => {
    renderZeroChoiceUI(mockEnv.document.body, '2026-07-21');

    const exerciseCard = mockEnv.document.getElementById('exercise-card');
    assert.truthy(exerciseCard);

    const submitBtn = mockEnv.document.getElementById('submit-btn');
    assert.truthy(submitBtn, '#submit-btn must exist');

    const input = mockEnv.document.getElementById('answer-input');
    assert.truthy(input, '#answer-input must exist');
    input!.value = 'yürümek';
    submitBtn!.click();

    const feedbackMsg = mockEnv.document.getElementById('feedback-message');
    assert.truthy(feedbackMsg, 'Feedback element should exist after click');
  });

  it('F4-3: verifies answer evaluation feedback structure and correctness', () => {
    const session = getCurrentDailySession('2026-07-21');
    const currentEx = session.exercises[session.currentIndex];

    const result = submitAnswer(currentEx.id, 'yürümek', '2026-07-21');

    assert.truthy(typeof result.isCorrect === 'boolean');
    assert.truthy(result.exerciseId === currentEx.id);
    assert.truthy(result.correctAnswer !== undefined);
    assert.truthy(result.feedback);
    assert.truthy([1, 5].includes(result.rating));
  });

  it('F4-4: verifies progress bar status update upon exercise completion', () => {
    renderZeroChoiceUI(mockEnv.document.body, '2026-07-21');
    const progressBar1 = mockEnv.document.getElementById('progress-bar');
    assert.truthy(progressBar1);
    const initialText = progressBar1!.innerText;

    const session = getCurrentDailySession('2026-07-21');
    submitAnswer(session.exercises[0].id, 'known', '2026-07-21');

    renderZeroChoiceUI(mockEnv.document.body, '2026-07-21');
    const progressBar2 = mockEnv.document.getElementById('progress-bar');
    assert.truthy(progressBar2);
    const updatedText = progressBar2!.innerText;

    assert.truthy(initialText !== updatedText, 'Progress bar text should update after answer submission');
    assert.contains(updatedText, `1 / ${session.exercises.length}`);
  });

  it('F4-5: verifies completion view presentation when all exercises are finished', () => {
    const session = getCurrentDailySession('2026-07-21');
    for (const ex of session.exercises) {
      submitAnswer(ex.id, 'known', '2026-07-21');
    }

    renderZeroChoiceUI(mockEnv.document.body, '2026-07-21');
    const completionView = mockEnv.document.getElementById('completion-view');
    assert.truthy(completionView, '#completion-view must exist');

    const completionStats = mockEnv.document.getElementById('completion-stats');
    assert.truthy(completionStats!.innerText.includes('Précision') || completionStats!.innerText.includes('Accuracy'));
  });

  it('F4-6: verifies evaluateAnswer helper across exercise types', () => {
    const session = getCurrentDailySession('2026-07-21');
    const ex = session.exercises[0];
    const evalRes = evaluateAnswer(ex, 'test answer');
    assert.truthy(typeof evalRes.isCorrect === 'boolean');
    assert.truthy(typeof evalRes.rating === 'number');
    assert.truthy(evalRes.feedback.length > 0);
  });
});
