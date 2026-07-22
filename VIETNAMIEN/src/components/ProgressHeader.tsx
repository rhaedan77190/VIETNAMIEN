import React, { useState } from 'react';
import type { CEFRLevel } from '../types';
import { BookOpen, Flame, Award, ChevronDown, Trophy } from 'lucide-react';
import { CEFRLevelModal } from './CEFRLevelModal';
import { UserProgressDashboardModal } from './UserProgressDashboardModal';
import { loadUserProgress } from '../engine/progress';

interface ProgressHeaderProps {
  currentLevel: CEFRLevel;
  streakDays: number;
  masteredCount: number;
  totalVocabCount: number;
  onOpenVault: () => void;
  onSelectLevel: (level: CEFRLevel) => void;
}

export const ProgressHeader: React.FC<ProgressHeaderProps> = ({
  currentLevel,
  streakDays,
  masteredCount,
  totalVocabCount,
  onOpenVault,
  onSelectLevel
}) => {
  const [isLevelModalOpen, setIsLevelModalOpen] = useState<boolean>(false);
  const [isDashboardOpen, setIsDashboardOpen] = useState<boolean>(false);
  const userProgress = loadUserProgress();
  const historyCount = userProgress.exerciseHistoryLog?.length || 0;

  return (
    <>
      <header className="w-full bg-emerald-950/80 border-b border-emerald-800/80 backdrop-blur-xl sticky top-0 z-40 px-4 py-3 shadow-xl">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          {/* Logo & Level Badge */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-tr from-emerald-950 to-rose-950 border border-emerald-500/80 rounded-2xl flex items-center justify-center text-rose-300 font-black text-xl shadow-lg ring-1 ring-emerald-500/20">
              🇻🇳
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-sm sm:text-base font-black tracking-tight text-emerald-100 flex items-center space-x-1.5">
                  <span>Vietnamien du Nord</span>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-rose-950/80 border border-rose-800 text-rose-300">
                    Hanoï
                  </span>
                </h1>

                {/* Interactive CEFR Level Badge */}
                <button
                  onClick={() => setIsLevelModalOpen(true)}
                  className="flex items-center space-x-1 text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-900 border border-emerald-600/80 text-emerald-300 hover:bg-emerald-950/90 transition-all cursor-pointer shadow-sm hover:scale-105"
                  title="Changer de niveau CEFR"
                >
                  <Award className="w-3 h-3 text-emerald-400" />
                  <span>{currentLevel} CEFR</span>
                  <ChevronDown className="w-3 h-3 opacity-70" />
                </button>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Hanoi Emerald & Lotus • Suivi Historique Persistant
              </p>
            </div>
          </div>

          {/* Action Widgets */}
          <div className="flex items-center space-x-2">
            {/* History Dashboard Button */}
            <button
              onClick={() => setIsDashboardOpen(true)}
              className="flex items-center space-x-1.5 px-3 py-1.5 bg-emerald-900/80 hover:bg-emerald-800 border border-emerald-600/80 text-emerald-200 rounded-xl text-xs font-extrabold transition-all cursor-pointer shadow-md"
            >
              <Trophy className="w-4 h-4 text-emerald-400" />
              <span className="hidden sm:inline">Mon Historique ({historyCount})</span>
              <span className="sm:hidden font-mono text-[11px]">{historyCount}</span>
            </button>

            {/* Streak Flame Animation */}
            <div
              onClick={() => setIsDashboardOpen(true)}
              className="flex items-center space-x-1.5 px-3 py-1.5 bg-amber-950/80 border border-amber-800/80 rounded-xl text-amber-300 font-black text-xs shadow-md glass-card-glow cursor-pointer hover:border-amber-500"
              title="Votre série de jours consécutifs d'apprentissage !"
            >
              <Flame className="w-4 h-4 text-amber-400 fill-amber-400 animate-flame" />
              <span>{streakDays} Jours</span>
            </div>

            {/* Vocabulary Vault Button */}
            <button
              onClick={onOpenVault}
              className="flex items-center space-x-2 px-3 py-1.5 bg-slate-900/90 border border-rose-800/80 hover:border-rose-400 text-rose-300 rounded-xl text-xs font-extrabold transition-all cursor-pointer shadow-md hover:scale-[1.03] hover:bg-rose-950/40"
            >
              <BookOpen className="w-4 h-4 text-rose-400" />
              <span className="hidden sm:inline">Mon Carnet ({masteredCount})</span>
              <span className="sm:hidden font-mono text-[11px]">{masteredCount}</span>
            </button>
          </div>
        </div>
      </header>

      {/* CEFR Level Selection Modal & Progress Dashboard */}
      <CEFRLevelModal
        isOpen={isLevelModalOpen}
        onClose={() => setIsLevelModalOpen(false)}
        currentLevel={currentLevel}
        onSelectLevel={onSelectLevel}
      />
      <UserProgressDashboardModal
        isOpen={isDashboardOpen}
        onClose={() => setIsDashboardOpen(false)}
      />
    </>
  );
};
