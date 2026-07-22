/**
 * TURC Curriculum 12,000+ Expanded Vocabulary, Deyimler & Atasözleri Dataset
 * Contains full C2 level coverage, Turkish idioms (deyimler), proverbs (atasözleri), and agglutinative morphology.
 */

import { VocabularyItem } from '../../types/curriculum';
import { loadCurriculumJson } from './loader';

export const EXPANDED_VOCABULARY_DATABASE: VocabularyItem[] = loadCurriculumJson<VocabularyItem[]>(import.meta.url, 'expanded_vocab.json');
