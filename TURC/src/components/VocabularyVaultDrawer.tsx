import { useState, useMemo, useEffect } from 'react';
import { getAllVocabularyItems } from '../data/curriculum/repository';
import { loadUserProgress } from '../engine/progress';
import { calculateRetrievability } from '../engine/fsrs';
import { AudioButton } from './AudioButton';
import { X, Search, BookOpen, CheckCircle, Clock, Sparkles, TrendingDown, Grid, Filter, ChevronDown, ChevronUp } from 'lucide-react';

interface VocabularyVaultDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function VocabularyVaultDrawer({ isOpen, onClose }: VocabularyVaultDrawerProps) {
  const [selectedLevel, setSelectedLevel] = useState<string>('ALL');
  const [selectedType, setSelectedType] = useState<string>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'vault' | 'curve' | 'heatmap'>('vault');
  const [isFilterExpanded, setIsFilterExpanded] = useState<boolean>(true);

  // Interactive Forgetting Curve State
  const [curveStability, setCurveStability] = useState<number>(7);
  const [selectedDay, setSelectedDay] = useState<number>(3);

  const itemsPerPage = 20;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const userProgress = loadUserProgress();
  const allVocab = useMemo(() => getAllVocabularyItems(), []);

  const enrichedVocab = useMemo(() => {
    const map = userProgress?.itemProgressMap || userProgress?.items || {};
    const masteredSet = new Set<string>(userProgress?.masteredItemIds || []);

    return allVocab.map(item => {
      const srs = map[item.id];
      const interval = srs?.intervalDays ?? srs?.interval ?? 0;
      const repetition = srs?.repetitionCount ?? srs?.repetition ?? 0;
      const stability = srs?.stability ?? (interval > 0 ? interval : 0.4);
      const isMastered = interval >= 3 || repetition >= 2 || masteredSet.has(item.id);
      const isLearning = !isMastered && srs !== undefined;

      return {
        ...item,
        srs,
        stability,
        isMastered,
        isLearning,
        status: isMastered ? 'mastered' : (isLearning ? 'learning' : 'new')
      };
    });
  }, [allVocab, userProgress]);

  const filteredItems = useMemo(() => {
    return enrichedVocab.filter(item => {
      if (selectedLevel !== 'ALL' && item.cefrLevel !== selectedLevel) return false;
      if (selectedStatus === 'MASTERED' && !item.isMastered) return false;
      if (selectedStatus === 'LEARNING' && !item.isLearning) return false;
      if (selectedStatus === 'NEW' && (item.isMastered || item.isLearning)) return false;

      const tags = item.tags || [];
      if (selectedType === 'DEYIMLER' && !tags.includes('deyimler') && item.partOfSpeech !== 'idiom') return false;
      if (selectedType === 'ATASOZLERI' && !tags.includes('atasözleri') && !tags.includes('proverb')) return false;
      if (selectedType === 'VOCAB' && (tags.includes('deyimler') || tags.includes('atasözleri'))) return false;

      if (searchQuery.trim()) {
        const query = searchQuery.toLocaleLowerCase('tr-TR').trim();
        const wordMatch = item.word.toLocaleLowerCase('tr-TR').includes(query);
        const transMatch = item.translation.toLocaleLowerCase('tr-TR').includes(query);
        const posMatch = item.partOfSpeech.toLocaleLowerCase('tr-TR').includes(query);
        const tagMatch = tags.some(t => t.toLocaleLowerCase('tr-TR').includes(query));
        const rootMatch = item.morphology?.root ? item.morphology.root.toLocaleLowerCase('tr-TR').includes(query) : false;
        return wordMatch || transMatch || posMatch || tagMatch || rootMatch;
      }

      return true;
    });
  }, [enrichedVocab, selectedLevel, selectedType, selectedStatus, searchQuery]);

  // Reset pagination on filter change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedLevel, selectedType, selectedStatus, searchQuery]);

  const totalPages = Math.ceil(filteredItems.length / itemsPerPage) || 1;
  const paginatedItems = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredItems.slice(start, start + itemsPerPage);
  }, [filteredItems, currentPage]);

  const masteredCount = enrichedVocab.filter(i => i.isMastered).length;
  const learningCount = enrichedVocab.filter(i => i.isLearning).length;
  const newCount = allVocab.length - (masteredCount + learningCount);

  if (!isOpen) return null;

  return (
    <div
      id="vocab-vault-drawer"
      data-testid="vocab-vault-drawer"
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/80 backdrop-blur-md transition-opacity"
    >
      {/* Backdrop click dismiss */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Drawer Body with Sultan Crimson & Iznik Gold Glassmorphism */}
      <aside className="relative w-full max-w-3xl bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 border-l border-amber-500/30 shadow-2xl h-full flex flex-col z-10 animate-fade-in">
        
        {/* Header */}
        <div className="p-5 border-b border-amber-500/30 flex items-center justify-between bg-gradient-to-r from-rose-950/90 via-slate-950 to-amber-950/90 backdrop-blur-xl">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-rose-950 border border-amber-500/50 rounded-2xl text-amber-300 shadow-md">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-100 tracking-tight flex items-center space-x-2">
                <span>Carnet de Mémorisation</span>
                <span className="text-xs text-amber-400 font-mono bg-amber-950/80 border border-amber-500/40 px-2.5 py-0.5 rounded-full">
                  12 250 Mots C2
                </span>
              </h2>
              <p className="text-xs text-slate-400 font-medium mt-0.5">
                Alimenté par l'algorithme FSRS-5 • Sultan Crimson (<span className="text-[#881337] font-bold">#881337</span>) & Iznik Gold (<span className="text-[#fbbf24] font-bold">#fbbf24</span>)
              </p>
            </div>
          </div>

          <button
            id="close-vault-btn"
            data-testid="close-vault-btn"
            onClick={onClose}
            className="p-2.5 text-slate-400 hover:text-slate-100 hover:bg-slate-800/80 rounded-xl transition-all cursor-pointer border border-transparent hover:border-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* View Switcher Tabs (Vault / Forgetting Curve / Heatmap) */}
        <div className="flex items-center justify-around border-b border-amber-500/20 bg-slate-950/90 px-4 py-2 text-xs font-bold">
          <button
            onClick={() => setActiveTab('vault')}
            className={`px-4 py-2 rounded-xl transition-all cursor-pointer flex items-center space-x-2 ${
              activeTab === 'vault'
                ? 'bg-gradient-to-r from-[#881337] to-rose-900 border border-amber-400 text-amber-200 shadow-lg'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Mots & Index (12,250)</span>
          </button>

          <button
            onClick={() => setActiveTab('curve')}
            className={`px-4 py-2 rounded-xl transition-all cursor-pointer flex items-center space-x-2 ${
              activeTab === 'curve'
                ? 'bg-gradient-to-r from-[#881337] to-rose-900 border border-amber-400 text-amber-200 shadow-lg'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <TrendingDown className="w-4 h-4" />
            <span>Courbe d'Oubli (FSRS-5)</span>
          </button>

          <button
            onClick={() => setActiveTab('heatmap')}
            className={`px-4 py-2 rounded-xl transition-all cursor-pointer flex items-center space-x-2 ${
              activeTab === 'heatmap'
                ? 'bg-gradient-to-r from-[#881337] to-rose-900 border border-amber-400 text-amber-200 shadow-lg'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <Grid className="w-4 h-4" />
            <span>Carte Thermique (Heatmap)</span>
          </button>
        </div>

        {/* Stats Summary Bar */}
        <div className="grid grid-cols-4 gap-2 p-3 bg-slate-950/60 border-b border-slate-800 text-center font-mono">
          <div className="p-2 bg-slate-900/90 border border-emerald-900/60 rounded-xl">
            <span className="text-xs font-bold uppercase text-slate-400 block">Maîtrisés</span>
            <span className="text-base font-black text-emerald-400">{masteredCount}</span>
          </div>
          <div className="p-2 bg-slate-900/90 border border-cyan-900/60 rounded-xl">
            <span className="text-xs font-bold uppercase text-slate-400 block">En Révision</span>
            <span className="text-base font-black text-cyan-400">{learningCount}</span>
          </div>
          <div className="p-2 bg-slate-900/90 border border-rose-900/60 rounded-xl">
            <span className="text-xs font-bold uppercase text-slate-400 block">Nouveaux</span>
            <span className="text-base font-black text-rose-400">{newCount}</span>
          </div>
          <div className="p-2 bg-slate-900/90 border border-amber-500/40 rounded-xl">
            <span className="text-xs font-bold uppercase text-amber-400 block">Base C2</span>
            <span className="text-base font-black text-amber-300">{allVocab.length}</span>
          </div>
        </div>

        {/* TAB 1: VOCABULARY SEARCH & FILTER VAULT */}
        {activeTab === 'vault' && (
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Filters & Search Toolbar */}
            <div className="p-4 border-b border-slate-800 space-y-3 bg-slate-900/90">
              {/* Search Input & Retractable Filter Toggle */}
              <div className="flex items-center space-x-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                  <input
                    id="vault-search-input"
                    data-testid="vault-search-input"
                    type="text"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Rechercher un mot turc, une traduction, une racine, une catégorie..."
                    className="w-full bg-slate-950 border border-slate-800 focus:border-amber-400 text-slate-100 placeholder-slate-500 text-xs rounded-xl pl-10 pr-4 py-2.5 outline-none focus:ring-1 focus:ring-amber-400/40 transition-all font-sans"
                  />
                </div>
                <button
                  data-testid="toggle-filters-btn"
                  onClick={() => setIsFilterExpanded(!isFilterExpanded)}
                  className={`px-3 py-2.5 rounded-xl border text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer shrink-0 ${
                    isFilterExpanded
                      ? 'bg-amber-950/80 border-amber-500 text-amber-300'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                  title={isFilterExpanded ? 'Masquer les filtres' : 'Afficher les filtres'}
                >
                  <Filter className="w-4 h-4" />
                  <span>Filtres</span>
                  {isFilterExpanded ? <ChevronUp className="w-3.5 h-3.5 ml-0.5" /> : <ChevronDown className="w-3.5 h-3.5 ml-0.5" />}
                </button>
              </div>

              {/* Retractable / Collapsible Filter Panel */}
              {isFilterExpanded && (
                <div className="space-y-3 pt-1 border-t border-slate-800/80">
                  {/* CEFR Level Tabs */}
              <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 text-xs">
                <span className="text-slate-500 font-bold mr-1">Niveau :</span>
                {['ALL', 'A2', 'B1', 'B2', 'C1', 'C2'].map(lvl => (
                  <button
                    key={lvl}
                    data-testid={`level-filter-${lvl.toLowerCase()}`}
                    onClick={() => setSelectedLevel(lvl)}
                    className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                      selectedLevel === lvl
                        ? 'bg-amber-950 border border-amber-500 text-amber-300 shadow-sm'
                        : 'bg-slate-950 border border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>

              {/* Type / Category Tabs */}
              <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 text-xs">
                <span className="text-slate-500 font-bold mr-1">Catégorie :</span>
                {[
                  { id: 'ALL', label: 'Tous' },
                  { id: 'VOCAB', label: 'Mots Vocabulaire' },
                  { id: 'DEYIMLER', label: 'Deyimler (Idiomes 📜)' },
                  { id: 'ATASOZLERI', label: 'Atasözleri (Proverbes 💡)' }
                ].map(tp => (
                  <button
                    key={tp.id}
                    data-testid={`type-filter-${tp.id.toLowerCase()}`}
                    onClick={() => setSelectedType(tp.id)}
                    className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                      selectedType === tp.id
                        ? 'bg-rose-950 border border-rose-500 text-rose-300 shadow-sm'
                        : 'bg-slate-950 border border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    {tp.label}
                  </button>
                ))}
              </div>

              {/* Status Tabs */}
              <div className="flex items-center space-x-1.5 overflow-x-auto text-xs">
                <span className="text-slate-500 font-bold mr-1">Statut FSRS :</span>
                {[
                  { id: 'ALL', label: 'Tous' },
                  { id: 'MASTERED', label: 'Maîtrisés (≥3d)' },
                  { id: 'LEARNING', label: 'En Révision' },
                  { id: 'NEW', label: 'Non Vus' }
                ].map(st => (
                  <button
                    key={st.id}
                    data-testid={`status-filter-${st.id.toLowerCase()}`}
                    onClick={() => setSelectedStatus(st.id)}
                    className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                      selectedStatus === st.id
                        ? 'bg-teal-950 border border-teal-500 text-teal-300 shadow-sm'
                        : 'bg-slate-950 border border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
                </div>
              )}
            </div>

            {/* Vocabulary Items Scrollable List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {paginatedItems.length === 0 ? (
                <div className="text-center py-12 text-slate-500 text-xs">
                  Aucun mot ne correspond à votre filtre de recherche.
                </div>
              ) : (
                paginatedItems.map(item => (
                  <div
                    key={item.id}
                    data-testid={`vault-item-${item.id}`}
                    className="bg-slate-950/80 border border-slate-800 hover:border-amber-500/40 rounded-2xl p-4 space-y-2.5 transition-all shadow-sm group"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center space-x-2">
                          <h4 className="text-lg font-extrabold text-amber-200 group-hover:text-amber-300 transition-colors">
                            {item.word}
                          </h4>
                          <AudioButton text={item.word} size="sm" />
                          <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-400">
                            {item.partOfSpeech}
                          </span>
                          <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-rose-950 border border-rose-800 text-rose-300">
                            {item.cefrLevel}
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-slate-300 mt-0.5">{item.translation}</p>
                      </div>

                      {/* SRS Status Badge */}
                      <div>
                        {item.isMastered ? (
                          <span className="inline-flex items-center space-x-1 text-xs font-bold text-emerald-400 bg-emerald-950/80 border border-emerald-800 px-2.5 py-1 rounded-full">
                            <CheckCircle className="w-3 h-3" />
                            <span>Maîtrisé</span>
                          </span>
                        ) : item.isLearning ? (
                          <span className="inline-flex items-center space-x-1 text-xs font-bold text-cyan-400 bg-cyan-950/80 border border-cyan-800 px-2.5 py-1 rounded-full">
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

                    {/* Suffix Breakdown chips */}
                    {item.morphology && (
                      <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-2.5 space-y-1 text-xs">
                        <span className="text-amber-400 font-bold block text-xs">Morphologie (Racine & Suffixes) :</span>
                        <div className="flex flex-wrap gap-1.5 items-center">
                          <span className="bg-emerald-950 border border-emerald-700 text-emerald-300 text-xs px-2 py-0.5 rounded-md font-bold">
                            Racine: {item.morphology.root}
                          </span>
                          {item.morphology.suffixes.map((suf, idx) => (
                            <span key={idx} className="bg-cyan-950 border border-cyan-700 text-cyan-300 text-xs px-2 py-0.5 rounded-md">
                              <strong>{suf.suffix}</strong> ({suf.type}) — {suf.meaningFr}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Example sentence if available */}
                    {item.exampleSentence && (
                      <div className="bg-slate-900/80 border border-slate-800/60 rounded-xl p-2.5 text-xs space-y-1">
                        <div className="flex items-center justify-between">
                          <p className="font-medium text-teal-300">"{item.exampleSentence.turkish}"</p>
                          <AudioButton text={item.exampleSentence.turkish} size="sm" />
                        </div>
                        <p className="text-slate-400 italic">"{item.exampleSentence.english}"</p>
                      </div>
                    )}

                    {/* Memory Mnemonics Callout */}
                    {item.mnemonic && (
                      <div className="bg-rose-950/40 border border-rose-800/50 rounded-xl p-2.5 space-y-1 text-xs">
                        <span className="text-rose-400 font-bold flex items-center space-x-1 text-xs">
                          <span>💡</span>
                          <span>Astuce Mémoire :</span>
                        </span>
                        <p className="text-slate-300 text-xs leading-relaxed">{item.mnemonic}</p>
                      </div>
                    )}

                    {/* FSRS-5 Details */}
                    {item.srs && (
                      <div className="flex items-center justify-between text-xs text-slate-400 pt-1 font-mono bg-slate-900 px-3 py-1 rounded-lg border border-slate-800">
                        <span>Stabilité S: {item.stability ? item.stability.toFixed(1) + 'j' : '—'}</span>
                        <span>Rétrievabilité R: {(calculateRetrievability(1, item.stability) * 100).toFixed(0)}%</span>
                        <span>Difficulte D: {item.srs.difficulty ? item.srs.difficulty.toFixed(1) : '3.2'}</span>
                        <span>Prochaine révision: {item.srs.nextReviewDate || '—'}</span>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>

            {/* Footer Pagination Controls */}
            <div className="p-4 border-t border-slate-800 bg-slate-950/95 flex items-center justify-between text-xs font-mono">
              <span className="text-slate-400 font-medium">
                Page <strong className="text-amber-300">{currentPage}</strong> / <strong className="text-slate-200">{totalPages}</strong> ({filteredItems.length} mots FSRS-5)
              </span>

              <div className="flex items-center space-x-2">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  className="px-3 py-1.5 bg-slate-900 border border-slate-800 text-slate-300 rounded-lg disabled:opacity-30 hover:border-amber-500/40 transition-all cursor-pointer font-bold"
                >
                  ← Précédent
                </button>
                <button
                  disabled={currentPage >= totalPages}
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  className="px-3 py-1.5 bg-slate-900 border border-slate-800 text-slate-300 rounded-lg disabled:opacity-30 hover:border-amber-500/40 transition-all cursor-pointer font-bold"
                >
                  Suivant →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: INTERACTIVE FORGETTING CURVE VISUALIZER (FSRS-5) */}
        {activeTab === 'curve' && (
          <div className="flex-1 overflow-y-auto p-6 space-y-6 animate-fade-in">
            <div className="bg-gradient-to-r from-rose-950/60 via-slate-900 to-amber-950/60 border border-amber-500/40 rounded-2xl p-5 space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-amber-500/20 pb-3">
                <div className="flex items-center space-x-2">
                  <TrendingDown className="w-5 h-5 text-amber-400" />
                  <h3 className="text-base font-black text-slate-100">
                    Visualiseur de Courbe d'Oubli FSRS-5 — Ebbinghaus Modélisé
                  </h3>
                </div>
                <span className="text-xs font-mono text-amber-300 bg-amber-950/80 px-2.5 py-0.5 rounded-full border border-amber-800">
                  R(t) = (1 + t/(9S))^(-1)
                </span>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                La courbe ci-dessous illustre la décroissance théorique de votre probabilité de rappel mémoriel <strong className="text-amber-300">R(t)</strong> au fil des jours selon la Stabilité <strong className="text-emerald-400">S</strong> calculée par FSRS-5.
              </p>

              {/* Stability Slider Controls */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-300 font-bold">Stabilité FSRS-5 (S en jours) :</span>
                  <span className="text-emerald-400 font-black text-sm">{curveStability} jours</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="60"
                  value={curveStability}
                  onChange={e => setCurveStability(Number(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
                <div className="flex justify-between text-xs text-slate-500">
                  <span>1 jour (Apprentissage)</span>
                  <span>7 jours (Moyen terme)</span>
                  <span>30 jours (Ancrage)</span>
                  <span>60 jours (Maîtrise C2)</span>
                </div>
              </div>

              {/* Interactive SVG Forgetting Curve Chart */}
              <div className="bg-slate-950 border border-amber-500/30 rounded-xl p-4 space-y-2 relative">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-widest block">
                  Graphique Décroissance Rétrievabilité R(t) :
                </span>
                
                <svg viewBox="0 0 500 200" className="w-full h-48 overflow-visible">
                  {/* Grid Lines */}
                  <line x1="40" y1="20" x2="480" y2="20" stroke="#334155" strokeDasharray="3 3" />
                  <line x1="40" y1="60" x2="480" y2="60" stroke="#334155" strokeDasharray="3 3" />
                  <line x1="40" y1="100" x2="480" y2="100" stroke="#334155" strokeDasharray="3 3" />
                  <line x1="40" y1="140" x2="480" y2="140" stroke="#334155" strokeDasharray="3 3" />
                  <line x1="40" y1="170" x2="480" y2="170" stroke="#475569" strokeWidth="1.5" />

                  {/* Target 90% Threshold Line */}
                  <line x1="40" y1="35" x2="480" y2="35" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="4 4" />
                  <text x="440" y="30" fill="#fbbf24" fontSize="10" fontFamily="monospace" fontWeight="bold">R=90% Target</text>

                  {/* Y Axis Labels */}
                  <text x="5" y="24" fill="#94a3b8" fontSize="10" fontFamily="monospace">100%</text>
                  <text x="5" y="64" fill="#94a3b8" fontSize="10" fontFamily="monospace">75%</text>
                  <text x="5" y="104" fill="#94a3b8" fontSize="10" fontFamily="monospace">50%</text>
                  <text x="5" y="144" fill="#94a3b8" fontSize="10" fontFamily="monospace">25%</text>
                  <text x="15" y="174" fill="#94a3b8" fontSize="10" fontFamily="monospace">0%</text>

                  {/* Curve Path Construction */}
                  {(() => {
                    const points: string[] = [];
                    for (let day = 0; day <= 30; day += 0.5) {
                      const r = calculateRetrievability(day, curveStability); // 0 to 1
                      const x = 40 + (day / 30) * 440;
                      const y = 170 - r * 150;
                      points.push(`${x},${y}`);
                    }
                    const pathD = `M ${points.join(' L ')}`;
                    const areaD = `M 40,170 L ${points.join(' L ')} L 480,170 Z`;
                    return (
                      <>
                        <defs>
                          <linearGradient id="curveGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#881337" stopOpacity="0.6" />
                            <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.05" />
                          </linearGradient>
                        </defs>
                        <path d={areaD} fill="url(#curveGradient)" />
                        <path d={pathD} fill="none" stroke="#fbbf24" strokeWidth="3" />
                      </>
                    );
                  })()}

                  {/* Interactive Points on Selected Days */}
                  {[0, 1, 3, 7, 14, 30].map(day => {
                    const r = calculateRetrievability(day, curveStability);
                    const x = 40 + (day / 30) * 440;
                    const y = 170 - r * 150;
                    const isSelected = selectedDay === day;

                    return (
                      <g key={day} onClick={() => setSelectedDay(day)} className="cursor-pointer">
                        <circle
                          cx={x}
                          cy={y}
                          r={isSelected ? 6 : 4}
                          fill={isSelected ? '#881337' : '#fbbf24'}
                          stroke="#ffffff"
                          strokeWidth="2"
                        />
                        <text x={x - 8} y={192} fill="#94a3b8" fontSize="9" fontFamily="monospace">j{day}</text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Selected Day Stats Card */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2 font-mono text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-amber-300 font-bold">Jour Sélectionné : <strong className="text-slate-100">Jour {selectedDay}</strong></span>
                  <span className="text-cyan-400 font-bold">Rétrievabilité R({selectedDay}) = <strong>{(calculateRetrievability(selectedDay, curveStability) * 100).toFixed(1)}%</strong></span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed font-sans">
                  {calculateRetrievability(selectedDay, curveStability) >= 0.90
                    ? '✅ Rappel optimal ! La rétrievabilité est supérieure à 90%. Aucun risque imminent d\'oubli.'
                    : calculateRetrievability(selectedDay, curveStability) >= 0.70
                    ? '⚠️ Rétrievabilité modérée. Une séance de révision FSRS-5 renforcera l\'ancrage.'
                    : '🚨 Seuil critique atteint. Risque élevé d\'oubli ! Révision recommandée immédiatement.'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: INTERACTIVE MEMORY HEATMAP VISUALIZER */}
        {activeTab === 'heatmap' && (
          <div className="flex-1 overflow-y-auto p-6 space-y-6 animate-fade-in">
            <div className="bg-gradient-to-r from-rose-950/60 via-slate-900 to-amber-950/60 border border-amber-500/40 rounded-2xl p-5 space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-amber-500/20 pb-3">
                <div className="flex items-center space-x-2">
                  <Grid className="w-5 h-5 text-amber-400" />
                  <h3 className="text-base font-black text-slate-100">
                    Carte Thermique Mémorielle (Memory Heatmap)
                  </h3>
                </div>
                <span className="text-xs font-mono text-amber-300 bg-amber-950/80 px-2.5 py-0.5 rounded-full border border-amber-800">
                  Distribution 12,250 Mots
                </span>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                Représentation matricielle de la densité de mémorisation FSRS-5. Chaque cellule représente un bloc de vocabulaire ou une journée d'activité.
              </p>

              {/* Heatmap Grid Matrix (12x16 = 192 Cells representing Vocab Clusters) */}
              <div className="bg-slate-950 border border-amber-500/30 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>Code Couleur : Dark Slate (Non vu) ➔ Sultan Crimson (#881337) ➔ Teal (Révision) ➔ Iznik Gold (#fbbf24 Maîtrisé)</span>
                </div>

                <div className="grid grid-cols-12 gap-1.5 max-h-64 overflow-y-auto p-1">
                  {Array.from({ length: 144 }).map((_, cellIdx) => {
                    const item = enrichedVocab[cellIdx * 10];
                    const isMastered = item?.isMastered;
                    const isLearning = item?.isLearning;
                    const hasSrs = item?.srs !== undefined;

                    let bgClass = 'bg-slate-900 border-slate-800 hover:border-slate-600';
                    if (isMastered) bgClass = 'bg-gradient-to-br from-amber-500 to-amber-600 border-amber-400 shadow-sm';
                    else if (isLearning) bgClass = 'bg-gradient-to-br from-teal-700 to-cyan-800 border-teal-500';
                    else if (hasSrs) bgClass = 'bg-gradient-to-br from-[#881337] to-rose-900 border-rose-700';

                    return (
                      <div
                        key={cellIdx}
                        title={item ? `${item.word} (${item.cefrLevel}) — ${item.status}` : `Cluster #${cellIdx + 1}`}
                        className={`h-7 rounded-md border transition-all transform hover:scale-110 cursor-pointer flex items-center justify-center text-xs font-mono font-bold text-slate-200 ${bgClass}`}
                      >
                        {item ? item.word.slice(0, 3) : `#${cellIdx}`}
                      </div>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs font-mono text-slate-400">
                  <div className="flex items-center space-x-3">
                    <span className="flex items-center space-x-1">
                      <span className="w-3 h-3 rounded bg-slate-900 border border-slate-800 inline-block"></span>
                      <span>Non Vu</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <span className="w-3 h-3 rounded bg-[#881337] inline-block"></span>
                      <span>Oubli/Revoir</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <span className="w-3 h-3 rounded bg-teal-800 inline-block"></span>
                      <span>Révision</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <span className="w-3 h-3 rounded bg-amber-500 inline-block"></span>
                      <span>Maîtrisé</span>
                    </span>
                  </div>
                  <span>Couverture : {((masteredCount / allVocab.length) * 100).toFixed(1)}%</span>
                </div>
              </div>
            </div>
          </div>
        )}

      </aside>
    </div>
  );
}
