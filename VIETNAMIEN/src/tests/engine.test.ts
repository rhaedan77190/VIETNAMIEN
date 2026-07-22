import { describe, it } from 'node:test';
import assert from 'node:assert';
import { updateFSRSState, createInitialFSRSState, calculateRetrievability } from '../engine/fsrs';
import { calculateNextSRSState } from '../engine/srs';
import { getDefaultUserProgress, updateStreak } from '../engine/progress';
import { calculateNextDailySession } from '../engine/scheduler';
import { getAllVocabularyItems, getAllItems, getLessonsForLevel, getTotalItemCount, getVocabularyByLevel, repository } from '../data/curriculum/repository';

describe('Moteur FSRS-5 & Progression - Vietnamien du Nord', () => {
  it('updateFSRSState calcule correctement la stabilite et le delai pour grade 3 (Parfait)', () => {
    const init = createInitialFSRSState('v-a1-1');
    const updated = updateFSRSState(init, 3, '2026-07-22');
    assert.strictEqual(updated.repetitionCount, 2);
    assert.ok(updated.stability > 0);
    assert.ok(updated.retrievability > 0);
  });

  it('updateFSRSState amene une penalite pour grade 1 (À revoir)', () => {
    const init = createInitialFSRSState('v-a1-1');
    init.stability = 10;
    init.repetitionCount = 1;
    const updated = updateFSRSState(init, 1, '2026-07-22');
    assert.strictEqual(updated.lapseCount, 1);
    assert.ok(updated.stability < 10);
    assert.ok(updated.stability < init.stability);
  });

  it('calculateRetrievability decroit avec le temps', () => {
    const r0 = calculateRetrievability(0, 10);
    const r5 = calculateRetrievability(5, 10);
    const r10 = calculateRetrievability(10, 10);
    assert.strictEqual(r0, 1.0);
    assert.ok(r5 < r0);
    assert.ok(r10 < r5);
  });

  it('calculateNextSRSState reste fonctionnel en retrocompatibilite', () => {
    const nextState = calculateNextSRSState(undefined, 5, '2026-07-22');
    assert.strictEqual(nextState.repetitionCount, 1);
  });

  it('getDefaultUserProgress initialise le niveau A1 et la serie', () => {
    const progress = getDefaultUserProgress();
    assert.strictEqual(progress.currentLevel, 'A1');
    assert.strictEqual(progress.streakCount, 1);
  });

  it('updateStreak maintient ou incremente la serie consécutive', () => {
    const progress = getDefaultUserProgress();
    const updated = updateStreak(progress);
    assert.ok(updated.streakCount >= 1);
  });

  it('calculateNextDailySession génère un module dense pour le niveau A1', () => {
    const progress = getDefaultUserProgress();
    const session = calculateNextDailySession(progress);
    assert.strictEqual(session.level, 'A1');
    assert.ok(session.exercises.length > 0);
    assert.ok(session.denseLesson !== undefined);
  });

  it('repository charge correctement au moins 5,000 vocables et tous les niveaux CEFR A1 a C2', () => {
    const totalCount = getTotalItemCount();
    assert.ok(totalCount >= 5000, `Expected >= 5000 items, got ${totalCount}`);

    const repoMethodCount = repository.getTotalItemCount();
    assert.strictEqual(repoMethodCount, totalCount);

    const allVocab = getAllVocabularyItems();
    assert.ok(allVocab.length >= 5000);

    const allItemsAlias = getAllItems();
    assert.strictEqual(allItemsAlias.length, allVocab.length);

    const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const;
    for (const lvl of levels) {
      const items = getVocabularyByLevel(lvl);
      assert.ok(items.length > 0, `Expected items for level ${lvl}`);
    }

    const a1Lessons = getLessonsForLevel('A1');
    assert.ok(a1Lessons.length > 0);

    const c2Lessons = getLessonsForLevel('C2');
    assert.ok(c2Lessons.length > 0);

    // Verify sample item has required fields (Hanoi tone, IPA, classifier/note)
    const sample = allVocab[0];
    assert.ok(sample.word);
    assert.ok(sample.translation);
    assert.ok(sample.cefrLevel);
    assert.ok(sample.phoneticsHint);
    assert.ok(sample.hanoiDialectNote);
  });

  it('updateFSRSState simule 1,000 révisions le même jour sans explosion ni RangeError', () => {
    let state = createInitialFSRSState('v-a1-same-day');
    const today = '2026-07-22';
    for (let i = 0; i < 1000; i++) {
      const rating = (i % 3 === 0 ? 3 : 2) as 1 | 2 | 3;
      state = updateFSRSState(state, rating, today);
      assert.ok(state.stability <= 36500, `Stability exceeded max limit: ${state.stability}`);
      assert.ok(state.stability >= 0.1, `Stability below min limit: ${state.stability}`);
      assert.ok(state.nextReviewDate && state.nextReviewDate.length === 10);
      assert.doesNotThrow(() => new Date(state.nextReviewDate).toISOString());
    }
    assert.strictEqual(state.repetitionCount, 1001);
  });
});

