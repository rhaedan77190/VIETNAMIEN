import { useState, useEffect } from 'react';
import { Exercise, AgglutinationExercise } from '../../types/curriculum';
import { ExerciseResult } from '../../engine/types';
import { InlineFeedbackCard } from './InlineFeedbackCard';
import { AudioButton } from '../AudioButton';
import { AgglutinationBuilder } from '../AgglutinationBuilder';
import { ImmersionTextReader } from '../ImmersionTextReader';
import { ConversationSimulator } from '../ConversationSimulator';

interface ExerciseCardProps {
  exercise: Exercise;
  currentResult: ExerciseResult | null;
  onSubmitAnswer: (exerciseId: string, answer: string) => void;
  onNextStep: () => void;
}

export function ExerciseCard({
  exercise,
  currentResult,
  onSubmitAnswer,
  onNextStep
}: ExerciseCardProps) {
  if (exercise.type === 'agglutination') {
    return (
      <AgglutinationBuilder
        exercise={exercise as AgglutinationExercise}
        currentResult={currentResult}
        onSubmitAnswer={onSubmitAnswer}
        onNextStep={onNextStep}
      />
    );
  }
  if ((exercise.type as string) === 'immersion_reader' || (exercise.type as string) === 'immersion') {
    return (
      <div className="space-y-4">
        <ImmersionTextReader />
        <button
          type="button"
          onClick={() => {
            onSubmitAnswer(exercise.id, 'known');
            onNextStep();
          }}
          className="w-full py-4 px-6 bg-gradient-to-r from-rose-900 to-amber-600 hover:from-rose-800 hover:to-amber-500 text-amber-100 font-black text-sm rounded-2xl shadow-xl transition-all cursor-pointer flex items-center justify-center space-x-2 border border-amber-400/40"
        >
          <span>Exercice Suivant ➔</span>
        </button>
      </div>
    );
  }
  if ((exercise.type as string) === 'ai_conversation' || (exercise.type as string) === 'conversation') {
    return (
      <div className="space-y-4">
        <ConversationSimulator />
        <button
          type="button"
          onClick={() => {
            onSubmitAnswer(exercise.id, 'known');
            onNextStep();
          }}
          className="w-full py-4 px-6 bg-gradient-to-r from-rose-900 to-amber-600 hover:from-rose-800 hover:to-amber-500 text-amber-100 font-black text-sm rounded-2xl shadow-xl transition-all cursor-pointer flex items-center justify-center space-x-2 border border-amber-400/40"
        >
          <span>Exercice Suivant ➔</span>
        </button>
      </div>
    );
  }
  const [userAnswer, setUserAnswer] = useState('');
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [orderedTokens, setOrderedTokens] = useState<string[]>([]);
  const [flashcardFlipped, setFlashcardFlipped] = useState(false);

  useEffect(() => {
    setUserAnswer('');
    setSelectedOption(null);
    setFlashcardFlipped(false);
    if (exercise.type === 'sentence_ordering' && exercise.shuffledTokens) {
      setOrderedTokens([]);
    }
  }, [exercise.id]);

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (currentResult) return;

    let finalAnswer = userAnswer;
    if (exercise.type === 'multiple_choice' && selectedOption) {
      finalAnswer = selectedOption;
    } else if (exercise.type === 'sentence_ordering') {
      finalAnswer = orderedTokens.join(' ');
    } else if (exercise.type === 'flashcard' && !finalAnswer) {
      finalAnswer = 'known';
    }

    onSubmitAnswer(exercise.id, finalAnswer);
  };

  const handleTokenClick = (token: string) => {
    if (currentResult) return;
    setOrderedTokens(prev => [...prev, token]);
  };

  const handleTokenRemove = (index: number) => {
    if (currentResult) return;
    setOrderedTokens(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div
      id="exercise-card"
      data-testid="exercise-card"
      className="w-full space-y-6 animate-fade-in glass-panel-sultan p-6 sm:p-8 rounded-3xl border border-amber-500/40 shadow-2xl backdrop-blur-2xl border-glow-iznik card-3d"
    >
      {/* Exercise Card Header */}
      <div className="space-y-3 border-b border-amber-500/25 pb-4">
        <div className="flex items-center justify-between">
          <span
            data-testid="exercise-type"
            className="text-[11px] font-black uppercase tracking-widest text-amber-300 bg-amber-950/90 px-3.5 py-1 rounded-xl border border-amber-500/50 shadow-md flex items-center space-x-1.5"
          >
            <span>✨</span>
            <span>
              {exercise.type === 'multiple_choice' ? 'Choix Multiple' :
               exercise.type === 'sentence_ordering' ? 'Ordre de la Phrase' :
               exercise.type === 'fill_in_the_blank' ? 'Texte à Trous' :
               exercise.type === 'translation' ? 'Traduction' :
               exercise.type === 'flashcard' ? 'Carte Mémoire' : exercise.type}
            </span>
          </span>
        </div>

        <div className="flex items-start justify-between gap-3">
          <h3
            id="exercise-prompt"
            data-testid="exercise-prompt"
            className="text-xl font-bold text-slate-100 leading-snug flex-1 tracking-tight"
          >
            {exercise.prompt}
          </h3>
          <AudioButton text={exercise.prompt} size="md" />
        </div>

        {exercise.hint && (
          <p className="text-xs text-amber-300 font-medium flex items-center space-x-1.5 bg-amber-950/40 p-2.5 rounded-xl border border-amber-800/40">
            <span>💡</span>
            <span>Indice : {exercise.hint}</span>
          </p>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Type 1: Multiple Choice */}
        {exercise.type === 'multiple_choice' && exercise.options && (
          <div className="grid grid-cols-1 gap-3">
            {exercise.options.map((option, idx) => (
              <button
                type="button"
                key={idx}
                data-testid={`option-btn-${idx}`}
                disabled={!!currentResult}
                onClick={() => {
                  setSelectedOption(option);
                  setUserAnswer(option);
                }}
                className={`w-full text-left p-4 rounded-2xl border text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center justify-between shadow-md ${
                  selectedOption === option
                    ? 'bg-cyan-950/90 border-cyan-400 text-cyan-100 ring-2 ring-cyan-400/40 shadow-cyan-950/50'
                    : 'bg-slate-950/80 border-slate-800 hover:border-slate-700 text-slate-200 hover:bg-slate-900'
                }`}
              >
                <div className="flex items-center space-x-3.5">
                  <span className="inline-flex items-center justify-center w-7 h-7 text-xs font-bold text-cyan-300 bg-slate-900 rounded-xl border border-slate-700">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="text-base">{option}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <AudioButton text={option} size="sm" />
                  {selectedOption === option && (
                    <span className="text-cyan-400 font-extrabold text-xs">✓ Sélectionné</span>
                  )}
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Type 2: Sentence Ordering */}
        {exercise.type === 'sentence_ordering' && exercise.shuffledTokens && (
          <div className="space-y-4">
            <div className="min-h-[64px] p-4 bg-slate-950/90 border border-slate-800 rounded-2xl flex flex-wrap gap-2 items-center justify-between shadow-inner">
              {orderedTokens.length === 0 ? (
                <span className="text-xs text-slate-400 font-medium italic">
                  Cliquez sur les mots ci-dessous pour reconstruire la phrase...
                </span>
              ) : (
                <div className="flex flex-wrap gap-2 items-center">
                  {orderedTokens.map((token, idx) => (
                    <button
                      type="button"
                      key={idx}
                      data-testid={`ordered-token-${idx}`}
                      disabled={!!currentResult}
                      onClick={() => handleTokenRemove(idx)}
                      className="bg-cyan-950 border border-cyan-500 text-cyan-100 px-3.5 py-2 rounded-xl text-sm font-bold hover:bg-rose-950 hover:border-rose-500 hover:text-rose-200 transition-all cursor-pointer shadow-sm"
                    >
                      {token} ✕
                    </button>
                  ))}
                </div>
              )}
              {orderedTokens.length > 0 && (
                <AudioButton text={orderedTokens.join(' ')} size="sm" />
              )}
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {exercise.shuffledTokens.map((token, idx) => (
                <button
                  type="button"
                  key={idx}
                  data-testid={`shuffled-token-${idx}`}
                  disabled={!!currentResult}
                  onClick={() => handleTokenClick(token)}
                  className="bg-slate-900 border border-slate-700 hover:border-cyan-400 text-slate-100 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-150 cursor-pointer hover:shadow-lg"
                >
                  {token}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Type 3: Fill in the blank */}
        {exercise.type === 'fill_in_the_blank' && (
          <div className="space-y-3">
            {exercise.sentenceWithBlank && (
              <div className="bg-slate-950/90 border border-slate-800 p-4 rounded-2xl text-slate-200 text-base font-semibold flex items-center justify-between shadow-inner">
                <div>
                  {exercise.sentenceWithBlank.split('____').map((part, i, arr) => (
                    <span key={i}>
                      {part}
                      {i < arr.length - 1 && (
                        <span className="inline-block px-3 py-1 bg-cyan-950 text-cyan-300 border-b-2 border-cyan-400 font-extrabold mx-1 rounded-lg">
                          {userAnswer || '____'}
                        </span>
                      )}
                    </span>
                  ))}
                </div>
                <AudioButton text={exercise.sentenceWithBlank.replace('____', userAnswer || '')} size="sm" />
              </div>
            )}

            {exercise.wordBankOptions && exercise.wordBankOptions.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="text-xs text-slate-400 w-full block font-bold">Banque de mots :</span>
                {exercise.wordBankOptions.map((word, idx) => (
                  <button
                    type="button"
                    key={idx}
                    data-testid={`word-bank-chip-${idx}`}
                    disabled={!!currentResult}
                    onClick={() => setUserAnswer(word)}
                    className="bg-slate-900 border border-slate-700 hover:border-cyan-400 text-slate-200 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer"
                  >
                    {word}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Type 4: Translation */}
        {exercise.type === 'translation' && (
          <div className="space-y-3">
            <div className="bg-slate-950/90 border border-slate-800 p-5 rounded-2xl flex items-center justify-between shadow-inner">
              <div>
                <span className="text-[10px] font-extrabold text-cyan-400 uppercase tracking-widest block">
                  {exercise.direction === 'tr_to_en' ? '🇹🇷 Turc → 🇫🇷 Français' : '🇫🇷 Français → 🇹🇷 Turc'}
                </span>
                <p className="text-lg font-bold text-slate-100 mt-1">
                  "{exercise.sourceText}"
                </p>
              </div>
              <AudioButton text={exercise.sourceText} size="md" />
            </div>
          </div>
        )}

        {/* Type 5: Flashcard */}
        {exercise.type === 'flashcard' && (
          <div className="space-y-4">
            <div
              onClick={() => setFlashcardFlipped(!flashcardFlipped)}
              className="bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950/40 border border-slate-800 hover:border-cyan-500/60 p-6 rounded-3xl text-center space-y-3 shadow-2xl transition-all cursor-pointer"
            >
              <span className="text-[10px] uppercase tracking-widest text-cyan-400 font-extrabold bg-cyan-950 border border-cyan-800 px-3 py-1 rounded-full">
                {flashcardFlipped ? 'Traduction & Explications' : 'Recto (Cliquez pour afficher la traduction)'}
              </span>

              {!flashcardFlipped ? (
                <div className="space-y-2 flex flex-col items-center py-2">
                  <p className="text-3xl font-black text-cyan-200 tracking-wide">
                    {exercise.front?.text || exercise.prompt}
                  </p>
                  <AudioButton text={exercise.front?.text || exercise.prompt} size="md" />
                  {exercise.front?.partOfSpeech && (
                    <span className="text-xs text-teal-400 font-bold italic block">
                      ({exercise.front.partOfSpeech})
                    </span>
                  )}
                </div>
              ) : (
                <div className="space-y-3 animate-fade-in flex flex-col items-center py-2">
                  <p className="text-2xl font-black text-emerald-300">
                    {exercise.back?.text || (exercise as any).correctAnswer}
                  </p>
                  <AudioButton text={exercise.back?.text || (exercise as any).correctAnswer} size="md" />
                  {exercise.back?.exampleSentence && (
                    <p className="text-xs text-slate-300 italic bg-slate-900/80 p-2.5 rounded-xl border border-slate-800 w-full">
                      "{exercise.back.exampleSentence}"
                    </p>
                  )}
                  {exercise.mnemonic && (
                    <div className="bg-cyan-950/80 border border-cyan-700/60 rounded-xl p-3.5 text-xs text-left w-full space-y-1 shadow-sm">
                      <span className="text-cyan-300 font-extrabold flex items-center space-x-1.5">
                        <span>💡</span>
                        <span>Astuce Mémoire :</span>
                      </span>
                      <p className="text-slate-200 text-xs leading-relaxed">{exercise.mnemonic}</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                disabled={!!currentResult}
                onClick={() => {
                  setUserAnswer('known');
                  onSubmitAnswer(exercise.id, 'known');
                }}
                className="flex-1 py-3 px-4 bg-emerald-950/80 border border-emerald-600 text-emerald-300 text-xs font-bold rounded-2xl hover:bg-emerald-900 transition-all cursor-pointer shadow-md"
              >
                ✓ Je connais ce mot
              </button>

              <button
                type="button"
                disabled={!!currentResult}
                onClick={() => {
                  setUserAnswer('review');
                  onSubmitAnswer(exercise.id, 'review');
                }}
                className="flex-1 py-3 px-4 bg-rose-950/80 border border-rose-600 text-rose-300 text-xs font-bold rounded-2xl hover:bg-rose-900 transition-all cursor-pointer shadow-md"
              >
                ✕ À réviser
              </button>
            </div>
          </div>
        )}

        {/* Input field for answer submission */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-300 block">
            Votre Réponse :
          </label>
          <input
            id="answer-input"
            data-testid="answer-input"
            type="text"
            disabled={!!currentResult}
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            placeholder="Tapez votre réponse ici..."
            className="w-full bg-slate-950/90 border border-slate-800 focus:border-cyan-400 text-slate-100 placeholder-slate-500 rounded-2xl px-4 py-3.5 text-base focus:outline-none focus:ring-2 focus:ring-cyan-400/30 transition-all shadow-inner"
          />
        </div>

        {!currentResult && (
          <button
            id="submit-btn"
            data-testid="submit-btn"
            type="submit"
            className="w-full py-4 px-6 bg-gradient-to-r from-rose-900 via-amber-600 to-amber-500 hover:from-rose-800 hover:to-amber-400 text-amber-950 font-black text-base rounded-2xl shadow-xl border border-amber-400/40 transition-all duration-200 cursor-pointer transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
          >
            Valider ma réponse ➔
          </button>
        )}
      </form>

      {/* Render inline feedback card upon submission */}
      {currentResult && (
        <InlineFeedbackCard
          result={currentResult}
          onNextStep={onNextStep}
          mnemonic={exercise.mnemonic}
          pitfalls={exercise.pitfalls}
        />
      )}
    </div>
  );
}
