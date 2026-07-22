/**
 * Gemini API Integration Service for R2 Interactive AI Dialogue & Conversation Practice Simulator
 */

export const DEFAULT_GEMINI_API_KEY = (import.meta as any).env?.VITE_GEMINI_API_KEY || '';
export const GEMINI_MODEL = (import.meta as any).env?.VITE_GEMINI_MODEL || 'gemini-3.1-pro';

export interface ChatMessage {
  role: 'user' | 'model' | 'assistant';
  content: string;
}

export interface GeminiCorrection {
  original: string;
  corrected: string;
  explanation: string;
}

export interface GeminiConversationResponse {
  replyText: string;
  correction?: GeminiCorrection | null;
  naturalAlternative?: string | null;
}

export interface ScenarioContext {
  id: string;
  title: string;
  level: string;
  roleplayContext: string;
  aiPersona: string;
}

export function formatGeminiPrompt(
  userMessage: string,
  scenario: ScenarioContext,
  _history?: ChatMessage[]
): string {

  return `You are a native Turkish AI tutor and roleplay persona participating in an interactive Turkish conversation scenario.
Scenario: ${scenario.title} (CEFR Level: ${scenario.level})
AI Persona: ${scenario.aiPersona}
Roleplay Instructions: ${scenario.roleplayContext}

Tasks:
1. Respond naturally in authentic, conversational Turkish as ${scenario.aiPersona}. Adapt language complexity to level ${scenario.level}.
2. Analyze the student's input: "${userMessage}".
   - If there are grammatical errors, spelling mistakes, or incorrect suffix usage, construct a "correction" object:
     { "original": "<portion with error>", "corrected": "<corrected Turkish>", "explanation": "<explanation of the rule in clear Turkish or English>" }.
   - If the student's message has no grammatical errors, set "correction" to null.
3. If the student's phrasing is acceptable but could sound more natural or idiomatic to a native speaker, provide "naturalAlternative" (e.g. "Daha doğal bir ifade: ..."). Otherwise set "naturalAlternative" to null.

You MUST respond strictly with a valid JSON object with the following structure:
{
  "replyText": "...",
  "correction": { "original": "...", "corrected": "...", "explanation": "..." } or null,
  "naturalAlternative": "..." or null
}`;
}

export function parseGeminiResponse(candidateText: string): GeminiConversationResponse {
  if (!candidateText || !candidateText.trim()) {
    return {
      replyText: 'Anladım, sohbetimize devam edelim!',
      correction: null,
      naturalAlternative: null
    };
  }

  try {
    const parsed: GeminiConversationResponse = JSON.parse(candidateText);
    return {
      replyText: parsed.replyText || 'Anladım, sohbetimize devam edelim!',
      correction: parsed.correction || null,
      naturalAlternative: parsed.naturalAlternative || null
    };
  } catch (err) {
    return {
      replyText: candidateText.trim(),
      correction: null,
      naturalAlternative: null
    };
  }
}

/**
 * Communicates with Google Generative AI REST API to generate structured conversational responses,
 * grammatical corrections, and natural alternative phrasing for Turkish language practice.
 */
export async function sendConversationMessage(
  userMessage: string,
  history: ChatMessage[] = [],
  scenario: ScenarioContext,
  apiKey: string = DEFAULT_GEMINI_API_KEY
): Promise<GeminiConversationResponse> {
  if (!userMessage || !userMessage.trim()) {
    return {
      replyText: "Lütfen bir şeyler yazın.",
      correction: null,
      naturalAlternative: null,
    };
  }

  const systemInstruction = formatGeminiPrompt(userMessage, scenario);

  try {
    const formattedContents = [
      {
        role: 'user',
        parts: [{ text: systemInstruction }]
      },
      ...history.map(msg => ({
        role: msg.role === 'assistant' ? 'model' : msg.role,
        parts: [{ text: msg.content }]
      })),
      {
        role: 'user',
        parts: [{ text: userMessage }]
      }
    ];

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${apiKey}`;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        contents: formattedContents,
        generationConfig: {
          temperature: 0.7,
          responseMimeType: 'application/json'
        }
      })
    });

    if (!response.ok) {
      console.warn(`Gemini API returned HTTP status ${response.status}. Falling back to realistic offline response generator.`);
      return getFallbackResponse(userMessage, scenario);
    }

    const data = await response.json();
    const candidateText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!candidateText) {
      return getFallbackResponse(userMessage, scenario);
    }

    return parseGeminiResponse(candidateText);
  } catch (error) {
    console.warn('Network issue or JSON parse error during Gemini API call. Utilizing fallback response handler:', error);
    return getFallbackResponse(userMessage, scenario);
  }
}

/**
 * Intelligent offline & network fallback response generator for realistic conversation simulation.
 */
export function getFallbackResponse(
  userMessage: string,
  scenario: ScenarioContext
): GeminiConversationResponse {
  const norm = userMessage.trim().toLowerCase();

  let correction: GeminiCorrection | null = null;
  let naturalAlternative: string | null = null;

  // Rule-based grammar check heuristics for common Turkish learner mistakes
  if (norm.includes('ben istemek') || norm.includes('ben istiyor')) {
    correction = {
      original: userMessage,
      corrected: userMessage.replace(/ben istemek/gi, 'istiyorum').replace(/ben istiyor/gi, 'istiyorum'),
      explanation: 'In Turkish, personal pronouns like "ben" are usually omitted because the verb suffix specifies the subject. Use "istiyorum" instead of "ben istemek".'
    };
    naturalAlternative = 'Bir adet çay istiyorum.';
  } else if (norm.includes('ben gitmek')) {
    correction = {
      original: 'ben gitmek',
      corrected: 'gitmek istiyorum',
      explanation: 'Use the conjugated form "gitmek istiyorum" or "gidiyorum" instead of pronoun + infinitive verb.'
    };
    naturalAlternative = 'Oraya gitmeyi planlıyorum.';
  } else if (norm.includes('cay istiyorum') || norm.includes('çaya istiyorum')) {
    naturalAlternative = 'Bir çay alabilir miyim lütfen?';
  } else if (norm.includes('nerede otel')) {
    correction = {
      original: 'nerede otel',
      corrected: 'otel nerede',
      explanation: 'In Turkish sentences, the subject typically precedes the question word ("Otel nerede?").'
    };
    naturalAlternative = 'Afedersiniz, oteliniz tam olarak nerede bulunuyor?';
  } else if (norm.includes('benim var') || norm.includes('ben var')) {
    correction = {
      original: 'ben var',
      corrected: 'benim var / bende var',
      explanation: 'To express possession, use genitive possessive constructions like "benim ... var" or locative "bende var".'
    };
  }

  // Context-aware realistic response generation
  let replyText = 'Anladım. Harika bir Türkçe pratiği oluyor! Başka sorunuz veya söylemek istediğiniz bir şey var mı?';

  if (scenario.id.includes('cafe')) {
    if (norm.includes('çay') || norm.includes('kahve') || norm.includes('sipariş') || norm.includes('alabilir')) {
      replyText = 'Siparişinizi hemen hazırlıyorum. Çayınızın yanına taze fıstıklı baklava ya da simit ister misiniz?';
    } else if (norm.includes('hesap') || norm.includes('borç') || norm.includes('öde')) {
      replyText = 'Hesabınız toplam 85 TL tutuyor efendim. Nakit mi yoksa temassız kartla mı ödemek istersiniz?';
    } else if (norm.includes('menü') || norm.includes('list')) {
      replyText = 'Buyrun menümüz! Bugün özel olarak taze demlenmiş Türk çayı ve közde Türk kahvemiz tavsiye edilir.';
    } else {
      replyText = 'Hoş geldiniz! İstanbul Kafemize hoş geldiniz efendim. Ne almak istersiniz?';
    }
  } else if (scenario.id.includes('hotel') || scenario.id.includes('otel')) {
    if (norm.includes('rezervasyon') || norm.includes('oda') || norm.includes('kalmak')) {
      replyText = 'Kapadokya Peri Bacaları manzaralı özel mağara odalarımız mevcuttur. Kaç gece konaklamayı planlıyorsunuz?';
    } else if (norm.includes('kahvaltı') || norm.includes('saat')) {
      replyText = 'Zengin serpme kahvaltımız her sabah 07:30 - 10:30 saatleri arasında panaromatik terasımızda servis edilmektedir.';
    } else if (norm.includes('balon') || norm.includes('tur')) {
      replyText = 'Gündoğumu balon turları için hemen yerinizi ayırtabiliriz. Yarın sabahki uçuş için kontenjanımız bulunmaktadır.';
    } else {
      replyText = 'Kapadokya Otelimize hoş geldiniz! Rezervasyonunuz var mıydı yoksa yeni bir oda mı bakıyorsunuz?';
    }
  } else if (scenario.id.includes('interview') || scenario.id.includes('mülakat') || scenario.id.includes('is')) {
    if (norm.includes('tecrübe') || norm.includes('deneyim') || norm.includes('çalış') || norm.includes('yıl')) {
      replyText = 'Özgeçmişiniz ve tecrübeleriniz oldukça etkileyici. Peki Ankara şubemizdeki bu pozisyondan ve ekibimizden beklentileriniz nelerdir?';
    } else if (norm.includes('maaş') || norm.includes('ücret') || norm.includes('şart')) {
      replyText = 'Şirketimiz rekabetçi maaş paketi, özel sağlık sigortası ve performans primi imkanları sunmaktadır.';
    } else {
      replyText = 'Ankara Genel Merkezimizdeki mülakata hoş geldiniz. Bize kısaca eğitiminizden ve profesyonel yeteneklerinizden bahseder misiniz?';
    }
  } else if (scenario.id.includes('literature') || scenario.id.includes('edebiyat') || scenario.id.includes('sanat')) {
    if (norm.includes('roman') || norm.includes('yazar') || norm.includes('pamuk') || norm.includes('tanpınar')) {
      replyText = 'Ahmet Hamdi Tanpınar ve Orhan Pamuk, Türk edebiyatında zaman, hafıza ve Doğu-Batı sentezini işleyen en önemli kalemlerdendir. Bu konuda ne düşünüyorsunuz?';
    } else {
      replyText = 'Türk edebiyatı ve şiir geleneği üzerine konuşmak harika bir fikir! Özellikle hangi dönem veya yazarlar ilginizi çekiyor?';
    }
  } else if (scenario.id.includes('housing') || scenario.id.includes('izmir') || scenario.id.includes('mimar')) {
    replyText = 'İzmir\'deki şehir planlaması ve mimari dokunun korunması son derece kritik bir konu. Müzakere detaylarını ele alalım.';
  }

  return {
    replyText,
    correction,
    naturalAlternative
  };
}
