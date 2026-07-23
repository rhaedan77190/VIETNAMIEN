/**
 * Northern Vietnamese A1-C2 Web Application — Unified Domain Model Types
 * Path: src/types/index.ts
 */

export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export type PartOfSpeech =
  | 'noun'
  | 'verb'
  | 'adjective'
  | 'adverb'
  | 'pronoun'
  | 'classifier'
  | 'particle'
  | 'conjunction'
  | 'preposition'
  | 'interjection'
  | 'phrase';

export type ToneName = 'ngang' | 'huyen' | 'hoi' | 'nga' | 'sac' | 'nang';

export interface ExerciseHistoryLogEntry {
  id: string;
  timestamp: string;
  dateStr: string;
  exerciseId: string;
  prompt: string;
  targetAnswer: string;
  userAnswer: string;
  isCorrect: boolean;
  rating: 1 | 2 | 3;
  level: CEFRLevel;
}

export interface ToneInfo {
  name: ToneName;
  symbol: string;
  nameFr: string;
  pitchDescription: string;
  hanoiGlottalNote: string;
  exampleWord: string;
  exampleTranslation: string;
  pitchContour?: string;
  audioSampleUrl?: string;
}

export type PronounTerm =
  | 'Anh'
  | 'Chị'
  | 'Em'
  | 'Ông'
  | 'Bà'
  | 'Chú'
  | 'Cô'
  | 'Cụ'
  | 'Bác'
  | 'Tôi'
  | 'Thầy';

export interface SocialPronoun {
  term: PronounTerm | string;
  meaningFr: string;
  ageGenderContext: string;
  socialRole: string;
  reciprocalTerm: string;
  exampleSentence: string;
}

export interface ClassifierItem {
  classifier: string;
  categoryFr: string;
  usageRule: string;
  examplePhrase: string;
  translationFr: string;
}

export interface ContextSentence {
  vietnamese: string;
  french: string;
  tokens?: TokenBreakdown[];
}

export interface SRSItemState {
  itemId: string;
  repetitionCount: number;
  intervalDays: number;
  easeFactor: number;
  nextReviewDate: string;
  lastReviewedDate?: string;
  history?: { date: string; rating: number }[];
}

export interface VocabularyItem {
  id: string;
  word: string;
  translation: string;
  cefrLevel: CEFRLevel;
  partOfSpeech: PartOfSpeech | string;
  tone?: ToneName;
  phoneticsHint?: string;
  hanoiDialectNote?: string;
  classifier?: string;
  exampleSentence?: ContextSentence;
  mnemonic?: string;
  pitfalls?: string[];
  tags?: string[];
  synonyms?: string[];
}

export interface GrammarRule {
  id: string;
  title: string;
  cefrLevel: CEFRLevel;
  explanation: string;
  patternFormula?: string;
  hanoiUsageNote?: string;
  exampleSentences?: {
    vietnamese: string;
    french: string;
    breakdown?: { token: string; role: string; gloss: string }[];
  }[];
  mnemonic?: string;
  pitfalls?: string[];
}

export type SessionPhase = 'teaching' | 'exercises' | 'srs_review' | 'completed';

export type ExerciseType =
  | 'multiple_choice'
  | 'fill_in_the_blank'
  | 'sentence_ordering'
  | 'translation'
  | 'flashcard'
  | 'classifier_builder'
  | 'social_pronoun_selector'
  | 'ai_conversation';

export interface ExerciseResult {
  exerciseId: string;
  isCorrect: boolean;
  userAnswer: string;
  correctAnswer: string;
  explanation?: string;
  timeSpentSeconds?: number;
}

export interface Exercise {
  id: string;
  type: ExerciseType;
  prompt: string;
  targetAnswer: string;
  options?: string[];
  associatedItemId?: string;
  contextSentence?: string;
  explanation?: string;
  tokensForOrdering?: string[];
  classifierChoices?: string[];
  socialPronounChoices?: { term: string; roleFr: string }[];
  synonyms?: string[];
}

export interface ImmersionText {
  id: string;
  title: string;
  cefrLevel: CEFRLevel;
  vietnameseText: string;
  frenchTranslation: string;
  wordCount: number;
  grammarHighlight?: string;
  glossary?: { word: string; translation: string; tone?: ToneName; ipa?: string }[];
}

export interface ScenarioPreset {
  id: string;
  level: CEFRLevel;
  title: string;
  situation: string;
  aiRole: string;
  userRole: string;
  initialGreeting: string;
  targetStructures?: string[];
}

export interface DenseLessonModule {
  id: string;
  level: CEFRLevel;
  title: string;
  subtitle: string;
  theme: string;
  grammarMasterclass: GrammarRule;
  vocabularyCluster: VocabularyItem[];
  immersionText: ImmersionText;
  dialogueScenario: ScenarioPreset;
  exercises: Exercise[];
}

export interface DailySession {
  sessionId: string;
  id?: string;
  date: string;
  level: CEFRLevel;
  dayNumber?: number;
  phase?: SessionPhase;
  denseLesson?: DenseLessonModule;
  vocabularyItems: VocabularyItem[];
  grammarRules: GrammarRule[];
  exercises: Exercise[];
  srsReviewExercises?: Exercise[];
  reviewItemIds?: string[];
  newItemIds?: string[];
  currentIndex: number;
  isCompleted: boolean;
  completed?: boolean;
  score?: number;
  results: ExerciseResult[];
}

export interface SessionCompletionSummary {
  sessionId: string;
  date: string;
  level: CEFRLevel;
  totalExercises: number;
  correctCount: number;
  accuracyPercentage: number;
  streakCount: number;
  streakDays?: number;
  nextLevelUnlocked?: CEFRLevel;
  srsUpdatedCount: number;
}

export interface UserProgressState {
  currentLevel: CEFRLevel;
  streakCount: number;
  streakDays?: number;
  lastActiveDate: string;
  lastSessionDate?: string;
  itemProgressMap: Record<string, SRSItemState>;
  items?: Record<string, SRSItemState>;
  masteredItemIds: string[];
  completedLessonIds: string[];
  totalSessionsCompleted?: number;
  completedSessionCount?: number;
  totalExercisesCompleted: number;
  exerciseHistoryLog?: ExerciseHistoryLogEntry[];
}

export interface TokenBreakdown {
  token: string;
  meaning: string;
  tone?: ToneName;
  ipa?: string;
}

export interface CurriculumLesson {
  id: string;
  level: CEFRLevel;
  title: string;
  description: string;
  vocabulary: VocabularyItem[];
  grammar: GrammarRule[];
  exercises: Exercise[];
}

export type CurriculumDatabase = Record<CEFRLevel, DenseLessonModule[]>;
