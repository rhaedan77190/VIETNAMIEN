/**
 * Curriculum Data Types & Domain Models for Turkish Learning Web Application
 */

export type CEFRLevel = 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export type PartOfSpeech =
  | 'noun'
  | 'verb'
  | 'adjective'
  | 'adverb'
  | 'conjunction'
  | 'pronoun'
  | 'postposition'
  | 'interjection'
  | 'idiom';

export type CurriculumItemType = 'vocabulary' | 'grammar' | 'exercise';

export interface SentenceBreakdown {
  turkish: string;
  english?: string;
  french?: string;
  tokens?: Array<{
    token: string;
    meaning: string;
  }>;
}

export interface VocabularyItem {
  id: string;
  word: string;
  translation: string;
  alternativeTranslations?: string[];
  cefrLevel: CEFRLevel;
  partOfSpeech: PartOfSpeech;
  rootLemma?: string;
  pronunciationHint?: string;
  audioUrl?: string;
  exampleSentence: SentenceBreakdown;
  tags: string[];
  relatedGrammarIds?: string[];
  mnemonic?: string;
  pitfalls?: string[];
  morphology?: {
    root: string;
    suffixes: Array<{
      suffix: string;
      type: string;
      meaningFr: string;
    }>;
  };
}

export interface MorphologicalToken {
  token: string;
  gloss: string;
  role: 'ROOT' | 'TENSE' | 'PERSON' | 'CASE' | 'PLURAL' | 'NEGATION' | 'PASSIVE' | 'CAUSATIVE' | 'MODAL' | 'SUFFIX';
  frenchTranslation?: string;
  chips?: any[];
}

export interface MorphologicalSentence {
  id: string;
  turkish: string;
  english: string;
  breakdown: MorphologicalToken[];
}

export interface GrammarRule {
  id: string;
  title: string;
  cefrLevel: CEFRLevel;
  explanation: string;
  patternFormula: string;
  vowelHarmonyRules?: string[];
  consonantHarmonyRules?: string[];
  exampleSentences: MorphologicalSentence[];
  prerequisites: string[];
  relatedVocabIds?: string[];
  mnemonic?: string;
  pitfalls?: string[];
}

export type ExerciseType =
  | 'flashcard'
  | 'multiple_choice'
  | 'fill_in_the_blank'
  | 'sentence_ordering'
  | 'translation'
  | 'agglutination'
  | 'immersion'
  | 'ai_conversation';

export type MorphemeCategory =
  | 'root'
  | 'negation'
  | 'passive_causative'
  | 'tense_aspect'
  | 'person_agreement'
  | 'case_ending'
  | 'modal_particle';

export interface MorphemeChip {
  id: string;
  text: string;
  cleanText?: string;
  category: MorphemeCategory;
  labelFr: string;
  frenchPartial?: string;
}

export interface BaseExercise {
  id: string;
  type: ExerciseType;
  cefrLevel: CEFRLevel;
  associatedItemId: string;
  associatedItemType: 'vocabulary' | 'grammar';
  prompt: string;
  hint?: string;
  mnemonic?: string;
  pitfalls?: string[];
}

export interface FlashcardExercise extends BaseExercise {
  type: 'flashcard';
  front: {
    text: string;
    audioUrl?: string;
    partOfSpeech?: string;
  };
  back: {
    text: string;
    exampleSentence?: string;
    explanation?: string;
  };
}

export interface MultipleChoiceExercise extends BaseExercise {
  type: 'multiple_choice';
  question: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
}

export interface FillInTheBlankExercise extends BaseExercise {
  type: 'fill_in_the_blank';
  sentenceWithBlank: string;
  correctAnswers: string[];
  wordBankOptions?: string[];
  explanation?: string;
}

export interface SentenceOrderingExercise extends BaseExercise {
  type: 'sentence_ordering';
  targetSentence: string;
  shuffledTokens: string[];
  englishTranslation: string;
}

export interface TranslationExercise extends BaseExercise {
  type: 'translation';
  direction: 'tr_to_en' | 'en_to_tr';
  sourceText: string;
  correctTranslation: string;
  acceptedAlternativeTranslations: string[];
  explanation?: string;
}

export interface AgglutinationExercise extends BaseExercise {
  type: 'agglutination';
  targetTurkish: string;
  targetFrench: string;
  availableMorphemes: MorphemeChip[];
  correctSequenceIds: string[];
  explanationFr?: string;
  partialTranslations?: Record<string, string>;
}

export interface ImmersionExercise extends BaseExercise {
  type: 'immersion';
  articleId?: string;
}

export interface AIConversationExercise extends BaseExercise {
  type: 'ai_conversation';
  scenarioId?: string;
}

export type Exercise =
  | FlashcardExercise
  | MultipleChoiceExercise
  | FillInTheBlankExercise
  | SentenceOrderingExercise
  | TranslationExercise
  | AgglutinationExercise
  | ImmersionExercise
  | AIConversationExercise;

export interface DenseLessonModule {
  id: string;
  level: CEFRLevel;
  title: string;
  subtitle: string;
  theme: string;
  grammarMasterclass: GrammarRule;
  vocabularyCluster: VocabularyItem[]; // 15-20 items
  immersionText: {
    id: string;
    title: string;
    turkishText: string;
    frenchTranslation: string;
    wordCount: number;
    grammarHighlight?: string;
    glossary?: Array<{ word: string; translation: string; root?: string }>;
  };
  dialogueScenario: {
    id: string;
    title: string;
    situation: string;
    aiRole: string;
    userRole: string;
    targetStructures: string[];
    initialGreeting: string;
  };
  exercises: Exercise[]; // 10-15 exercises
}

export interface LessonContent {
  id: string;
  level: CEFRLevel;
  title: string;
  vocabulary: VocabularyItem[];
  grammar: GrammarRule[];
  exercises: Exercise[];
  denseModule?: DenseLessonModule;
}

export type CurriculumItem = VocabularyItem | GrammarRule | Exercise;

