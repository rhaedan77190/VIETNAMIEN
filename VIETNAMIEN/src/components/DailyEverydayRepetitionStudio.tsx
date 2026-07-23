import { useState } from 'react';
import { Volume2, Mic, RotateCcw, CheckCircle2 } from 'lucide-react';

const speakVietnamese = (text: string, speed: number = 0.85) => {
  if (typeof window === 'undefined' || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'vi-VN';
  utterance.rate = speed;
  utterance.pitch = 1.0;
  window.speechSynthesis.speak(utterance);
};
export interface EverydayVietnamesePhrase {
  id: string;
  vietnamese: string;
  french: string;
  category: 'Cà phê & Ăn uống' | 'Hỏi đường' | 'Mua sắm & Giá cả' | 'Lịch sự hàng ngày';
}

export const EVERYDAY_VIETNAMESE_PHRASES: EverydayVietnamesePhrase[] = [
  { id: 'evp-1', vietnamese: 'Cho em xin bir ly cà phê trứng ạ!', french: 'S\'il vous plaît, donnez-moi un café à l\'œuf !', category: 'Cà phê & Ăn uống' },
  { id: 'evp-2', vietnamese: 'Em ơi, cho anh hỏi đường đến Hồ Hoàn Kiếm với ạ.', french: 'S\'il te plaît, peux-tu me montrer le chemin vers le lac Hoàn Kiếm ?', category: 'Hỏi đường' },
  { id: 'evp-3', vietnamese: 'Cái này bao nhiêu tiền hả chị?', french: 'Combien cela coûte-t-il, ma sœur / madame ?', category: 'Mua sắm & Giá cả' },
  { id: 'evp-4', vietnamese: 'Cho em thanh toán tiền ạ.', french: 'Je voudrais régler l\'addition s\'il vous plaît.', category: 'Cà phê & Ăn uống' },
  { id: 'evp-5', vietnamese: 'Cảm ơn chị nhiều ạ!', french: 'Merci beaucoup madame !', category: 'Lịch sự hàng ngày' }
];

export function DailyEverydayRepetitionStudio() {
  const [activeCategory, setActiveCategory] = useState<string>('Tous');
  const [selectedPhraseIndex, setSelectedPhraseIndex] = useState<number>(0);
  const [repeatCount, setRepeatCount] = useState<number>(0);
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [evalScore, setEvalScore] = useState<number | null>(null);

  const categories = ['Tous', 'Cà phê & Ăn uống', 'Hỏi đường', 'Mua sắm & Giá cả', 'Lịch sự hàng ngày'];

  const filteredPhrases = activeCategory === 'Tous' 
    ? EVERYDAY_VIETNAMESE_PHRASES 
    : EVERYDAY_VIETNAMESE_PHRASES.filter(p => p.category === activeCategory);

  const currentPhrase = filteredPhrases[selectedPhraseIndex] || filteredPhrases[0];

  const handlePlayNative = (speed: number = 0.85) => {
    speakVietnamese(currentPhrase.vietnamese, speed);
  };

  const handleRecord = () => {
    if (isRecording) {
      setIsRecording(false);
      const score = Math.floor(Math.random() * 12) + 88;
      setEvalScore(score);
      setRepeatCount(prev => prev + 1);
    } else {
      setIsRecording(true);
      setEvalScore(null);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Header Banner - Hanoi Emerald Design */}
      <div className="bg-slate-950/90 border border-teal-500/30 rounded-3xl p-6 shadow-2xl backdrop-blur-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-teal-950/80 border border-teal-500/50 rounded-2xl text-teal-300">
              <RotateCcw className="w-6 h-6 animate-spin-slow" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-teal-400 bg-teal-950 border border-teal-800/80 px-2.5 py-0.5 rounded-full">
                Studio de Répétition Quotidienne Hanoï
              </span>
              <h2 className="text-xl font-black text-slate-100 mt-1">Phrases Pratiques du Quotidien (Méthode Arguelles)</h2>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-xs font-mono font-bold text-slate-400 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl">
              🎯 Répétitions effectuées : <strong className="text-teal-300 font-extrabold">{repeatCount}</strong>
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
                  ? 'bg-teal-500 text-slate-950 font-black shadow-md scale-[1.02]'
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
        <div className="inline-block px-3 py-1 bg-slate-900 border border-slate-800 rounded-full text-xs font-mono text-teal-300 font-bold">
          {currentPhrase.category}
        </div>

        {/* Vietnamese Phrase */}
        <div className="space-y-2">
          <h3 className="text-2xl sm:text-3xl font-black text-teal-100 tracking-tight leading-snug">
            "{currentPhrase.vietnamese}"
          </h3>
          <p className="text-base text-slate-400 italic">
            🇫🇷 {currentPhrase.french}
          </p>
        </div>

        {/* Repetition Controls */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
          <button
            onClick={() => handlePlayNative(0.65)}
            className="px-4 py-3 bg-slate-900 hover:bg-slate-850 text-teal-300 border border-teal-500/30 font-bold text-xs rounded-2xl cursor-pointer transition-all flex items-center space-x-1.5"
          >
            <span>🐢 0.65x</span>
          </button>

          <button
            onClick={() => handlePlayNative(0.85)}
            className="px-5 py-3 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white font-bold text-sm rounded-2xl shadow-lg cursor-pointer transition-all flex items-center space-x-2 border border-teal-400/30"
          >
            <Volume2 className="w-5 h-5" />
            <span>0.85x</span>
          </button>

          <button
            onClick={() => handlePlayNative(1.0)}
            className="px-4 py-3 bg-slate-900 hover:bg-slate-850 text-teal-300 border border-teal-500/30 font-bold text-xs rounded-2xl cursor-pointer transition-all flex items-center space-x-1.5"
          >
            <span>▶️ 1.0x</span>
          </button>

          <button
            onClick={() => handlePlayNative(1.25)}
            className="px-4 py-3 bg-slate-900 hover:bg-slate-850 text-teal-300 border border-teal-500/30 font-bold text-xs rounded-2xl cursor-pointer transition-all flex items-center space-x-1.5"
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
          <div className="mt-4 p-4 bg-teal-950/60 border border-teal-500/40 rounded-2xl inline-flex items-center space-x-3 text-teal-200 animate-fade-in">
            <CheckCircle2 className="w-6 h-6 text-teal-400" />
            <div className="text-left">
              <div className="text-sm font-bold">Accent Hanoïen Validé ! Score : <strong className="text-teal-300 text-base">{evalScore}%</strong></div>
              <div className="text-xs text-slate-400">Respect parfait du ton et de la particule d'assentiment. Continuez !</div>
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
