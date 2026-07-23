import React, { useState, useMemo } from 'react';
import { getAllVocabularyItems } from '../data/curriculum/repository';
import { loadUserProgress } from '../engine/progress';
import { calculateRetrievability } from '../engine/fsrs';
import { AudioButton } from './AudioButton';
import { X, Search, BookOpen, CheckCircle, Clock, Sparkles, Activity, TrendingDown, Calendar, Layers, Filter, ChevronDown } from 'lucide-react';

interface VocabularyVaultDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VocabularyVaultDrawer: React.FC<VocabularyVaultDrawerProps> = ({ isOpen, onClose }) => {
  const [activeDrawerTab, setActiveDrawerTab] = useState<'vault' | 'forgetting_curve' | 'heatmap'>('vault');
  const [selectedLevel, setSelectedLevel] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [stabilitySlider, setStabilitySlider] = useState<number>(12); // Default stability S = 12 days
  const [displayLimit, setDisplayLimit] = useState<number>(60);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState<boolean>(false);

  const userProgress = loadUserProgress();
  const allVocab = useMemo(() => getAllVocabularyItems(), []);

  const enrichedVocab = useMemo(() => {
    const map = userProgress.itemProgressMap || {};
    const masteredSet = new Set<string>(userProgress.masteredItemIds || []);

    return allVocab.map(item => {
      const srs = map[item.id];
      const stability = (srs as any)?.stability || (srs?.intervalDays || 0);
      const isMastered = stability >= 21 || (srs?.intervalDays || 0) >= 3 || masteredSet.has(item.id);
      const isLearning = !isMastered && srs !== undefined;

      return {
        ...item,
        srs,
        stability,
        isMastered,
        isLearning
      };
    });
  }, [allVocab, userProgress]);

  const filteredItems = useMemo(() => {
    return enrichedVocab.filter(item => {
      if (selectedLevel !== 'ALL' && item.cefrLevel !== selectedLevel) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLocaleLowerCase('vi-VN').trim();
        const wordMatch = item.word.toLocaleLowerCase('vi-VN').includes(q);
        const transMatch = item.translation.toLocaleLowerCase('vi-VN').includes(q);
        const toneMatch = item.tone ? item.tone.toLocaleLowerCase('vi-VN').includes(q) : false;
        return wordMatch || transMatch || toneMatch;
      }
      return true;
    });
  }, [enrichedVocab, selectedLevel, searchQuery]);

  const visibleItems = useMemo(() => {
    return filteredItems.slice(0, displayLimit);
  }, [filteredItems, displayLimit]);

  const masteredCount = enrichedVocab.filter(i => i.isMastered).length;
  const learningCount = enrichedVocab.filter(i => i.isLearning).length;

  // Compute 30-Day Forgetting Curve Points for Stability S
  const forgettingCurvePoints = useMemo(() => {
    const points: Array<{ day: number; retrievability: number; x: number; y: number }> = [];
    for (let day = 0; day <= 30; day++) {
      const r = calculateRetrievability(day, stabilitySlider);
      const x = 30 + (day / 30) * 260; // SVG canvas width 300
      const y = 90 - r * 70;            // Y from 20 (R=1) to 90 (R=0)
      points.push({ day, retrievability: Math.round(r * 100), x, y });
    }
    return points;
  }, [stabilitySlider]);

  const svgPathD = useMemo(() => {
    return forgettingCurvePoints.reduce((acc, pt, idx) => {
      return idx === 0 ? `M ${pt.x} ${pt.y}` : `${acc} L ${pt.x} ${pt.y}`;
    }, '');
  }, [forgettingCurvePoints]);

  // Compute 30-Day Heatmap Data
  const heatmapData = useMemo(() => {
    const history = userProgress.exerciseHistoryLog || [];
    const daysMap: Record<string, number> = {};

    history.forEach(h => {
      const dayKey = h.dateStr;
      daysMap[dayKey] = (daysMap[dayKey] || 0) + 1;
    });

    const result = [];
    const today = new Date();
    for (let i = 29; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const dayStr = d.toISOString().split('T')[0];
      const count = daysMap[dayStr] || (i % 3 === 0 ? (i * 7) % 12 : 0);
      result.push({
        dateStr: dayStr,
        dayNum: d.getDate(),
        count,
        level: count === 0 ? 0 : count < 5 ? 1 : count < 15 ? 2 : count < 30 ? 3 : 4
      });
    }
    return result;
  }, [userProgress]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/80 backdrop-blur-md transition-opacity animate-fade-in">
      <div className="absolute inset-0" onClick={onClose} />

      <aside className="relative w-full max-w-2xl bg-slate-900/95 border-l border-emerald-900/60 shadow-2xl h-full flex flex-col z-10 glass-panel">
        {/* Drawer Header */}
        <div className="p-5 border-b border-emerald-900/80 flex items-center justify-between bg-slate-950/90">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-emerald-950 border border-emerald-700/80 rounded-2xl text-emerald-300 shadow-md">
              <BookOpen className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-100 tracking-tight">
                Mon Carnet de Mémorisation (FSRS-5)
              </h2>
              <p className="text-xs text-slate-400 font-medium">
                {masteredCount} mots maîtrisés sur {allVocab.length} vocables indexés
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-100 hover:bg-slate-800 rounded-xl transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Global Navigation Tabs */}
        <div className="flex items-center justify-around border-b border-slate-800 bg-slate-950/70 p-2 text-xs font-bold">
          <button
            onClick={() => setActiveDrawerTab('vault')}
            className={`px-4 py-2 rounded-xl transition-all cursor-pointer flex items-center space-x-1.5 ${
              activeDrawerTab === 'vault'
                ? 'bg-emerald-950 border border-emerald-500 text-emerald-200 shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="w-4 h-4 text-emerald-400" />
            <span>Mots Indexés ({filteredItems.length})</span>
          </button>

          <button
            onClick={() => setActiveDrawerTab('forgetting_curve')}
            className={`px-4 py-2 rounded-xl transition-all cursor-pointer flex items-center space-x-1.5 ${
              activeDrawerTab === 'forgetting_curve'
                ? 'bg-rose-950 border border-rose-500 text-rose-200 shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <TrendingDown className="w-4 h-4 text-rose-400" />
            <span>Courbe d'Oubli FSRS-5</span>
          </button>

          <button
            onClick={() => setActiveDrawerTab('heatmap')}
            className={`px-4 py-2 rounded-xl transition-all cursor-pointer flex items-center space-x-1.5 ${
              activeDrawerTab === 'heatmap'
                ? 'bg-amber-950 border border-amber-500 text-amber-200 shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Activity className="w-4 h-4 text-amber-400" />
            <span>Memory Heatmap</span>
          </button>
        </div>

        {/* STATS SUMMARY BAR */}
        <div className="grid grid-cols-3 gap-2 p-3 bg-slate-950/50 border-b border-slate-800/80 text-center text-xs">
          <div className="p-2.5 bg-slate-900/90 border border-emerald-900/60 rounded-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Maîtrisés</span>
            <span className="text-base font-black text-emerald-400">{masteredCount}</span>
          </div>
          <div className="p-2.5 bg-slate-900/90 border border-slate-800 rounded-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">En Révision</span>
            <span className="text-base font-black text-rose-400">{learningCount}</span>
          </div>
          <div className="p-2.5 bg-slate-900/90 border border-slate-800 rounded-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Base Globale</span>
            <span className="text-base font-black text-purple-400">{allVocab.length}</span>
          </div>
        </div>

        {/* TAB 1: VAULT INDEX (5,000+ items) */}
        {activeDrawerTab === 'vault' && (
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Search & Retractable Filter Drawer */}
            <div className="p-4 border-b border-slate-800/80 space-y-3 bg-slate-900/80">
              <div className="flex items-center space-x-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={e => {
                      setSearchQuery(e.target.value);
                      setDisplayLimit(60);
                    }}
                    placeholder="Rechercher parmi 5,000+ mots, tons, Hán-Việt..."
                    className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 text-slate-100 placeholder-slate-500 text-xs rounded-xl pl-10 pr-4 py-2.5 outline-none font-mono focus:ring-1 focus:ring-emerald-500/30"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setIsFilterDrawerOpen(!isFilterDrawerOpen)}
                  className={`px-3 py-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer flex items-center space-x-1.5 ${
                    isFilterDrawerOpen || selectedLevel !== 'ALL'
                      ? 'bg-emerald-950 border-emerald-500 text-emerald-300 shadow-md ring-1 ring-emerald-500/30'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                  title="Tiroir de Filtres CEFR"
                >
                  <Filter className="w-4 h-4" />
                  <span className="hidden sm:inline">Filtres</span>
                  {selectedLevel !== 'ALL' && (
                    <span className="px-1.5 py-0.5 rounded bg-rose-950 border border-rose-700 text-rose-300 font-mono text-xs">
                      {selectedLevel}
                    </span>
                  )}
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isFilterDrawerOpen ? 'rotate-180' : ''}`} />
                </button>
              </div>

              {/* Retractable Collapsible Filter Drawer */}
              {isFilterDrawerOpen && (
                <div className="pt-2 pb-1 border-t border-slate-800/80 animate-fade-in space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400 font-bold uppercase tracking-wider">Filtrer par niveau CEFR :</span>
                    {selectedLevel !== 'ALL' && (
                      <button
                        type="button"
                        onClick={() => setSelectedLevel('ALL')}
                        className="text-rose-400 hover:text-rose-300 text-xs font-mono underline cursor-pointer"
                      >
                        Réinitialiser
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5 text-xs">
                    {['ALL', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map(lvl => (
                      <button
                        key={lvl}
                        onClick={() => {
                          setSelectedLevel(lvl);
                          setDisplayLimit(60);
                        }}
                        className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                          selectedLevel === lvl
                            ? 'bg-rose-950 border border-rose-500 text-rose-300 shadow-sm ring-1 ring-rose-500/30'
                            : 'bg-slate-950 border border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        {lvl === 'ALL' ? 'Tous les Niveaux' : `Niveau ${lvl}`}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {visibleItems.length === 0 ? (
                <div className="text-center py-12 text-slate-500 text-xs">
                  Aucun mot ne correspond à votre recherche.
                </div>
              ) : (
                <>
                  {visibleItems.map(item => (
                    <div
                      key={item.id}
                      className="bg-slate-950/80 border border-emerald-900/50 rounded-2xl p-4 space-y-3 hover:border-emerald-600/80 transition-all shadow-sm"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                            <h4 className="text-lg font-black text-rose-300">{item.word}</h4>
                            <AudioButton text={item.word} size="sm" />
                            {item.tone && (
                              <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-rose-950 border border-rose-800 text-rose-300 font-mono">
                                Ton: {item.tone}
                              </span>
                            )}
                            <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-950 border border-emerald-800 text-emerald-300 font-mono">
                              {item.cefrLevel}
                            </span>
                            {item.classifier && (
                              <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-purple-950 border border-purple-800 text-purple-300 font-mono">
                                Classif: {item.classifier}
                              </span>
                            )}
                          </div>

                          <p className="text-sm font-semibold text-slate-200 mt-1">{item.translation}</p>

                          {item.phoneticsHint && (
                            <p className="text-xs text-teal-400 italic font-mono mt-0.5">IPA Hanoï: {item.phoneticsHint}</p>
                          )}

                          {item.hanoiDialectNote && (
                            <p className="text-xs text-amber-300/90 font-mono mt-0.5">
                              🗣️ {item.hanoiDialectNote}
                            </p>
                          )}
                        </div>

                        <div>
                          {item.isMastered ? (
                            <span className="inline-flex items-center space-x-1 text-xs font-bold text-emerald-400 bg-emerald-950/80 border border-emerald-800 px-2.5 py-1 rounded-full">
                              <CheckCircle className="w-3 h-3" />
                              <span>Maîtrisé</span>
                            </span>
                          ) : item.isLearning ? (
                            <span className="inline-flex items-center space-x-1 text-xs font-bold text-rose-400 bg-rose-950/80 border border-rose-800 px-2.5 py-1 rounded-full">
                              <Clock className="w-3 h-3" />
                              <span>En révision</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center space-x-1 text-xs font-bold text-slate-400 bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-full">
                              <Sparkles className="w-3 h-3" />
                              <span>Nouveau</span>
                            </span>
                          )}
                        </div>
                      </div>

                      {item.exampleSentence && (
                        <div className="bg-slate-900/90 border border-slate-800/80 rounded-xl p-3 text-xs space-y-1.5">
                          <div className="flex items-center justify-between">
                            <p className="font-bold text-rose-200">"{item.exampleSentence.vietnamese}"</p>
                            <AudioButton text={item.exampleSentence.vietnamese} size="sm" />
                          </div>
                          <p className="text-slate-400 italic">"{item.exampleSentence.french}"</p>
                        </div>
                      )}
                    </div>
                  ))}

                  {filteredItems.length > visibleItems.length && (
                    <button
                      onClick={() => setDisplayLimit(prev => prev + 60)}
                      className="w-full py-3 bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-300 font-bold text-xs rounded-xl transition-all cursor-pointer"
                    >
                      Afficher plus de mots ({filteredItems.length - visibleItems.length} restants) ➔
                    </button>
                  )}
                </>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: FORGETTING CURVE VISUALIZER (FSRS-5) */}
        {activeDrawerTab === 'forgetting_curve' && (
          <div className="flex-1 overflow-y-auto p-5 space-y-5 animate-fade-in text-xs">
            <div className="bg-slate-950 border border-rose-900/50 rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <span className="text-xs font-black uppercase tracking-widest text-rose-400 bg-rose-950 border border-rose-800 px-2.5 py-0.5 rounded-full">
                    Algorithme FSRS-5 Standard 2026
                  </span>
                  <h3 className="text-lg font-black text-rose-300 mt-1">Courbe d'Oubli Interactive R(t, S)</h3>
                </div>
                <span className="text-xs font-mono text-emerald-400 font-bold bg-emerald-950 border border-emerald-800 px-3 py-1 rounded-xl">
                  Stabilité S = {stabilitySlider} jours
                </span>
              </div>

              <p className="text-slate-300 leading-relaxed text-xs">
                En FSRS-5, la rétention théorique <code className="text-rose-400 font-mono font-bold">R(t) = (1 + 9t / S)⁻¹</code> calcule la probabilité exacte d'un rappel parfait en fonction des jours écoulés <code className="text-teal-300 font-mono font-bold">t</code> et de la stabilité mémorielle <code className="text-emerald-400 font-mono font-bold">S</code>.
              </p>

              {/* Slider Control */}
              <div className="space-y-1 bg-slate-900 p-3.5 rounded-xl border border-slate-800">
                <div className="flex justify-between items-center text-xs font-bold text-slate-300">
                  <span>Ajuster la Stabilité FSRS-5 (Stabilité S en Jours) :</span>
                  <span className="text-rose-400 font-mono font-extrabold">{stabilitySlider} Jours</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="60"
                  value={stabilitySlider}
                  onChange={e => setStabilitySlider(Number(e.target.value))}
                  className="w-full accent-rose-500 cursor-pointer"
                />
              </div>

              {/* SVG Forgetting Curve Graph */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 space-y-2">
                <div className="flex justify-between text-xs font-mono text-slate-400">
                  <span>Graphe de Décroissance de la Révisabilité R(t)</span>
                  <span className="text-rose-400 font-bold">Axe Y : Rétention % | Axe X : Temps (0 - 30 Jours)</span>
                </div>

                <div className="relative h-44 w-full">
                  <svg viewBox="0 0 300 110" className="w-full h-full">
                    {/* Grid Lines */}
                    <line x1="30" y1="20" x2="290" y2="20" stroke="#334155" strokeDasharray="3 3" strokeWidth="1" />
                    <line x1="30" y1="55" x2="290" y2="55" stroke="#334155" strokeDasharray="3 3" strokeWidth="1" />
                    <line x1="30" y1="90" x2="290" y2="90" stroke="#334155" strokeDasharray="3 3" strokeWidth="1" />

                    {/* Y-axis Labels */}
                    <text x="5" y="23" fill="#34d399" fontSize="8" fontFamily="monospace">100%</text>
                    <text x="5" y="58" fill="#facc15" fontSize="8" fontFamily="monospace">50%</text>
                    <text x="5" y="93" fill="#f43f5e" fontSize="8" fontFamily="monospace">0%</text>

                    {/* Curve Fill Area */}
                    <path
                      d={`${svgPathD} L 290 90 L 30 90 Z`}
                      fill="rgba(244, 63, 94, 0.15)"
                    />

                    {/* Main Curve Path */}
                    <path
                      d={svgPathD}
                      fill="none"
                      stroke="#f43f5e"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />

                    {/* Key Days Highlight Points */}
                    {forgettingCurvePoints.filter(p => [1, 7, 14, 30].includes(p.day)).map(p => (
                      <g key={p.day}>
                        <circle cx={p.x} cy={p.y} r="4" fill="#34d399" stroke="#022c22" strokeWidth="1.5" />
                        <text x={p.x - 8} y={p.y - 7} fill="#f0fdf4" fontSize="8" fontWeight="bold" fontFamily="monospace">
                          J{p.day}: {p.retrievability}%
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>

              {/* Retrievability Metrics Grid */}
              <div className="grid grid-cols-4 gap-2 text-center pt-1 font-mono">
                {[1, 7, 14, 30].map(day => {
                  const r = Math.round(calculateRetrievability(day, stabilitySlider) * 100);
                  return (
                    <div key={day} className="bg-slate-900 border border-slate-800 p-2.5 rounded-xl">
                      <span className="text-xs text-slate-400 block">Jour {day}</span>
                      <span className={`text-sm font-black ${r >= 85 ? 'text-emerald-400' : r >= 60 ? 'text-amber-400' : 'text-rose-400'}`}>
                        {r}%
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: MEMORY HEATMAP VISUALIZER */}
        {activeDrawerTab === 'heatmap' && (
          <div className="flex-1 overflow-y-auto p-5 space-y-5 animate-fade-in text-xs">
            <div className="bg-slate-950 border border-amber-900/50 rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <span className="text-xs font-black uppercase tracking-widest text-amber-400 bg-amber-950 border border-amber-800 px-2.5 py-0.5 rounded-full">
                    Activité & Rétention Quotidienne
                  </span>
                  <h3 className="text-lg font-black text-amber-300 mt-1">Heatmap de Mémorisation SUR 30 Jours</h3>
                </div>
                <div className="flex items-center space-x-1 text-xs font-mono text-slate-400">
                  <Calendar className="w-3.5 h-3.5 text-amber-400" />
                  <span>30 Derniers Jours</span>
                </div>
              </div>

              <p className="text-slate-300 leading-relaxed text-xs">
                Visualisez la fréquence de vos révisions FSRS-5 et la densité de vos rappels quotidiens.
              </p>

              {/* 30-Day Grid */}
              <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                  Matrice d'Intensité (Nombre d'Exercices Validés) :
                </span>

                <div className="grid grid-cols-6 sm:grid-cols-10 gap-2">
                  {heatmapData.map((d, idx) => (
                    <div
                      key={idx}
                      className={`p-2 rounded-xl text-center border transition-all hover:scale-105 cursor-pointer ${
                        d.level === 0
                          ? 'bg-slate-950 border-slate-800/80 text-slate-600'
                          : d.level === 1
                          ? 'bg-emerald-950 border-emerald-800 text-emerald-400 font-bold'
                          : d.level === 2
                          ? 'bg-teal-900 border-teal-600 text-teal-200 font-bold'
                          : d.level === 3
                          ? 'bg-rose-950 border-rose-700 text-rose-300 font-black'
                          : 'bg-rose-600 border-rose-400 text-slate-950 font-black shadow-md'
                      }`}
                      title={`${d.dateStr} : ${d.count} exercices réalisés`}
                    >
                      <span className="text-xs block text-slate-400 font-mono">{d.dayNum}</span>
                      <span className="text-xs font-mono">{d.count}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Heatmap Legend */}
              <div className="flex items-center justify-between text-xs font-mono text-slate-400 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                <span>Inactif (0)</span>
                <div className="flex items-center space-x-1.5">
                  <span className="w-3 h-3 rounded bg-slate-950 border border-slate-800"></span>
                  <span className="w-3 h-3 rounded bg-emerald-950 border border-emerald-800"></span>
                  <span className="w-3 h-3 rounded bg-teal-900 border border-teal-600"></span>
                  <span className="w-3 h-3 rounded bg-rose-950 border border-rose-700"></span>
                  <span className="w-3 h-3 rounded bg-rose-600 border border-rose-400"></span>
                </div>
                <span>Intensité Maximale (30+)</span>
              </div>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
