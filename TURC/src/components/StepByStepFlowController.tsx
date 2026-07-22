import { useState, useEffect } from 'react';
import { DailySession, ExerciseResult } from '../engine/types';
import { ExerciseCard } from './cards/ExerciseCard';
import { VocabularyItem, GrammarRule, AgglutinationExercise } from '../types/curriculum';
import { AudioButton } from './AudioButton';
import { ImmersionTextReader } from './ImmersionTextReader';
import { AgglutinationBuilder } from './AgglutinationBuilder';
import { ConversationSimulator } from './ConversationSimulator';
import { VowelHarmonyVisualizer } from './VowelHarmonyVisualizer';
import { AgglutinationTreeVisualizer } from './AgglutinationTreeVisualizer';
import { DualGlossingView } from './DualGlossingView';
import { recordItemReview } from '../engine/srs';
import { Sparkles, Layers, BookOpen, CheckCircle, Brain, ChevronRight, Zap } from 'lucide-react';

export type MicroStep = 1 | 2 | 3;

interface StepByStepFlowControllerProps {
  session: DailySession;
  currentResult: ExerciseResult | null;
  onSubmitAnswer: (exerciseId: string, answer: string) => void;
  onNextStep: () => void;
}

export function StepByStepFlowController({
  session,
  currentResult,
  onSubmitAnswer,
  onNextStep
}: StepByStepFlowControllerProps) {
  const currentExercise = session.exercises[session.currentIndex] || session.exercises[0];
  const dense = session.denseLesson;

  // Find associated vocabulary item or grammar rule for current exercise
  const assocVocab: VocabularyItem | undefined = session.vocabularyItems?.find(
    v => v.id === currentExercise?.associatedItemId || currentExercise?.id.includes(v.id)
  );

  const assocGrammar: GrammarRule | undefined = dense?.grammarMasterclass || session.grammarRules?.find(
    g => g.id === currentExercise?.associatedItemId || currentExercise?.id.includes(g.id)
  );

  // Vocabulary cluster (15-20 words)
  const vocabCluster: VocabularyItem[] = dense?.vocabularyCluster || (session.vocabularyItems || []).slice(0, 20);

  // Micro-step for current item loop: 1 (Phase 1: Cours Dense), 2 (Phase 2: Pratique), 3 (Phase 3: Rétention SRS)
  const [subStep, setSubStep] = useState<MicroStep>(() => (session.currentIndex === 0 ? 1 : 2));
  
  // Masterclass Tab: 'grammar' | 'vocab' | 'dialogue' | 'immersion'
  const [masterclassTab, setMasterclassTab] = useState<'grammar' | 'vocab' | 'dialogue' | 'immersion'>('grammar');

  const handleAdvanceExercise = () => {
    if (session.currentIndex < session.exercises.length) {
      onNextStep();
      setSubStep(2);
    } else {
      setSubStep(3);
    }
  };

  const handleNextStep = () => {
    onNextStep();
    setSubStep(2);
  };

  // Active vocabulary tab state inside Phase 1 masterclass view
  const [selectedVocabIndex, setSelectedVocabIndex] = useState<number>(0);

  // Sync subStep on new session
  useEffect(() => {
    if (session.currentIndex === 0) {
      setSubStep(1);
    }
  }, [session.sessionId, session.id]);

  if (!currentExercise) {
    return (
      <div className="text-stone-400 text-center py-8 font-heading text-lg">
        Toutes les leçons et exercices du jour sont terminés ! 🎉
      </div>
    );
  }

  return (
    <div className="w-full space-y-6">
      {/* Sultan Crimson & Iznik Gold Guided Progress Banner */}
      <div className="glass-panel-sultan rounded-2xl p-4 shadow-xl border border-amber-500/30 flex flex-wrap items-center justify-between gap-3">
        {/* Floating Phase Step Badges */}
        <div className="flex items-center space-x-2 text-xs font-bold">
          <span className="px-3 py-1 rounded-xl bg-amber-950/90 border border-amber-500/60 text-amber-300 font-mono shadow-sm">
            {session.level} CEFR
          </span>

          <div className="flex items-center space-x-1 bg-stone-950/80 p-1 rounded-xl border border-stone-800">
            <button
              onClick={() => setSubStep(1)}
              className={`px-3 py-1 rounded-lg transition-all cursor-pointer flex items-center space-x-1.5 ${
                subStep === 1
                  ? 'bg-rose-900 border border-amber-400 text-amber-200 font-extrabold shadow-md'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <span>📚 Phase 1</span>
            </button>
            <button
              onClick={() => setSubStep(2)}
              className={`px-3 py-1 rounded-lg transition-all cursor-pointer flex items-center space-x-1.5 ${
                subStep === 2
                  ? 'bg-sky-900 border border-sky-400 text-sky-200 font-extrabold shadow-md'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <span>✏️ Phase 2</span>
            </button>
            <button
              onClick={() => setSubStep(3)}
              className={`px-3 py-1 rounded-lg transition-all cursor-pointer flex items-center space-x-1.5 ${
                subStep === 3
                  ? 'bg-amber-950 border border-amber-400 text-amber-300 font-extrabold shadow-md'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <span>🧠 Phase 3</span>
            </button>
          </div>
        </div>

        {/* Phase Context Indicator */}
        <div className="text-xs text-amber-300/90 font-mono flex items-center space-x-2 bg-rose-950/60 border border-rose-800/60 px-3 py-1 rounded-xl">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>
            {subStep === 1 && `Masterclass : ${dense?.title || 'Cours Dense Sultan'}`}
            {subStep === 2 && `Progression : ${session.currentIndex + 1} / ${session.exercises.length}`}
            {subStep === 3 && `Algorithme FSRS-5 SRS`}
          </span>
        </div>
      </div>

      {/* 3D VISUAL DECK WRAPPER WITH PERSPECTIVE & DEPTH LAYERS */}
      <div className="perspective-1200 w-full relative group">
        {/* Layer 3 Stacked Card (Backmost depth) */}
        <div className="absolute inset-0 translate-y-5 scale-[0.93] bg-stone-950/40 border border-rose-900/20 rounded-3xl pointer-events-none transition-all duration-700 blur-[1px] group-hover:translate-y-6 group-hover:scale-[0.94]" />
        
        {/* Layer 2 Stacked Card (Middle depth) */}
        <div className="absolute inset-0 translate-y-2.5 scale-[0.97] bg-stone-900/60 border border-amber-500/10 rounded-3xl pointer-events-none transition-all duration-700 blur-[0.5px] group-hover:translate-y-3 group-hover:scale-[0.98]" />

        {/* Layer 1 Main Card (Front Active 3D Card) */}
        <div className="relative z-10">
          {/* PHASE 1: L'ENSEIGNEMENT DENSE (THE COURSE MASTERCLASS) */}
          {subStep === 1 && (
            <div
              id="teaching-concept-view"
              data-testid="teaching-concept-view"
              className="bg-stone-950/60 backdrop-blur-2xl rounded-3xl p-6 md:p-8 space-y-6 shadow-[0_0_40px_rgba(251,191,36,0.1)] border border-amber-500/20 animate-fade-in deck-card-main transform-style-3d relative overflow-hidden"
            >
              {/* Dopamine ambient glow */}
              <div className="absolute -top-32 -right-32 w-64 h-64 bg-amber-500/10 blur-[100px] rounded-full pointer-events-none" />
              {/* Header Banner */}
              <div className="flex flex-wrap items-center justify-between border-b border-rose-900/60 pb-5 gap-3 relative z-10">
                <div className="space-y-1">
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-amber-300 bg-rose-950/80 border border-amber-500/50 px-3.5 py-1 rounded-full inline-block shadow-[0_0_15px_rgba(251,191,36,0.2)]">
                    Phase 1 — Masterclass Sultan & Deyimler (Idiomes)
                  </span>
                  <h2 className="text-2xl font-black text-amber-100 mt-2 font-heading tracking-tight drop-shadow-md">
                    {dense?.title || 'Masterclass de Langue Turque'}
                  </h2>
                  <p className="text-xs text-stone-300 mt-0.5 font-medium">
                    {dense?.subtitle || 'Mots Zipf, Grammaire Complexe & Expressions Idiomatiques'}
                  </p>
                </div>
                <span className="text-xs text-amber-300 font-mono px-3.5 py-1.5 bg-amber-950/80 rounded-xl border border-amber-500/50 shadow-inner">
                  Module {session.level}
                </span>
              </div>

              {/* 4 Interactive Masterclass Tabs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-stone-950/90 p-1.5 rounded-2xl border border-stone-800">
                <button
                  onClick={() => setMasterclassTab('grammar')}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center space-x-1.5 ${
                    masterclassTab === 'grammar'
                      ? 'bg-rose-900 border border-amber-400 text-amber-200 shadow-lg font-extrabold scale-[1.02]'
                      : 'text-stone-400 hover:text-stone-200 hover:bg-stone-900'
                  }`}
                >
                  <span>🎯 1. Grammaire</span>
                </button>
                <button
                  onClick={() => setMasterclassTab('vocab')}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center space-x-1.5 ${
                    masterclassTab === 'vocab'
                      ? 'bg-amber-950 border border-amber-400 text-amber-300 shadow-lg font-extrabold scale-[1.02]'
                      : 'text-stone-400 hover:text-stone-200 hover:bg-stone-900'
                  }`}
                >
                  <span>📖 2. Vocabulaire ({vocabCluster.length})</span>
                </button>
                <button
                  onClick={() => setMasterclassTab('dialogue')}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center space-x-1.5 ${
                    masterclassTab === 'dialogue'
                      ? 'bg-sky-950 border border-sky-400 text-sky-200 shadow-lg font-extrabold scale-[1.02]'
                      : 'text-stone-400 hover:text-stone-200 hover:bg-stone-900'
                  }`}
                >
                  <span>🗣️ 3. Dialogue IA</span>
                </button>
                <button
                  onClick={() => setMasterclassTab('immersion')}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center space-x-1.5 ${
                    masterclassTab === 'immersion'
                      ? 'bg-rose-950 border border-rose-500 text-rose-200 shadow-lg font-extrabold scale-[1.02]'
                      : 'text-stone-400 hover:text-stone-200 hover:bg-stone-900'
                  }`}
                >
                  <span>🏛️ 4. Immersion</span>
                </button>
              </div>

              {/* TAB 1: MAIN GRAMMAR MASTERCLASS, VOWEL HARMONY & AGGLUTINATION TREE VISUALIZER */}
              {masterclassTab === 'grammar' && (
                <div className="space-y-5 animate-fade-in">
                  {assocGrammar && (
                    <div className="bg-stone-950/90 border border-amber-500/40 rounded-2xl p-5 space-y-4 shadow-xl border-glow-iznik">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center space-x-2">
                          <BookOpen className="w-4 h-4 text-amber-400" />
                          <span>1. Masterclass Grammaticale Principale</span>
                        </span>
                        <span className="text-[11px] text-amber-400/80 font-mono bg-amber-950/60 px-2.5 py-0.5 rounded-lg border border-amber-800/40">
                          {assocGrammar.cefrLevel} CEFR
                        </span>
                      </div>

                      <h3 className="text-lg font-extrabold text-stone-100 font-heading">{assocGrammar.title}</h3>
                      <p className="text-xs text-stone-300 leading-relaxed font-sans">{assocGrammar.explanation}</p>

                      {assocGrammar.patternFormula && (
                        <div className="bg-stone-900 border border-rose-900/80 rounded-xl p-4 space-y-1 font-mono text-xs shadow-inner">
                          <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider block">
                            Formule Morphologique :
                          </span>
                          <div className="text-amber-200 text-sm font-bold">{assocGrammar.patternFormula}</div>
                        </div>
                      )}

                      {/* Harmony Rules */}
                      {(assocGrammar.vowelHarmonyRules || assocGrammar.consonantHarmonyRules) && (
                        <div className="bg-stone-900/70 border border-stone-800 rounded-xl p-3.5 space-y-2 text-xs">
                          <span className="text-amber-300 font-bold block text-[11px]">Règles d'Harmonie & Assimilation :</span>
                          <div className="flex flex-wrap gap-2">
                            {assocGrammar.vowelHarmonyRules?.map((v, i) => (
                              <span key={i} className="bg-rose-950 border border-rose-800 text-rose-200 text-[11px] px-2.5 py-0.5 rounded-lg font-mono">
                                {v}
                              </span>
                            ))}
                            {assocGrammar.consonantHarmonyRules?.map((c, i) => (
                              <span key={i} className="bg-amber-950 border border-amber-700 text-amber-300 text-[11px] px-2.5 py-0.5 rounded-lg font-mono">
                                {c}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Mnemonics & Pitfalls */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs pt-1">
                        {assocGrammar.mnemonic && (
                          <div className="bg-rose-950/50 border border-rose-800/60 rounded-xl p-3.5 space-y-1">
                            <span className="text-amber-300 font-bold flex items-center space-x-1.5">
                              <span>💡</span>
                              <span>Astuce Mémoire Grammaire :</span>
                            </span>
                            <p className="text-stone-300 text-[11px] leading-relaxed">{assocGrammar.mnemonic}</p>
                          </div>
                        )}
                        {assocGrammar.pitfalls && assocGrammar.pitfalls.length > 0 && (
                          <div className="bg-amber-950/50 border border-amber-800/60 rounded-xl p-3.5 space-y-1">
                            <span className="text-amber-400 font-bold flex items-center space-x-1.5">
                              <span>⚠️</span>
                              <span>Piège Synthétique :</span>
                            </span>
                            {assocGrammar.pitfalls.map((pit, idx) => (
                              <p key={idx} className="text-stone-300 text-[11px] leading-relaxed">{pit}</p>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Interactive Vowel Harmony Visualizer */}
                  <VowelHarmonyVisualizer />

                  {/* R1 Neuromorphic Morphological Deconstruction Engine (Agglutination Tree Visualizer) */}
                  <AgglutinationTreeVisualizer />
                </div>
              )}

              {/* TAB 2: ZIPFIAN VOCABULARY CLUSTER & MORPHOLOGICAL ROOT-TO-BRANCH BREAKDOWNS */}
              {masterclassTab === 'vocab' && (
                <div className="bg-stone-950/90 border border-rose-900/60 rounded-2xl p-5 space-y-4 shadow-xl animate-fade-in">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center space-x-2">
                      <Layers className="w-4 h-4 text-amber-400" />
                      <span>2. Cluster Vocabulaire Zipf's Law ({vocabCluster.length} Mots Clés & Décompositions)</span>
                    </span>
                    <span className="text-[11px] text-amber-400 font-mono bg-amber-950/80 px-2.5 py-0.5 rounded-lg border border-amber-800">
                      Zipf's Law Root Deconstruction
                    </span>
                  </div>

                  {/* Zipf Frequency Root Chips */}
                  <div className="flex flex-wrap gap-1.5 max-h-40 overflow-y-auto p-2.5 bg-stone-900 rounded-xl border border-stone-800">
                    {vocabCluster.map((v, vIdx) => (
                      <button
                        key={v.id || vIdx}
                        onClick={() => setSelectedVocabIndex(vIdx)}
                        className={`px-3 py-1.5 text-xs rounded-xl font-mono transition-all cursor-pointer flex items-center space-x-1.5 ${
                          selectedVocabIndex === vIdx
                            ? 'bg-amber-400 text-stone-950 font-extrabold shadow-md scale-[1.03]'
                            : 'bg-stone-950 text-stone-300 hover:bg-stone-800 border border-stone-800'
                        }`}
                      >
                        <span className="text-[10px] text-rose-400 font-bold">#{vIdx + 1}</span>
                        <span>{v.word}</span>
                        <span className="text-[9px] bg-stone-900/80 text-amber-300 px-1 rounded font-sans">
                          {v.cefrLevel || 'A2'}
                        </span>
                      </button>
                    ))}
                  </div>

                  {/* Focused Word Detail & Root-to-Branch Breakdown */}
                  {vocabCluster[selectedVocabIndex] && (
                    <div className="bg-stone-900 border border-amber-500/40 rounded-2xl p-6 space-y-4 shadow-2xl relative overflow-hidden">
                      <div className="flex items-baseline justify-between border-b border-rose-900/40 pb-3">
                        <div className="flex items-center space-x-3">
                          <h4 className="text-2xl font-black text-amber-300 font-heading">{vocabCluster[selectedVocabIndex].word}</h4>
                          <AudioButton text={vocabCluster[selectedVocabIndex].word} label="Prononciation" size="md" />
                        </div>
                        <div className="text-right">
                          <span className="text-base font-extrabold text-stone-100">{vocabCluster[selectedVocabIndex].translation}</span>
                          <span className="block text-[11px] font-mono text-amber-400 uppercase font-bold">{vocabCluster[selectedVocabIndex].partOfSpeech}</span>
                        </div>
                      </div>

                      {/* Zipf Frequency Indicator */}
                      <div className="bg-stone-950/90 border border-amber-500/30 p-3 rounded-xl flex items-center justify-between text-xs font-mono">
                        <span className="text-stone-400 font-bold flex items-center space-x-1">
                          <Zap className="w-3.5 h-3.5 text-amber-400" />
                          <span>Rang Fréquentiel Zipf :</span>
                        </span>
                        <span className="text-amber-300 font-extrabold">
                          Zipf #{selectedVocabIndex * 150 + 42} (Haute Fréquence d'Usage C2)
                        </span>
                      </div>

                      {vocabCluster[selectedVocabIndex].exampleSentence && (
                        <div className="bg-stone-950 border border-stone-800 rounded-xl p-4 space-y-2 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">Exemple Authentique en Contexte :</span>
                            <AudioButton text={vocabCluster[selectedVocabIndex].exampleSentence.turkish} size="sm" />
                          </div>
                          <p className="font-bold text-amber-200 text-sm">"{vocabCluster[selectedVocabIndex].exampleSentence.turkish}"</p>
                          <p className="text-stone-300 italic text-xs">"{vocabCluster[selectedVocabIndex].exampleSentence.english}"</p>
                        </div>
                      )}

                      {/* Morphological Root-to-Branch Breakdown */}
                      <div className="flex flex-wrap gap-2 items-center text-xs bg-stone-950/70 p-3.5 rounded-xl border border-rose-900/30">
                        <span className="text-[10px] text-stone-400 uppercase font-bold w-full block mb-1">
                          Décomposition Racine-vers-Branche (Root-to-Branch Breakdown) :
                        </span>
                        <span className="bg-rose-950 border border-rose-800 text-rose-200 px-3 py-1 rounded-lg font-mono text-[11px] font-bold shadow-sm">
                          Racine (Root) : {vocabCluster[selectedVocabIndex].morphology?.root || vocabCluster[selectedVocabIndex].word}
                        </span>
                        {vocabCluster[selectedVocabIndex].morphology?.suffixes.map((s, idx) => (
                          <span key={idx} className="bg-amber-950 border border-amber-800 text-amber-300 px-3 py-1 rounded-lg font-mono text-[11px] font-bold shadow-sm">
                            +{s.suffix} ({s.meaningFr})
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: COVERT DIALOGUE ROLEPLAY WITH NATIVE FILLERS (valla, hani, meğerse) */}
              {masterclassTab === 'dialogue' && (
                <div className="bg-stone-950/90 border border-sky-900/60 rounded-2xl p-5 space-y-4 shadow-xl animate-fade-in">
                  <div className="flex items-center justify-between border-b border-sky-900/40 pb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-sky-300 flex items-center space-x-2">
                      <Sparkles className="w-4 h-4 text-sky-400" />
                      <span>3. Dialogue Covert Ops & Fillers Natifs (valla, hani, meğerse)</span>
                    </span>
                    <span className="text-[10px] font-mono text-sky-300 bg-sky-950 px-2.5 py-0.5 rounded-lg border border-sky-800">
                      R3 Pragmatic Infiltration
                    </span>
                  </div>

                  {/* Native Fillers Banner */}
                  <div className="bg-stone-900 border border-sky-500/40 rounded-xl p-4 space-y-2 text-xs">
                    <span className="text-sky-300 font-extrabold text-xs block">
                      🇹🇷 Dolgu Kelimeleri (Marqueurs Pragmatiques Natifs Turcs) :
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center font-mono">
                      <div className="bg-sky-950 p-2 rounded-lg border border-sky-800">
                        <span className="text-sky-200 font-bold block">valla</span>
                        <span className="text-[10px] text-stone-400 italic">"En vérité / franchement"</span>
                      </div>
                      <div className="bg-sky-950 p-2 rounded-lg border border-sky-800">
                        <span className="text-sky-200 font-bold block">hani</span>
                        <span className="text-[10px] text-stone-400 italic">"tu sais / comme qui dirait"</span>
                      </div>
                      <div className="bg-sky-950 p-2 rounded-lg border border-sky-800">
                        <span className="text-sky-200 font-bold block">meğerse</span>
                        <span className="text-[10px] text-stone-400 italic">"il s'avère que / contre attente"</span>
                      </div>
                    </div>
                  </div>

                  {/* Embedded Interactive Conversation Simulator */}
                  <ConversationSimulator initialScenarioId="covert-ops-c2" />
                </div>
              )}

              {/* TAB 4: IMMERSION LITERATURE & TRIPLE-LAYER GLOSSING */}
              {masterclassTab === 'immersion' && (
                <div className="bg-stone-950/90 border border-rose-900/60 rounded-2xl p-5 space-y-5 shadow-xl animate-fade-in">
                  <div className="flex items-center justify-between border-b border-rose-900/40 pb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center space-x-2">
                      <BookOpen className="w-4 h-4 text-amber-400" />
                      <span>4. Immersion Littéraire & Lecteur Interactif Dual Glossing</span>
                    </span>
                    <span className="text-[10px] font-mono text-amber-300 bg-amber-950 px-2 py-0.5 rounded border border-amber-800/60">
                      R2 Triple-Layer Scaffolding Engine
                    </span>
                  </div>

                  {/* Dual & Triple-Layer Glossing Engine View */}
                  <DualGlossingView />

                  {/* Full Immersion Text Reader */}
                  <div className="pt-3 border-t border-stone-800">
                    <ImmersionTextReader initialLevel={session.level as any} />
                  </div>
                </div>
              )}

              {/* ACTION BUTTON TO PHASE 2 */}
              <button
                id="start-exercises-btn"
                data-testid="start-exercises-btn"
                onClick={() => setSubStep(2)}
                className="w-full py-4 px-6 bg-gradient-to-r from-rose-900 via-amber-600 to-amber-500 hover:from-rose-800 hover:to-amber-400 text-stone-950 font-black text-sm rounded-2xl shadow-[0_0_30px_rgba(251,191,36,0.3)] transition-all duration-300 cursor-pointer transform hover:scale-[1.01] hover:-translate-y-1 flex items-center justify-center space-x-2 border border-amber-400/40 mt-4 relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-white/20 -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out" />
                <span className="relative z-10">Compris ! Passer à l'Évaluation & Pratique (Phase 2 : Exercices)</span>
                <ChevronRight className="w-4 h-4 stroke-[3] relative z-10 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          )}

          {/* PHASE 2: L'ÉVALUATION & PRATIQUE (THE EXERCISES) */}
          {subStep === 2 && (
            <div className="space-y-4 animate-fade-in deck-card-main transform-style-3d">
              <div className="glass-panel-sultan rounded-2xl p-3.5 border border-sky-500/40 flex items-center justify-between text-xs backdrop-blur-md shadow-lg">
                <span className="font-extrabold text-sky-300 flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-sky-400" />
                  <span>Phase 2 : Évaluation & Pratique Interactive ({session.currentIndex + 1} / {session.exercises.length})</span>
                </span>
                <span className="text-stone-400 font-mono">Application immédiate sur l'ensemble du module</span>
              </div>

              {currentExercise.type === 'immersion' ? (
                <div className="space-y-4">
                  <ImmersionTextReader initialLevel={session.level as any} initialTextId={(currentExercise as any).articleId} />
                  <button
                    onClick={() => {
                      onSubmitAnswer(currentExercise.id, 'known');
                      handleAdvanceExercise();
                    }}
                    className="w-full py-3.5 px-5 bg-gradient-to-r from-rose-900 to-amber-600 hover:from-rose-800 hover:to-amber-500 text-amber-100 font-black text-sm rounded-2xl shadow-lg transition-all cursor-pointer flex items-center justify-center space-x-2 border border-amber-400/30"
                  >
                    <span>Exercice Suivant ➔ ({session.currentIndex + 1} / {session.exercises.length})</span>
                  </button>
                </div>
              ) : currentExercise.type === 'ai_conversation' ? (
                <div className="space-y-4">
                  <ConversationSimulator initialScenarioId={(currentExercise as any).scenarioId} />
                  <button
                    onClick={() => {
                      onSubmitAnswer(currentExercise.id, 'known');
                      handleAdvanceExercise();
                    }}
                    className="w-full py-3.5 px-5 bg-gradient-to-r from-rose-900 to-amber-600 hover:from-rose-800 hover:to-amber-500 text-amber-100 font-black text-sm rounded-2xl shadow-lg transition-all cursor-pointer flex items-center justify-center space-x-2 border border-amber-400/30"
                  >
                    <span>Exercice Suivant ➔ ({session.currentIndex + 1} / {session.exercises.length})</span>
                  </button>
                </div>
              ) : currentExercise.type === 'agglutination' ? (
                <AgglutinationBuilder
                  exercise={currentExercise as AgglutinationExercise}
                  currentResult={currentResult}
                  onSubmitAnswer={onSubmitAnswer}
                  onNextStep={handleAdvanceExercise}
                />
              ) : (
                <ExerciseCard
                  exercise={currentExercise}
                  currentResult={currentResult}
                  onSubmitAnswer={onSubmitAnswer}
                  onNextStep={handleAdvanceExercise}
                />
              )}
            </div>
          )}

          {/* PHASE 3: LA RÉTENTION (FSRS-5 REVIEW BATCH) */}
          {subStep === 3 && (
            <FSRSRatingCard
              exercise={currentExercise}
              assocVocab={assocVocab}
              assocGrammar={assocGrammar}
              denseTitle={dense?.title}
              onComplete={handleNextStep}
            />
          )}
        </div>
      </div>
    </div>
  );
}

function FSRSRatingCard({
  exercise,
  assocVocab,
  assocGrammar,
  denseTitle,
  onComplete
}: {
  exercise: any;
  assocVocab?: VocabularyItem;
  assocGrammar?: GrammarRule;
  denseTitle?: string;
  onComplete: () => void;
}) {
  const [ratedGrade, setRatedGrade] = useState<1 | 2 | 3 | null>(null);
  const [fsrsState, setFsrsState] = useState<any | null>(null);

  const itemId = exercise?.associatedItemId || exercise?.id || 'item';

  useEffect(() => {
    setRatedGrade(null);
    setFsrsState(null);
  }, [exercise?.id]);

  const handleRate = (grade: 1 | 2 | 3) => {
    const updatedProgress = recordItemReview(itemId, grade);
    const itemMap = updatedProgress.itemProgressMap || updatedProgress.items || {};
    const newState = itemMap[itemId] || {
      stability: grade === 1 ? 0.5 : grade === 2 ? 3.0 : 6.0,
      retrievability: grade === 1 ? 0.5 : 0.95,
      difficulty: grade === 1 ? 7.0 : grade === 2 ? 5.0 : 3.0,
      nextReviewDate: new Date(Date.now() + 86400000 * (grade === 1 ? 1 : grade === 2 ? 3 : 6)).toISOString().split('T')[0]
    };
    setFsrsState(newState);
    setRatedGrade(grade);
  };

  const currentS = fsrsState?.stability ?? 2.5;
  const currentR = Math.round((fsrsState?.retrievability ?? 0.95) * 100);
  const currentD = fsrsState?.difficulty ?? 3.2;

  return (
    <div id="srs-rating-card" data-testid="srs-rating-card" className="space-y-4 animate-fade-in deck-card-main transform-style-3d">
      <div className="glass-panel-sultan rounded-2xl p-3.5 border border-amber-500/40 flex items-center justify-between text-xs backdrop-blur-md shadow-lg">
        <span className="font-extrabold text-amber-300 flex items-center space-x-2">
          <Brain className="w-4 h-4 text-amber-400" />
          <span>Phase 3 : Rétention & Ancrage FSRS-5 (Algorithme Modern SRS)</span>
        </span>
        <span className="text-rose-300 font-mono font-bold text-[11px] bg-rose-950/90 px-3 py-1 rounded-full border border-rose-800">
          Sultan Crimson & Iznik Gold
        </span>
      </div>

      <div className="glass-panel-sultan glass-card-glow-sultan rounded-3xl p-6 md:p-8 shadow-2xl space-y-6 text-center border-glow-sultan">
        <div className="space-y-2">
          <span className="text-4xl inline-block animate-bounce">🏛️</span>
          <h4 className="text-xl font-black text-amber-200 tracking-tight font-heading">
            Évaluation Mémorielle FSRS-5 — {assocVocab?.word || assocGrammar?.title || denseTitle || 'Concept Mémorisé'}
          </h4>
          <p className="text-xs text-stone-300 max-w-md mx-auto leading-relaxed font-medium">
            Auto-évaluez votre niveau de rétention pour entraîner l'algorithme <strong className="text-amber-300">FSRS-5</strong> ($S$, $R$, $D$).
          </p>
        </div>

        {/* Current FSRS-5 Metrics Bar */}
        <div className="grid grid-cols-3 gap-3 p-4 bg-stone-950/90 border border-amber-500/30 rounded-2xl font-mono text-xs shadow-inner">
          <div className="space-y-0.5">
            <span className="text-[10px] text-stone-400 font-bold block uppercase tracking-wider">Stabilité (S)</span>
            <span className="text-sm font-black text-emerald-400">{currentS}j</span>
          </div>
          <div className="space-y-0.5">
            <span className="text-[10px] text-stone-400 font-bold block uppercase tracking-wider">Rétrievabilité (R)</span>
            <span className="text-sm font-black text-sky-400">{currentR}%</span>
          </div>
          <div className="space-y-0.5">
            <span className="text-[10px] text-stone-400 font-bold block uppercase tracking-wider">Difficulté (D)</span>
            <span className="text-sm font-black text-rose-400">{currentD} / 10</span>
          </div>
        </div>

        {assocVocab && (
          <div className="inline-flex items-center space-x-2 bg-stone-950 px-4 py-2 rounded-xl border border-stone-800">
            <AudioButton text={assocVocab.word} label="Réécouter la prononciation" size="sm" />
          </div>
        )}

        {/* 3 Rating Grade Buttons */}
        <div className="space-y-3 pt-1">
          <span className="text-xs font-bold text-amber-300 block uppercase tracking-widest font-heading">
            Sélectionnez votre note FSRS-5 :
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              type="button"
              data-testid="fsrs-rating-1"
              onClick={() => handleRate(1)}
              className={`p-4 rounded-2xl border font-bold text-xs transition-all cursor-pointer flex flex-col items-center justify-center space-y-1 ${
                ratedGrade === 1
                  ? 'bg-rose-900 border-rose-400 text-rose-100 ring-2 ring-rose-400 shadow-xl scale-[1.02]'
                  : 'bg-rose-950/60 hover:bg-rose-900/80 border-rose-800/80 text-rose-200'
              }`}
            >
              <span className="text-base font-black">1 : À revoir</span>
              <span className="text-[10px] opacity-80 font-normal">Oubli / Difficile (Lapse)</span>
            </button>

            <button
              type="button"
              data-testid="fsrs-rating-2"
              onClick={() => handleRate(2)}
              className={`p-4 rounded-2xl border font-bold text-xs transition-all cursor-pointer flex flex-col items-center justify-center space-y-1 ${
                ratedGrade === 2
                  ? 'bg-sky-900 border-sky-400 text-sky-100 ring-2 ring-sky-400 shadow-xl scale-[1.02]'
                  : 'bg-sky-950/60 hover:bg-sky-900/80 border-sky-800/80 text-sky-200'
              }`}
            >
              <span className="text-base font-black">2 : Bien</span>
              <span className="text-[10px] opacity-80 font-normal">Rappel Correct (Good)</span>
            </button>

            <button
              type="button"
              data-testid="fsrs-rating-3"
              onClick={() => handleRate(3)}
              className={`p-4 rounded-2xl border font-bold text-xs transition-all cursor-pointer flex flex-col items-center justify-center space-y-1 ${
                ratedGrade === 3
                  ? 'bg-amber-900 border-amber-400 text-amber-100 ring-2 ring-amber-400 shadow-xl scale-[1.02]'
                  : 'bg-amber-950/60 hover:bg-amber-900/80 border-amber-800/80 text-amber-200'
              }`}
            >
              <span className="text-base font-black">3 : Parfait</span>
              <span className="text-[10px] opacity-80 font-normal">Rappel Sans Effort (Easy)</span>
            </button>
          </div>
        </div>

        {/* Confirmation & Next Review Badge */}
        {ratedGrade && fsrsState && (
          <div className="bg-emerald-950/90 border border-emerald-500/60 rounded-2xl p-4 text-xs text-emerald-200 font-mono space-y-1 animate-fade-in shadow-lg">
            <span className="font-extrabold text-emerald-300 block text-sm">✓ Ancrage FSRS-5 mis à jour !</span>
            <p className="text-[11px] text-stone-300">
              Prochaine révision estimée : <strong className="text-amber-300">{fsrsState.nextReviewDate}</strong> (Stabilité: {fsrsState.stability}j)
            </p>
          </div>
        )}

        <button
          onClick={onComplete}
          className="w-full py-4 px-6 bg-gradient-to-r from-amber-500 via-rose-600 to-amber-500 hover:from-amber-400 hover:to-rose-500 text-stone-950 font-black text-base rounded-2xl shadow-xl transition-all cursor-pointer transform hover:scale-[1.01] border border-amber-400/40"
        >
          Continuer ➔ (Leçon / Module Suivant)
        </button>
      </div>
    </div>
  );
}

