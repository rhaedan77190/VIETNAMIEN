import { CEFRLevel, LessonContent, CurriculumItem, Exercise, VocabularyItem } from '../../types/curriculum';
import { a2Lessons } from './levels/a2';
import { b1Lessons } from './levels/b1';
import { b2Lessons } from './levels/b2';
import { c1Lessons } from './levels/c1';
import { c2Lessons } from './levels/c2';
import { AGGLUTINATION_EXERCISES } from './agglutination';
import { EXPANDED_VOCABULARY_DATABASE } from './expanded_vocab';

export const allLessons: Record<CEFRLevel, LessonContent[]> = {
  A2: a2Lessons,
  B1: b1Lessons,
  B2: b2Lessons,
  C1: c1Lessons,
  C2: c2Lessons
};

// Pre-build index maps for O(1) constant-time lookups
const itemMap = new Map<string, CurriculumItem>();
const exerciseByAssociatedItemMap = new Map<string, Exercise[]>();

// Initialize index maps upon module evaluation
(function initializeRepositoryIndexes() {
  const levels: CEFRLevel[] = ['A2', 'B1', 'B2', 'C1', 'C2'];
  for (const level of levels) {
    const lessons = allLessons[level] || [];
    for (const lesson of lessons) {
      for (const vocab of lesson.vocabulary) {
        itemMap.set(vocab.id, vocab);
      }
      for (const grammar of lesson.grammar) {
        itemMap.set(grammar.id, grammar);
      }
      for (const exercise of lesson.exercises) {
        itemMap.set(exercise.id, exercise);

        const existing = exerciseByAssociatedItemMap.get(exercise.associatedItemId) || [];
        existing.push(exercise);
        exerciseByAssociatedItemMap.set(exercise.associatedItemId, existing);
      }
    }
  }

  // Index agglutination exercises
  for (const exercise of AGGLUTINATION_EXERCISES) {
    itemMap.set(exercise.id, exercise);
    const existing = exerciseByAssociatedItemMap.get(exercise.associatedItemId) || [];
    if (!existing.some(e => e.id === exercise.id)) {
      existing.push(exercise);
    }
    exerciseByAssociatedItemMap.set(exercise.associatedItemId, existing);
  }

  // Index 12,000+ expanded vocabulary, deyimler & atasözleri dataset
  for (const vocab of EXPANDED_VOCABULARY_DATABASE) {
    if (!itemMap.has(vocab.id)) {
      itemMap.set(vocab.id, vocab);
    }
  }
})();

/**
 * Retrieves all lesson contents for a specified CEFR level (A2, B1, B2, C1, C2).
 * Strictly implements interface contract in PROJECT.md:
 * getLessonsByLevel(level: Level): LessonContent[]
 */
export function getLessonsByLevel(level: CEFRLevel): LessonContent[] {
  return allLessons[level] || [];
}

/**
 * Retrieves a specific curriculum item (VocabularyItem, GrammarRule, or Exercise) by ID.
 * Strictly implements interface contract in PROJECT.md:
 * getCurriculumItemById(id: string): CurriculumItem
 */
export function getCurriculumItemById(id: string): CurriculumItem | undefined {
  if (!id || typeof id !== 'string' || !id.trim()) return undefined;
  return itemMap.get(id);
}

export function generateExercisesForVocabItem(vocab: VocabularyItem): Exercise[] {
  const allVocab = getAllVocabularyItems();
  const sameLevelVocab = allVocab.filter(v => v.cefrLevel === vocab.cefrLevel && v.id !== vocab.id);
  const distractorsPool = sameLevelVocab.length >= 3 ? sameLevelVocab : allVocab.filter(v => v.id !== vocab.id);

  const hash = vocab.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const distractors: string[] = [];
  if (distractorsPool.length > 0) {
    for (let i = 0; i < 3; i++) {
      const idx = (hash + i * 37 + 1) % distractorsPool.length;
      const dWord = distractorsPool[idx]?.translation || 'autre option';
      if (!distractors.includes(dWord) && dWord !== vocab.translation) {
        distractors.push(dWord);
      }
    }
  }
  while (distractors.length < 3) {
    distractors.push(`option-${distractors.length + 1}`);
  }

  const options = [vocab.translation, ...distractors];
  const shuffledOptions = [...options].sort((a, b) => {
    const hA = (a.charCodeAt(0) + hash) % 7;
    const hB = (b.charCodeAt(0) + hash) % 7;
    return hA - hB;
  });
  const correctIndex = Math.max(0, shuffledOptions.indexOf(vocab.translation));

  const mcExercise: Exercise = {
    id: `ex-mc-${vocab.id}`,
    type: 'multiple_choice',
    cefrLevel: vocab.cefrLevel,
    associatedItemId: vocab.id,
    associatedItemType: 'vocabulary',
    prompt: `Que signifie le mot « ${vocab.word} » (${vocab.partOfSpeech}) ?`,
    question: `Choisissez la bonne traduction pour : « ${vocab.word} »`,
    options: shuffledOptions,
    correctIndex,
    explanation: `« ${vocab.word} » signifie « ${vocab.translation} ». Exemple : ${vocab.exampleSentence?.turkish || ''}`
  };

  const trExercise: Exercise = {
    id: `ex-tr-${vocab.id}`,
    type: 'translation',
    cefrLevel: vocab.cefrLevel,
    associatedItemId: vocab.id,
    associatedItemType: 'vocabulary',
    prompt: `Traduisez en français : « ${vocab.exampleSentence?.turkish || vocab.word} »`,
    direction: 'tr_to_en',
    sourceText: vocab.exampleSentence?.turkish || vocab.word,
    correctTranslation: vocab.exampleSentence?.french || vocab.exampleSentence?.english || vocab.translation,
    acceptedAlternativeTranslations: [vocab.translation, ...(vocab.alternativeTranslations || [])],
    explanation: `Traduction : ${vocab.exampleSentence?.french || vocab.exampleSentence?.english || vocab.translation}`
  };

  return [mcExercise, trExercise];
}

/**
 * Helper function to retrieve all exercises linked to a vocabulary or grammar item ID.
 * Dynamically generates rich exercises if no static exercises exist for the item.
 */
export function getExercisesForAssociatedItem(associatedItemId: string): Exercise[] {
  const existing = exerciseByAssociatedItemMap.get(associatedItemId);
  if (existing && existing.length > 0) {
    return existing;
  }
  const item = itemMap.get(associatedItemId);
  if (item && 'word' in item && 'translation' in item) {
    const generated = generateExercisesForVocabItem(item as VocabularyItem);
    exerciseByAssociatedItemMap.set(associatedItemId, generated);
    return generated;
  }
  return [];
}

/**
 * Helper function to retrieve all curriculum items in the static database.
 */
export function getAllCurriculumItems(): CurriculumItem[] {
  return Array.from(itemMap.values());
}

/**
 * Helper function to retrieve all vocabulary items in the curriculum.
 */
export function getAllVocabularyItems(): VocabularyItem[] {
  return Array.from(itemMap.values()).filter(
    (item): item is VocabularyItem => 'word' in item && 'translation' in item
  );
}

/**
 * Calculates Vocabulary Mastery statistics dynamically from user progress state.
 */
export function getVocabularyMasteryStats(userProgress: any): { masteredCount: number; totalCount: number } {
  const TOTAL_CURRICULUM_VOCAB_QUOTA = getAllVocabularyItems().length;
  const masteredSet = new Set<string>(
    Array.isArray(userProgress?.masteredItemIds) ? userProgress.masteredItemIds : []
  );

  const map = userProgress?.itemProgressMap || userProgress?.items || {};
  for (const [id, item] of Object.entries(map)) {
    if (item && typeof item === 'object') {
      const interval = (item as any).intervalDays ?? (item as any).interval ?? 0;
      const rep = (item as any).repetitionCount ?? (item as any).repetition ?? 0;
      if (interval >= 3 || rep >= 2) {
        masteredSet.add(id);
      }
    }
  }

  const masteredCount = Math.min(masteredSet.size, TOTAL_CURRICULUM_VOCAB_QUOTA);
  return {
    masteredCount,
    totalCount: TOTAL_CURRICULUM_VOCAB_QUOTA
  };
}

