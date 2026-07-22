if (typeof globalThis.localStorage === 'undefined' || typeof globalThis.localStorage.removeItem !== 'function') {
  const store = new Map<string, string>();
  (globalThis as any).localStorage = {
    getItem: (key: string) => store.get(key) || null,
    setItem: (key: string, value: string) => store.set(key, value),
    removeItem: (key: string) => store.delete(key),
    clear: () => store.clear()
  };
}

import { getCurrentDailySession, submitAnswer, completeDailySession } from '../src/engine/ui';
import { loadUserProgress, clearUserProgress } from '../src/engine/progress';

console.log('--- CLI Multi-Day Active Session Progression Simulation ---');
clearUserProgress();

const totalSimulationDays = 7;
const baseDateStr = '2026-07-01';

for (let day = 1; day <= totalSimulationDays; day++) {
  const dateObj = new Date(baseDateStr);
  dateObj.setDate(dateObj.getDate() + (day - 1));
  const currentDateStr = dateObj.toISOString().split('T')[0];

  console.log(`\n--- Day ${day} (${currentDateStr}) ---`);
  const session = getCurrentDailySession(currentDateStr);
  console.log(`Active Session ID: ${session.id} | Level: ${session.level} | Exercises: ${session.exercises.length}`);

  for (let i = 0; i < session.exercises.length; i++) {
    const ex = session.exercises[i];
    const answer = ex.type === 'multiple_choice'
      ? ex.options[ex.correctIndex]
      : (ex.type === 'fill_in_the_blank' ? (ex.correctAnswers[0] || 'known')
      : (ex.type === 'sentence_ordering' ? ex.targetSentence
      : (ex.type === 'translation' ? ex.correctTranslation
      : (ex.type === 'flashcard' ? ex.back.text : 'known'))));


    const result = submitAnswer(ex.id, answer, currentDateStr);
    console.log(`  [Ex ${i + 1}/${session.exercises.length}] ${ex.type} (${ex.id}): ${result.isCorrect ? 'PASS (Rating ' + result.rating + ')' : 'FAIL'}`);
  }

  const summary = completeDailySession(currentDateStr);
  const progress = loadUserProgress();
  console.log(`Day ${day} Summary: Accuracy: ${summary.accuracyPercentage}% | Streak: ${summary.streakDays || summary.streakCount} day(s) | Mastered Items: ${progress.masteredItemIds?.length || 0}`);
}

console.log('\n--- Simulation Completed Successfully ---');
