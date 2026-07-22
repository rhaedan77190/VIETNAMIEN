import React, { useState } from 'react';
import { Volume2 } from 'lucide-react';

interface VowelClass {
  name: string;
  vowels: string[];
  description: string;
  suffixRules: {
    rule2Way: string; // Major 2-way harmony (a/e)
    rule4Way: string; // Minor 4-way harmony (ı/i/u/ü)
    examples: { word: string; suffixed: string; suffixMeaning: string; translation: string }[];
  };
}

const VOWEL_CLASSES: VowelClass[] = [
  {
    name: 'Kalın Ünlüler (Voyelles Dures / Postérieures)',
    vowels: ['A', 'I', 'O', 'U'],
    description: 'Voyelles de gorge sombres. Elles appellent des suffixes durs avec "a" ou "ı/u".',
    suffixRules: {
      rule2Way: 'Büyük Ün. U. (2-Way): -lar / -da / -dan / -a',
      rule4Way: 'Küçük Ün. U. (4-Way): -ı (düz-dar) / -u (yuvarlak)',
      examples: [
        { word: 'Araba', suffixed: 'Araba-lar-da', suffixMeaning: 'Dans les voitures', translation: 'Dans les voitures' },
        { word: 'Okul', suffixed: 'Okul-da-yım', suffixMeaning: 'Je suis à l’école', translation: 'Je suis à l’école' },
        { word: 'Kız', suffixed: 'Kız-lar-ın', suffixMeaning: 'Des filles', translation: 'Des filles' }
      ]
    }
  },
  {
    name: 'İnce Ünlüler (Voyelles Douces / Antérieures)',
    vowels: ['E', 'İ', 'Ö', 'Ü'],
    description: 'Voyelles claires du palais. Elles appellent des suffixes doux avec "e" ou "i/ü".',
    suffixRules: {
      rule2Way: 'Büyük Ün. U. (2-Way): -ler / -de / -den / -e',
      rule4Way: 'Küçük Ün. U. (4-Way): -i (düz-dar) / -ü (yuvarlak)',
      examples: [
        { word: 'Ev', suffixed: 'Ev-ler-de', suffixMeaning: 'Dans les maisons', translation: 'Dans les maisons' },
        { word: 'Göz', suffixed: 'Göz-ler-im', suffixMeaning: 'Mes yeux', translation: 'Mes yeux' },
        { word: 'Türk', suffixed: 'Türk-çe-yi', suffixMeaning: 'La langue turque (accusatif)', translation: 'Le turc' }
      ]
    }
  }
];

export const VowelHarmonyVisualizer: React.FC = () => {
  const [selectedClass, setSelectedClass] = useState<VowelClass>(VOWEL_CLASSES[0]);
  const [testInput, setTestInput] = useState<string>('kitap');

  const speakText = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'tr-TR';
      u.rate = 0.85;
      window.speechSynthesis.speak(u);
    }
  };

  // Determine last vowel of test input for live harmony calculation
  const vowelsInInput = testInput.toLocaleLowerCase('tr-TR').match(/[aeıioöuü]/g) || [];
  const lastVowel = vowelsInInput.length > 0 ? vowelsInInput[vowelsInInput.length - 1] : '';
  const isHard = ['a', 'ı', 'o', 'u'].includes(lastVowel);
  const suggestedPlural = isHard ? testInput + 'lar' : testInput + 'ler';
  const suggestedLocative = isHard ? testInput + 'da' : testInput + 'de';

  return (
    <div className="bg-gradient-to-br from-[#881337]/40 via-slate-950/90 to-amber-950/40 border border-[#fbbf24]/40 rounded-2xl p-5 space-y-5 shadow-2xl backdrop-blur-2xl glass-card-glow-sultan">
      <div className="flex items-center justify-between border-b border-[#fbbf24]/20 pb-3">
        <div className="flex items-center space-x-2">
          <span className="text-[11px] font-black uppercase tracking-widest text-[#fbbf24] bg-rose-950/90 border border-[#fbbf24]/40 px-3 py-1 rounded-full shadow-md">
            🕌 Büyük & Küçük Ünlü Uyumu
          </span>
          <span className="text-xs text-amber-200/90 font-mono font-bold">Harmonie Vocalique Ottoman & Turc</span>
        </div>
        <span className="text-xs text-rose-300 font-bold bg-[#881337]/80 px-2.5 py-0.5 rounded-full border border-rose-700">Loi Phonétique #1</span>
      </div>

      {/* Class Selector Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {VOWEL_CLASSES.map(vc => (
          <button
            key={vc.name}
            onClick={() => setSelectedClass(vc)}
            className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
              selectedClass.name === vc.name
                ? 'bg-rose-900/80 border-amber-400 text-amber-100 shadow-lg ring-1 ring-amber-400/40'
                : 'bg-slate-950/80 border-slate-800 text-slate-400 hover:border-amber-500/40'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-black text-amber-300">{vc.name}</span>
              <div className="flex space-x-1">
                {vc.vowels.map(v => (
                  <span key={v} className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-200 font-mono font-bold text-xs">
                    {v}
                  </span>
                ))}
              </div>
            </div>
            <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">{vc.description}</p>
          </button>
        ))}
      </div>

      {/* Active Rules & Suffix Table */}
      <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-4 space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-black text-amber-300 uppercase tracking-wider">
            Règles d'Agglutination pour {selectedClass.name.split('(')[0]} :
          </h4>
          <span className="text-xs font-mono text-rose-400">{selectedClass.suffixRules.rule2Way}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          {selectedClass.suffixRules.examples.map((ex, idx) => (
            <div key={idx} className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-amber-300 font-mono">{ex.word}</span>
                <button
                  onClick={() => speakText(ex.suffixed)}
                  className="p-1 rounded bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 transition-all cursor-pointer"
                  title="Écouter la prononciation"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-sm font-black text-slate-100">{ex.suffixed}</p>
              <p className="text-[11px] text-slate-400 italic">{ex.translation}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Live Vowel Harmony Tester */}
      <div className="bg-slate-950/80 border border-amber-500/30 rounded-xl p-4 space-y-3">
        <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
          🧪 Testeur d'Harmonie Vocalique en Direct :
        </span>
        <div className="flex items-center space-x-3">
          <input
            type="text"
            value={testInput}
            onChange={e => setTestInput(e.target.value)}
            placeholder="Entrez un mot turc..."
            className="flex-1 bg-slate-900 border border-slate-800 focus:border-amber-400 text-slate-100 font-mono text-sm px-3.5 py-2 rounded-xl outline-none"
          />
          <div className="bg-slate-900 px-3 py-2 rounded-xl border border-slate-800 font-mono text-xs text-amber-300">
            Dernière voyelle : <span className="font-bold text-rose-400">{lastVowel.toUpperCase() || '—'}</span> ({isHard ? 'Dure' : 'Douce'})
          </div>
        </div>

        {testInput.trim() && (
          <div className="flex items-center justify-between bg-slate-900/90 p-3 rounded-xl border border-slate-800 text-xs font-mono">
            <div>
              <span className="text-slate-400">Pluriel (-lar/-ler) : </span>
              <span className="font-extrabold text-amber-300">{suggestedPlural}</span>
            </div>
            <div>
              <span className="text-slate-400">Locatif (-da/-de) : </span>
              <span className="font-extrabold text-teal-300">{suggestedLocative}</span>
            </div>
            <button
              onClick={() => speakText(suggestedPlural)}
              className="px-2.5 py-1 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 rounded font-bold transition-all cursor-pointer"
            >
              🔊 Prononcer
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
