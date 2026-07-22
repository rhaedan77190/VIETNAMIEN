import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  sendConversationMessage,
  getFallbackResponse,
  ScenarioContext
} from '../../src/services/gemini';


describe('Gemini API Service Unit Tests', () => {
  const sampleScenario: ScenarioContext = {
    id: 'cafe-istanbul-a2',
    title: 'Ordering Food in an Istanbul Cafe',
    level: 'A2',
    roleplayContext: 'You are Ahmet, waiter in Istanbul cafe.',
    aiPersona: 'Ahmet Bey (Garson)'
  };

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('should return default warning message when user message is empty or whitespace', async () => {
    const res1 = await sendConversationMessage('', [], sampleScenario);
    expect(res1.replyText).toContain('Lütfen bir şeyler yazın');

    const res2 = await sendConversationMessage('   ', [], sampleScenario);
    expect(res2.replyText).toContain('Lütfen bir şeyler yazın');
  });

  it('should parse valid JSON returned from Gemini API endpoint', async () => {
    const mockApiResponse = {
      candidates: [
        {
          content: {
            parts: [
              {
                text: JSON.stringify({
                  replyText: 'Afiyet olsun efendim! Çayınızı nasıl istersiniz?',
                  correction: {
                    original: 'ben istemek çay',
                    corrected: 'bir çay istiyorum',
                    explanation: 'Türkçede fiiller özneli çekimlenir.'
                  },
                  naturalAlternative: 'Bir çay alabilir miyim?'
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

    const result = await sendConversationMessage('ben istemek çay', [], sampleScenario);

    expect(result.replyText).toBe('Afiyet olsun efendim! Çayınızı nasıl istersiniz?');
    expect(result.correction).toEqual({
      original: 'ben istemek çay',
      corrected: 'bir çay istiyorum',
      explanation: 'Türkçede fiiller özneli çekimlenir.'
    });
    expect(result.naturalAlternative).toBe('Bir çay alabilir miyim?');
  });

  it('should gracefully handle network failure and engage fallback response generator', async () => {
    globalThis.fetch = vi.fn().mockRejectedValue(new Error('Network error'));

    const result = await sendConversationMessage('ben istemek çay', [], sampleScenario);

    expect(result.replyText).toBeDefined();
    expect(result.replyText.length).toBeGreaterThan(0);
    expect(result.correction).not.toBeNull();
    expect(result.correction?.corrected).toContain('istiyorum');
  });

  it('should generate intelligent offline fallback responses for various scenarios', () => {
    const cafeRes = getFallbackResponse('ben istemek çay', sampleScenario);
    expect(cafeRes.replyText.toLowerCase()).toContain('çay');
    expect(cafeRes.correction).not.toBeNull();

    const hotelScenario: ScenarioContext = {
      id: 'hotel-cappadocia-b1',
      title: 'Booking Hotel',
      level: 'B1',
      roleplayContext: 'Hotel receptionist',
      aiPersona: 'Elif Hanım'
    };

    const hotelRes = getFallbackResponse('nerede otel', hotelScenario);
    expect(hotelRes.naturalAlternative).toContain('oteliniz');
  });
});
