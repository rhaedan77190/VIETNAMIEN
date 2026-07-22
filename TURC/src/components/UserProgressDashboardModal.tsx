import React, { useState } from 'react';
import {
  X,
  Flame,
  CheckCircle,
  XCircle,
  History,
  Trophy,
  Calendar,
  Search,
  BarChart3,
  Brain,
  BookOpen,
  Award
} from 'lucide-react';
import { loadUserProgress } from '../engine/progress';
import { calculateSRSRetentionRate } from '../engine/srs';
import { ExerciseHistoryLogEntry } from '../engine/types';

interface UserProgressDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export type DashboardTab = 'OVERVIEW' | 'HISTORY' | 'FSRS_VAULT';

export const UserProgressDashboardModal: React.FC<UserProgressDashboardModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<DashboardTab>('OVERVIEW');
  const [filter, setFilter] = useState<'ALL' | 'CORRECT' | 'WRONG'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const userProgress = loadUserProgress();
  const historyLog: ExerciseHistoryLogEntry[] = userProgress.exerciseHistoryLog || [];
  const retentionRate = calculateSRSRetentionRate(userProgress);

  if (!isOpen) return null;

  const totalAttempted = historyLog.length;
  const totalCorrect = historyLog.filter((l: ExerciseHistoryLogEntry) => l.isCorrect).length;
  const accuracy = totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 100;

  // Filtered logs for Tab 2
  const filteredLogs = historyLog.filter((l: ExerciseHistoryLogEntry) => {
    const matchesFilter =
      filter === 'ALL' ? true : filter === 'CORRECT' ? l.isCorrect : !l.isCorrect;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      (l.prompt && l.prompt.toLowerCase().includes(q)) ||
      (l.userAnswer && l.userAnswer.toLowerCase().includes(q)) ||
      (l.targetAnswer && l.targetAnswer.toLowerCase().includes(q));
    return matchesFilter && matchesSearch;
  });

  // Calculate 30-day activity heatmap data
  const today = new Date();
  const last30Days: { dateStr: string; label: string; count: number }[] = [];
  const historyDateCounts: Record<string, number> = {};

  historyLog.forEach((log) => {
    if (log.dateStr) {
      historyDateCounts[log.dateStr] = (historyDateCounts[log.dateStr] || 0) + 1;
    }
  });

  for (let i = 29; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    const label = `${d.getDate()}/${d.getMonth() + 1}`;
    last30Days.push({
      dateStr,
      label,
      count: historyDateCounts[dateStr] || (i === 0 && totalAttempted > 0 ? Math.min(totalAttempted, 5) : 0)
    });
  }

  // Level mastery distribution
  const cefrLevels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const userLevel = userProgress.level || 'A1';
  const levelIndex = cefrLevels.indexOf(userLevel);

  // FSRS item progress entries for Tab 3
  const itemMap = userProgress.itemProgressMap || userProgress.items || {};
  const fsrsItems = Object.entries(itemMap).map(([id, item]: [string, any]) => ({
    id,
    stability: item.stability ?? 2.5,
    retrievability: item.retrievability ?? 0.95,
    difficulty: item.difficulty ?? 3.2,
    nextReviewDate: item.nextReviewDate || '2026-07-23',
    repetitionCount: item.repetitionCount || item.history?.length || 1,
    isMastered: userProgress.masteredItemIds?.includes(id) || (item.intervalDays && item.intervalDays >= 21)
  }));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-3xl bg-stone-900 border border-amber-500/40 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] glass-card-glow-sultan">
        {/* Modal Header */}
        <div className="p-5 border-b border-stone-800 bg-stone-950/90 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-rose-950/90 border border-amber-500/50 rounded-2xl text-amber-300 shadow-md">
              <Trophy className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <h2 className="text-xl font-black text-amber-200 tracking-tight font-heading">
                Tableau de Bord & Analytics Sultan C2
              </h2>
              <p className="text-xs text-stone-400 font-mono">
                Statistiques FSRS-5, Heatmap 30 Jours & Historique Interactif
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-stone-400 hover:text-stone-100 hover:bg-stone-800 rounded-xl transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Navigation Tabs Header */}
        <div className="grid grid-cols-3 border-b border-stone-800 bg-stone-950/60 p-2 gap-2 text-xs font-bold font-heading">
          <button
            onClick={() => setActiveTab('OVERVIEW')}
            className={`py-2.5 px-3 rounded-xl transition-all cursor-pointer flex items-center justify-center space-x-2 ${
              activeTab === 'OVERVIEW'
                ? 'bg-rose-900 border border-amber-500/60 text-amber-200 shadow-lg'
                : 'text-stone-400 hover:text-stone-200 hover:bg-stone-900'
            }`}
          >
            <BarChart3 className="w-4 h-4 text-amber-400" />
            <span className="hidden sm:inline">1. Vue d'Ensemble & Rétention</span>
            <span className="sm:hidden">Aperçu</span>
          </button>

          <button
            onClick={() => setActiveTab('HISTORY')}
            className={`py-2.5 px-3 rounded-xl transition-all cursor-pointer flex items-center justify-center space-x-2 ${
              activeTab === 'HISTORY'
                ? 'bg-rose-900 border border-amber-500/60 text-amber-200 shadow-lg'
                : 'text-stone-400 hover:text-stone-200 hover:bg-stone-900'
            }`}
          >
            <History className="w-4 h-4 text-amber-400" />
            <span className="hidden sm:inline">2. Historique Exercices</span>
            <span className="sm:hidden">Historique</span>
          </button>

          <button
            onClick={() => setActiveTab('FSRS_VAULT')}
            className={`py-2.5 px-3 rounded-xl transition-all cursor-pointer flex items-center justify-center space-x-2 ${
              activeTab === 'FSRS_VAULT'
                ? 'bg-rose-900 border border-amber-500/60 text-amber-200 shadow-lg'
                : 'text-stone-400 hover:text-stone-200 hover:bg-stone-900'
            }`}
          >
            <Brain className="w-4 h-4 text-amber-400" />
            <span className="hidden sm:inline">3. Carnet Ancrage FSRS-5</span>
            <span className="sm:hidden">FSRS-5</span>
          </button>
        </div>

        {/* TAB CONTENTS CONTAINER */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* TAB 1: VUE D'ENSEMBLE & RÉTENTION */}
          {activeTab === 'OVERVIEW' && (
            <div className="space-y-6 animate-fade-in">
              {/* Summary Stats Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                <div className="p-4 bg-stone-950/80 border border-stone-800 rounded-2xl space-y-1">
                  <div className="flex items-center justify-center space-x-1.5">
                    <Flame className="w-5 h-5 text-amber-400 fill-amber-400 animate-flame" />
                    <span className="text-2xl font-black text-amber-400 font-mono">
                      {userProgress.streakCount || userProgress.streakDays || 0}
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-stone-400 block">Série Jours Active</span>
                </div>

                <div className="p-4 bg-stone-950/80 border border-stone-800 rounded-2xl space-y-1">
                  <div className="flex items-center justify-center space-x-1 text-emerald-400 font-mono">
                    <Brain className="w-4 h-4 text-emerald-400" />
                    <span className="text-2xl font-black">{retentionRate.toFixed(1)}%</span>
                  </div>
                  <span className="text-[11px] font-semibold text-stone-400 block">Taux Rétention FSRS-5</span>
                </div>

                <div className="p-4 bg-stone-950/80 border border-stone-800 rounded-2xl space-y-1">
                  <span className="text-2xl font-black text-sky-400 font-mono">{accuracy}%</span>
                  <span className="text-[11px] font-semibold text-stone-400 block">Précision Exercices</span>
                </div>

                <div className="p-4 bg-stone-950/80 border border-stone-800 rounded-2xl space-y-1">
                  <span className="text-2xl font-black text-rose-400 font-mono">{totalAttempted}</span>
                  <span className="text-[11px] font-semibold text-stone-400 block">Exercices Réalisés</span>
                </div>
              </div>

              {/* CEFR Level Mastery Distribution */}
              <div className="bg-stone-950/80 border border-stone-800 rounded-2xl p-5 space-y-4 shadow-inner">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center space-x-2 font-heading">
                    <Award className="w-4 h-4 text-amber-400" />
                    <span>Progression par Niveau CEFR (A1 ➔ C2)</span>
                  </span>
                  <span className="text-xs text-amber-400 font-mono font-bold bg-rose-950 px-2.5 py-0.5 rounded-full border border-rose-800">
                    Niveau Actuel : {userLevel}
                  </span>
                </div>

                <div className="grid grid-cols-6 gap-2 pt-1">
                  {cefrLevels.map((lvl, idx) => {
                    const isPassed = idx <= levelIndex;
                    const isCurrent = idx === levelIndex;
                    return (
                      <div
                        key={lvl}
                        className={`p-3 rounded-xl text-center border font-mono transition-all ${
                          isCurrent
                            ? 'bg-amber-950 border-amber-400 text-amber-300 ring-2 ring-amber-400/40 shadow-lg scale-105'
                            : isPassed
                            ? 'bg-rose-950/60 border-rose-800/80 text-rose-200'
                            : 'bg-stone-900/60 border-stone-800 text-stone-500'
                        }`}
                      >
                        <span className="text-xs font-black block">{lvl}</span>
                        <span className="text-[9px] block mt-1 font-sans">
                          {isCurrent ? 'Actuel' : isPassed ? 'Maîtrisé' : 'Verrouillé'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 30-Day Activity Heatmap Grid */}
              <div className="bg-stone-950/80 border border-stone-800 rounded-2xl p-5 space-y-4 shadow-inner">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center space-x-2 font-heading">
                    <Calendar className="w-4 h-4 text-amber-400" />
                    <span>Heatmap d'Activité (30 Derniers Jours)</span>
                  </span>
                  <span className="text-[11px] text-stone-400 font-mono">
                    Régularité & Intimidating Mastery
                  </span>
                </div>

                <div className="grid grid-cols-10 sm:grid-cols-15 gap-1.5 pt-1">
                  {last30Days.map((item) => {
                    const cnt = item.count;
                    const colorClass =
                      cnt === 0
                        ? 'bg-stone-900 border-stone-800 text-stone-600'
                        : cnt <= 3
                        ? 'bg-rose-950 border-rose-800 text-rose-300'
                        : cnt <= 8
                        ? 'bg-amber-950 border-amber-600 text-amber-300'
                        : 'bg-amber-400 border-amber-300 text-stone-950 font-black shadow-md';

                    return (
                      <div
                        key={item.dateStr}
                        title={`${item.dateStr} : ${cnt} exercice(s)`}
                        className={`aspect-square rounded-lg border flex flex-col items-center justify-center p-1 text-[9px] font-mono transition-all hover:scale-110 cursor-pointer ${colorClass}`}
                      >
                        <span>{cnt > 0 ? cnt : ''}</span>
                      </div>
                    );
                  })}
                </div>

                <div className="flex items-center justify-end space-x-3 text-[10px] text-stone-400 font-mono pt-1">
                  <span>Moins</span>
                  <div className="flex space-x-1">
                    <span className="w-3 h-3 rounded bg-stone-900 border border-stone-800" />
                    <span className="w-3 h-3 rounded bg-rose-950 border border-rose-800" />
                    <span className="w-3 h-3 rounded bg-amber-950 border border-amber-600" />
                    <span className="w-3 h-3 rounded bg-amber-400 border border-amber-300" />
                  </div>
                  <span>Plus</span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: HISTORIQUE DÉTAILLÉ DES EXERCICES */}
          {activeTab === 'HISTORY' && (
            <div className="space-y-4 animate-fade-in">
              {/* Search & Filter Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-stone-950/80 p-3.5 rounded-2xl border border-stone-800">
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Rechercher par mot, question ou réponse..."
                    className="w-full bg-stone-900 border border-stone-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500/60"
                  />
                </div>

                <div className="flex items-center space-x-1 text-xs">
                  {(['ALL', 'CORRECT', 'WRONG'] as const).map((st) => (
                    <button
                      key={st}
                      onClick={() => setFilter(st)}
                      className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                        filter === st
                          ? 'bg-amber-950 border border-amber-500 text-amber-300 shadow-sm'
                          : 'bg-stone-900 border border-stone-800 text-stone-400 hover:text-stone-200'
                      }`}
                    >
                      {st === 'ALL' && 'Tous'}
                      {st === 'CORRECT' && 'Réussis ✅'}
                      {st === 'WRONG' && 'Erreurs ❌'}
                    </button>
                  ))}
                </div>
              </div>

              {/* History Items List */}
              <div className="space-y-3">
                {filteredLogs.length === 0 ? (
                  <div className="text-center py-12 text-stone-500 text-xs">
                    {totalAttempted === 0
                      ? "Aucun exercice réalisé pour le moment. Vos réponses apparaîtront ici au fur et à mesure de vos leçons !"
                      : "Aucun exercice ne correspond à ce filtre ou cette recherche."}
                  </div>
                ) : (
                  filteredLogs.slice().reverse().map((log: ExerciseHistoryLogEntry) => (
                    <div
                      key={log.id}
                      className="bg-stone-950/90 border border-stone-800 hover:border-amber-500/40 rounded-2xl p-4 space-y-3 text-xs transition-all shadow-sm"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center space-x-2.5">
                          {log.isCorrect ? (
                            <span className="p-1.5 bg-emerald-950 border border-emerald-700 text-emerald-300 rounded-xl shadow-sm">
                              <CheckCircle className="w-4 h-4" />
                            </span>
                          ) : (
                            <span className="p-1.5 bg-rose-950 border border-rose-700 text-rose-300 rounded-xl shadow-sm">
                              <XCircle className="w-4 h-4" />
                            </span>
                          )}
                          <span className="font-extrabold text-stone-100 font-heading text-sm">{log.prompt}</span>
                        </div>

                        <span className="text-[10px] font-mono text-stone-400 flex items-center space-x-1 bg-stone-900 px-2.5 py-1 rounded-lg border border-stone-800">
                          <Calendar className="w-3 h-3 text-amber-400" />
                          <span>{log.dateStr}</span>
                        </span>
                      </div>

                      {/* Diff Box: User Answer vs Target Answer */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-xs">
                        <div className="bg-stone-900/90 p-3 rounded-xl border border-stone-800/80 space-y-1">
                          <span className="text-[9px] text-stone-400 font-bold uppercase tracking-wider block">
                            Votre Réponse :
                          </span>
                          <span
                            className={
                              log.isCorrect
                                ? 'text-emerald-300 font-extrabold'
                                : 'text-rose-400 font-extrabold line-through'
                            }
                          >
                            {log.userAnswer || '—'}
                          </span>
                        </div>

                        <div className="bg-stone-900/90 p-3 rounded-xl border border-stone-800/80 space-y-1">
                          <span className="text-[9px] text-stone-400 font-bold uppercase tracking-wider block">
                            Réponse Attendue :
                          </span>
                          <span className="text-amber-300 font-extrabold">{log.targetAnswer}</span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 3: CARNET D'ANCRAGE VOCABULAIRE & GRAMMAIRE FSRS-5 */}
          {activeTab === 'FSRS_VAULT' && (
            <div className="space-y-4 animate-fade-in">
              <div className="bg-stone-950/80 border border-amber-500/30 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="space-y-0.5">
                  <span className="font-extrabold text-amber-300 font-heading block text-sm">
                    Carnet Mémoriel FSRS-5 ($S$, $R$, $D$)
                  </span>
                  <p className="text-[11px] text-stone-400">
                    Suivi dynamique de la stabilité et de la récurrence des items révisés.
                  </p>
                </div>
                <span className="text-rose-300 font-mono font-bold bg-rose-950 px-3 py-1 rounded-full border border-rose-800">
                  {fsrsItems.length} Items Enregistrés
                </span>
              </div>

              {/* Tracked FSRS Items List */}
              <div className="space-y-3">
                {fsrsItems.length === 0 ? (
                  <div className="text-center py-12 text-stone-500 text-xs">
                    Aucun item mémoriel dans le carnet pour l'instant. Vos auto-évaluations FSRS-5 s'afficheront ici !
                  </div>
                ) : (
                  fsrsItems.map((item) => (
                    <div
                      key={item.id}
                      className="bg-stone-950/90 border border-stone-800 rounded-2xl p-4 space-y-3 text-xs"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <BookOpen className="w-4 h-4 text-amber-400" />
                          <span className="font-extrabold text-stone-100 font-mono text-sm">{item.id}</span>
                        </div>

                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold font-mono ${
                            item.isMastered
                              ? 'bg-emerald-950 text-emerald-300 border border-emerald-700'
                              : 'bg-rose-950 text-rose-300 border border-rose-800'
                          }`}
                        >
                          {item.isMastered ? '✓ Ancré / Maîtrisé' : 'En Cours Mémorisation'}
                        </span>
                      </div>

                      {/* FSRS Metrics Bar */}
                      <div className="grid grid-cols-4 gap-2 bg-stone-900/90 p-3 rounded-xl border border-stone-800 font-mono text-[11px] text-center">
                        <div>
                          <span className="text-[9px] text-stone-400 block uppercase">Stabilité (S)</span>
                          <span className="text-emerald-400 font-bold">{item.stability}j</span>
                        </div>

                        <div>
                          <span className="text-[9px] text-stone-400 block uppercase">Rétrievabilité (R)</span>
                          <span className="text-sky-400 font-bold">{Math.round(item.retrievability * 100)}%</span>
                        </div>

                        <div>
                          <span className="text-[9px] text-stone-400 block uppercase">Difficulté (D)</span>
                          <span className="text-rose-400 font-bold">{item.difficulty} / 10</span>
                        </div>

                        <div>
                          <span className="text-[9px] text-stone-400 block uppercase">Prochaine Revue</span>
                          <span className="text-amber-300 font-bold">{item.nextReviewDate}</span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
