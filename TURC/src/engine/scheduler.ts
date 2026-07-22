/**
 * Daily Lesson Scheduler Engine
 * 
 * Interface Contract:
 * calculateNextSession(userHistory: UserProgress): DailySession
 */

import { CEFRLevel, Exercise, VocabularyItem, GrammarRule } from '../types/curriculum';
import { getLessonsByLevel, getExercisesForAssociatedItem, getAllVocabularyItems } from '../data/curriculum/repository';
import { getTodayString, saveUserProgress } from './progress';
import { IMMERSION_TEXTS } from '../data/curriculum/immersion';
import { SCENARIO_PRESETS } from '../data/curriculum/scenarios';

const LEVEL_ORDER: CEFRLevel[] = ['A2', 'B1', 'B2', 'C1', 'C2'];

export function getNextLevel(level: CEFRLevel): CEFRLevel {
  const index = LEVEL_ORDER.indexOf(level);
  if (index >= 0 && index < LEVEL_ORDER.length - 1) {
    return LEVEL_ORDER[index + 1];
  }
  return level;
}

export function evaluateLevelProgression(userHistory: any): CEFRLevel {
  const currentLevel = LEVEL_ORDER.includes(userHistory.currentLevel) ? userHistory.currentLevel : 'A2';
  const currentLevelIndex = LEVEL_ORDER.indexOf(currentLevel);
  if (currentLevelIndex === -1 || currentLevelIndex >= LEVEL_ORDER.length - 1) {
    return currentLevel;
  }

  const lessons = getLessonsByLevel(currentLevel);
  const completedLessonIds: string[] = userHistory.completedLessonIds || [];

  const isAllLessonsCompleted = lessons.length > 0 && lessons.every(l => completedLessonIds.includes(l.id));

  const itemMap = userHistory.itemProgressMap || userHistory.items || {};
  
  let currentLevelTotalItems = 0;
  let currentLevelEncounteredItems = 0;
  let currentLevelMastered = 0;

  lessons.forEach(lesson => {
    [...lesson.vocabulary, ...lesson.grammar].forEach(item => {
      currentLevelTotalItems++;
      const srsState = itemMap[item.id];
      if (srsState) {
        currentLevelEncounteredItems++;
        const rep = srsState.repetitionCount ?? srsState.repetition ?? 0;
        const interval = srsState.intervalDays ?? srsState.interval ?? 0;
        const lastRating = Array.isArray(srsState.history) && srsState.history.length > 0
          ? srsState.history[srsState.history.length - 1].rating
          : undefined;
        if ((rep >= 1 || interval >= 1) && (lastRating === undefined || lastRating >= 3)) {
          currentLevelMastered++;
        }
      }
    });
  });

  const masteredArray = Array.isArray(userHistory.masteredItemIds) ? userHistory.masteredItemIds : [];
  const masteredForLevelCount = masteredArray.filter((id: string) => {
    if (id.toLowerCase().includes(currentLevel.toLowerCase())) return true;
    return lessons.some(l =>
      l.vocabulary.some(v => v.id === id) ||
      l.grammar.some(g => g.id === id) ||
      l.exercises.some(e => e.id === id || e.associatedItemId === id)
    );
  }).length;
  const masteredCountForLevel = Math.max(masteredForLevelCount, currentLevelMastered);

  const denominator = currentLevelEncounteredItems > 0 ? currentLevelEncounteredItems : currentLevelTotalItems;
  const masteryRatio = denominator > 0 ? masteredCountForLevel / denominator : 0;

  if (
    isAllLessonsCompleted ||
    (masteredCountForLevel >= 15 && masteryRatio >= 0.3) ||
    masteredCountForLevel >= 20
  ) {
    return LEVEL_ORDER[currentLevelIndex + 1];
  }

  return currentLevel;
}

export function calculateNextSession(
  userHistory: any,
  currentDateStr?: string
): any {
  const today = currentDateStr || getTodayString();
  
  if (!LEVEL_ORDER.includes(userHistory.currentLevel)) {
    userHistory.currentLevel = 'A2';
  }
  
  const nextLevel = evaluateLevelProgression(userHistory);
  if (nextLevel !== userHistory.currentLevel) {
    userHistory.currentLevel = nextLevel;
    try {
      saveUserProgress(userHistory);
    } catch {}
  }

  const currentLevel: CEFRLevel = userHistory.currentLevel || 'A2';
  const lessons = getLessonsByLevel(currentLevel);
  const targetExercisesPerSession = 25;

  const itemMap = userHistory.itemProgressMap || userHistory.items || {};

  const dueReviewExercises: Exercise[] = [];
  const reviewItemIdsSet = new Set<string>();
  const seenExerciseIds = new Set<string>();

  const dueItemEntries = Object.entries(itemMap).filter(
    ([_id, item]: [string, any]) => item && item.nextReviewDate && item.nextReviewDate <= today
  );

  dueItemEntries.sort(([_idA, a]: [string, any], [_idB, b]: [string, any]) => a.nextReviewDate.localeCompare(b.nextReviewDate));

  for (const [key, srsItem] of dueItemEntries) {
    const srsAny = srsItem as any;
    const itemId = srsAny.itemId || key;
    reviewItemIdsSet.add(itemId);
    const exercises = getExercisesForAssociatedItem(itemId);
    for (const ex of exercises) {
      if (!seenExerciseIds.has(ex.id)) {
        seenExerciseIds.add(ex.id);
        dueReviewExercises.push(ex);
      }
    }
  }

  // Immersion snippets & AI Conversation scenarios for current level
  const immersionExercises: Exercise[] = IMMERSION_TEXTS
    .filter(t => (t.cefrLevel || t.level) === currentLevel)
    .map(t => ({
      id: `immersion-${t.id}`,
      type: 'immersion',
      cefrLevel: currentLevel,
      associatedItemId: t.id,
      associatedItemType: 'vocabulary',
      prompt: `Lecture Immergée (${t.title}) : ${t.description}`,
      articleId: t.id
    } as any));

  const conversationExercises: Exercise[] = SCENARIO_PRESETS
    .filter(s => s.level === currentLevel)
    .map(s => ({
      id: `ai_conversation-${s.id}`,
      type: 'ai_conversation',
      cefrLevel: currentLevel,
      associatedItemId: s.id,
      associatedItemType: 'vocabulary',
      prompt: `Dialogue IA (${s.titleTr}) : ${s.descriptionTr}`,
      scenarioId: s.id
    } as any));

  const baseNewExercises: Exercise[] = [];
  const newItemIdsSet = new Set<string>();

  for (const lesson of lessons) {
    for (const ex of lesson.exercises) {
      if (!itemMap[ex.associatedItemId] && !seenExerciseIds.has(ex.id)) {
        seenExerciseIds.add(ex.id);
        baseNewExercises.push(ex);
        newItemIdsSet.add(ex.associatedItemId);
      }
    }
  }

  // Gather new exercises from unencountered EXPANDED_VOCABULARY_DATABASE items for current level
  const unencounteredVocab = getAllVocabularyItems().filter(v => (v.cefrLevel === currentLevel || !v.cefrLevel) && !itemMap[v.id]);
  for (const vocab of unencounteredVocab) {
    const exs = getExercisesForAssociatedItem(vocab.id);
    for (const ex of exs) {
      if (!seenExerciseIds.has(ex.id)) {
        seenExerciseIds.add(ex.id);
        baseNewExercises.push(ex);
        newItemIdsSet.add(vocab.id);
      }
    }
    if (baseNewExercises.length >= 60) break;
  }

  // Natively mix immersion snippets & AI conversation scenario prompts into candidate new exercises pool
  const extraInteractiveExercises = [...immersionExercises, ...conversationExercises];
  let extraIdx = 0;
  const newExercises: Exercise[] = [];
  for (let i = 0; i < baseNewExercises.length; i++) {
    newExercises.push(baseNewExercises[i]);
    if ((i + 1) % 2 === 0 && extraIdx < extraInteractiveExercises.length) {
      const extraEx = extraInteractiveExercises[extraIdx++];
      if (!seenExerciseIds.has(extraEx.id)) {
        seenExerciseIds.add(extraEx.id);
        newExercises.push(extraEx);
        newItemIdsSet.add(extraEx.associatedItemId);
      }
    }
  }
  while (extraIdx < extraInteractiveExercises.length) {
    const extraEx = extraInteractiveExercises[extraIdx++];
    if (!seenExerciseIds.has(extraEx.id)) {
      seenExerciseIds.add(extraEx.id);
      newExercises.push(extraEx);
      newItemIdsSet.add(extraEx.associatedItemId);
    }
  }

  const selectedExercises: Exercise[] = [];
  const reviewCountToPick = Math.min(3, dueReviewExercises.length);

  for (let i = 0; i < reviewCountToPick; i++) {
    selectedExercises.push(dueReviewExercises[i]);
  }

  let remainingCount = targetExercisesPerSession - selectedExercises.length;
  for (let i = 0; i < Math.min(remainingCount, newExercises.length); i++) {
    selectedExercises.push(newExercises[i]);
  }

  if (selectedExercises.length < targetExercisesPerSession) {
    for (let i = reviewCountToPick; i < dueReviewExercises.length && selectedExercises.length < targetExercisesPerSession; i++) {
      selectedExercises.push(dueReviewExercises[i]);
    }
  }

  if (selectedExercises.length === 0) {
    for (const lesson of lessons) {
      for (const ex of lesson.exercises) {
        if (selectedExercises.length < targetExercisesPerSession && !selectedExercises.some(e => e.id === ex.id)) {
          selectedExercises.push(ex);
        }
      }
    }
  }

  if (selectedExercises.length === 0) {
    for (const lvl of LEVEL_ORDER) {
      const lvlLessons = getLessonsByLevel(lvl);
      for (const lesson of lvlLessons) {
        for (const ex of lesson.exercises) {
          if (selectedExercises.length < targetExercisesPerSession && !selectedExercises.some(e => e.id === ex.id)) {
            selectedExercises.push(ex);
          }
        }
      }
    }
  }

  const vocabularyItems: VocabularyItem[] = [];
  const grammarRules: GrammarRule[] = [];

  lessons.forEach(l => {
    vocabularyItems.push(...l.vocabulary);
    grammarRules.push(...l.grammar);
  });

  const activeLesson = lessons[0] || { vocabulary: [], grammar: [], exercises: [] };
  const primaryGrammar: GrammarRule = activeLesson.grammar[0] || grammarRules[0] || {
    id: `gram-${currentLevel.toLowerCase()}-master`,
    title: `Masterclass Structuration Syntaxique (${currentLevel})`,
    cefrLevel: currentLevel,
    explanation: `Maîtrise approfondie des structures complexes agglutinantes du niveau ${currentLevel}.`,
    patternFormula: `Radical + Suffixe Tense/Aspect + Suffixe Personne`,
    exampleSentences: [],
    prerequisites: [],
    mnemonic: `💡 Structurez d'abord la racine, puis appliquez l'harmonie vocalique stricte.`,
    pitfalls: [`⚠️ Attention aux consonnes sourdes en fin de radical.`]
  };

  const vocabularyCluster: VocabularyItem[] = (activeLesson.vocabulary.length >= 10 ? activeLesson.vocabulary : vocabularyItems).slice(0, 20);

  const matchingImmersionArticle = IMMERSION_TEXTS.find(t => (t.cefrLevel || t.level) === currentLevel) || IMMERSION_TEXTS[0];
  const fullImmersionTurkishText = (matchingImmersionArticle as any)?.paragraphs
    ?.flatMap((p: any) => p.sentences.map((s: any) => s.turkish))
    ?.join(' ') || matchingImmersionArticle?.description || 'Türkçe okuma metni.';

  const fullImmersionFrenchText = (matchingImmersionArticle as any)?.paragraphs
    ?.flatMap((p: any) => p.sentences.map((s: any) => s.french))
    ?.join(' ') || matchingImmersionArticle?.titleFr || 'Texte de lecture en immersion.';

  const wordCount = fullImmersionTurkishText.split(/\s+/).length;

  const matchingScenario = SCENARIO_PRESETS.find(s => s.level === currentLevel) || SCENARIO_PRESETS[0];

  const denseLessonModule = {
    id: `dense-${currentLevel.toLowerCase()}-${today}`,
    level: currentLevel,
    title: activeLesson.title || `Parcours Intensif ${currentLevel} - Module Complexe`,
    subtitle: `Grammaire Masterclass & Cluster Vocabulaire (${vocabularyCluster.length} Mots)`,
    theme: matchingImmersionArticle?.topic || activeLesson.title || `Compétences C2 / ${currentLevel}`,
    grammarMasterclass: primaryGrammar,
    vocabularyCluster,
    immersionText: {
      id: matchingImmersionArticle?.id || `immersion-${currentLevel.toLowerCase()}`,
      title: matchingImmersionArticle?.title || `Lecture Immersion ${currentLevel}`,
      turkishText: fullImmersionTurkishText,
      frenchTranslation: fullImmersionFrenchText,
      wordCount,
      grammarHighlight: primaryGrammar.title,
      glossary: vocabularyCluster.slice(0, 10).map(v => ({
        word: v.word,
        translation: v.translation,
        root: v.morphology?.root || v.rootLemma || v.word
      }))
    },
    dialogueScenario: {
      id: matchingScenario?.id || `scenario-${currentLevel.toLowerCase()}`,
      title: matchingScenario?.title || matchingScenario?.titleTr || `Dialogue Oral Adaptatif`,
      situation: matchingScenario?.description || matchingScenario?.descriptionTr || `Mise en situation pratique.`,
      aiRole: matchingScenario?.aiPersona || `Interlocuteur Turc`,
      userRole: `Apprenant (${currentLevel})`,
      targetStructures: [primaryGrammar.patternFormula || primaryGrammar.title],
      initialGreeting: matchingScenario?.initialMessage || `Merhaba! Nasılsınız?`
    },
    exercises: selectedExercises
  };

  const sessionId = `session-${currentLevel.toLowerCase()}-${today}-${Date.now().toString(36)}`;

  return {
    sessionId,
    id: sessionId,
    date: today,
    level: currentLevel,
    phase: 'teaching',
    denseLesson: denseLessonModule,
    vocabularyItems,
    grammarRules,
    exercises: selectedExercises,
    srsReviewExercises: dueReviewExercises,
    currentIndex: 0,
    isCompleted: false,
    completed: false,
    reviewItemIds: Array.from(reviewItemIdsSet),
    newItemIds: Array.from(newItemIdsSet),
    results: []
  };
}

