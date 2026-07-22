import { useState } from 'react';
import { loadUserProgress } from '../engine/progress';
import { calculateSRSRetentionRate } from '../engine/srs';
import { getVocabularyMasteryStats } from '../data/curriculum/repository';
import { StreakFlame } from './StreakFlame';
import { VocabularyVaultDrawer } from './VocabularyVaultDrawer';
import { UserProgressDashboardModal } from './UserProgressDashboardModal';
import { BookOpen, Trophy } from 'lucide-react';

interface ProgressHeaderProps {
  level: string;
  streakDays: number;
  currentIndex: number;
  totalExercises: number;
  userProgress?: any;
}

export function ProgressHeader({
  level,
  streakDays,
  currentIndex,
  totalExercises,
  userProgress: userProgressProp
}: ProgressHeaderProps) {
  const [vaultOpen, setVaultOpen] = useState(false);
  const [dashboardOpen, setDashboardOpen] = useState(false);

  const userProgress = userProgressProp || loadUserProgress();
  const retentionRate = calculateSRSRetentionRate(userProgress);
  const { masteredCount, totalCount } = getVocabularyMasteryStats(userProgress);

  const percentage = totalExercises > 0 ? Math.round((currentIndex / totalExercises) * 100) : 0;

  const getLevelColor = (lvl: string) => {
    switch (lvl) {
      case 'C2':
        return 'bg-amber-950/80 text-amber-300 border-amber-600/70 shadow-amber-950/50';
      case 'C1':
        return 'bg-violet-950/80 text-violet-300 border-violet-600/70 shadow-violet-950/50';
      case 'B2':
        return 'bg-emerald-950/80 text-emerald-300 border-emerald-600/70 shadow-emerald-950/50';
      case 'B1':
        return 'bg-teal-950/80 text-teal-300 border-teal-600/70 shadow-teal-950/50';
      default:
        return 'bg-cyan-950/80 text-cyan-300 border-cyan-600/70 shadow-cyan-950/50';
    }
  };

  return (
    <>
      <header
        id="app-header"
        data-testid="app-header"
        className="w-full bg-stone-900/90 border border-amber-500/30 rounded-3xl p-5 shadow-2xl backdrop-blur-xl space-y-4 glass-card-glow-sultan"
      >
        {/* Top Banner Row */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <span className="text-3xl shadow-sm">🇹🇷</span>
            <div>
              <h1 className="text-lg font-black tracking-tight text-amber-200">
                TURC — Apprentissage Bilingue C2
              </h1>
              <p className="text-xs font-medium text-stone-400">
                Sultan Crimson & Iznik Gold • Suivi Historique Persistant
              </p>
            </div>
          </div>

          {/* Level & Streak Badges */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            {/* Dashboard Trigger */}
            <button
              onClick={() => setDashboardOpen(true)}
              className="bg-amber-950/90 hover:bg-amber-900 border border-amber-500/60 text-amber-200 px-3.5 py-1.5 rounded-full flex items-center space-x-1.5 shadow-md transition-all cursor-pointer"
            >
              <Trophy className="w-3.5 h-3.5 text-amber-400" />
              <span>Mon Historique ({userProgress.exerciseHistoryLog?.length || 0})</span>
            </button>

            {/* CEFR Level Badge */}
            <div
              id="level-badge"
              data-testid="level-badge"
              className={`border px-3.5 py-1.5 rounded-full flex items-center space-x-1.5 shadow-md ${getLevelColor(
                level
              )}`}
            >
              <span>Niveau :</span>
              <span className="font-extrabold uppercase">{level}</span>
            </div>

            {/* Streak Badge with Animated Flame */}
            <div
              id="streak-badge"
              data-testid="streak-badge"
              onClick={() => setDashboardOpen(true)}
              className="bg-stone-950 text-amber-400 border border-amber-800/70 px-3.5 py-1.5 rounded-full flex items-center space-x-1 shadow-md cursor-pointer hover:border-amber-500"
            >
              <span>Série :</span>
              <StreakFlame streakDays={streakDays} size="sm" showLabel={false} />
              <span>{streakDays} jours</span>
            </div>

            {/* Carnet de Mémorisation Trigger Button */}
            <button
              id="open-vault-btn"
              data-testid="open-vault-btn"
              onClick={() => setVaultOpen(true)}
              className="bg-rose-950/90 hover:bg-rose-900 border border-rose-700/80 text-rose-200 px-3.5 py-1.5 rounded-full flex items-center space-x-1.5 shadow-md transition-all cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 text-rose-400" />
              <span>Mon Carnet ({masteredCount})</span>
            </button>
          </div>
        </div>

        {/* Visual Progress Indicators Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          {/* SRS Retention Rate */}
          <div
            id="srs-retention-badge"
            data-testid="srs-retention-rate"
            onClick={() => setDashboardOpen(true)}
            className="bg-stone-950/70 border border-stone-800 rounded-2xl p-3 flex items-center space-x-3 shadow-inner cursor-pointer hover:border-amber-500/40"
          >
            <div className="p-2 rounded-xl bg-amber-950/80 border border-amber-800/60 text-amber-300 text-lg">
              🧠
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block">
                Taux de Rétention FSRS-5
              </span>
              <span className="text-sm font-extrabold text-amber-300">
                {retentionRate.toFixed(1)}% Rétention
              </span>
            </div>
          </div>

          {/* Vocabulary Mastery Counter */}
          <div
            id="vocab-mastery-counter"
            data-testid="vocab-mastery-counter"
            onClick={() => setVaultOpen(true)}
            className="bg-stone-950/70 hover:bg-stone-950 border border-stone-800 hover:border-amber-500/40 rounded-2xl p-3 flex items-center space-x-3 shadow-inner cursor-pointer transition-all"
          >
            <div className="p-2 rounded-xl bg-rose-950/80 border border-rose-800/60 text-rose-300 text-lg">
              📚
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block">
                Vocabulaire Maîtrisé
              </span>
              <span className="text-sm font-extrabold text-rose-300">
                {masteredCount.toLocaleString('fr-FR')} / {totalCount.toLocaleString('fr-FR')} Mots
              </span>
            </div>
          </div>
        </div>

        {/* Daily Lesson Step Progress Bar */}
        <div className="space-y-1.5 pt-1">
          <div className="flex justify-between text-xs text-stone-400 font-bold">
            <span id="progress-bar" data-testid="progress-bar">
              Progression de la leçon : {currentIndex} / {totalExercises}
            </span>
            <span className="text-amber-400 font-mono">{percentage}%</span>
          </div>

          <div className="w-full bg-stone-950 rounded-full h-3 overflow-hidden border border-stone-800/80">
            <div
              className="h-full bg-gradient-to-r from-amber-500 via-rose-500 to-amber-400 transition-all duration-300 rounded-full shadow-md"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>
      </header>

      {/* Drawers & Modals */}
      <VocabularyVaultDrawer isOpen={vaultOpen} onClose={() => setVaultOpen(false)} />
      <UserProgressDashboardModal isOpen={dashboardOpen} onClose={() => setDashboardOpen(false)} />
    </>
  );
}
