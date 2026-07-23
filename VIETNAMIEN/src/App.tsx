import React, { useState, useMemo } from 'react';
import { loadUserProgress, updateStreak, saveUserProgress, loadActiveSession, saveActiveSession, clearActiveSession } from './engine/progress';
import { calculateNextDailySession } from './engine/scheduler';
import type { DailySession, SessionCompletionSummary } from './engine/types';
import type { CEFRLevel } from './types/curriculum';
import { getAllVocabularyItems } from './data/curriculum/repository';
import { ProgressHeader } from './components/ProgressHeader';
import { StepByStepFlowController } from './components/StepByStepFlowController';
import { CompletionView } from './components/cards/CompletionView';
import { VocabularyVaultDrawer } from './components/VocabularyVaultDrawer';

export function App() {
  const [userProgress, setUserProgress] = useState(() => {
    const loaded = loadUserProgress();
    return updateStreak(loaded);
  });

  const [activeSession, setActiveSession] = useState<DailySession>(() => {
    const saved = loadActiveSession();
    if (saved && saved.level === userProgress.currentLevel && Array.isArray(saved.exercises) && saved.exercises.length > 0) {
      return saved;
    }
    const newSession = calculateNextDailySession(userProgress);
    saveActiveSession(newSession);
    return newSession;
  });

  const [isVaultOpen, setIsVaultOpen] = useState<boolean>(false);
  const allVocab = useMemo(() => getAllVocabularyItems(), []);

  const masteredCount = useMemo(() => {
    const map = userProgress.itemProgressMap || {};
    const set = new Set(userProgress.masteredItemIds || []);
    return allVocab.filter(item => {
      const srs = map[item.id];
      return (srs?.intervalDays || 0) >= 3 || set.has(item.id);
    }).length;
  }, [allVocab, userProgress]);

  const completionSummary: SessionCompletionSummary | null = useMemo(() => {
    if (!activeSession.isCompleted) return null;
    const correctCount = activeSession.results.filter(r => r.isCorrect).length;
    const total = activeSession.exercises.length || 1;
    const pct = Math.round((correctCount / total) * 100);

    return {
      sessionId: activeSession.sessionId,
      date: activeSession.date,
      level: activeSession.level,
      totalExercises: total,
      correctCount,
      accuracyPercentage: pct,
      streakCount: userProgress.streakCount,
      srsUpdatedCount: activeSession.exercises.length
    };
  }, [activeSession, userProgress.streakCount]);

  const handleNextStep = () => {
    const updated = loadUserProgress();
    setUserProgress(updated);
  };

  const handleSelectLevel = (newLevel: CEFRLevel) => {
    const updatedProgress = {
      ...userProgress,
      currentLevel: newLevel
    };
    saveUserProgress(updatedProgress);
    setUserProgress(updatedProgress);
    const newSess = calculateNextDailySession(updatedProgress);
    saveActiveSession(newSess);
    setActiveSession(newSess);
  };

  const handleContinueNextSession = () => {
    const updatedProgress = loadUserProgress();
    setUserProgress(updatedProgress);
    const newSess = calculateNextDailySession(updatedProgress);
    saveActiveSession(newSess);
    setActiveSession(newSess);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-rose-500 selection:text-white">
      {/* Top Header */}
      <ProgressHeader
        currentLevel={userProgress.currentLevel}
        streakDays={userProgress.streakCount}
        masteredCount={masteredCount}
        totalVocabCount={allVocab.length}
        onOpenVault={() => setIsVaultOpen(true)}
        onSelectLevel={handleSelectLevel}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-8 flex flex-col justify-center">
        {!activeSession.isCompleted ? (
          <StepByStepFlowController
            session={activeSession}
            onNextStep={handleNextStep}
          />
        ) : (
          completionSummary && (
            <CompletionView
              summary={completionSummary}
              onContinueNextSession={handleContinueNextSession}
            />
          )
        )}
      </main>

      {/* Vocabulary Vault Drawer */}
      <VocabularyVaultDrawer
        isOpen={isVaultOpen}
        onClose={() => setIsVaultOpen(false)}
      />

      {/* Footer */}
      <footer className="py-4 text-center text-xs text-slate-500 border-t border-slate-900/80 backdrop-blur-md">
        Vietnamien du Nord (Hanoï) • Apprentissage Guidé Zéro-Friction (A1-C2) • Écosystème Langues
      </footer>
    </div>
  );
}

export default App;
