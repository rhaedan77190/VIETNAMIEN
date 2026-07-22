import { useState, useEffect } from 'react';
import { getCurrentDailySession, submitAnswer, completeDailySession } from '../engine/ui';
import { loadUserProgress } from '../engine/progress';
import { DailySession, ExerciseResult, SessionCompletionSummary } from '../engine/types';
import { ProgressHeader } from './ProgressHeader';
import { StepByStepFlowController } from './StepByStepFlowController';
import { CompletionView } from './cards/CompletionView';

export function ZeroChoiceContainer() {
  const [session, setSession] = useState<DailySession | null>(null);
  const [userProgress, setUserProgress] = useState(loadUserProgress());
  const [summary, setSummary] = useState<SessionCompletionSummary | null>(null);
  const [currentResult, setCurrentResult] = useState<ExerciseResult | null>(null);

  useEffect(() => {
    const activeSession = getCurrentDailySession();
    setSession(activeSession);
    if (activeSession.completed || activeSession.isCompleted || activeSession.currentIndex >= activeSession.exercises.length) {
      const completionSummary = completeDailySession();
      setSummary(completionSummary);
    }
  }, []);

  if (!session) {
    return <div className="text-slate-400 animate-pulse text-center py-10">Chargement du cours guidé du jour...</div>;
  }

  const isCompleted = session.completed || session.isCompleted || session.currentIndex >= session.exercises.length;

  const handleAnswerSubmit = (exerciseId: string, answer: string) => {
    const result = submitAnswer(exerciseId, answer);
    setCurrentResult(result);
    const updatedSession = getCurrentDailySession();
    setSession({ ...updatedSession });
    setUserProgress(loadUserProgress());

    if (updatedSession.completed || updatedSession.isCompleted || updatedSession.currentIndex >= updatedSession.exercises.length) {
      const completionSummary = completeDailySession();
      setSummary(completionSummary);
    }
  };

  const handleNextStep = () => {
    setCurrentResult(null);
  };

  return (
    <div className="w-full max-w-3xl mx-auto space-y-6">
      <ProgressHeader
        level={session.level}
        streakDays={userProgress.streakDays || userProgress.streakCount || 0}
        currentIndex={session.currentIndex}
        totalExercises={session.exercises.length}
        userProgress={userProgress}
      />

      <main id="app-main" className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl backdrop-blur-xl">
        {isCompleted && summary ? (
          <CompletionView summary={summary} />
        ) : (
          <StepByStepFlowController
            session={session}
            currentResult={currentResult}
            onSubmitAnswer={handleAnswerSubmit}
            onNextStep={handleNextStep}
          />
        )}
      </main>
    </div>
  );
}
