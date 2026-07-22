// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from 'vitest';
import '@testing-library/jest-dom';
import { render, screen, fireEvent } from '@testing-library/react';

// imports for Agglutination
import {
  validateMorphemeSequence,
  MORPHEME_CATEGORY_RANKS
} from '../../src/components/AgglutinationBuilder';
import { MorphemeChip } from '../../src/types/curriculum';

// imports for Gemini Service
import {
  parseGeminiResponse,
  sendConversationMessage,
  ScenarioContext,
  DEFAULT_GEMINI_API_KEY
} from '../../src/services/gemini';

// imports for Immersion Reader
import { ImmersionTextReader } from '../../src/components/ImmersionTextReader';
import * as speechUtils from '../../src/utils/speech';

describe('Empirical Challenge Suite — TURC Draft v4', () => {

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  // ==========================================
  // SECTION 1: Morpheme Sequence Validation Boundary Conditions
  // ==========================================
  describe('1. Morpheme Sequence Validation (validateMorphemeSequence) Boundary Tests', () => {

    const rootChip: MorphemeChip = { id: 'm1', text: 'gel', category: 'root', labelFr: 'Venir' };
    const negChip: MorphemeChip = { id: 'm2', text: '-me', category: 'negation', labelFr: 'Négation' };
    const passChip: MorphemeChip = { id: 'm3', text: '-il', category: 'passive_causative', labelFr: 'Passif' };
    const tenseChip: MorphemeChip = { id: 'm4', text: '-di', category: 'tense_aspect', labelFr: 'Passé' };
    const personChip: MorphemeChip = { id: 'm5', text: '-m', category: 'person_agreement', labelFr: 'Personne' };
    const caseChip: MorphemeChip = { id: 'm6', text: '-de', category: 'case_ending', labelFr: 'Locatif' };
    const modalChip: MorphemeChip = { id: 'm7', text: 'mi', category: 'modal_particle', labelFr: 'Question' };

    it('1.1 Initial state boundary: Empty assembly requires Root chip', () => {
      // Valid root at index 0
      const resRoot = validateMorphemeSequence([], rootChip);
      expect(resRoot.isValid).toBe(true);
      expect(resRoot.errorMessage).toBeUndefined();

      // All non-root categories must be rejected at index 0
      const nonRoots = [negChip, passChip, tenseChip, personChip, caseChip, modalChip];
      nonRoots.forEach(chip => {
        const res = validateMorphemeSequence([], chip);
        expect(res.isValid).toBe(false);
        expect(res.errorMessage).toContain('doit impérativement commencer par une Racine');
      });
    });

    it('1.2 Multiple Root boundary: Only one Root permitted per sequence', () => {
      const resSecondRoot = validateMorphemeSequence([rootChip], rootChip);
      expect(resSecondRoot.isValid).toBe(false);
      expect(resSecondRoot.errorMessage).toContain('déjà une Racine');

      const resRootAfterSuffix = validateMorphemeSequence([rootChip, negChip], rootChip);
      expect(resRootAfterSuffix.isValid).toBe(false);
      expect(resRootAfterSuffix.errorMessage).toContain('déjà une Racine');
    });

    it('1.3 Hierarchy rank ordering: Strict ascending category ranks', () => {
      // Valid strictly ascending rank sequence (1 -> 2 -> 3 -> 4 -> 5 -> 6)
      expect(validateMorphemeSequence([rootChip], passChip).isValid).toBe(true);
      expect(validateMorphemeSequence([rootChip, passChip], tenseChip).isValid).toBe(true);
      expect(validateMorphemeSequence([rootChip, passChip, tenseChip], personChip).isValid).toBe(true);
      expect(validateMorphemeSequence([rootChip, passChip, tenseChip, personChip], caseChip).isValid).toBe(true);
      expect(validateMorphemeSequence([rootChip, passChip, tenseChip, personChip, caseChip], modalChip).isValid).toBe(true);

      // Reversal attempt (Rank 4 -> Rank 3)
      const resReverse = validateMorphemeSequence([rootChip, personChip], tenseChip);
      expect(resReverse.isValid).toBe(false);
      expect(resReverse.errorMessage).toContain('ne peut pas être placé après');

      // Rank jump backwards (Rank 5 -> Rank 2)
      const resJumpBack = validateMorphemeSequence([rootChip, caseChip], negChip);
      expect(resJumpBack.isValid).toBe(false);
      expect(resJumpBack.errorMessage).toContain('ne peut pas être placé après');
    });

    it('1.4 Same-rank boundary condition (Equal Ranks: negation vs passive_causative)', () => {
      // Both negation and passive_causative are Rank 2
      expect(MORPHEME_CATEGORY_RANKS.negation).toBe(2);
      expect(MORPHEME_CATEGORY_RANKS.passive_causative).toBe(2);

      // passive_causative after negation: lastRank=2, newRank=2 -> newRank < lastRank is false
      const res1 = validateMorphemeSequence([rootChip, negChip], passChip);
      expect(res1.isValid).toBe(true);

      // negation after passive_causative: lastRank=2, newRank=2 -> newRank < lastRank is false
      const res2 = validateMorphemeSequence([rootChip, passChip], negChip);
      expect(res2.isValid).toBe(true);
    });

    it('1.5 Edge case: Unknown category chip handling', () => {
      const unknownCategoryChip: MorphemeChip = {
        id: 'u1',
        text: '-xyz',
        category: 'unknown_cat' as any,
        labelFr: 'Inconnu'
      };

      // When added as candidate to existing root, MORPHEME_CATEGORY_RANKS['unknown_cat'] is undefined.
      // undefined < 1 evaluates to false, so validateMorphemeSequence returns isValid: true.
      const res = validateMorphemeSequence([rootChip], unknownCategoryChip);
      expect(res.isValid).toBe(true);
    });
  });

  // ==========================================
  // SECTION 2: Gemini API Service & Prompt Parser Tests
  // ==========================================
  describe('2. Gemini API Service & Prompt Parser Stress Tests', () => {

    const sampleScenario: ScenarioContext = {
      id: 'cafe-istanbul-a2',
      title: 'Ordering Food in an Istanbul Cafe',
      level: 'A2',
      roleplayContext: 'Ahmet garson',
      aiPersona: 'Ahmet'
    };

    describe('2.1 parseGeminiResponse Parser robustness', () => {
      it('handles null, undefined, empty, or whitespace-only candidate text', () => {
        const nullRes = parseGeminiResponse(null as any);
        expect(nullRes.replyText).toBe('Anladım, sohbetimize devam edelim!');
        expect(nullRes.correction).toBeNull();

        const emptyRes = parseGeminiResponse('');
        expect(emptyRes.replyText).toBe('Anladım, sohbetimize devam edelim!');

        const spaceRes = parseGeminiResponse('   \n\t  ');
        expect(spaceRes.replyText).toBe('Anladım, sohbetimize devam edelim!');
      });

      it('handles malformed / truncated JSON string cleanly by treating text as plain replyText', () => {
        const truncatedJson = '{"replyText": "Harika bir gün!", "correction": {"original": "ben';
        const parsed = parseGeminiResponse(truncatedJson);
        expect(parsed.replyText).toBe(truncatedJson);
        expect(parsed.correction).toBeNull();
        expect(parsed.naturalAlternative).toBeNull();
      });

      it('handles non-JSON raw plain text from LLM output', () => {
        const rawText = 'Merhaba! Bugün size nasıl yardımcı olabilirim?';
        const parsed = parseGeminiResponse(rawText);
        expect(parsed.replyText).toBe(rawText);
        expect(parsed.correction).toBeNull();
        expect(parsed.naturalAlternative).toBeNull();
      });

      it('handles valid JSON missing optional fields (correction, naturalAlternative, replyText)', () => {
        // Missing replyText
        const json1 = JSON.stringify({ correction: null });
        const res1 = parseGeminiResponse(json1);
        expect(res1.replyText).toBe('Anladım, sohbetimize devam edelim!');
        expect(res1.correction).toBeNull();

        // Complete response
        const json2 = JSON.stringify({
          replyText: 'Tamamdır.',
          correction: { original: 'a', corrected: 'b', explanation: 'c' },
          naturalAlternative: 'd'
        });
        const res2 = parseGeminiResponse(json2);
        expect(res2.replyText).toBe('Tamamdır.');
        expect(res2.correction?.corrected).toBe('b');
        expect(res2.naturalAlternative).toBe('d');
      });

      it('handles Markdown codeblock enclosed JSON string', () => {
        const mdJson = '```json\n{\n  "replyText": "Afiyet olsun!"\n}\n```';
        const res = parseGeminiResponse(mdJson);
        // JSON.parse fails due to markdown fences, falling back to returning raw string as replyText
        expect(res.replyText).toBe(mdJson);
      });
    });

    describe('2.2 sendConversationMessage API resilience & Fallbacks', () => {
      it('returns immediate prompt message when user input is empty or whitespace', async () => {
        const resEmpty = await sendConversationMessage('', [], sampleScenario);
        expect(resEmpty.replyText).toBe('Lütfen bir şeyler yazın.');

        const resSpace = await sendConversationMessage('    ', [], sampleScenario);
        expect(resSpace.replyText).toBe('Lütfen bir şeyler yazın.');
      });

      it('engages fallback generator when API key is invalid or empty string', async () => {
        globalThis.fetch = vi.fn().mockResolvedValue({
          ok: false,
          status: 400,
          statusText: 'Bad Request'
        } as any);

        const res = await sendConversationMessage('ben istemek çay', [], sampleScenario, '');
        expect(res.replyText).toBeTruthy();
        expect(res.correction?.corrected).toContain('istiyorum');
      });

      it('engages fallback generator when API endpoint returns 500 error or network fail', async () => {
        globalThis.fetch = vi.fn().mockRejectedValue(new Error('Network disconnected'));

        const res = await sendConversationMessage('nerede otel', [], sampleScenario, DEFAULT_GEMINI_API_KEY);
        expect(res.replyText).toBeTruthy();
        expect(res.naturalAlternative).toContain('oteliniz');
      });

      it('engages fallback generator when API response JSON has empty/missing candidate content', async () => {
        globalThis.fetch = vi.fn().mockResolvedValue({
          ok: true,
          json: async () => ({ candidates: [] })
        } as any);

        const res = await sendConversationMessage('ben gitmek', [], sampleScenario);
        expect(res.replyText).toBeTruthy();
        expect(res.correction?.corrected).toContain('gitmek istiyorum');
      });
    });
  });

  // ==========================================
  // SECTION 3: Immersion Reader Popovers & Audio Rate Toggles
  // ==========================================
  describe('3. Immersion Reader Popovers & Audio Rate Toggles (0.85x / 0.6x)', () => {

    it('3.1 Toggles audio playback speed between 0.85x (Normal) and 0.6x (Lent)', () => {
      const speakSpy = vi.spyOn(speechUtils, 'speakTurkish').mockReturnValue(true);

      render(<ImmersionTextReader initialTextId="immersion-a2-dialogue-1" />);

      // Default speed is 0.85x
      const playBtn1 = screen.getByTestId('play-sentence-btn-s-a2-d1-1');
      fireEvent.click(playBtn1);

      expect(speakSpy).toHaveBeenLastCalledWith(
        expect.stringContaining('Merhaba Elif'),
        expect.objectContaining({ rate: 0.85 })
      );

      // Click 0.6x (Lent 🐢) speed toggle
      const speed06Btn = screen.getByTestId('speed-06-btn');
      fireEvent.click(speed06Btn);

      // Click sentence audio again
      fireEvent.click(playBtn1);

      expect(speakSpy).toHaveBeenLastCalledWith(
        expect.stringContaining('Merhaba Elif'),
        expect.objectContaining({ rate: 0.6 })
      );

      // Switch back to 0.85x
      const speed085Btn = screen.getByTestId('speed-085-btn');
      fireEvent.click(speed085Btn);

      fireEvent.click(playBtn1);
      expect(speakSpy).toHaveBeenLastCalledWith(
        expect.stringContaining('Merhaba Elif'),
        expect.objectContaining({ rate: 0.85 })
      );
    });

    it('3.2 Word breakdown popover / modal displays token analysis & chips', () => {
      render(<ImmersionTextReader initialTextId="immersion-a2-dialogue-1" />);

      // Click word token
      const wordToken = screen.getByTestId('word-token-nasılsın');
      fireEvent.click(wordToken);

      // Word modal should render
      const modal = screen.getByTestId('word-breakdown-modal');
      expect(modal).toBeInTheDocument();

      // Check content inside breakdown popover
      expect(screen.getByText('comment vas-tu')).toBeInTheDocument();
      expect(screen.getByTestId('morph-chip-root')).toBeInTheDocument();
      expect(screen.getByTestId('morph-chip-person')).toBeInTheDocument();

      // Close modal using close button
      const closeBtn = screen.getByTestId('close-word-modal-btn');
      fireEvent.click(closeBtn);
      expect(screen.queryByTestId('word-breakdown-modal')).not.toBeInTheDocument();
    });

    it('3.3 Empirical inspection of modal audio button rate behavior', () => {
      const speakSpy = vi.spyOn(speechUtils, 'speakTurkish').mockReturnValue(true);

      render(<ImmersionTextReader initialTextId="immersion-a2-dialogue-1" />);

      // User sets speed to 0.6x (Lent)
      fireEvent.click(screen.getByTestId('speed-06-btn'));

      // Open word breakdown modal
      fireEvent.click(screen.getByTestId('word-token-nasılsın'));

      // Click "Écouter" inside word modal
      const modalAudioBtn = screen.getByTestId('word-audio-btn');
      fireEvent.click(modalAudioBtn);

      // Inspect rate passed to speakTurkish for word modal audio:
      // Observation: Word modal hardcodes rate: 0.85 rather than user's active playbackSpeed!
      expect(speakSpy).toHaveBeenLastCalledWith(
        'nasılsın',
        expect.objectContaining({ rate: 0.85 })
      );
    });
  });

});
