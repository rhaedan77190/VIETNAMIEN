// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from 'vitest';
import '@testing-library/jest-dom';
import { render, screen, fireEvent } from '@testing-library/react';

import {
  IMMERSION_TEXTS,
  getImmersionTexts,
  getImmersionTextById,
  getImmersionTextsByLevel,
  getImmersionTextsByType,
  filterImmersionTexts,
  ImmersionLevel,
  ImmersionType
} from '../../src/data/curriculum/immersion';
import { ImmersionTextReader } from '../../src/components/ImmersionTextReader';
import * as speechUtils from '../../src/utils/speech';

describe('Immersion Dataset Contracts & Data Integrity', () => {
  const levels: ImmersionLevel[] = ['A2', 'B1', 'B2', 'C1', 'C2'];
  const types: ImmersionType[] = ['article', 'story', 'dialogue'];

  it('should include immersion texts for all CEFR levels (A2-C2)', () => {
    const texts = getImmersionTexts();
    expect(texts.length).toBeGreaterThan(0);

    for (const level of levels) {
      const levelTexts = getImmersionTextsByLevel(level);
      expect(levelTexts.length).toBeGreaterThan(0);
      for (const item of levelTexts) {
        expect(item.level).toBe(level);
      }
    }
  });

  it('should include immersion texts across all formats (article, story, dialogue)', () => {
    for (const type of types) {
      const typeTexts = getImmersionTextsByType(type);
      expect(typeTexts.length).toBeGreaterThan(0);
      for (const item of typeTexts) {
        expect(item.type).toBe(type);
      }
    }
  });

  it('should ensure every immersion text item has unique IDs and complete field metadata', () => {
    const seenIds = new Set<string>();
    const seenSentenceIds = new Set<string>();

    for (const text of IMMERSION_TEXTS) {
      expect(seenIds.has(text.id)).toBe(false);
      seenIds.add(text.id);

      expect(text.title).toBeTruthy();
      expect(levels).toContain(text.level);
      expect(types).toContain(text.type);
      expect(text.description).toBeTruthy();
      expect(Array.isArray(text.sentences)).toBe(true);
      expect(text.sentences.length).toBeGreaterThan(0);

      for (const sentence of text.sentences) {
        expect(seenSentenceIds.has(sentence.id)).toBe(false);
        seenSentenceIds.add(sentence.id);

        expect(sentence.turkish).toBeTruthy();
        expect(sentence.french).toBeTruthy(); // Sentence French translation check
        expect(Array.isArray(sentence.tokens)).toBe(true);
        expect(sentence.tokens.length).toBeGreaterThan(0);

        for (const tokenObj of sentence.tokens) {
          expect(tokenObj.token).toBeTruthy();
          expect(tokenObj.frenchTranslation).toBeTruthy(); // Word French translation check
          if (tokenObj.chips) {
            expect(Array.isArray(tokenObj.chips)).toBe(true);
            for (const chip of tokenObj.chips) {
              expect(chip.text).toBeTruthy();
              expect(chip.tag).toBeTruthy();
            }
          }
        }
      }
    }
  });

  it('should look up text items by ID correctly', () => {
    const firstText = IMMERSION_TEXTS[0];
    const retrieved = getImmersionTextById(firstText.id);
    expect(retrieved).toEqual(firstText);

    const nonExistent = getImmersionTextById('invalid-immersion-id-999');
    expect(nonExistent).toBeUndefined();
  });

  it('should filter immersion texts by level and type combined', () => {
    const a2Dialogues = filterImmersionTexts('A2', 'dialogue');
    expect(a2Dialogues.length).toBeGreaterThan(0);
    for (const item of a2Dialogues) {
      expect(item.level).toBe('A2');
      expect(item.type).toBe('dialogue');
    }

    const allFiltered = filterImmersionTexts('ALL', 'ALL');
    expect(allFiltered.length).toEqual(IMMERSION_TEXTS.length);
  });
});

describe('ImmersionTextReader Component Interactivity', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('renders selector view with level and type filters', () => {
    render(<ImmersionTextReader />);
    expect(screen.getByTestId('immersion-reader-container')).toBeInTheDocument();
    expect(screen.getByTestId('immersion-selector-view')).toBeInTheDocument();
    expect(screen.getByTestId('immersion-level-filter-a2')).toBeInTheDocument();
    expect(screen.getByTestId('immersion-type-filter-dialogue')).toBeInTheDocument();
  });

  it('filters cards when user clicks level filter buttons', () => {
    render(<ImmersionTextReader />);
    const b1FilterBtn = screen.getByTestId('immersion-level-filter-b1');
    fireEvent.click(b1FilterBtn);

    const b1Card = screen.getByTestId('immersion-text-card-immersion-b1-dialogue-1');
    expect(b1Card).toBeInTheDocument();
  });

  it('opens reader view when a text card is clicked', () => {
    render(<ImmersionTextReader initialLevel="A2" />);
    const a2Card = screen.getByTestId('immersion-text-card-immersion-a2-dialogue-1');
    fireEvent.click(a2Card);

    expect(screen.getByTestId('immersion-reader-view')).toBeInTheDocument();
    expect(screen.getByText('Kahvehanede Sohbet')).toBeInTheDocument();
    expect(screen.getByTestId('play-full-text-btn')).toBeInTheDocument();
  });

  it('toggles sentence French translation banner when translation button is clicked', () => {
    render(<ImmersionTextReader initialTextId="immersion-a2-dialogue-1" />);

    // Check sentence 1 translation banner is initially not visible
    expect(screen.queryByTestId('sentence-translation-s-a2-d1-1')).not.toBeInTheDocument();

    // Click toggle translation button
    const toggleBtn = screen.getByTestId('toggle-translation-btn-s-a2-d1-1');
    fireEvent.click(toggleBtn);

    // Now sentence 1 French translation banner should appear
    expect(screen.getByTestId('sentence-translation-s-a2-d1-1')).toBeInTheDocument();
    expect(screen.getByText("Bonjour Elif, comment vas-tu aujourd'hui ?")).toBeInTheDocument();
  });

  it('opens word breakdown modal with instant French word translation and morphological chips when word token is clicked', () => {
    render(<ImmersionTextReader initialTextId="immersion-a2-dialogue-1" />);

    // Click on word token 'nasılsın'
    const wordToken = screen.getByTestId('word-token-nasılsın');
    fireEvent.click(wordToken);

    // Modal should be open
    const modal = screen.getByTestId('word-breakdown-modal');
    expect(modal).toBeInTheDocument();
    expect(screen.getAllByText('nasılsın').length).toBeGreaterThan(0);
    expect(screen.getByText('comment vas-tu')).toBeInTheDocument(); // French word translation
    expect(screen.getByTestId('morph-chip-root')).toBeInTheDocument();
    expect(screen.getByTestId('morph-chip-person')).toBeInTheDocument();

    // Close modal
    const closeBtn = screen.getByTestId('close-word-modal-btn');
    fireEvent.click(closeBtn);
    expect(screen.queryByTestId('word-breakdown-modal')).not.toBeInTheDocument();
  });

  it('supports speed toggle buttons (0.85x and 0.6x)', () => {
    const speakSpy = vi.spyOn(speechUtils, 'speakTurkish').mockReturnValue(true);

    render(<ImmersionTextReader initialTextId="immersion-a2-dialogue-1" />);

    // Select 0.6x speed
    const speed06Btn = screen.getByTestId('speed-06-btn');
    fireEvent.click(speed06Btn);

    // Click sentence audio button
    const playBtn = screen.getByTestId('play-sentence-btn-s-a2-d1-1');
    fireEvent.click(playBtn);

    expect(speakSpy).toHaveBeenCalledWith(
      expect.stringContaining('Merhaba Elif'),
      expect.objectContaining({ rate: 0.6 })
    );
  });
});
