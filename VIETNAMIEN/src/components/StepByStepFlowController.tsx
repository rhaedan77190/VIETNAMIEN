import React, { useState, useEffect } from 'react';
import type { DailySession } from '../engine/types';
import type { VocabularyItem, GrammarRule } from '../types';
import { AudioButton } from './AudioButton';
import { ToneVisualizer } from './ToneVisualizer';
import { SocialPronounsMatrix } from './SocialPronounsMatrix';
import { ClassifierBuilder } from './ClassifierBuilder';
import { HanVietExplorer } from './HanVietExplorer';
import { DualGlossingView } from './DualGlossingView';
import { CovertDialogue } from './CovertDialogue';
import { ExerciseCard } from './cards/ExerciseCard';
import { InlineFeedbackCard } from './cards/InlineFeedbackCard';
import { updateFSRSState, type FSRSState } from '../engine/fsrs';
import { loadUserProgress, saveUserProgress, logExerciseToHistory } from '../engine/progress';
import { ArrowRight, BookOpen, GraduationCap, CheckCircle2, RotateCcw, Sparkles, MessageSquare, Layers, Network } from 'lucide-react';

interface StepByStepFlowControllerProps {
  session: DailySession;
  onNextStep: () => void;
}

type MicroStep = 1 | 2 | 3;
type MasterclassTab = 'grammar_visualizer' | 'vocab_cluster' | 'covert_dialogue' | 'immersion_literature';

export const StepByStepFlowController: React.FC<StepByStepFlowControllerProps> = ({
  session,
  onNextStep
}) => {
  const [sessionState, setSessionState] = useState<DailySession>(session);

  useEffect(() => {
    setSessionState(session);
  }, [session]);

  const currentExercise = sessionState.exercises[sessionState.currentIndex] || sessionState.exercises[0];
  const dense = sessionState.denseLesson;

  const [subStep, setSubStep] = useState<MicroStep>(() => (sessionState.currentIndex === 0 ? 1 : 2));
  const [selectedVocabIndex, setSelectedVocabIndex] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<MasterclassTab>('grammar_visualizer');

  const [feedback, setFeedback] = useState<{
    show: boolean;
    isCorrect: boolean;
    targetAnswer: string;
    userAnswer?: string;
    explanation?: string;
  }>({ show: false, isCorrect: false, targetAnswer: '' });

  const vocabCluster: VocabularyItem[] = dense?.vocabularyCluster || sessionState.vocabularyItems || [];
  const assocGrammar: GrammarRule | undefined = dense?.grammarMasterclass || sessionState.grammarRules[0];

  useEffect(() => {
    if (sessionState.currentIndex === 0) {
      setSubStep(1);
    }
  }, [sessionState.sessionId, sessionState.id, sessionState.currentIndex]);

  const handleAnswerSubmit = (userAnswer: string, isCorrect: boolean) => {
    setFeedback({
      show: true,
      isCorrect,
      targetAnswer: currentExercise.targetAnswer,
      userAnswer,
      explanation: currentExercise.explanation
    });

    try {
      logExerciseToHistory({
        exerciseId: currentExercise.id,
        prompt: currentExercise.prompt,
        targetAnswer: currentExercise.targetAnswer,
        userAnswer,
        isCorrect,
        rating: isCorrect ? 3 : 1,
        level: sessionState.level
      });
    } catch (e) {}

    setSessionState(prev => ({
      ...prev,
      results: [
        ...prev.results,
        {
          exerciseId: currentExercise.id,
          isCorrect,
          userAnswer,
          correctAnswer: currentExercise.targetAnswer
        }
      ]
    }));
  };

  const handleNextFromFeedback = () => {
    setFeedback({ show: false, isCorrect: false, targetAnswer: '' });

    if (sessionState.currentIndex + 1 < sessionState.exercises.length) {
      setSessionState(prev => ({
        ...prev,
        currentIndex: prev.currentIndex + 1
      }));
      setSubStep(2);
    } else {
      setSubStep(3);
    }
  };

  const handleFinishSession = (ratingGrade: 1 | 2 | 3 = 3) => {
    const progress = loadUserProgress();
    const todayStr = new Date().toISOString().split('T')[0];

    sessionState.exercises.forEach(ex => {
      if (ex.associatedItemId) {
        const currentFSRS = progress.itemProgressMap[ex.associatedItemId] as unknown as FSRSState | undefined;
        const newFSRS = updateFSRSState(currentFSRS, ratingGrade, todayStr);
        newFSRS.itemId = ex.associatedItemId;
        progress.itemProgressMap[ex.associatedItemId] = newFSRS as any;

        if ((newFSRS.mastered || newFSRS.stability >= 21) && !progress.masteredItemIds.includes(ex.associatedItemId)) {
          progress.masteredItemIds.push(ex.associatedItemId);
        }
      }
    });

    progress.totalExercisesCompleted += sessionState.exercises.length;
    saveUserProgress(progress);

    setSessionState(prev => ({
      ...prev,
      isCompleted: true,
      completed: true
    }));
    onNextStep();
  };

  if (!currentExercise) {
    return (
      <div className="p-8 text-center text-slate-400 glass-panel rounded-2xl">
        Aucun exercice disponible pour ce module.
      </div>
    );
  }

  return (
    <div className="w-full space-y-6">
      {/* Step Banner */}
      <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-lg backdrop-blur-md">
        <div className="flex items-center space-x-3 text-xs font-bold">
          <span className="px-3 py-1 bg-rose-950/90 border border-rose-700/80 text-rose-300 rounded-full font-mono uppercase tracking-wider shadow-sm">
            {sessionState.level} CEFR
          </span>
          <span className="text-slate-200">
            {subStep === 1 && '📚 Phase 1 : Masterclass 4-Onglets & Immersion C2'}
            {subStep === 2 && '✏️ Phase 2 : Évaluation & Pratique Interactive'}
            {subStep === 3 && '🧠 Phase 3 : Rétention FSRS-5 & Ancrage Mémoriel'}
          </span>
        </div>

        <div className="text-xs font-mono text-slate-400">
          {subStep === 1 && `Module : ${dense?.title || 'Masterclass Vietnamien C2'}`}
          {subStep === 2 && `Progression : ${sessionState.currentIndex + 1} / ${sessionState.exercises.length}`}
          {subStep === 3 && `Algorithme FSRS-5 Active`}
        </div>
      </div>

      {/* PHASE 1: THE 4-TAB MASTERCLASS VIEW */}
      {subStep === 1 && (
        <div className="bg-slate-900/40 border border-slate-700/50 rounded-3xl p-6 sm:p-8 shadow-[0_0_40px_rgba(16,185,129,0.15)] space-y-6 animate-fade-in backdrop-blur-3xl relative overflow-hidden group">
          {/* Neon Glow Background Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-transparent to-rose-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800/80 pb-4 gap-3 relative z-10">
            <div>
              <span className="text-[11px] font-black uppercase tracking-widest text-emerald-400 bg-emerald-950/80 border border-emerald-500/30 px-3.5 py-1 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                Phase 1 — Masterclass 4-Onglets (Hanoï C2) & Thành Ngữ
              </span>
              <h2 className="text-2xl font-black text-slate-100 mt-2">{dense?.title || 'Masterclass de Vietnamien du Nord (Hanoï)'}</h2>
              <p className="text-xs text-slate-400 mt-0.5">{dense?.subtitle || '6 Tons, Racine Hán-Việt, Fillers & Dual Glossing'}</p>
            </div>
            <span className="self-start sm:self-auto text-xs text-emerald-300 font-mono px-3.5 py-1.5 bg-emerald-950/80 rounded-xl border border-emerald-800 shadow-sm">
              Niveau {session.level}
            </span>
          </div>

          {/* 4-Tab Masterclass Navigation Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-slate-950/90 p-1.5 rounded-2xl border border-slate-800">
            <button
              onClick={() => setActiveTab('grammar_visualizer')}
              className={`py-3 px-3 rounded-xl text-xs font-bold transition-all duration-300 cursor-pointer flex items-center justify-center space-x-1.5 ${
                activeTab === 'grammar_visualizer'
                  ? 'bg-rose-950/80 border border-rose-500/60 text-rose-300 shadow-[0_0_20px_rgba(244,63,94,0.3)] font-extrabold scale-[1.03] transform'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/50 hover:scale-[1.01]'
              }`}
            >
              <span className="group-hover:animate-pulse">🎯 Tab 1: Grammaire & Visuels</span>
            </button>

            <button
              onClick={() => setActiveTab('vocab_cluster')}
              className={`py-3 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center space-x-1.5 ${
                activeTab === 'vocab_cluster'
                  ? 'bg-emerald-950 border border-emerald-500 text-emerald-300 shadow-lg font-extrabold scale-[1.02]'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              <span>📚 Tab 2: Vocab & Hán-Việt</span>
            </button>

            <button
              onClick={() => setActiveTab('covert_dialogue')}
              className={`py-3 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center space-x-1.5 ${
                activeTab === 'covert_dialogue'
                  ? 'bg-purple-950 border border-purple-500 text-purple-300 shadow-lg font-extrabold scale-[1.02]'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              <span>🕵️ Tab 3: Covert Dialogue</span>
            </button>

            <button
              onClick={() => setActiveTab('immersion_literature')}
              className={`py-3 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center space-x-1.5 ${
                activeTab === 'immersion_literature'
                  ? 'bg-teal-950 border border-teal-500 text-teal-300 shadow-lg font-extrabold scale-[1.02]'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              <span>📜 Tab 4: Dual Glossing</span>
            </button>
          </div>

          {/* TAB 1: GRAMMAR & VISUALIZER (Grammar Rules, ToneVisualizer, SocialPronounsMatrix & ClassifierBuilder) */}
          {activeTab === 'grammar_visualizer' && (
            <div className="space-y-6 animate-fade-in">
              {assocGrammar && (
                <div className="bg-slate-950/80 border border-rose-900/50 rounded-2xl p-5 space-y-4 shadow-md">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center space-x-1.5">
                      <GraduationCap className="w-4 h-4 text-rose-400" />
                      <span>Masterclass Grammaticale & Syntaxique Hanoï</span>
                    </span>
                    <span className="text-[11px] text-slate-400 font-mono">{assocGrammar.cefrLevel} CEFR</span>
                  </div>

                  <h3 className="text-lg font-extrabold text-slate-100">{assocGrammar.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{assocGrammar.explanation}</p>

                  {assocGrammar.patternFormula && (
                    <div className="bg-slate-900/90 border border-rose-900/80 rounded-xl p-4 space-y-1 font-mono text-xs">
                      <span className="text-[10px] font-bold text-rose-400 uppercase tracking-wider block">Formule Morphologique :</span>
                      <div className="text-rose-200 text-sm font-bold">{assocGrammar.patternFormula}</div>
                    </div>
                  )}

                  {assocGrammar.hanoiUsageNote && (
                    <div className="bg-amber-950/40 border border-amber-800/50 rounded-xl p-3.5 space-y-1 text-xs">
                      <span className="text-amber-400 font-bold flex items-center space-x-1">
                        <span>🗣️</span>
                        <span>Usage Spécifique à Hanoï :</span>
                      </span>
                      <p className="text-slate-300 text-[11px] leading-relaxed">{assocGrammar.hanoiUsageNote}</p>
                    </div>
                  )}
                </div>
              )}

              {/* Integrated Visualizers Grid */}
              <div className="space-y-6">
                <ToneVisualizer />
                <SocialPronounsMatrix />
                <ClassifierBuilder />
              </div>
            </div>
          )}

          {/* TAB 2: VOCAB CLUSTER & HÁN-VIỆT MORPHEME TREE EXPLORER */}
          {activeTab === 'vocab_cluster' && (
            <div className="space-y-6 animate-fade-in">
              <div className="bg-slate-950/80 border border-slate-800/80 rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center space-x-1.5">
                    <BookOpen className="w-4 h-4 text-rose-400" />
                    <span>Cluster Vocabulaire du Module ({vocabCluster.length} Mots)</span>
                  </span>
                  <span className="text-[11px] text-slate-400 font-mono">Accent du Nord (Hanoï)</span>
                </div>

                <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto p-1.5 bg-slate-900/90 rounded-xl border border-slate-800/80">
                  {vocabCluster.map((v, vIdx) => (
                    <button
                      key={v.id || vIdx}
                      onClick={() => setSelectedVocabIndex(vIdx)}
                      className={`px-3 py-1.5 text-xs rounded-xl font-mono transition-all cursor-pointer ${
                        selectedVocabIndex === vIdx
                          ? 'bg-emerald-400 text-slate-950 font-black shadow-md scale-[1.03]'
                          : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-slate-800/80'
                      }`}
                    >
                      {v.word}
                    </button>
                  ))}
                </div>

                {vocabCluster[selectedVocabIndex] && (
                  <div className="bg-slate-900/90 border border-rose-900/60 rounded-2xl p-6 space-y-4 shadow-xl">
                    <div className="flex items-baseline justify-between border-b border-slate-800 pb-3">
                      <div className="flex items-center space-x-3">
                        <h4 className="text-2xl font-black text-rose-300">{vocabCluster[selectedVocabIndex].word}</h4>
                        <AudioButton text={vocabCluster[selectedVocabIndex].word} size="md" showSpeedToggles={true} />
                      </div>
                      <div className="text-right">
                        <span className="text-base font-extrabold text-slate-100">{vocabCluster[selectedVocabIndex].translation}</span>
                        <span className="block text-[10px] font-mono text-teal-400 uppercase font-bold">{vocabCluster[selectedVocabIndex].partOfSpeech}</span>
                      </div>
                    </div>

                    {vocabCluster[selectedVocabIndex].exampleSentence && (
                      <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-4 space-y-2 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">Exemple Authentique à Hanoï :</span>
                          <AudioButton text={vocabCluster[selectedVocabIndex].exampleSentence.vietnamese} size="sm" showSpeedToggles={true} />
                        </div>
                        <p className="font-bold text-rose-200 text-sm">"{vocabCluster[selectedVocabIndex].exampleSentence.vietnamese}"</p>
                        <p className="text-slate-400 italic">"{vocabCluster[selectedVocabIndex].exampleSentence.french}"</p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* R1 Neuromorphic Morphological Deconstruction Engine (HanVietExplorer) */}
              <HanVietExplorer />
            </div>
          )}

          {/* TAB 3: COVERT DIALOGUE ROLEPLAY WITH NATIVE FILLERS (chém gió, ạ) */}
          {activeTab === 'covert_dialogue' && <CovertDialogue />}

          {/* TAB 4: IMMERSION LITERATURE & DUAL-LAYER GLOSSING (DualGlossingView) */}
          {activeTab === 'immersion_literature' && <DualGlossingView />}

          {/* SINGLE PROMINENT ACTION BUTTON TO PHASE 2 */}
          <button
            onClick={() => setSubStep(2)}
            className="w-full py-4 px-6 bg-gradient-to-r from-emerald-500 via-teal-500 to-rose-500 hover:from-emerald-400 hover:to-rose-400 text-slate-950 font-black text-sm rounded-2xl shadow-[0_0_25px_rgba(16,185,129,0.4)] transition-all duration-300 cursor-pointer transform hover:scale-[1.01] hover:-translate-y-0.5 flex items-center justify-center space-x-2 mt-4 relative z-10 overflow-hidden group"
          >
            <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />
            <span>Compris ! Passer à l'Évaluation & Pratique (Phase 2 : Exercices) ➔</span>
            <ArrowRight className="w-4 h-4 text-slate-950" />
          </button>
        </div>
      )}

      {/* PHASE 2: L'ÉVALUATION & PRATIQUE */}
      {subStep === 2 && (
        <div className="space-y-4">
          <div className="bg-rose-950/60 border border-rose-800/60 rounded-xl p-3 flex items-center justify-between text-xs backdrop-blur-md">
            <span className="font-bold text-rose-300">Phase 2 : Évaluation & Pratique Interactive ({sessionState.currentIndex + 1} / {sessionState.exercises.length})</span>
            <span className="text-slate-400 font-mono">Nord Dialect Application</span>
          </div>

          {!feedback.show ? (
            <ExerciseCard key={currentExercise.id} exercise={currentExercise} onAnswer={handleAnswerSubmit} />
          ) : (
            <InlineFeedbackCard
              isCorrect={feedback.isCorrect}
              targetAnswer={feedback.targetAnswer}
              userAnswer={feedback.userAnswer}
              explanation={feedback.explanation}
              onNext={handleNextFromFeedback}
            />
          )}
        </div>
      )}

      {/* PHASE 3: LA RÉTENTION SRS */}
      {subStep === 3 && (
        <div className="space-y-4 animate-fade-in">
          <div className="bg-amber-950/60 border border-amber-800/60 rounded-xl p-3 flex items-center justify-between text-xs backdrop-blur-md">
            <span className="font-bold text-emerald-300">Phase 3 : La Rétention & Ancrage FSRS-5</span>
            <span className="text-slate-400 font-mono">Algorithme FSRS-5 Active</span>
          </div>

          <div className="bg-slate-900/60 border border-emerald-500/30 rounded-3xl p-8 shadow-[0_0_40px_rgba(16,185,129,0.15)] space-y-6 text-center backdrop-blur-3xl relative overflow-hidden">
            {/* Dopamine Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-emerald-500/10 blur-[80px] rounded-full pointer-events-none" />
            
            <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-tr from-emerald-900 via-teal-800 to-rose-900 border border-emerald-500/50 flex items-center justify-center text-3xl shadow-[0_0_25px_rgba(16,185,129,0.3)] relative z-10 animate-bounce-slow">
              🧠
            </div>
            <h4 className="text-xl font-black text-slate-100">
              Évaluez Votre Mémorisation FSRS-5 du Module
            </h4>
            <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
              Sélectionnez la qualité de votre rappel pour ajuster la stabilité <span className="text-emerald-400 font-mono font-bold">S</span> et la révisabilité <span className="text-rose-400 font-mono font-bold">R(t)</span> selon FSRS-5 :
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-lg mx-auto pt-2">
              <button
                type="button"
                onClick={() => handleFinishSession(1)}
                className="p-4 rounded-2xl bg-rose-950/80 border border-rose-800 hover:border-rose-500 text-rose-200 transition-all cursor-pointer shadow-lg space-y-1 hover:scale-[1.02]"
              >
                <div className="text-lg font-black flex items-center justify-center space-x-1 text-rose-400">
                  <RotateCcw className="w-4 h-4" />
                  <span>1: À revoir</span>
                </div>
                <span className="text-[10px] text-slate-400 block">Ajustement stabilité courte</span>
              </button>

              <button
                type="button"
                onClick={() => handleFinishSession(2)}
                className="p-4 rounded-2xl bg-teal-950/80 border border-teal-800 hover:border-teal-500 text-teal-200 transition-all cursor-pointer shadow-lg space-y-1 hover:scale-[1.02]"
              >
                <div className="text-lg font-black flex items-center justify-center space-x-1 text-teal-300">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>2: Bien</span>
                </div>
                <span className="text-[10px] text-slate-400 block">Rappel correct standard</span>
              </button>

              <button
                type="button"
                onClick={() => handleFinishSession(3)}
                className="p-4 rounded-2xl bg-emerald-950/80 border border-emerald-700 hover:border-emerald-400 text-emerald-100 transition-all cursor-pointer shadow-lg space-y-1 hover:scale-[1.02] ring-1 ring-emerald-500/40"
              >
                <div className="text-lg font-black flex items-center justify-center space-x-1 text-emerald-400">
                  <Sparkles className="w-4 h-4" />
                  <span>3: Parfait</span>
                </div>
                <span className="text-[10px] text-emerald-300/80 block">Incrémentation optimale</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StepByStepFlowController;
