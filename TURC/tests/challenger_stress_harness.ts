import fs from 'fs';
import path from 'path';
import { calculateNextSRSState, addDaysToDate } from '../src/engine/srs';
import { calculateNextSession } from '../src/engine/scheduler';
import { loadUserProgress, saveUserProgress, getInitialUserProgress, sanitizeUserProgress } from '../src/engine/progress';
import { getCurriculumItemById, getAllCurriculumItems } from '../src/data/curriculum/repository';

export function runChallengerStressHarness() {
  console.log('====================================================');
  console.log('    EMPIRICAL CHALLENGER ADVERSARIAL STRESS SUITE   ');
  console.log('====================================================\n');

  let passedScenarios = 0;
  let totalScenarios = 0;

  function assert(condition: boolean, description: string) {
    totalScenarios++;
    if (condition) {
      console.log(`  ✔ PASS: ${description}`);
      passedScenarios++;
    } else {
      console.error(`  ✖ FAIL: ${description}`);
    }
  }

  // --- SCENARIO 1: SRS Engine Stress & Boundary Testing ---
  console.log('--- SCENARIO 1: SRS Engine Stress & Boundary Testing ---');
  
  // 1.1 Ease Factor Floor
  let state: any = undefined;
  for (let i = 0; i < 50; i++) {
    state = calculateNextSRSState(state, 'vocab-a2-yurume', 'A2', 0); // failing rating (0) repeatedly
  }
  assert(state.easinessFactor >= 1.3, `Ease factor floor strictly maintained at >= 1.3 after 50 consecutive failures (actual: ${state.easinessFactor})`);
  assert(state.repetitionCount === 0, `Repetitions reset to 0 on failure (actual: ${state.repetitionCount})`);
  assert(state.intervalDays === 1, `Interval reset to 1 on failure (actual: ${state.intervalDays})`);

  // 1.2 Extreme Ratings Boundary Handling (0..5 scale & out-of-bounds ratings -1, 10)
  const boundaryRatings = [0, 5, -1, 10];
  let ratingsHandled = true;
  for (const rating of boundaryRatings) {
    try {
      const res = calculateNextSRSState(undefined, 'vocab-a2-yurume', 'A2', rating as any);
      if (typeof res.easinessFactor !== 'number' || isNaN(res.easinessFactor)) {
        ratingsHandled = false;
      }
    } catch {
      ratingsHandled = false;
    }
  }
  assert(ratingsHandled, 'SRS handles 0-5 rating scale and out-of-bounds boundary values without numerical corruption');

  // 1.3 Date Math across 1,000 Days simulation
  let validDates = true;
  for (let day = 0; day < 1000; day++) {
    const nextDateStr = addDaysToDate('2024-01-01', day + 1);
    const parts = nextDateStr.split('-');
    if (parts.length !== 3 || parts.some(p => isNaN(Number(p)))) {
      validDates = false;
      break;
    }
  }
  assert(validDates, 'SRS date calculations remain valid YYYY-MM-DD strings over 1,000 simulated days (including leap year 2024)');


  // --- SCENARIO 2: Scheduler Engine & Progress State Serialization ---
  console.log('\n--- SCENARIO 2: Scheduler Idempotency & Progress Storage Resilience ---');

  const initialProgress = getInitialUserProgress();
  const session1 = calculateNextSession(initialProgress);
  const session2 = calculateNextSession(initialProgress);

  assert(session1.exercises.length === session2.exercises.length, 'Scheduler produces consistent exercise count for identical progress state (Idempotency)');
  assert(session1.exercises.length > 0 && session1.exercises.length <= 25, `Session exercise count is strictly within 1..25 range (actual: ${session1.exercises.length})`);

  // Special Characters in Progress Item History
  const mockStorage: Record<string, string> = {};
  const mockLocalStorage = {
    getItem: (k: string) => mockStorage[k] || null,
    setItem: (k: string, v: string) => { mockStorage[k] = v; },
    removeItem: (k: string) => { delete mockStorage[k]; },
    clear: () => { Object.keys(mockStorage).forEach(k => delete mockStorage[k]); }
  };
  (globalThis as any).localStorage = mockLocalStorage;

  const turkishProgress = getInitialUserProgress();
  turkishProgress.itemProgressMap['vocab-a2-yurume'] = {
    itemId: 'vocab-a2-yurume',
    level: 'A2',
    repetitionCount: 1,
    intervalDays: 1,
    easinessFactor: 2.5,
    lastReviewedDate: '2026-07-21',
    nextReviewDate: '2026-07-22',
    history: [{ date: '2026-07-21', note: 'İstanbul & İzmir (ğ, ş, ı, ö, ç, Ü, İ)' }]
  };
  saveUserProgress(turkishProgress);

  const reloadedProgress = loadUserProgress();
  const loadedItem = reloadedProgress.itemProgressMap['vocab-a2-yurume'];
  assert(loadedItem && loadedItem.history[0]?.note === 'İstanbul & İzmir (ğ, ş, ı, ö, ç, Ü, İ)', 'LocalStorage state preserves Turkish special characters through JSON round-trip');

  // Corrupted LocalStorage Recovery
  mockStorage['turkish_app_user_progress'] = '{ malformed json: true, ';
  const recoveredProgress = loadUserProgress();
  assert(recoveredProgress.currentLevel === 'A2', 'Progress loader gracefully recovers to initial state upon corrupted LocalStorage JSON');


  // --- SCENARIO 3: Production Bundle & Asset Verification ---
  console.log('\n--- SCENARIO 3: Production Build Asset & HTML Integrity Audit ---');

  const distDir = path.resolve(process.cwd(), 'dist');
  const indexHtmlPath = path.join(distDir, 'index.html');
  
  assert(fs.existsSync(indexHtmlPath), 'dist/index.html exists');

  const htmlContent = fs.readFileSync(indexHtmlPath, 'utf-8');
  
  // Extract CSS link and JS script tag
  const cssMatch = htmlContent.match(/href="\/assets\/([^"]+\.css)"/);
  const jsMatch = htmlContent.match(/src="\/assets\/([^"]+\.js)"/);

  assert(cssMatch !== null, `dist/index.html references production CSS asset (${cssMatch ? cssMatch[1] : 'NONE'})`);
  assert(jsMatch !== null, `dist/index.html references production JS bundle (${jsMatch ? jsMatch[1] : 'NONE'})`);

  if (cssMatch && jsMatch) {
    const cssPath = path.join(distDir, 'assets', cssMatch[1]);
    const jsPath = path.join(distDir, 'assets', jsMatch[1]);

    const cssExists = fs.existsSync(cssPath);
    const jsExists = fs.existsSync(jsPath);

    assert(cssExists, `Referenced CSS file exists on disk at ${cssPath}`);
    assert(jsExists, `Referenced JS bundle file exists on disk at ${jsPath}`);

    if (jsExists) {
      const jsStats = fs.statSync(jsPath);
      const jsSizeKb = (jsStats.size / 1024).toFixed(2);
      assert(jsStats.size > 10000 && jsStats.size < 1000000, `JS bundle size is healthy: ${jsSizeKb} KB (within expected 10KB - 1MB bound)`);
    }
  }


  // --- SCENARIO 4: End-to-End Curriculum Completeness Audit ---
  console.log('\n--- SCENARIO 4: Curriculum Completeness & Referential Integrity Audit ---');

  const allItems = getAllCurriculumItems();
  let validReferences = true;

  for (const item of allItems) {
    const cefr = (item as any).cefrLevel;
    if (!item.id || !cefr || !['A2', 'B1', 'B2', 'C1', 'C2'].includes(cefr)) {
      validReferences = false;
      break;
    }
  }

  assert(allItems.length === 60, `Curriculum dataset contains 60 indexed items across A2-C2 (actual: ${allItems.length})`);
  assert(validReferences, 'All curriculum items possess valid id and valid cefrLevel properties');


  console.log('\n====================================================');
  console.log(` CHALLENGER VERDICT: ${passedScenarios === totalScenarios ? 'CONFIRMED (PASS)' : 'REJECTED (FAIL)'} `);
  console.log(` Score: ${passedScenarios}/${totalScenarios} checks passed`);
  console.log('====================================================\n');

  return {
    passedScenarios,
    totalScenarios,
    isConfirmed: passedScenarios === totalScenarios
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  runChallengerStressHarness();
}
