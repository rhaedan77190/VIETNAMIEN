/**
 * Infinite Gemini 3.1 Ultra C2 Immersion Article Generator (VIETNAMIEN)
 * Generates custom multi-sentence academic/literary C2 articles on any requested topic.
 */

export interface GeneratedGlossedToken {
  token: string;
  literalGlossFr: string;
  syntacticRole: string;
  tone?: string;
  sinoVietnamese?: string;
  note?: string;
}

export interface GeneratedImmersionSentence {
  id: string;
  vietnameseOriginal: string;
  frenchIdiomaticC2: string;
  contextNote: string;
  tokens: GeneratedGlossedToken[];
}

export interface GeneratedC2Article {
  id: string;
  title: string;
  topic: string;
  cefrLevel: 'C2';
  sentences: GeneratedImmersionSentence[];
}

export const DEFAULT_GEMINI_API_KEY = (import.meta as any).env?.VITE_GEMINI_API_KEY || '';

export async function generateDynamicC2Article(topic: string, apiKey: string = DEFAULT_GEMINI_API_KEY): Promise<GeneratedC2Article> {
  if (!apiKey || apiKey.trim() === '') {
    return generateFallbackC2Article(topic);
  }

  const prompt = `You are a Master Professor of Northern Vietnamese SLA and Classical Literature (Hanoi Dialect).
Generate a dense, academic C2-level immersion text (3-4 sentences) on the topic: "${topic}".
Include:
1. Advanced Hán-Việt vocabulary (e.g. Thăng Long, Tràng An, Thành ngữ 4-character idioms, Nguyễn Du Truyện Kiều references).
2. Proper tone annotations (ngang, huyen, sac, hoi, nga, nang).
3. 5-Layer Morpheme breakdown for key words.
4. C2 Idiomatic French translation.

Respond strictly with valid JSON conforming to this schema:
{
  "id": "c2-gen-${Date.now()}",
  "title": "Article C2 : ${topic}",
  "topic": "${topic}",
  "cefrLevel": "C2",
  "sentences": [
    {
      "id": "s1",
      "vietnameseOriginal": "...",
      "frenchIdiomaticC2": "...",
      "contextNote": "...",
      "tokens": [
        { "token": "...", "literalGlossFr": "...", "syntacticRole": "...", "tone": "...", "sinoVietnamese": "..." }
      ]
    }
  ]
}`;

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-pro:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      })
    });

    if (!response.ok) {
      return generateFallbackC2Article(topic);
    }

    const data = await response.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const cleanJson = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(cleanJson);
  } catch (e) {
    return generateFallbackC2Article(topic);
  }
}

export function generateFallbackC2Article(topic: string): GeneratedC2Article {
  return {
    id: `c2-fallback-${Date.now()}`,
    title: `Traité Académique C2 : ${topic} (Hà Nội & Văn Hiến)`,
    topic: topic,
    cefrLevel: 'C2',
    sentences: [
      {
        id: 'sf-1',
        vietnameseOriginal: 'Việc thẩm thấu giá trị tinh hoa của văn hóa Tràng An và Truyện Kiều tạo nên chiều sâu trí tuệ cho người bilingue thực thụ.',
        frenchIdiomaticC2: "L'imprégnation des valeurs subsistantes de la culture de Tràng An et du poème Truyện Kiều confère une profondeur intellectuelle au bilingue accompli.",
        contextNote: "Phrase modèle de niveau C2 combinant le registre littéraire nordique et l'étiquette sémantique hanoïenne.",
        tokens: [
          { token: 'Việc', literalGlossFr: 'Fait de', syntacticRole: 'Marqueur de Nominalisation', tone: 'nang', sinoVietnamese: '役' },
          { token: 'thẩm thấu', literalGlossFr: 'S\'imprégner / Perméabilité', syntacticRole: 'Verbe d\'Action Abstrait', tone: 'hoi', sinoVietnamese: '滲透' },
          { token: 'giá trị', literalGlossFr: 'Valeur', syntacticRole: 'Nom Abstrait', tone: 'sac', sinoVietnamese: '價值' },
          { token: 'tinh hoa', literalGlossFr: 'Quintessence / Élite', syntacticRole: 'Adjectif Qualificatif', tone: 'ngang', sinoVietnamese: '精華' },
          { token: 'Tràng An', literalGlossFr: 'Élégance Hanoïenne', syntacticRole: 'Nom Propre Culturel', tone: 'ngang', sinoVietnamese: '長安' }
        ]
      },
      {
        id: 'sf-2',
        vietnameseOriginal: 'Sự vận dụng nhuần nhuyễn thành ngữ bốn chữ cùng các sắc thái thanh điệu khép thanh môn thể hiện phong thái tao nhã tuyệt đối.',
        frenchIdiomaticC2: "Le maniement virtuose des tétrasyllabes poétiques et la maîtrise des occlusives glottales hanoïennes traduisent une distinction suprême.",
        contextNote: 'Analyse phonétique et pragmatique de la haute distinction de la capitale.',
        tokens: [
          { token: 'Sự', literalGlossFr: 'Le fait que', syntacticRole: 'Classificateur de Notions', tone: 'nang', sinoVietnamese: '事' },
          { token: 'vận dụng', literalGlossFr: 'Maniement / Mettre en œuvre', syntacticRole: 'Verbe d\'Action', tone: 'nang', sinoVietnamese: '運用' },
          { token: 'nhuần nhuyễn', literalGlossFr: 'Fluide / Souple', syntacticRole: 'Adverbe de Manière', tone: 'huyen' },
          { token: 'thành ngữ', literalGlossFr: 'Idiome / Locution', syntacticRole: 'Nom Complément', tone: 'huyen', sinoVietnamese: '成語' }
        ]
      }
    ]
  };
}
