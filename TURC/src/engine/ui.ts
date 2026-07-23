/**
 * Web UI State Manager & Zero-Choice Interface Controller
 * 
 * Interface Contracts:
 * - getCurrentDailySession(): DailySession
 * - submitAnswer(exerciseId: string, answer: string): ExerciseResult
 * - completeDailySession(): SessionCompletionSummary
 */

import { DailySession, ExerciseResult, SessionCompletionSummary, ReviewRating } from './types';
import { Exercise } from '../types/curriculum';
import { loadUserProgress, saveUserProgress, getTodayString, ACTIVE_SESSION_STORAGE_KEY, USER_PROGRESS_STORAGE_KEY } from './progress';
import { calculateNextSession, evaluateLevelProgression } from './scheduler';
import { recordItemReview, calculateSRSRetentionRate } from './srs';
import { getVocabularyMasteryStats } from '../data/curriculum/repository';

let memoryActiveSession: DailySession | null = null;

export function resetActiveSession(): void {
  memoryActiveSession = null;
  if (typeof localStorage !== 'undefined' && typeof localStorage.removeItem === 'function') {
    try {
      localStorage.removeItem(ACTIVE_SESSION_STORAGE_KEY);
    } catch {}
  }
}

/**
 * Normalizes strings for flexible, robust comparison.
 * Handled with locale-aware Turkish casing, punctuation removal before trimming.
 */
export function normalizeString(str?: string | null): string {
  const cleanStr = (str ?? '').replace(/[\u200B-\u200D\uFEFF]/g, '');
  if (!cleanStr.trim()) return '';
  return cleanStr
    .toLocaleLowerCase('tr-TR')
    .replace(/[.,!?;:'"“”‘’]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Evaluates exercise answer and determines correctness and appropriate SRS rating.
 */
export function evaluateAnswer(
  exercise: Exercise,
  userAnswer: string
): { isCorrect: boolean; rating: ReviewRating; correctAnswerText: string; feedback: string } {
  const normUser = normalizeString((userAnswer ?? '').trim());

  let correctAnswerText = '';
  let isCorrect = false;

  if (exercise.type === 'multiple_choice') {
    correctAnswerText = exercise.options[exercise.correctIndex];
    const normCorrect = normalizeString(correctAnswerText);
    const isIndexMatch = normUser === String(exercise.correctIndex);
    isCorrect = normUser === normCorrect || isIndexMatch;
  } else if (exercise.type === 'fill_in_the_blank') {
    correctAnswerText = exercise.correctAnswers ? exercise.correctAnswers.join(' / ') : '';
    const validAnswers = exercise.correctAnswers || [];
    isCorrect = validAnswers.some(ans => normalizeString(ans) === normUser);
  } else if (exercise.type === 'sentence_ordering') {
    correctAnswerText = exercise.targetSentence || '';
    isCorrect = normUser === normalizeString(correctAnswerText);
  } else if (exercise.type === 'translation') {
    correctAnswerText = exercise.correctTranslation || '';
    const alternatives = exercise.acceptedAlternativeTranslations || [];
    const rawAnswers = [correctAnswerText, ...alternatives].filter(Boolean);
    
    const validNormSet = new Set<string>();
    for (const raw of rawAnswers) {
      validNormSet.add(normalizeString(raw));
      const parts = raw.split('/').map(p => normalizeString(p)).filter(Boolean);
      for (const part of parts) {
        validNormSet.add(part);
      }
    }

    const userParts = (userAnswer ?? '').split('/').map(p => normalizeString(p)).filter(Boolean);
    isCorrect = validNormSet.has(normUser) || userParts.some(part => validNormSet.has(part));
  } else if (exercise.type === 'agglutination') {
    correctAnswerText = exercise.targetTurkish || '';
    isCorrect = normUser === normalizeString(correctAnswerText);
  } else if (exercise.type === 'flashcard') {
    correctAnswerText = exercise.back?.text || (exercise as any).correctAnswer || '';
    const positiveAssessments = ['known', 'mastered', 'yes', 'true', '5', '4', '3', 'pass', 'good', 'easy', 'correct'];
    const altTranslations: string[] = (exercise as any).acceptedAlternativeTranslations || (exercise as any).acceptedTranslations || [];
    const validBackTexts = [normalizeString(correctAnswerText), ...altTranslations.map(t => normalizeString(t))].filter(Boolean);
    isCorrect = validBackTexts.includes(normUser) || positiveAssessments.includes(normUser);
  } else if (exercise.type === 'immersion' || exercise.type === 'ai_conversation') {
    correctAnswerText = (exercise as any).correctAnswer || exercise.prompt || 'Lu / Conversé';
    const positiveAssessments = ['known', 'mastered', 'yes', 'true', '5', '4', '3', 'pass', 'good', 'easy', 'correct', 'lu', 'done', 'read'];
    isCorrect = normUser.length > 0 || positiveAssessments.includes(normUser);
  } else {
    // Fallback for custom, translation, or dictionary matching exercises
    correctAnswerText = (exercise as any).correctAnswer || (exercise as any).targetSentence || (exercise as any).targetAnswer || '';
    const normCorrect = normalizeString(correctAnswerText);
    
    if (normUser === normCorrect) {
      isCorrect = true;
    } else {
      // Split target by '/', ',', ';'
      const alternatives = correctAnswerText.split(/[\/,;|]/).map(a => normalizeString(a)).filter(Boolean);
      isCorrect = alternatives.some(alt => alt === normUser || normUser.includes(alt) || alt.includes(normUser));
    }
  }

  if (!normUser) {
    isCorrect = false;
  }

  const rating: ReviewRating = isCorrect ? 5 : 1;
  const feedback = isCorrect
    ? 'Excellente réponse !'
    : `Réponse incorrecte. La réponse attendue était : ${correctAnswerText}`;

  return {
    isCorrect,
    rating,
    correctAnswerText,
    feedback
  };
}

/**
 * Retrieves or initializes the active daily session.
 * Implements interface contract in PROJECT.md:
 * getCurrentDailySession(): DailySession
 */
export function getCurrentDailySession(currentDateStr?: string): DailySession {
  const today = currentDateStr || getTodayString();

  if (typeof localStorage !== 'undefined' && typeof localStorage.getItem === 'function') {
    const progressData = localStorage.getItem(USER_PROGRESS_STORAGE_KEY);
    const sessionData = localStorage.getItem(ACTIVE_SESSION_STORAGE_KEY);
    if (!progressData && !sessionData) {
      memoryActiveSession = null;
    }
  }

  if (memoryActiveSession && memoryActiveSession.date === today) {
    return memoryActiveSession;
  }

  try {
    if (typeof localStorage !== 'undefined' && typeof localStorage.getItem === 'function') {
      const stored = localStorage.getItem(ACTIVE_SESSION_STORAGE_KEY);
      if (stored) {
        const parsed: DailySession = JSON.parse(stored);
        if (parsed && parsed.date === today && Array.isArray(parsed.exercises)) {
          memoryActiveSession = parsed;
          return memoryActiveSession;
        }
      }
    }
  } catch {
    // Fallback on corrupt active session storage
  }

  const userProgress = loadUserProgress();
  const session = calculateNextSession(userProgress, today);
  memoryActiveSession = session;

  if (typeof localStorage !== 'undefined' && typeof localStorage.setItem === 'function') {
    try {
      localStorage.setItem(ACTIVE_SESSION_STORAGE_KEY, JSON.stringify(session));
    } catch {}
  }

  return memoryActiveSession!;
}

/**
 * Submits an answer for an exercise in the active session.
 * Implements interface contract in PROJECT.md:
 * submitAnswer(exerciseId: string, answer: string): ExerciseResult
 */
export function submitAnswer(
  exerciseId: string,
  userAnswer: string,
  currentDateStr?: string
): ExerciseResult {
  const session = getCurrentDailySession(currentDateStr);
  const exercise = session.exercises.find(e => e.id === exerciseId) || session.exercises[session.currentIndex] || session.exercises[0];

  if (!exercise) {
    throw new Error(`Exercise not found: ${exerciseId}`);
  }

  const evaluation = evaluateAnswer(exercise, userAnswer);

  // Record item review in SRS & update user progress state
  const updatedUserProgress = recordItemReview(
    exercise.associatedItemId,
    evaluation.rating,
    currentDateStr || session.date
  );

  // Log exercise to history log
  try {
    const { logExerciseToHistory } = require('./progress');
    logExerciseToHistory({
      exerciseId: exercise.id,
      prompt: exercise.prompt,
      targetAnswer: evaluation.correctAnswerText,
      userAnswer,
      isCorrect: evaluation.isCorrect,
      rating: evaluation.isCorrect ? 3 : 1,
      level: session.level
    });
  } catch (e) {}

  const srsState = updatedUserProgress.items[exercise.associatedItemId];

  // Record result in current session
  session.results.push({
    exerciseId: exercise.id,
    userAnswer,
    isCorrect: evaluation.isCorrect,
    rating: evaluation.rating,
    correctAnswer: evaluation.correctAnswerText,
    feedback: evaluation.feedback
  });

  session.currentIndex = Math.min(session.exercises.length, session.currentIndex + 1);

  if (session.currentIndex >= session.exercises.length) {
    session.completed = true;
    session.isCompleted = true;
  }

  memoryActiveSession = session;

  if (typeof localStorage !== 'undefined' && typeof localStorage.setItem === 'function') {
    try {
      localStorage.setItem(ACTIVE_SESSION_STORAGE_KEY, JSON.stringify(session));
    } catch {}
  }

  return {
    exerciseId: exercise.id,
    userAnswer,
    isCorrect: evaluation.isCorrect,
    correctAnswer: evaluation.correctAnswerText,
    rating: evaluation.rating,
    feedback: evaluation.feedback,
    srsState
  };
}

/**
 * Completes active daily session and returns session completion summary.
 * Implements interface contract in PROJECT.md:
 * completeDailySession(): SessionCompletionSummary
 */
export function completeDailySession(currentDateStr?: string): SessionCompletionSummary {
  const session = getCurrentDailySession(currentDateStr);
  const today = currentDateStr || session.date;

  session.completed = true;
  session.isCompleted = true;
  memoryActiveSession = session;

  const userProgress = loadUserProgress();
  userProgress.completedSessionCount = (userProgress.completedSessionCount || userProgress.totalSessionsCompleted || 0) + 1;
  userProgress.totalSessionsCompleted = userProgress.completedSessionCount;

  // Streak calculation
  const lastDateStr = userProgress.lastSessionDate || userProgress.lastActiveDate;
  if (lastDateStr && lastDateStr !== today) {
    const d1 = new Date(lastDateStr.split('T')[0] + 'T00:00:00Z');
    const d2 = new Date(today.split('T')[0] + 'T00:00:00Z');
    const diffDays = Math.round((d2.getTime() - d1.getTime()) / (1000 * 3600 * 24));

    if (diffDays === 1) {
      userProgress.streakDays = (userProgress.streakDays || userProgress.streakCount || 0) + 1;
      userProgress.streakCount = userProgress.streakDays;
    } else if (diffDays > 1) {
      userProgress.streakDays = 1;
      userProgress.streakCount = 1;
    }
  } else if (!lastDateStr) {
    userProgress.streakDays = 1;
    userProgress.streakCount = 1;
  }

  userProgress.lastSessionDate = today;
  userProgress.lastActiveDate = today;

  // Check level advancement
  const nextLevel = evaluateLevelProgression(userProgress);
  let nextLevelUnlocked: any = undefined;
  if (nextLevel !== userProgress.currentLevel) {
    nextLevelUnlocked = nextLevel;
    userProgress.currentLevel = nextLevel;
  }

  saveUserProgress(userProgress);

  const totalExercises = session.exercises.length;
  const correctCount = session.results.filter((r: ExerciseResult) => r.isCorrect).length;
  const accuracyPercentage = totalExercises > 0 ? Math.round((correctCount / totalExercises) * 100) : 100;

  return {
    sessionId: session.id || session.sessionId,
    id: session.id || session.sessionId,
    date: today,
    totalExercises,
    correctCount,
    accuracyPercentage,
    streakCount: userProgress.streakCount,
    streakDays: userProgress.streakDays,
    newItemsLearned: session.exercises.length,
    reviewsCompleted: session.results.length,
    level: userProgress.currentLevel,
    nextLevelUnlocked
  };
}

/**
 * Zero-Choice Web UI DOM Renderer for testing and interface simulation.
 * Instantly loads active daily lesson upon load.
 */
export function renderZeroChoiceUI(container: any, currentDateStr?: string): void {
  const session = getCurrentDailySession(currentDateStr);
  const userProgress = loadUserProgress();
  const retentionRate = calculateSRSRetentionRate(userProgress);
  const { masteredCount, totalCount } = getVocabularyMasteryStats(userProgress);

  if (container && Array.isArray(container.children)) {
    container.children = [];
  }
  container.innerHTML = '';

  const header = document.createElement('header');
  header.setAttribute('id', 'app-header');
  header.setAttribute('data-testid', 'app-header');

  const levelBadge = document.createElement('div');
  levelBadge.setAttribute('id', 'level-badge');
  levelBadge.setAttribute('data-testid', 'level-badge');
  levelBadge.textContent = `Level: ${session.level}`;
  header.appendChild(levelBadge);

  const streakBadge = document.createElement('div');
  streakBadge.setAttribute('id', 'streak-badge');
  streakBadge.setAttribute('data-testid', 'streak-badge');
  streakBadge.textContent = `Streak: ${userProgress.streakDays || userProgress.streakCount || 0} days`;
  header.appendChild(streakBadge);

  const srsBadge = document.createElement('div');
  srsBadge.setAttribute('id', 'srs-retention-badge');
  srsBadge.setAttribute('data-testid', 'srs-retention-rate');
  srsBadge.textContent = `Retention: ${retentionRate.toFixed(1)}%`;
  header.appendChild(srsBadge);

  const vocabBadge = document.createElement('div');
  vocabBadge.setAttribute('id', 'vocab-mastery-counter');
  vocabBadge.setAttribute('data-testid', 'vocab-mastery-counter');
  vocabBadge.textContent = `Vocab: ${masteredCount} / ${totalCount} Mots`;
  header.appendChild(vocabBadge);

  const vaultBtn = document.createElement('button');
  vaultBtn.setAttribute('id', 'open-vault-btn');
  vaultBtn.setAttribute('data-testid', 'open-vault-btn');
  vaultBtn.textContent = 'Carnet';
  header.appendChild(vaultBtn);

  const progressBar = document.createElement('div');
  progressBar.setAttribute('id', 'progress-bar');
  progressBar.setAttribute('data-testid', 'progress-bar');
  progressBar.textContent = `Progress: ${session.currentIndex} / ${session.exercises.length}`;
  header.appendChild(progressBar);

  container.appendChild(header);

  const main = document.createElement('main');
  main.setAttribute('id', 'app-main');

  if (session.completed || session.currentIndex >= session.exercises.length) {
    // Completion View
    const completionView = document.createElement('div');
    completionView.setAttribute('id', 'completion-view');
    completionView.setAttribute('data-testid', 'completion-view');

    const summary = completeDailySession(currentDateStr);
    
    const title = document.createElement('h2');
    title.textContent = 'Session Quotidienne Terminée !';
    completionView.appendChild(title);

    const stats = document.createElement('p');
    stats.setAttribute('id', 'completion-stats');
    stats.setAttribute('data-testid', 'completion-stats');
    stats.textContent = `Précision : ${summary.accuracyPercentage}% | Score : ${summary.correctCount}/${summary.totalExercises}`;
    completionView.appendChild(stats);

    if (summary.nextLevelUnlocked) {
      const modal = document.createElement('div');
      modal.setAttribute('id', 'level-up-modal');
      modal.setAttribute('data-testid', 'level-up-modal');

      const dismissBtn = document.createElement('button');
      dismissBtn.setAttribute('id', 'dismiss-level-up-btn');
      dismissBtn.setAttribute('data-testid', 'dismiss-level-up-btn');
      modal.appendChild(dismissBtn);

      completionView.appendChild(modal);
    }

    main.appendChild(completionView);
  } else {
    // Phase 1 Teaching Section Preview (if available)
    if ((session.grammarRules && session.grammarRules.length > 0) || (session.vocabularyItems && session.vocabularyItems.length > 0)) {
      const phase1Card = document.createElement('div');
      phase1Card.setAttribute('id', 'teaching-concept-view');
      phase1Card.setAttribute('data-testid', 'teaching-concept-view');

      const startBtn = document.createElement('button');
      startBtn.setAttribute('id', 'start-exercises-btn');
      startBtn.setAttribute('data-testid', 'start-exercises-btn');
      startBtn.textContent = 'Commencer les Exercices';
      phase1Card.appendChild(startBtn);

      main.appendChild(phase1Card);
    }

    // Active Exercise View (Phase 2)
    const currentEx = session.exercises[session.currentIndex];

    const card = document.createElement('div');
    card.setAttribute('id', 'exercise-card');
    card.setAttribute('data-testid', 'exercise-card');

    const audioBtn = document.createElement('button');
    audioBtn.setAttribute('id', 'audio-btn');
    audioBtn.setAttribute('data-testid', 'listen-audio-btn');
    audioBtn.textContent = '🔊 Écouter';
    card.appendChild(audioBtn);

    const prompt = document.createElement('h3');
    prompt.setAttribute('id', 'exercise-prompt');
    prompt.setAttribute('data-testid', 'exercise-prompt');
    prompt.textContent = currentEx.prompt;
    card.appendChild(prompt);

    const input = document.createElement('input');
    input.setAttribute('id', 'answer-input');
    input.setAttribute('data-testid', 'answer-input');
    input.setAttribute('type', 'text');
    card.appendChild(input);

    const submitBtn = document.createElement('button');
    submitBtn.setAttribute('id', 'submit-btn');
    submitBtn.setAttribute('data-testid', 'submit-btn');
    submitBtn.textContent = 'Submit Answer';
    card.appendChild(submitBtn);

    const feedback = document.createElement('div');
    feedback.setAttribute('id', 'feedback-message');
    feedback.setAttribute('data-testid', 'feedback-message');
    card.appendChild(feedback);

    submitBtn.addEventListener('click', () => {
      const val = input.value;
      const res = submitAnswer(currentEx.id, val, currentDateStr);
      feedback.textContent = res.feedback || '';
      
      // Re-render UI
      renderZeroChoiceUI(container, currentDateStr);
    });

    main.appendChild(card);
  }

  container.appendChild(main);
}


