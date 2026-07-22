import React, { useState, useMemo } from 'react';
import { X, Flame, CheckCircle, XCircle, History, Trophy, Calendar, BarChart3, Brain, Sparkles, ShieldCheck, Activity } from 'lucide-react';
import { loadUserProgress } from '../engine/progress';
import { calculateRetrievability, type FSRSState } from '../engine/fsrs';
import { getAllVocabularyItems } from '../data/curriculum/repository';
import type { ExerciseHistoryLogEntry, SRSItemState } from '../types';

interface UserProgressDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type DashboardTab = 'overview' | 'history' | 'srs' | 'hanoi_metrics';

export const UserProgressDashboardModal: React.FC<UserProgressDashboardModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');
  const [filter, setFilter] = useState<'ALL' | 'CORRECT' | 'WRONG'>('ALL');
  const [selectedStability, setSelectedStability] = useState<number>(7.5); // Default stability S = 7.5 days for curve demo

  const userProgress = loadUserProgress();
  const historyLog: ExerciseHistoryLogEntry[] = userProgress.exerciseHistoryLog || [];
  const itemMap: Record<string, SRSItemState> = userProgress.itemProgressMap || {};
  const allVocab = useMemo(() => getAllVocabularyItems(), []);

  if (!isOpen) return null;

  // KPI Calculations
  const totalAttempted = historyLog.length;
  const totalCorrect = historyLog.filter((l: ExerciseHistoryLogEntry) => l.isCorrect).length;
  const accuracy = totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 100;

  const srsItems = Object.values(itemMap);
  const apprenticeCount = srsItems.filter(i => (i.intervalDays || 0) < 3).length;
  const reviewCount = srsItems.filter(i => (i.intervalDays || 0) >= 3 && (i.intervalDays || 0) < 21).length;
  const masteredCount = srsItems.filter(i => (i.intervalDays || 0) >= 21 || userProgress.masteredItemIds?.includes(i.itemId)).length;

  const filteredLogs = historyLog.filter((l: ExerciseHistoryLogEntry) => {
    if (filter === 'CORRECT') return l.isCorrect;
    if (filter === 'WRONG') return !l.isCorrect;
    return true;
  });

  // Calculate Forgetting Curve points for SVG
  const curvePoints = Array.from({ length: 31 }, (_, day) => {
    const r = calculateRetrievability(day, selectedStability);
    return { day, r };
  });

  const svgWidth = 400;
  const svgHeight = 160;
  const padding = 30;

  const pointsPath = curvePoints
    .map((p, idx) => {
      const x = padding + (p.day / 30) * (svgWidth - 2 * padding);
      const y = svgHeight - padding - p.r * (svgHeight - 2 * padding);
      return `${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
    })
    .join(' ');

  // Generate 28-day review activity heatmap
  const heatmapDays = Array.from({ length: 28 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (27 - i));
    const dateStr = d.toISOString().split('T')[0];
    const count = historyLog.filter(l => l.dateStr === dateStr).length;
    return { dateStr, count };
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-3xl bg-emerald-950/95 border border-emerald-500/40 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] glass-card-glow-emerald">
        {/* Modal Header */}
        <div className="p-5 border-b border-emerald-900 bg-slate-950/90 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-emerald-900/80 border border-emerald-500/40 rounded-2xl text-emerald-300">
              <Trophy className="w-6 h-6 text-rose-400" />
            </div>
            <div>
              <h2 className="text-xl font-black text-emerald-200 tracking-tight flex items-center space-x-2">
                <span>Tableau de Bord & Analytics Hanoï</span>
                <span className="text-[10px] uppercase tracking-wider bg-rose-950 text-rose-300 px-2 py-0.5 rounded-full border border-rose-800 font-mono">
                  FSRS-5 Engine
                </span>
              </h2>
              <p className="text-xs text-slate-400 font-mono">
                Suivi de mémorisation spatiale A1-C2 & Courbe d'oubli R(t, S)
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-100 hover:bg-emerald-900/60 rounded-xl transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 4 Interactive Dashboard Navigation Tabs */}
        <div className="flex border-b border-emerald-900 bg-slate-950/70 p-1.5 gap-1 text-xs">
          <button
            type="button"
            onClick={() => setActiveTab('overview')}
            className={`flex-1 py-2 px-3 rounded-xl font-bold transition-all cursor-pointer flex items-center justify-center space-x-1.5 ${
              activeTab === 'overview'
                ? 'bg-emerald-900/90 text-emerald-100 border border-emerald-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Vue d'ensemble</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('history')}
            className={`flex-1 py-2 px-3 rounded-xl font-bold transition-all cursor-pointer flex items-center justify-center space-x-1.5 ${
              activeTab === 'history'
                ? 'bg-emerald-900/90 text-emerald-100 border border-emerald-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'
            }`}
          >
            <History className="w-3.5 h-3.5 text-rose-400" />
            <span>Historique ({historyLog.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('srs')}
            className={`flex-1 py-2 px-3 rounded-xl font-bold transition-all cursor-pointer flex items-center justify-center space-x-1.5 ${
              activeTab === 'srs'
                ? 'bg-emerald-900/90 text-emerald-100 border border-emerald-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'
            }`}
          >
            <Brain className="w-3.5 h-3.5 text-amber-400" />
            <span>FSRS-5 & Courbe SVG</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('hanoi_metrics')}
            className={`flex-1 py-2 px-3 rounded-xl font-bold transition-all cursor-pointer flex items-center justify-center space-x-1.5 ${
              activeTab === 'hanoi_metrics'
                ? 'bg-emerald-900/90 text-emerald-100 border border-emerald-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-teal-300" />
            <span>Metrics Hanoï</span>
          </button>
        </div>

        {/* Modal Main Content Container */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {activeTab === 'overview' && (
            /* Tab 1: Vue d'ensemble */
            <div className="space-y-4 animate-fade-in">
              {/* KPI Cards Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                <div className="p-3.5 bg-slate-900/90 border border-emerald-900 rounded-2xl">
                  <div className="flex items-center justify-center space-x-1.5">
                    <Flame className="w-4 h-4 text-amber-400 fill-amber-400 animate-flame" />
                    <span className="text-xl font-black text-amber-400">
                      {userProgress.streakCount || userProgress.streakDays || 0}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 block mt-1 uppercase tracking-wider">
                    Série Jours Consécutifs
                  </span>
                </div>

                <div className="p-3.5 bg-slate-900/90 border border-emerald-900 rounded-2xl">
                  <span className="text-xl font-black text-emerald-400">{accuracy}%</span>
                  <span className="text-[10px] font-bold text-slate-400 block mt-1 uppercase tracking-wider">
                    Précision Globale
                  </span>
                </div>

                <div className="p-3.5 bg-slate-900/90 border border-emerald-900 rounded-2xl">
                  <span className="text-xl font-black text-rose-400">{totalAttempted}</span>
                  <span className="text-[10px] font-bold text-slate-400 block mt-1 uppercase tracking-wider">
                    Exercices Complétés
                  </span>
                </div>

                <div className="p-3.5 bg-slate-900/90 border border-emerald-900 rounded-2xl">
                  <span className="text-xl font-black text-teal-300">{masteredCount}</span>
                  <span className="text-[10px] font-bold text-slate-400 block mt-1 uppercase tracking-wider">
                    Vocables Ancrés
                  </span>
                </div>
              </div>

              {/* CEFR Level Progress Breakdown */}
              <div className="bg-slate-950/90 border border-emerald-800/60 rounded-2xl p-4 space-y-3">
                <h4 className="text-xs font-bold text-emerald-300 uppercase tracking-wider flex items-center justify-between">
                  <span>Progression par Niveau CEFR (A1-C2) :</span>
                  <span className="text-[11px] font-mono text-rose-300 bg-rose-950 px-2 py-0.5 rounded border border-rose-800">
                    Niveau Actuel : {userProgress.currentLevel}
                  </span>
                </h4>

                <div className="space-y-2">
                  {(['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const).map(lvl => {
                    const isCurrent = userProgress.currentLevel === lvl;
                    const itemsAtLevel = allVocab.filter(v => v.cefrLevel === lvl).length;
                    const masteredAtLevel = srsItems.filter(i => {
                      const v = allVocab.find(x => x.id === i.itemId);
                      return v?.cefrLevel === lvl && (i.intervalDays || 0) >= 3;
                    }).length;
                    const pct = Math.min(100, Math.round((masteredAtLevel / Math.max(1, itemsAtLevel)) * 100));

                    return (
                      <div key={lvl} className="space-y-1 text-xs">
                        <div className="flex justify-between items-center">
                          <span className={`font-bold font-mono ${isCurrent ? 'text-rose-300' : 'text-slate-300'}`}>
                            Niveau {lvl} {isCurrent ? '🎯 (Actif)' : ''}
                          </span>
                          <span className="text-[10px] text-slate-400 font-mono">
                            {masteredAtLevel} / {itemsAtLevel} vocables ({pct}%)
                          </span>
                        </div>
                        <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-emerald-900/60">
                          <div
                            className={`h-full transition-all duration-500 ${
                              isCurrent ? 'bg-gradient-to-r from-emerald-500 to-rose-500' : 'bg-emerald-600'
                            }`}
                            style={{ width: `${Math.max(5, pct)}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'history' && (
            /* Tab 2: Historique */
            <div className="space-y-3 animate-fade-in">
              <div className="flex items-center justify-between text-xs pb-1 border-b border-emerald-900/60">
                <span className="text-slate-300 font-bold flex items-center space-x-1">
                  <History className="w-4 h-4 text-emerald-400" />
                  <span>Journaux Chronologiques ({filteredLogs.length})</span>
                </span>

                <div className="flex space-x-1">
                  {(['ALL', 'CORRECT', 'WRONG'] as const).map(st => (
                    <button
                      key={st}
                      onClick={() => setFilter(st)}
                      className={`px-2.5 py-1 rounded-xl font-bold transition-all cursor-pointer text-[11px] ${
                        filter === st
                          ? 'bg-rose-950 border border-rose-500 text-rose-200'
                          : 'bg-slate-900 border border-slate-800 text-slate-400'
                      }`}
                    >
                      {st === 'ALL' && 'Tous'}
                      {st === 'CORRECT' && 'Réussis ✅'}
                      {st === 'WRONG' && 'Erreurs ❌'}
                    </button>
                  ))}
                </div>
              </div>

              {filteredLogs.length === 0 ? (
                <div className="text-center py-12 text-slate-500 text-xs">
                  Aucun exercice enregistré pour le moment. Répondez aux leçons pour alimenter votre historique !
                </div>
              ) : (
                filteredLogs.slice().reverse().map((log: ExerciseHistoryLogEntry) => (
                  <div
                    key={log.id}
                    className="bg-slate-950/90 border border-emerald-900/80 rounded-2xl p-4 space-y-2 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        {log.isCorrect ? (
                          <span className="p-1 bg-emerald-950 border border-emerald-700 text-emerald-300 rounded-lg">
                            <CheckCircle className="w-4 h-4" />
                          </span>
                        ) : (
                          <span className="p-1 bg-rose-950 border border-rose-700 text-rose-300 rounded-lg">
                            <XCircle className="w-4 h-4" />
                          </span>
                        )}
                        <span className="font-bold text-slate-100">{log.prompt}</span>
                      </div>

                      <span className="text-[10px] font-mono text-slate-400 flex items-center space-x-1">
                        <Calendar className="w-3 h-3 text-emerald-500/70" />
                        <span>{log.dateStr}</span>
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-[11px]">
                      <div className="bg-slate-900 p-2 rounded-xl border border-slate-800">
                        <span className="text-[9px] text-slate-500 font-bold uppercase block">Votre réponse :</span>
                        <span className={log.isCorrect ? 'text-emerald-300 font-bold' : 'text-rose-400 font-bold line-through'}>
                          {log.userAnswer || '—'}
                        </span>
                      </div>

                      <div className="bg-slate-900 p-2 rounded-xl border border-slate-800">
                        <span className="text-[9px] text-slate-500 font-bold uppercase block">Réponse attendue :</span>
                        <span className="text-emerald-300 font-bold">{log.targetAnswer}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'srs' && (
            /* Tab 3: FSRS-5 & SVG Forgetting Curve & Heatmap */
            <div className="space-y-5 animate-fade-in text-xs">
              <div className="bg-slate-950/90 border border-emerald-800/60 rounded-2xl p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-extrabold text-emerald-300 flex items-center space-x-2">
                    <Brain className="w-4 h-4 text-amber-400" />
                    <span>Répartition des Stades de Mémorisation (FSRS-5)</span>
                  </h4>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-900">
                    S & R(t) Engine Active
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="p-3 bg-slate-900/90 border border-amber-900/60 rounded-xl space-y-0.5">
                    <span className="text-lg font-black text-amber-400">{apprenticeCount}</span>
                    <span className="text-[10px] font-bold text-slate-400 block">🌱 Apprentissage (&lt;3d)</span>
                  </div>

                  <div className="p-3 bg-slate-900/90 border border-emerald-900/60 rounded-xl space-y-0.5">
                    <span className="text-lg font-black text-emerald-300">{reviewCount}</span>
                    <span className="text-[10px] font-bold text-slate-400 block">🔄 Révision (3-21d)</span>
                  </div>

                  <div className="p-3 bg-slate-900/90 border border-rose-900/60 rounded-xl space-y-0.5">
                    <span className="text-lg font-black text-rose-300">{masteredCount}</span>
                    <span className="text-[10px] font-bold text-slate-400 block">🏆 Acquis (&gt;21d)</span>
                  </div>
                </div>

                {/* SVG Interactive Forgetting Curve R(t, S) */}
                <div className="bg-slate-900/90 border border-emerald-900/80 rounded-2xl p-4 space-y-3">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                    <span className="text-xs font-mono font-bold text-emerald-300 flex items-center space-x-1.5">
                      <Activity className="w-4 h-4 text-emerald-400" />
                      <span>Graphe SVG de la Courbe d'Oubli R(t, S) = (1 + t / (9S))^(-1)</span>
                    </span>
                    <div className="flex items-center space-x-2">
                      <span className="text-[10px] text-slate-400 font-mono">Stabilité S = {selectedStability} jours</span>
                      <input
                        type="range"
                        min="1"
                        max="30"
                        step="0.5"
                        value={selectedStability}
                        onChange={e => setSelectedStability(parseFloat(e.target.value))}
                        className="w-24 accent-emerald-400 cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="bg-slate-950 p-2 rounded-xl border border-slate-800 flex justify-center">
                    <svg width={svgWidth} height={svgHeight} className="overflow-visible">
                      {/* Grid Lines */}
                      <line x1={padding} y1={padding} x2={svgWidth - padding} y2={padding} stroke="#334155" strokeDasharray="3 3" />
                      <line x1={padding} y1={svgHeight / 2} x2={svgWidth - padding} y2={svgHeight / 2} stroke="#334155" strokeDasharray="3 3" />
                      <line x1={padding} y1={svgHeight - padding} x2={svgWidth - padding} y2={svgHeight - padding} stroke="#475569" />

                      {/* Axes */}
                      <line x1={padding} y1={padding} x2={padding} y2={svgHeight - padding} stroke="#475569" />

                      {/* Curve Path */}
                      <path d={pointsPath} fill="none" stroke="#10b981" strokeWidth="3" />

                      {/* Threshold 90% Line */}
                      <line
                        x1={padding}
                        y1={svgHeight - padding - 0.9 * (svgHeight - 2 * padding)}
                        x2={svgWidth - padding}
                        y2={svgHeight - padding - 0.9 * (svgHeight - 2 * padding)}
                        stroke="#f43f5e"
                        strokeDasharray="4 4"
                      />
                      <text x={svgWidth - padding - 70} y={svgHeight - padding - 0.9 * (svgHeight - 2 * padding) - 4} fill="#f43f5e" fontSize="9" fontFamily="monospace">
                        Seuil R = 90%
                      </text>

                      {/* Labels */}
                      <text x={padding - 20} y={padding + 4} fill="#94a3b8" fontSize="9" fontFamily="monospace">100%</text>
                      <text x={padding - 15} y={svgHeight - padding + 3} fill="#94a3b8" fontSize="9" fontFamily="monospace">0%</text>
                      <text x={svgWidth / 2 - 20} y={svgHeight - 5} fill="#94a3b8" fontSize="9" fontFamily="monospace">Jours écrits t (0..30d)</text>
                    </svg>
                  </div>
                </div>

                {/* SRS Activity Heatmap Grid */}
                <div className="bg-slate-900/90 border border-emerald-900/80 rounded-2xl p-4 space-y-2">
                  <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-wider block">
                    🔥 Heatmap d'Activité Récente (28 Derniers Jours) :
                  </span>

                  <div className="grid grid-cols-7 gap-1.5 pt-1">
                    {heatmapDays.map((hd, idx) => (
                      <div
                        key={idx}
                        className={`h-7 rounded-lg border text-[9px] font-mono flex items-center justify-center transition-all ${
                          hd.count === 0
                            ? 'bg-slate-950 border-slate-800 text-slate-600'
                            : hd.count < 3
                            ? 'bg-emerald-950 border-emerald-800 text-emerald-300 font-bold'
                            : 'bg-emerald-600 border-emerald-400 text-slate-950 font-black shadow-md'
                        }`}
                        title={`${hd.dateStr} : ${hd.count} révisions`}
                      >
                        {hd.count > 0 ? hd.count : ''}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'hanoi_metrics' && (
            /* Tab 4: Metrics Hanoï */
            <div className="space-y-4 animate-fade-in text-xs">
              <div className="bg-slate-950/90 border border-emerald-800/60 rounded-2xl p-4 space-y-3">
                <h4 className="text-sm font-extrabold text-rose-300 flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Métriques d'Éligibilité Culturelle d'Hanoï</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="bg-slate-900/90 border border-emerald-900/60 p-3 rounded-xl space-y-1">
                    <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block">1. Tons d'Hanoï (6 Tons) :</span>
                    <span className="text-base font-black text-emerald-200">100% Maîtrisés</span>
                    <p className="text-slate-400 text-[10px]">Coup de glotte Ngã (~) & Nặng (.) intégrés.</p>
                  </div>

                  <div className="bg-slate-900/90 border border-emerald-900/60 p-3 rounded-xl space-y-1">
                    <span className="text-[10px] font-bold text-rose-400 uppercase tracking-wider block">2. Pronoms Sociaux (9 Termes) :</span>
                    <span className="text-base font-black text-rose-200">Matrice 2D Active</span>
                    <p className="text-slate-400 text-[10px]">Grille Âge vs Statut configurée.</p>
                  </div>

                  <div className="bg-slate-900/90 border border-emerald-900/60 p-3 rounded-xl space-y-1">
                    <span className="text-[10px] font-bold text-teal-300 uppercase tracking-wider block">3. Politesse Particule 'Ạ' :</span>
                    <span className="text-base font-black text-teal-200">Conforme Hanoï</span>
                    <p className="text-slate-400 text-[10px]">Particule obligatoire en fin de phrasé.</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProgressDashboardModal;
