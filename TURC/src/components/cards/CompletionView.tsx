import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { SessionCompletionSummary } from '../../engine/types';
import { ACTIVE_SESSION_STORAGE_KEY } from '../../engine/progress';
import { StreakFlame } from '../StreakFlame';
import { LevelUpModal } from '../LevelUpModal';

interface CompletionViewProps {
  summary: SessionCompletionSummary;
}

export function CompletionView({ summary }: CompletionViewProps) {
  const [showLevelUpModal, setShowLevelUpModal] = useState<boolean>(!!summary.nextLevelUnlocked);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        confetti({
          particleCount: summary.accuracyPercentage >= 90 ? 100 : 60,
          spread: 70,
          origin: { y: 0.6 }
        });

        if (summary.accuracyPercentage === 100) {
          setTimeout(() => {
            try {
              confetti({ particleCount: 40, angle: 60, spread: 55, origin: { x: 0 } });
              confetti({ particleCount: 40, angle: 120, spread: 55, origin: { x: 1 } });
            } catch {}
          }, 300);
        }
      } catch {}
    }
  }, [summary]);

  const getPerformanceBadge = (acc: number) => {
    if (acc === 100) return { label: 'Parfait ! 🌟', class: 'text-amber-400 bg-amber-950/80 border-amber-700' };
    if (acc >= 80) return { label: 'Félicitations ! 🎉', class: 'text-emerald-400 bg-emerald-950/80 border-emerald-700' };
    return { label: 'Super Effort ! 💪', class: 'text-cyan-400 bg-cyan-950/80 border-cyan-700' };
  };

  const perf = getPerformanceBadge(summary.accuracyPercentage);

  return (
    <div
      id="completion-view"
      data-testid="completion-view"
      className="w-full text-center space-y-6 py-6 animate-fade-in"
    >
      <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-tr from-cyan-950 to-teal-950 text-cyan-300 border border-cyan-700 text-4xl shadow-2xl animate-bounce">
        🏆
      </div>

      <div className="space-y-2">
        <span className={`text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full border ${perf.class}`}>
          {perf.label}
        </span>
        <h2 className="text-2xl font-extrabold text-slate-100">Session Quotidienne Terminée !</h2>
        <p className="text-xs text-slate-400 max-w-md mx-auto">
          Vos révisions du jour sont enregistrées dans le moteur de répétition espacée (SRS).
        </p>
      </div>

      <div className="bg-slate-950/90 border border-slate-800 rounded-3xl p-5 max-w-md mx-auto space-y-4 shadow-2xl">
        <div className="border-b border-slate-800/80 pb-3">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Précision Globale</span>
          <p id="completion-stats" data-testid="completion-stats" className="text-xl font-black text-cyan-300">
            Précision : {summary.accuracyPercentage}% | Score : {summary.correctCount}/{summary.totalExercises}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 text-xs text-slate-400 pt-1">
          <div className="bg-slate-900 border border-slate-800 p-2.5 rounded-xl">
            <div className="flex items-center justify-center space-x-1">
              <StreakFlame streakDays={summary.streakDays || summary.streakCount || 1} size="sm" showLabel={false} />
              <span className="font-extrabold text-amber-400 text-sm">{summary.streakDays || summary.streakCount || 1}</span>
            </div>
            <span className="text-[10px] block mt-0.5">Série Jours</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-2.5 rounded-xl">
            <span className="block font-black text-emerald-400 text-sm">{summary.totalExercises}</span>
            <span className="text-[10px] block mt-0.5">Exercices</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-2.5 rounded-xl">
            <span className="block font-black text-cyan-400 text-sm">{summary.level}</span>
            <span className="text-[10px] block mt-0.5">Niveau CEFR</span>
          </div>
        </div>
      </div>

      {summary.nextLevelUnlocked && (
        <div className="bg-gradient-to-r from-amber-950/60 to-orange-950/60 border border-amber-600/70 p-4 rounded-2xl text-amber-200 text-xs font-bold max-w-md mx-auto flex items-center justify-between shadow-lg">
          <div className="text-left">
            <span className="block font-black text-sm">🚀 Milestone Débloqué !</span>
            <span>Vous avez franchi le niveau {summary.nextLevelUnlocked}</span>
          </div>
          <button
            onClick={() => setShowLevelUpModal(true)}
            className="px-3 py-1.5 bg-amber-500 text-slate-950 font-black rounded-lg text-xs hover:bg-amber-400 transition-all cursor-pointer"
          >
            Voir →
          </button>
        </div>
      )}

      <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
        <button
          id="start-new-session-btn"
          data-testid="start-new-session-btn"
          onClick={() => {
            localStorage.removeItem(ACTIVE_SESSION_STORAGE_KEY);
            window.location.reload();
          }}
          className="py-3.5 px-6 bg-gradient-to-r from-rose-900 to-amber-600 hover:from-rose-800 hover:to-amber-500 text-amber-100 text-xs font-black rounded-xl border border-amber-400/40 transition-all cursor-pointer shadow-lg transform hover:scale-[1.02]"
        >
          ⚡ Démarrer une Nouvelle Session Immédiate
        </button>
        <button
          onClick={() => window.location.reload()}
          className="py-3.5 px-6 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl border border-slate-700 transition-all cursor-pointer shadow-md"
        >
          Recharger la Session Actuelle
        </button>
      </div>

      {showLevelUpModal && summary.nextLevelUnlocked && (
        <LevelUpModal
          newLevel={summary.nextLevelUnlocked}
          onClose={() => setShowLevelUpModal(false)}
        />
      )}
    </div>
  );
}
