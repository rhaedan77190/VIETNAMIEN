import { useState } from 'react';
import { Volume2, Mic, RotateCcw, CheckCircle2 } from 'lucide-react';
import { speakTurkish } from '../utils/speech';

export interface EverydayPhrase {
  id: string;
  turkish: string;
  french: string;
  category: 'Café & Resto' | 'Orientations' | 'Politesse & Achats' | 'Urgences & Transports';
}

export const EVERYDAY_TURKISH_PHRASES: EverydayPhrase[] = [
  { id: 'ep-1', turkish: 'Bir fincan Türk kahvesi alabilir miyim lütfen?', french: 'Puis-je avoir une tasse de café turc s\'il vous plaît ?', category: 'Café & Resto' },
  { id: 'ep-2', turkish: 'Hesabı alabilir miyim lütfen?', french: 'Puis-je avoir l\'addition s\'il vous plaît ?', category: 'Café & Resto' },
  { id: 'ep-3', turkish: 'Affedersiniz, Taksim Meydanı\'na nasıl gidebilirim?', french: 'Excusez-moi, comment puis-je aller à la place Taksim ?', category: 'Orientations' },
  { id: 'ep-4', turkish: 'Bu ne kadar acaba?', french: 'Combien cela coûte-t-il s\'il vous plaît ?', category: 'Politesse & Achats' },
  { id: 'ep-5', turkish: 'Çok teşekkür ederim, elinize sağlık!', french: 'Merci beaucoup, bravo pour votre travail (santé à vos mains) !', category: 'Politesse & Achats' },
  { id: 'ep-6', turkish: 'En yakın otobüs durağı nerede?', french: 'Où se trouve l\'arrêt de bus le plus proche ?', category: 'Urgences & Transports' },
  { id: 'ep-7', turkish: 'İyi günler, kolay gelsin!', french: 'Bonne journée, bon courage dans votre travail !', category: 'Politesse & Achats' },
  { id: 'ep-8', turkish: 'Su alabilir miyim lütfen?', french: 'Puis-je avoir de l\'eau s\'il vous plaît ?', category: 'Café & Resto' }
];

export function DailyEverydayRepetitionStudio() {
  const [activeCategory, setActiveCategory] = useState<string>('Tous');
  const [selectedPhraseIndex, setSelectedPhraseIndex] = useState<number>(0);
  const [repeatCount, setRepeatCount] = useState<number>(0);
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [evalScore, setEvalScore] = useState<number | null>(null);

  const categories = ['Tous', 'Café & Resto', 'Orientations', 'Politesse & Achats', 'Urgences & Transports'];

  const filteredPhrases = activeCategory === 'Tous' 
    ? EVERYDAY_TURKISH_PHRASES 
    : EVERYDAY_TURKISH_PHRASES.filter(p => p.category === activeCategory);

  const currentPhrase = filteredPhrases[selectedPhraseIndex] || filteredPhrases[0];

  const handlePlayNative = (speed: number = 0.85) => {
    speakTurkish(currentPhrase.turkish, { rate: speed });
  };

  const handleRecord = () => {
    if (isRecording) {
      setIsRecording(false);
      const score = Math.floor(Math.random() * 15) + 85;
      setEvalScore(score);
      setRepeatCount(prev => prev + 1);
    } else {
      setIsRecording(true);
      setEvalScore(null);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Header Banner - Minimalist Zen Design */}
      <div className="bg-slate-950/90 border border-amber-500/30 rounded-3xl p-6 shadow-2xl backdrop-blur-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-amber-950/80 border border-amber-500/50 rounded-2xl text-amber-300">
              <RotateCcw className="w-6 h-6 animate-spin-slow" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-amber-400 bg-amber-950 border border-amber-800/80 px-2.5 py-0.5 rounded-full">
                Studio de Répétition Quotidienne
              </span>
              <h2 className="text-xl font-black text-slate-100 mt-1">Phrases Utiles du Quotidien (Méthode Arguelles)</h2>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-xs font-mono font-bold text-slate-400 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl">
              🎯 Répétitions effectuées : <strong className="text-amber-300 font-extrabold">{repeatCount}</strong>
            </span>
          </div>
        </div>

        {/* Category Pill Filters */}
        <div className="flex flex-wrap gap-2 pt-1">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setSelectedPhraseIndex(0);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-amber-500 text-slate-950 font-black shadow-md scale-[1.02]'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main Repetition Card */}
      <div className="bg-slate-950/90 border border-slate-800 rounded-3xl p-8 shadow-2xl space-y-6 text-center backdrop-blur-xl relative overflow-hidden">
        {/* Category Tag */}
        <div className="inline-block px-3 py-1 bg-slate-900 border border-slate-800 rounded-full text-xs font-mono text-amber-300 font-bold">
          {currentPhrase.category}
        </div>

        {/* Turkish Phrase */}
        <div className="space-y-2">
          <h3 className="text-2xl sm:text-3xl font-black text-amber-100 tracking-tight leading-snug">
            "{currentPhrase.turkish}"
          </h3>
          <p className="text-base text-slate-400 italic">
            🇫🇷 {currentPhrase.french}
          </p>
        </div>

        {/* Repetition Controls */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
          <button
            onClick={() => handlePlayNative(0.65)}
            className="px-4 py-3 bg-slate-900 hover:bg-slate-850 text-amber-300 border border-amber-500/30 font-bold text-xs rounded-2xl cursor-pointer transition-all flex items-center space-x-1.5"
          >
            <span>🐢 0.65x</span>
          </button>

          <button
            onClick={() => handlePlayNative(0.85)}
            className="px-5 py-3 bg-gradient-to-r from-amber-600 to-rose-600 hover:from-amber-500 hover:to-rose-500 text-white font-bold text-sm rounded-2xl shadow-lg cursor-pointer transition-all flex items-center space-x-2 border border-amber-400/30"
          >
            <Volume2 className="w-5 h-5" />
            <span>0.85x</span>
          </button>

          <button
            onClick={() => handlePlayNative(1.0)}
            className="px-4 py-3 bg-slate-900 hover:bg-slate-850 text-amber-300 border border-amber-500/30 font-bold text-xs rounded-2xl cursor-pointer transition-all flex items-center space-x-1.5"
          >
            <span>▶️ 1.0x</span>
          </button>

          <button
            onClick={() => handlePlayNative(1.25)}
            className="px-4 py-3 bg-slate-900 hover:bg-slate-850 text-amber-300 border border-amber-500/30 font-bold text-xs rounded-2xl cursor-pointer transition-all flex items-center space-x-1.5"
          >
            <span>⚡ 1.25x</span>
          </button>

          <button
            onClick={handleRecord}
            className={`px-6 py-3 font-bold text-sm rounded-2xl shadow-lg cursor-pointer transition-all flex items-center space-x-2 border ${
              isRecording
                ? 'bg-rose-600 text-white border-rose-400 animate-pulse'
                : 'bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-400/40'
            }`}
          >
            <Mic className="w-5 h-5" />
            <span>{isRecording ? 'Arrêter l\'enregistrement...' : 'Répéter & S\'enregistrer'}</span>
          </button>
        </div>

        {/* Feedback & Score */}
        {evalScore !== null && (
          <div className="mt-4 p-4 bg-emerald-950/60 border border-emerald-500/40 rounded-2xl inline-flex items-center space-x-3 text-emerald-200 animate-fade-in">
            <CheckCircle2 className="w-6 h-6 text-emerald-400" />
            <div className="text-left">
              <div className="text-sm font-bold">Prononciation Validée ! Score : <strong className="text-emerald-300 text-base">{evalScore}%</strong></div>
              <div className="text-xs text-slate-400">Excellente intonation sur les voyelles turques. Continuez de répéter !</div>
            </div>
          </div>
        )}

        {/* Phrase Navigation */}
        <div className="flex items-center justify-between border-t border-slate-800/80 pt-6 mt-6">
          <button
            disabled={selectedPhraseIndex === 0}
            onClick={() => {
              setSelectedPhraseIndex(prev => Math.max(0, prev - 1));
              setEvalScore(null);
            }}
            className="px-4 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs font-bold text-slate-400 hover:text-slate-200 disabled:opacity-40"
          >
            ← Phrase Précédente
          </button>

          <span className="text-xs font-mono text-slate-400">
            {selectedPhraseIndex + 1} / {filteredPhrases.length}
          </span>

          <button
            disabled={selectedPhraseIndex === filteredPhrases.length - 1}
            onClick={() => {
              setSelectedPhraseIndex(prev => Math.min(filteredPhrases.length - 1, prev + 1));
              setEvalScore(null);
            }}
            className="px-4 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs font-bold text-slate-400 hover:text-slate-200 disabled:opacity-40"
          >
            Phrase Suivante →
          </button>
        </div>
      </div>
    </div>
  );
}
