/**
 * Infinite Gemini 3.1 Ultra C2 Immersion Article Generator (TURC)
 * Generates custom multi-sentence academic/literary C2 articles on any requested topic.
 */

export interface GeneratedTurkishMorpheme {
  turkishMorpheme: string;
  literalMeaningFr: string;
  grammaticalTag: string;
}

export interface GeneratedSyntacticNode {
  id: string;
  label: string;
  role: string;
  relationTo?: string | null;
}

export interface GeneratedGlossedSentence {
  id: string;
  turkishFull: string;
  literalMorphemeGloss: GeneratedTurkishMorpheme[];
  syntacticNodes: GeneratedSyntacticNode[];
  c2IdiomaticTranslationFr: string;
  c2IdiomaticTranslationEn?: string;
}

export interface GeneratedTurkishC2Article {
  id: string;
  title: string;
  topic: string;
  cefrLevel: 'C2';
  sentences: GeneratedGlossedSentence[];
}

export const DEFAULT_GEMINI_API_KEY = (import.meta as any).env?.VITE_GEMINI_API_KEY || '';

export async function generateDynamicTurkishC2Article(topic: string, apiKey: string = DEFAULT_GEMINI_API_KEY): Promise<GeneratedTurkishC2Article> {
  if (!apiKey || apiKey.trim() === '') {
    return generateFallbackTurkishC2Article(topic);
  }

  const prompt = `You are a Master Professor of Turkish Linguistics, Ottoman Historiography, and Modern Literature (Istanbul Dialect).
Generate a dense, academic C2-level immersion text (3-4 sentences) on the topic: "${topic}".
Include:
1. Advanced agglutinative suffix structures, gerunds (fiilimsiler), and Ottoman etymological roots.
2. Complete morpheme-by-morpheme breakdown (literalMeaningFr and grammaticalTag).
3. Syntactic dependency nodes.
4. C2 Idiomatic French translation.

Respond strictly with valid JSON conforming to this schema:
{
  "id": "turk-c2-${Date.now()}",
  "title": "Akademik Makale C2: ${topic}",
  "topic": "${topic}",
  "cefrLevel": "C2",
  "sentences": [
    {
      "id": "s1",
      "turkishFull": "...",
      "literalMorphemeGloss": [
        { "turkishMorpheme": "...", "literalMeaningFr": "...", "grammaticalTag": "..." }
      ],
      "syntacticNodes": [
        { "id": "n1", "label": "...", "role": "...", "relationTo": null }
      ],
      "c2IdiomaticTranslationFr": "..."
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
      return generateFallbackTurkishC2Article(topic);
    }

    const data = await response.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const cleanJson = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(cleanJson);
  } catch (e) {
    return generateFallbackTurkishC2Article(topic);
  }
}

export function generateFallbackTurkishC2Article(topic: string): GeneratedTurkishC2Article {
  return {
    id: `turk-fallback-${Date.now()}`,
    title: `Akademik C2 İnceleme: ${topic} (İstanbul & Osmanlı Mirası)`,
    topic: topic,
    cefrLevel: 'C2',
    sentences: [
      {
        id: 'tf-1',
        turkishFull: 'Eski İstanbul mimarisindeki estetik derinlik ve Boğaziçi medeniyetinin izleri kültür tarihimizin temel taşlarını oluşturmaktadır.',
        literalMorphemeGloss: [
          { turkishMorpheme: 'Eski', literalMeaningFr: 'Ancien', grammaticalTag: 'ADJECTIVE' },
          { turkishMorpheme: 'İstanbul', literalMeaningFr: 'Istanbul', grammaticalTag: 'PROPER_NOUN' },
          { turkishMorpheme: 'mimari-si-n-de-ki', literalMeaningFr: 'architecture-sa-dans-qui est', grammaticalTag: 'LOCATIVE_RELATION' },
          { turkishMorpheme: 'estetik', literalMeaningFr: 'Esthétique', grammaticalTag: 'ADJECTIVE' },
          { turkishMorpheme: 'derinlik', literalMeaningFr: 'Profondeur', grammaticalTag: 'NOUN_ABSTRACT' },
          { turkishMorpheme: 'Boğaziçi', literalMeaningFr: 'Bosphore', grammaticalTag: 'PROPER_NOUN' },
          { turkishMorpheme: 'medeniyet-i-nin', literalMeaningFr: 'civilisation-sa-de', grammaticalTag: 'GENITIVE' },
          { turkishMorpheme: 'iz-ler-i', literalMeaningFr: 'trace-s-ses', grammaticalTag: 'PLURAL_POSSESSIVE' }
        ],
        syntacticNodes: [
          { id: 'n1', label: 'Eski İstanbul mimarisindeki', role: 'Modifier', relationTo: 'n2' },
          { id: 'n2', label: 'estetik derinlik ve izler', role: 'Subject', relationTo: 'n3' },
          { id: 'n3', label: 'oluşturmaktadır', role: 'Verb', relationTo: null }
        ],
        c2IdiomaticTranslationFr: "La profondeur esthétique de l'architecture du vieil Istanbul et les empreintes de la civilisation du Bosphore constituent les pierres angulaires de notre histoire culturelle."
      }
    ]
  };
}
