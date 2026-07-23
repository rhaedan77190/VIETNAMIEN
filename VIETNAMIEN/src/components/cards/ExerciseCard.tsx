import React, { useState } from 'react';
import type { Exercise } from '../../types/curriculum';
import { AudioButton } from '../AudioButton';

interface ExerciseCardProps {
  exercise: Exercise;
  onAnswer: (userAnswer: string, isCorrect: boolean) => void;
}

export function synonymMatcher(userAns: string, targetAns: string, synonyms: string[] = []): boolean {
  const cleanUserAns = (userAns ?? '').replace(/[\u200B-\u200D\uFEFF]/g, '').trim();
  const cleanTargetAns = (targetAns ?? '').replace(/[\u200B-\u200D\uFEFF]/g, '').trim();
  if (!cleanUserAns || !cleanTargetAns) return false;

  const rawUser = cleanUserAns.toLocaleLowerCase('fr-FR');
  const rawTarget = cleanTargetAns.toLocaleLowerCase('fr-FR');

  if (rawUser === rawTarget) return true;

  const normalize = (str: string) =>
    (str ?? '')
      .replace(/[\u200B-\u200D\uFEFF]/g, '')
      .toLocaleLowerCase('fr-FR')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[.,!?;:'"“”‘’()/\\_-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

  const normUser = normalize(userAns);
  const normTarget = normalize(targetAns);

  if (normUser === normTarget) return true;

  // Slash-splitting and alternative accumulation
  const targetVariants = [
    targetAns,
    ...targetAns.split(/[\/,;|]/).map(s => s.trim()),
    ...synonyms,
    ...synonyms.flatMap(s => s.split(/[\/,;|]/).map(alt => alt.trim()))
  ].filter(Boolean);

  const userVariants = [
    userAns,
    ...userAns.split(/[\/,;|]/).map(s => s.trim())
  ].filter(Boolean);

  for (const tVar of targetVariants) {
    const rawT = tVar.toLocaleLowerCase('fr-FR');
    const normT = normalize(tVar);

    for (const uVar of userVariants) {
      const rawU = uVar.toLocaleLowerCase('fr-FR');
      const normU = normalize(uVar);

      if (rawU === rawT || normU === normT) return true;
    }
  }

  // Flexible token set matching for C2 translations
  const stopWords = new Set(['le', 'la', 'les', 'l', 'un', 'une', 'des', 'du', 'de', 'd', 'en', 'a', 'et', 'ou']);
  const filterTokens = (tokens: string[]) => tokens.filter(t => t.length > 0 && !stopWords.has(t));

  const userTokens = filterTokens(normUser.split(' '));
  for (const tVar of targetVariants) {
    const targetTokens = filterTokens(normalize(tVar).split(' '));
    if (targetTokens.length > 0 && targetTokens.every(t => userTokens.includes(t))) return true;
    if (userTokens.length > 0 && userTokens.every(t => targetTokens.includes(t))) return true;
  }

  return false;
}

export function evaluateVietnameseAnswer(userAns: string, targetAns: string, synonyms: string[] = []): boolean {
  return synonymMatcher(userAns, targetAns, synonyms);
}

export const ExerciseCard: React.FC<ExerciseCardProps> = ({ exercise, onAnswer }) => {
  const [textInput, setTextInput] = useState<string>('');
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [orderedTokens, setOrderedTokens] = useState<string[]>([]);
  const [availableTokens, setAvailableTokens] = useState<string[]>(() => exercise.tokensForOrdering || []);

  const handleSubmit = (ans: string) => {
    const cleanAns = (ans ?? '').replace(/[\u200B-\u200D\uFEFF]/g, '').trim();
    if (!cleanAns) return;
    const isCorrect = evaluateVietnameseAnswer(cleanAns, exercise.targetAnswer, exercise.synonyms);
    onAnswer(cleanAns, isCorrect);
  };

  const handleTokenClick = (tok: string, idx: number) => {
    setOrderedTokens([...orderedTokens, tok]);
    setAvailableTokens(availableTokens.filter((_, i) => i !== idx));
  };

  const handleRemoveToken = (tok: string, idx: number) => {
    setAvailableTokens([...availableTokens, tok]);
    setOrderedTokens(orderedTokens.filter((_, i) => i !== idx));
  };

  return (
    <div className="glass-panel-vi rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 animate-fade-in backdrop-blur-2xl border border-emerald-500/40 bamboo-shimmer">
      <div className="flex items-center justify-between border-b border-emerald-900/60 pb-4">
        <span className="text-xs font-black uppercase tracking-widest px-3.5 py-1 rounded-xl bg-emerald-950/90 text-emerald-300 border border-emerald-500/50 shadow-md flex items-center space-x-1.5">
          <span>🌿</span>
          <span>
            {exercise.type === 'multiple_choice' && 'Choix Multiple'}
            {exercise.type === 'fill_in_the_blank' && 'Texte à Trous'}
            {exercise.type === 'translation' && 'Traduction C2'}
            {exercise.type === 'sentence_ordering' && 'Ordre de la Phrase'}
            {exercise.type === 'classifier_builder' && 'Classificateur Noun'}
            {exercise.type === 'social_pronoun_selector' && 'Politesse & Pronoms Sociaux'}
          </span>
        </span>
        {exercise.contextSentence && <AudioButton text={exercise.contextSentence} size="sm" label="🔊 Écouter la phrase" />}
      </div>

      <h3 className="text-lg sm:text-xl font-black text-slate-100 leading-relaxed">{exercise.prompt}</h3>

      {/* MULTIPLE CHOICE */}
      {exercise.type === 'multiple_choice' && exercise.options && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-3">
            {exercise.options.map((opt, idx) => {
              const isSelected = selectedOption === opt;
              return (
                <div
                  key={idx}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedOption(opt)}
                  onKeyDown={e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      setSelectedOption(opt);
                    }
                  }}
                  className={`w-full p-4 rounded-2xl border text-left font-semibold text-sm transition-all cursor-pointer flex items-center justify-between shadow-sm hover:shadow-md hover:scale-[1.01] ${
                    isSelected
                      ? 'bg-emerald-950 border-emerald-400 text-emerald-100 ring-2 ring-emerald-500/50 scale-[1.01]'
                      : 'bg-slate-950/80 border-slate-800 text-slate-200 hover:border-rose-500 hover:bg-slate-900'
                  }`}
                >
                  <span className="text-base font-bold text-slate-100">{opt}</span>
                  <AudioButton text={opt} size="sm" />
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => selectedOption && handleSubmit(selectedOption)}
            disabled={!selectedOption}
            className="w-full py-4 bg-gradient-to-r from-emerald-500 via-teal-500 to-rose-500 hover:from-emerald-400 hover:to-rose-400 disabled:opacity-40 text-slate-950 font-black text-sm rounded-2xl transition-all cursor-pointer shadow-lg flex items-center justify-center space-x-2"
          >
            <span>Valider ma réponse ➔</span>
          </button>
        </div>
      )}

      {/* FILL IN THE BLANK / TRANSLATION / OPEN INPUT */}
      {(exercise.type === 'fill_in_the_blank' || exercise.type === 'translation' || (!exercise.options && !exercise.tokensForOrdering && !exercise.classifierChoices && !exercise.socialPronounChoices)) && (
        <div className="space-y-4">
          <input
            type="text"
            value={textInput}
            onChange={e => setTextInput(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter' && textInput.trim()) {
                handleSubmit(textInput);
              }
            }}
            placeholder="Tapez votre réponse ici..."
            className="w-full bg-slate-950/90 border border-slate-800 focus:border-rose-500 text-slate-100 text-base rounded-2xl p-4 outline-none focus:ring-2 focus:ring-rose-500/30 font-mono shadow-inner"
          />
          <button
            type="button"
            onClick={() => handleSubmit(textInput)}
            disabled={!textInput.trim()}
            className="w-full py-4 bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-400 hover:to-rose-500 disabled:opacity-40 text-slate-950 font-black text-sm rounded-2xl transition-all cursor-pointer shadow-lg flex items-center justify-center space-x-2"
          >
            <span>Valider ma réponse ➔</span>
          </button>
        </div>
      )}

      {/* SENTENCE ORDERING */}
      {exercise.type === 'sentence_ordering' && (
        <div className="space-y-4">
          <div className="min-h-20 p-4 bg-slate-950 border border-slate-800/80 rounded-2xl flex flex-wrap gap-2 items-center shadow-inner">
            {orderedTokens.length === 0 ? (
              <span className="text-xs text-slate-500 italic font-mono">Cliquez sur les mots ci-dessous pour construire la phrase polie...</span>
            ) : (
              orderedTokens.map((tok, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleRemoveToken(tok, idx)}
                  className="px-3.5 py-2 bg-rose-950 border border-rose-700 text-rose-200 text-xs font-mono font-bold rounded-xl cursor-pointer hover:bg-rose-900 transition-all shadow-sm"
                >
                  {tok}
                </button>
              ))
            )}
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {availableTokens.map((tok, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleTokenClick(tok, idx)}
                className="px-3.5 py-2 bg-slate-950 border border-slate-800 hover:border-rose-600 hover:bg-slate-900 text-slate-200 text-xs font-mono font-bold rounded-xl cursor-pointer transition-all shadow-sm"
              >
                {tok}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => handleSubmit(orderedTokens.join(' '))}
            disabled={orderedTokens.length === 0}
            className="w-full py-4 bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-400 hover:to-rose-500 disabled:opacity-40 text-slate-950 font-black text-sm rounded-2xl transition-all cursor-pointer shadow-lg flex items-center justify-center space-x-2"
          >
            <span>Valider ma réponse ➔</span>
          </button>
        </div>
      )}

      {/* CLASSIFIER BUILDER */}
      {exercise.type === 'classifier_builder' && exercise.classifierChoices && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {exercise.classifierChoices.map((clf, idx) => {
              const isSelected = selectedOption === clf;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedOption(clf)}
                  className={`p-5 rounded-2xl border text-center transition-all cursor-pointer font-black text-lg shadow-md hover:scale-[1.02] ${
                    isSelected
                      ? 'bg-purple-950 border-purple-400 text-purple-100 ring-2 ring-purple-500/50 scale-[1.02]'
                      : 'bg-slate-950 border-slate-800 text-purple-300 hover:border-purple-500 hover:bg-slate-900'
                  }`}
                >
                  {clf}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => selectedOption && handleSubmit(selectedOption)}
            disabled={!selectedOption}
            className="w-full py-4 bg-gradient-to-r from-purple-500 to-rose-500 hover:from-purple-400 hover:to-rose-400 disabled:opacity-40 text-slate-950 font-black text-sm rounded-2xl transition-all cursor-pointer shadow-lg flex items-center justify-center space-x-2"
          >
            <span>Valider ma réponse ➔</span>
          </button>
        </div>
      )}

      {/* SOCIAL PRONOUN SELECTOR */}
      {exercise.type === 'social_pronoun_selector' && exercise.socialPronounChoices && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-3">
            {exercise.socialPronounChoices.map((p, idx) => {
              const isSelected = selectedOption === p.term;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedOption(p.term)}
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between shadow-sm hover:scale-[1.01] ${
                    isSelected
                      ? 'bg-teal-950 border-teal-400 text-teal-100 ring-2 ring-teal-500/50 scale-[1.01]'
                      : 'bg-slate-950 border-slate-800 hover:border-teal-500 hover:bg-slate-900'
                  }`}
                >
                  <span className="text-lg font-black text-teal-300">{p.term}</span>
                  <span className="text-xs text-slate-400 font-semibold">{p.roleFr}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => selectedOption && handleSubmit(selectedOption)}
            disabled={!selectedOption}
            className="w-full py-4 bg-gradient-to-r from-teal-500 to-rose-500 hover:from-teal-400 hover:to-rose-400 disabled:opacity-40 text-slate-950 font-black text-sm rounded-2xl transition-all cursor-pointer shadow-lg flex items-center justify-center space-x-2"
          >
            <span>Valider ma réponse ➔</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default ExerciseCard;
