// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ConversationSimulator } from '../../src/components/ConversationSimulator';
import * as speechUtil from '../../src/utils/speech';

describe('ConversationSimulator Component Unit Tests', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    if (typeof window !== 'undefined' && window.HTMLElement) {
      window.HTMLElement.prototype.scrollIntoView = vi.fn();
    }
  });

  it('renders initial scenario title, persona, and initial message', () => {
    render(<ConversationSimulator />);

    expect(screen.getByTestId('conversation-simulator')).toBeDefined();
    expect(screen.getByText('İstanbul Kafesinde Sipariş Verme')).toBeDefined();
    expect(screen.getAllByText(/Ahmet Bey/).length).toBeGreaterThan(0);
    expect(screen.getByText(/Hoş geldiniz! İstanbul Kafemize hoş geldiniz efendim/)).toBeDefined();
  });

  it('toggles scenario drawer and allows switching scenario', () => {
    render(<ConversationSimulator />);

    const toggleBtn = screen.getByTestId('scenario-drawer-toggle');
    fireEvent.click(toggleBtn);

    expect(screen.getByTestId('scenario-selection-drawer')).toBeDefined();

    const hotelCard = screen.getByTestId('scenario-card-hotel-cappadocia-b1');
    fireEvent.click(hotelCard);

    expect(screen.getByText('Kapadokya\'da Mağara Otel Rezervasyonu')).toBeDefined();
    expect(screen.getAllByText(/Elif Hanım/).length).toBeGreaterThan(0);
  });

  it('sends user message and displays AI reply with correction and natural alternative', async () => {
    const mockApiResponse = {
      candidates: [
        {
          content: {
            parts: [
              {
                text: JSON.stringify({
                  replyText: 'Tabii ki, hemen çayınızı getiriyorum.',
                  correction: {
                    original: 'ben istemek çay',
                    corrected: 'bir çay istiyorum',
                    explanation: 'Türkçede fiil çekimi özneli ifade edilir.'
                  },
                  naturalAlternative: 'Bir demleme çay alabilir miyim?'
                })
              }
            ]
          }
        }
      ]
    };

    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockApiResponse
    } as any);

    render(<ConversationSimulator />);

    const input = screen.getByTestId('chat-input') as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'ben istemek çay' } });

    const form = input.closest('form')!;
    fireEvent.submit(form);

    await waitFor(() => {
      expect(screen.getAllByText('ben istemek çay').length).toBeGreaterThan(0);
      expect(screen.getByText('Tabii ki, hemen çayınızı getiriyorum.')).toBeDefined();
    });

    expect(screen.getByTestId('correction-card')).toBeDefined();
    expect(screen.getAllByText(/Dil Bilgisi Düzeltmesi|Correction Grammaticale/i).length).toBeGreaterThan(0);
    expect(screen.getByText('bir çay istiyorum')).toBeDefined();

    expect(screen.getByTestId('natural-alternative-badge')).toBeDefined();
    expect(screen.getAllByText(/"Bir demleme çay alabilir miyim\?"/).length).toBeGreaterThan(0);
  });

  it('triggers quick action chip click and populates message', async () => {
    const mockApiResponse = {
      candidates: [
        {
          content: {
            parts: [
              {
                text: JSON.stringify({
                  replyText: 'Hemen menüyü getiriyorum efendim.',
                  correction: null,
                  naturalAlternative: null
                })
              }
            ]
          }
        }
      ]
    };

    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockApiResponse
    } as any);

    render(<ConversationSimulator />);

    const quickActionBtns = screen.getAllByTestId('quick-action-btn');
    expect(quickActionBtns.length).toBeGreaterThan(0);

    fireEvent.click(quickActionBtns[0]);

    await waitFor(() => {
      expect(screen.getByText('Hemen menüyü getiriyorum efendim.')).toBeDefined();
    });
  });

  it('triggers audio playback when audio button is clicked', () => {
    const speakSpy = vi.spyOn(speechUtil, 'speakTurkishText').mockReturnValue(true);

    render(<ConversationSimulator />);

    const audioBtns = screen.getAllByTestId('audio-playback-btn');
    expect(audioBtns.length).toBeGreaterThan(0);

    fireEvent.click(audioBtns[0]);

    expect(speakSpy).toHaveBeenCalled();
  });

  it('resets conversation timeline when reset button is clicked', async () => {
    const mockApiResponse = {
      candidates: [
        {
          content: {
            parts: [
              {
                text: JSON.stringify({
                  replyText: 'Test reply message text',
                  correction: null,
                  naturalAlternative: null
                })
              }
            ]
          }
        }
      ]
    };

    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockApiResponse
    } as any);

    render(<ConversationSimulator />);

    const input = screen.getByTestId('chat-input');
    fireEvent.change(input, { target: { value: 'Merhaba' } });

    const form = input.closest('form')!;
    fireEvent.submit(form);

    await waitFor(() => {
      expect(screen.getByText('Test reply message text')).toBeDefined();
    });

    const resetBtn = screen.getByTestId('reset-conversation-btn');
    fireEvent.click(resetBtn);

    expect(screen.queryByText('Test reply message text')).toBeNull();
  });

  it('supports dual-speed audio playback controls (0.85x normal and 0.60x slow)', () => {
    const speakSpy = vi.spyOn(speechUtil, 'speakTurkishText').mockReturnValue(true);

    render(<ConversationSimulator />);

    const speed060Btn = screen.getByTestId('sim-speed-060-btn');
    expect(speed060Btn).toBeDefined();
    fireEvent.click(speed060Btn);

    const slowAudioBtns = screen.getAllByTestId('audio-playback-slow-btn');
    expect(slowAudioBtns.length).toBeGreaterThan(0);
    fireEvent.click(slowAudioBtns[0]);

    expect(speakSpy).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({ rate: 0.6 })
    );

    const normalAudioBtns = screen.getAllByTestId('audio-playback-btn');
    fireEvent.click(normalAudioBtns[0]);

    expect(speakSpy).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({ rate: 0.85 })
    );
  });
});
