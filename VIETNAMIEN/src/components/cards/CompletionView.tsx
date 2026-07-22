import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import type { SessionCompletionSummary } from '../../engine/types';
import { Flame, ArrowRight } from 'lucide-react';

interface CompletionViewProps {
  summary: SessionCompletionSummary;
  onContinueNextSession?: () => void;
}

export const CompletionView: React.FC<CompletionViewProps> = ({ summary, onContinueNextSession }) => {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        confetti({
          particleCount: summary.accuracyPercentage >= 90 ? 120 : 75,
          spread: 80,
          origin: { y: 0.6 }
        });
      } catch (e) {
        console.error('Confetti error:', e);
      }
    }
  }, [summary]);

  return (
    <div className="w-full text-center space-y-6 py-6 animate-fade-in max-w-2xl mx-auto">
      {/* Flag Badge & Celebration Ring */}
      <div className="relative inline-flex items-center justify-center">
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-rose-500 via-teal-500 to-emerald-500 blur-xl opacity-50 animate-pulse" />
        <div className="relative inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-tr from-rose-950 to-slate-950 border border-rose-600 text-rose-300 text-5xl shadow-2xl animate-bounce">
          🇻🇳
        </div>
      </div>

      <div className="space-y-2">
        <span className="text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full border bg-emerald-950/80 border-emerald-700 text-emerald-300 shadow-lg">
          Session Quotidienne Terminée ! 🎉
        </span>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-100 mt-2">
          Félicitations pour vos progrès en Vietnamien du Nord !
        </h2>
        <p className="text-xs text-slate-400 max-w-md mx-auto">
          Toutes vos réponses sont enregistrées dans le moteur de mémorisation SRS (SM-2).
        </p>
      </div>

      {/* Stats Summary Card */}
      <div className="bg-slate-900/90 border border-slate-800/80 rounded-3xl p-6 space-y-5 shadow-2xl backdrop-blur-xl glass-card-glow">
        <div className="border-b border-slate-800/80 pb-4">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Précision Globale</span>
          <p className="text-2xl font-black text-rose-400 mt-1">
            {summary.accuracyPercentage}% de Bonnes Réponses
          </p>
          <span className="text-xs text-slate-400 font-mono">
            Score : {summary.correctCount} / {summary.totalExercises} exercices réussis
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3 text-xs text-slate-400 pt-1">
          <div className="bg-slate-950 border border-slate-800 p-3.5 rounded-2xl space-y-1">
            <div className="flex items-center justify-center space-x-1">
              <Flame className="w-4 h-4 text-amber-400 fill-amber-400 animate-flame" />
              <span className="font-black text-amber-400 text-base">{summary.streakCount}</span>
            </div>
            <span className="text-[10px] block font-semibold text-slate-400">Série Jours</span>
          </div>

          <div className="bg-slate-950 border border-slate-800 p-3.5 rounded-2xl space-y-1">
            <span className="block font-black text-emerald-400 text-base">{summary.totalExercises}</span>
            <span className="text-[10px] block font-semibold text-slate-400">Exercices Complétés</span>
          </div>

          <div className="bg-slate-950 border border-slate-800 p-3.5 rounded-2xl space-y-1">
            <span className="block font-black text-rose-400 text-base">{summary.level}</span>
            <span className="text-[10px] block font-semibold text-slate-400">Niveau CEFR</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
        <button
          onClick={() => {
            if (onContinueNextSession) {
              onContinueNextSession();
            } else {
              window.location.reload();
            }
          }}
          className="w-full sm:w-auto py-4 px-8 bg-gradient-to-r from-rose-500 via-teal-500 to-emerald-500 hover:from-rose-400 hover:to-emerald-400 text-slate-950 font-black text-sm rounded-2xl shadow-xl transition-all cursor-pointer transform hover:scale-[1.02] flex items-center justify-center space-x-2"
        >
          <span>Lancer la Prochaine Session ➔</span>
          <ArrowRight className="w-4 h-4 text-slate-950" />
        </button>
      </div>
    </div>
  );
};
