import type { CEFRLevel, VocabularyItem, GrammarRule, Exercise, DenseLessonModule, DailySession, UserProgressState } from '../types';
import { getLessonsForLevel, getAllVocabularyItems, getExercisesForAssociatedItem, VIETNAMESE_IMMERSION_TEXTS, VIETNAMESE_SCENARIOS } from '../data/curriculum/repository';

export function calculateNextDailySession(progress: UserProgressState): DailySession {
  const currentLevel: CEFRLevel = progress.currentLevel || 'A1';
  const today = new Date().toISOString().split('T')[0];
  const itemMap = (progress as any).itemProgressMap || (progress as any).items || {};

  const lessons = getLessonsForLevel(currentLevel);
  const activeLesson = lessons[0] || {
    id: `lesson-${currentLevel.toLowerCase()}-1`,
    level: currentLevel,
    title: `Module Vietnamien du Nord ${currentLevel}`,
    description: `Masterclass et pratique guidée du niveau ${currentLevel}`,
    vocabulary: [],
    grammar: [],
    exercises: []
  };

  const exercises: Exercise[] = [...(activeLesson.exercises || [])];
  const seenIds = new Set<string>(exercises.map(e => e.id));

  // Collect unencountered vocabulary exercises
  const unencountered = getAllVocabularyItems().filter(v => (v.cefrLevel === currentLevel || !v.cefrLevel) && !itemMap[v.id]);
  for (const vocab of unencountered) {
    const generatedExs = getExercisesForAssociatedItem(vocab.id);
    for (const ex of generatedExs) {
      if (!seenIds.has(ex.id)) {
        seenIds.add(ex.id);
        exercises.push(ex);
      }
    }
    if (exercises.length >= 25) break;
  }

  if (exercises.length < 15) {
    const allVocab = getAllVocabularyItems().filter(v => v.cefrLevel === currentLevel || !v.cefrLevel);
    for (const vocab of allVocab) {
      const generatedExs = getExercisesForAssociatedItem(vocab.id);
      for (const ex of generatedExs) {
        if (!seenIds.has(ex.id)) {
          seenIds.add(ex.id);
          exercises.push(ex);
        }
      }
      if (exercises.length >= 25) break;
    }
  }

  const vocabularyCluster: VocabularyItem[] = (unencountered.length >= 10 ? unencountered : activeLesson.vocabulary || []).slice(0, 20);
  const primaryGrammar: GrammarRule = activeLesson.grammar[0] || {
    id: `gram-${currentLevel.toLowerCase()}-master`,
    title: `Masterclass Syntaxique & Politesse du Nord (${currentLevel})`,
    cefrLevel: currentLevel,
    explanation: `Structures fondamentales du dialecte de Hanoï (${currentLevel}).`,
    patternFormula: `[Pronom Social] + [Verbe] + [Objet] + ạ`,
    hanoiUsageNote: `Utilisez la particule de politesse 'ạ' à Hanoï.`,
    mnemonic: `💡 Gardez le ton juste et terminez vos salutations par 'ạ'.`,
    pitfalls: [`⚠️ Attention aux diacritiques et à la courbe d'intonation du ton.`]
  };

  const matchingImmersion = VIETNAMESE_IMMERSION_TEXTS.find(t => t.cefrLevel === currentLevel) || VIETNAMESE_IMMERSION_TEXTS[0];
  const matchingScenario = VIETNAMESE_SCENARIOS.find(s => s.level === currentLevel) || VIETNAMESE_SCENARIOS[0];

  const denseLessonModule: DenseLessonModule = {
    id: `dense-vn-${currentLevel.toLowerCase()}-${today}`,
    level: currentLevel,
    title: activeLesson.title || `Parcours Vietnamien du Nord — Module ${currentLevel}`,
    subtitle: `Accent de Hanoï • Grammaire & Cluster Vocabulaire (${vocabularyCluster.length} Mots)`,
    theme: activeLesson.title || `Vocabulaire et Politesse à Hanoï`,
    grammarMasterclass: primaryGrammar,
    vocabularyCluster,
    immersionText: matchingImmersion,
    dialogueScenario: matchingScenario,
    exercises
  };

  const sessionId = `session-vn-${currentLevel.toLowerCase()}-${today}-${Date.now().toString(36)}`;

  return {
    sessionId,
    id: sessionId,
    date: today,
    level: currentLevel,
    phase: 'teaching',
    denseLesson: denseLessonModule,
    vocabularyItems: vocabularyCluster,
    grammarRules: activeLesson.grammar || [],
    exercises,
    srsReviewExercises: [],
    currentIndex: 0,
    isCompleted: false,
    completed: false,
    score: 0,
    results: []
  };
}
