import { useState, useEffect } from 'react';
import { AgglutinationExercise, MorphemeCategory, MorphemeChip } from '../types/curriculum';
import { ExerciseResult } from '../engine/types';
import { AudioButton } from './AudioButton';
import { InlineFeedbackCard } from './cards/InlineFeedbackCard';

export interface AgglutinationBuilderProps {
  exercise: AgglutinationExercise;
  currentResult?: ExerciseResult | null;
  onSubmitAnswer?: (exerciseId: string, answer: string) => void;
  onNextStep?: () => void;
}

export const MORPHEME_CATEGORY_RANKS: Record<MorphemeCategory, number> = {
  root: 1,
  passive_causative: 2,
  negation: 2,
  tense_aspect: 3,
  person_agreement: 4,
  case_ending: 5,
  modal_particle: 6,
};

export const MORPHEME_CATEGORY_CONFIG: Record<MorphemeCategory, {
  name: string;
  badgeLabel: string;
  bg: string;
  border: string;
  text: string;
  badgeBg: string;
  badgeText: string;
  glow: string;
}> = {
  root: {
    name: 'Racine (Root)',
    badgeLabel: 'Racine',
    bg: 'bg-blue-950/80 hover:bg-blue-900/90',
    border: 'border-blue-500/70',
    text: 'text-blue-200',
    badgeBg: 'bg-blue-950 border-blue-600',
    badgeText: 'text-blue-300',
    glow: 'shadow-blue-500/30',
  },
  negation: {
    name: 'Négation (-me, -ma)',
    badgeLabel: 'Négation',
    bg: 'bg-rose-950/80 hover:bg-rose-900/90',
    border: 'border-rose-500/70',
    text: 'text-rose-200',
    badgeBg: 'bg-rose-950 border-rose-600',
    badgeText: 'text-rose-300',
    glow: 'shadow-rose-500/30',
  },
  passive_causative: {
    name: 'Passif / Causatif (-il, -dir)',
    badgeLabel: 'Passif/Causatif',
    bg: 'bg-amber-950/80 hover:bg-amber-900/90',
    border: 'border-amber-500/70',
    text: 'text-amber-200',
    badgeBg: 'bg-amber-950 border-amber-600',
    badgeText: 'text-amber-300',
    glow: 'shadow-amber-500/30',
  },
  tense_aspect: {
    name: 'Temps / Aspect (-iyor, -di, -ecek)',
    badgeLabel: 'Temps/Aspect',
    bg: 'bg-emerald-950/80 hover:bg-emerald-900/90',
    border: 'border-emerald-500/70',
    text: 'text-emerald-200',
    badgeBg: 'bg-emerald-950 border-emerald-600',
    badgeText: 'text-emerald-300',
    glow: 'shadow-emerald-500/30',
  },
  person_agreement: {
    name: 'Personne / Accord (-im, -sin, -iz)',
    badgeLabel: 'Personne',
    bg: 'bg-indigo-950/80 hover:bg-indigo-900/90',
    border: 'border-indigo-500/70',
    text: 'text-indigo-200',
    badgeBg: 'bg-indigo-950 border-indigo-600',
    badgeText: 'text-indigo-300',
    glow: 'shadow-indigo-500/30',
  },
  case_ending: {
    name: 'Cas / Déclinaison (-de, -den, -i)',
    badgeLabel: 'Cas/Pluriel',
    bg: 'bg-cyan-950/80 hover:bg-cyan-900/90',
    border: 'border-cyan-500/70',
    text: 'text-cyan-200',
    badgeBg: 'bg-cyan-950 border-cyan-600',
    badgeText: 'text-cyan-300',
    glow: 'shadow-cyan-500/30',
  },
  modal_particle: {
    name: 'Particule Modale (mi, de, ki)',
    badgeLabel: 'Particule Modale',
    bg: 'bg-violet-950/80 hover:bg-violet-900/90',
    border: 'border-violet-500/70',
    text: 'text-violet-200',
    badgeBg: 'bg-violet-950 border-violet-600',
    badgeText: 'text-violet-300',
    glow: 'shadow-violet-500/30',
  },
};

export function validateMorphemeSequence(
  existingAssembly: MorphemeChip[],
  candidateMorpheme: MorphemeChip
): { isValid: boolean; errorMessage?: string } {
  // 1. Rule: An agglutinated word/sentence MUST start with a Root
  if (existingAssembly.length === 0) {
    if (candidateMorpheme.category !== 'root') {
      return {
        isValid: false,
        errorMessage: "⚠️ Ordre morphologique invalide : Un mot turc agglutiné doit impérativement commencer par une Racine (Root) !"
      };
    }
    return { isValid: true };
  }

  // 2. Rule: Only 1 Root permitted in standard agglutination exercise
  if (candidateMorpheme.category === 'root') {
    return {
      isValid: false,
      errorMessage: "⚠️ Ordre morphologique invalide : Le mot possède déjà une Racine ! Vous ne pouvez pas placer deux racines à la suite."
    };
  }

  // 3. Rule: Strict Category Rank Hierarchy
  const lastMorpheme = existingAssembly[existingAssembly.length - 1];
  const lastRank = MORPHEME_CATEGORY_RANKS[lastMorpheme.category];
  const newRank = MORPHEME_CATEGORY_RANKS[candidateMorpheme.category];

  if (newRank < lastRank) {
    return {
      isValid: false,
      errorMessage: `⚠️ Ordre morphologique invalide : '${candidateMorpheme.text}' (${MORPHEME_CATEGORY_CONFIG[candidateMorpheme.category].badgeLabel}) ne peut pas être placé après '${lastMorpheme.text}' (${MORPHEME_CATEGORY_CONFIG[lastMorpheme.category].badgeLabel}) ! Précédez avec la séquence correcte.`
    };
  }

  return { isValid: true };
}

export function validateFullSequence(
  morphemes: MorphemeChip[]
): { isValid: boolean; errorMessage?: string } {
  if (!morphemes || morphemes.length === 0) return { isValid: true };

  // 1. Rule: An agglutinated word/sentence MUST start with a Root
  if (morphemes[0].category !== 'root') {
    return {
      isValid: false,
      errorMessage: "⚠️ Ordre morphologique invalide : Un mot turc agglutiné doit impérativement commencer par une Racine (Root) !"
    };
  }

  // 2 & 3. Check subsequent morphemes
  for (let i = 1; i < morphemes.length; i++) {
    const prev = morphemes[i - 1];
    const curr = morphemes[i];

    if (curr.category === 'root') {
      return {
        isValid: false,
        errorMessage: "⚠️ Ordre morphologique invalide : Le mot possède déjà une Racine ! Vous ne pouvez pas placer deux racines à la suite."
      };
    }

    const prevRank = MORPHEME_CATEGORY_RANKS[prev.category];
    const currRank = MORPHEME_CATEGORY_RANKS[curr.category];

    if (currRank < prevRank) {
      return {
        isValid: false,
        errorMessage: `⚠️ Ordre morphologique invalide : '${curr.text}' (${MORPHEME_CATEGORY_CONFIG[curr.category].badgeLabel}) ne peut pas être placé après '${prev.text}' (${MORPHEME_CATEGORY_CONFIG[prev.category].badgeLabel}) ! Précédez avec la séquence correcte.`
      };
    }
  }

  return { isValid: true };
}

export function assembleTurkishString(morphemes: MorphemeChip[]): string {
  if (!morphemes || morphemes.length === 0) return '';
  return morphemes.map((m, idx) => {
    const clean = m.cleanText || m.text.replace(/^-/, '');
    if (m.category === 'modal_particle' && idx > 0) {
      return ' ' + clean;
    }
    return clean;
  }).join('');
}

export function getFrenchTranslationPreview(
  exercise: AgglutinationExercise,
  morphemes: MorphemeChip[]
): string {
  if (!morphemes || morphemes.length === 0) {
    return "Cliquez sur les morphèmes ci-dessous dans l'ordre linguistique pour construire le mot / la phrase...";
  }

  const agglutinatedStr = assembleTurkishString(morphemes);
  const idSeqStr = morphemes.map(m => m.id).join('+');

  if (exercise.partialTranslations?.[agglutinatedStr]) {
    return exercise.partialTranslations[agglutinatedStr];
  }
  if (exercise.partialTranslations?.[idSeqStr]) {
    return exercise.partialTranslations[idSeqStr];
  }

  const lastWithPartial = [...morphemes].reverse().find(m => m.frenchPartial);
  if (lastWithPartial?.frenchPartial) {
    return lastWithPartial.frenchPartial;
  }

  return morphemes.map(m => m.labelFr).join(' + ');
}

export function AgglutinationBuilder({
  exercise,
  currentResult,
  onSubmitAnswer,
  onNextStep
}: AgglutinationBuilderProps) {
  const [assembledMorphemes, setAssembledMorphemes] = useState<MorphemeChip[]>([]);
  const [availableMorphemes, setAvailableMorphemes] = useState<MorphemeChip[]>(exercise.availableMorphemes || []);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isShaking, setIsShaking] = useState(false);
  const [isSuccessGlow, setIsSuccessGlow] = useState(false);
  const [assembledText, setAssembledText] = useState('');

  useEffect(() => {
    setAssembledMorphemes([]);
    setAvailableMorphemes(exercise.availableMorphemes || []);
    setValidationError(null);
    setIsShaking(false);
    setIsSuccessGlow(false);
    setAssembledText('');
  }, [exercise.id]);

  useEffect(() => {
    const currentStr = assembleTurkishString(assembledMorphemes);
    setAssembledText(currentStr);
  }, [assembledMorphemes]);

  const handleSnapMorpheme = (morpheme: MorphemeChip) => {
    if (currentResult) return;

    // Validate morpheme sequence order
    const validation = validateMorphemeSequence(assembledMorphemes, morpheme);

    if (!validation.isValid) {
      setValidationError(validation.errorMessage || 'Séquence linguistique invalide');
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 450);
      return;
    }

    // Success snap!
    setValidationError(null);
    setIsSuccessGlow(true);
    setTimeout(() => setIsSuccessGlow(false), 600);

    setAssembledMorphemes(prev => [...prev, morpheme]);
    setAvailableMorphemes(prev => prev.filter(m => m.id !== morpheme.id));
  };

  const handleUnsnapMorpheme = (morpheme: MorphemeChip, index: number) => {
    if (currentResult) return;

    const nextAssembled = assembledMorphemes.filter((_, i) => i !== index);
    setAssembledMorphemes(nextAssembled);
    setAvailableMorphemes(prev => [...prev, morpheme]);

    const validation = validateFullSequence(nextAssembled);
    if (!validation.isValid) {
      setValidationError(validation.errorMessage || 'Séquence linguistique invalide');
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 450);
    } else {
      setValidationError(null);
    }
  };

  const handleReset = () => {
    if (currentResult) return;
    setAssembledMorphemes([]);
    setAvailableMorphemes(exercise.availableMorphemes || []);
    setValidationError(null);
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (currentResult) return;

    const finalAnswer = assembledText;
    if (onSubmitAnswer) {
      onSubmitAnswer(exercise.id, finalAnswer);
    }
  };

  const currentFrenchPreview = getFrenchTranslationPreview(exercise, assembledMorphemes);

  return (
    <div
      id="agglutination-builder"
      data-testid="agglutination-builder"
      className="w-full space-y-6 bg-gradient-to-br from-[#881337]/30 via-slate-950/95 to-amber-950/30 p-5 rounded-2xl border border-[#fbbf24]/40 shadow-2xl backdrop-blur-2xl animate-fade-in glass-card-glow-sultan"
    >
      {/* Exercise Header */}
      <div className="space-y-3 border-b border-[#fbbf24]/20 pb-4">
        <div className="flex items-center justify-between">
          <span
            data-testid="exercise-type"
            className="text-[11px] font-black uppercase tracking-widest text-[#fbbf24] bg-[#881337]/80 px-3 py-1 rounded-full border border-[#fbbf24]/40 shadow-md"
          >
            🧩 Construction Morphologique (Agglutination Engine)
          </span>
          <span className="text-xs font-mono font-bold text-amber-300 bg-slate-900 px-2.5 py-0.5 rounded-lg border border-slate-800">
            Niveau {exercise.cefrLevel || 'A2'}
          </span>
        </div>

        <div className="flex items-start justify-between gap-3">
          <div>
            <h3
              id="exercise-prompt"
              data-testid="exercise-prompt"
              className="text-lg font-bold text-slate-100 leading-snug"
            >
              {exercise.prompt}
            </h3>
            {exercise.hint && (
              <p className="text-xs text-amber-300/90 italic mt-1 flex items-center space-x-1">
                <span>💡 Indice :</span>
                <span>{exercise.hint}</span>
              </p>
            )}
          </div>
          {assembledText && <AudioButton text={assembledText} size="md" />}
        </div>
      </div>

      {/* Category Legend Bar */}
      <div className="bg-slate-950/70 border border-slate-800/80 rounded-xl p-3 space-y-1.5">
        <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">
          Légende des catégories morphologiques (Code Couleur Strict) :
        </span>
        <div className="flex flex-wrap gap-1.5 text-[10px] font-mono">
          {Object.entries(MORPHEME_CATEGORY_CONFIG).map(([catKey, config]) => (
            <span
              key={catKey}
              className={`px-2 py-0.5 rounded border ${config.badgeBg} ${config.badgeText} font-semibold`}
            >
              {config.badgeLabel}
            </span>
          ))}
        </div>
      </div>

      {/* Validation Error Banner */}
      {validationError && (
        <div
          data-testid="validation-error-banner"
          className="bg-rose-950/90 border-2 border-rose-500 text-rose-200 text-xs font-semibold p-3.5 rounded-xl shadow-lg animate-shake flex items-center justify-between"
        >
          <span>{validationError}</span>
          <button
            onClick={() => setValidationError(null)}
            className="text-rose-400 hover:text-rose-200 font-bold ml-2"
          >
            ✕
          </button>
        </div>
      )}

      {/* INTERACTIVE ASSEMBLY AREA */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-bold text-slate-400">
          <span>Zone d'assemblage morphologique (Snap Slots) :</span>
          {assembledMorphemes.length > 0 && !currentResult && (
            <button
              type="button"
              data-testid="reset-assembly-btn"
              onClick={handleReset}
              className="text-rose-400 hover:text-rose-300 transition-colors text-[11px] underline cursor-pointer"
            >
              Réinitialiser l'assemblage ↺
            </button>
          )}
        </div>

        {/* Assembly Slots Display Box */}
        <div
          data-testid="assembly-slots-area"
          className={`min-h-[72px] p-4 rounded-2xl border transition-all duration-300 flex flex-wrap gap-2.5 items-center justify-start shadow-inner ${
            isShaking
              ? 'bg-rose-950/40 border-rose-500/80 ring-2 ring-rose-500/50'
              : isSuccessGlow
              ? 'bg-emerald-950/30 border-emerald-500/80 ring-2 ring-emerald-500/50 shadow-emerald-500/20'
              : validationError
              ? 'bg-rose-950/20 border-rose-800'
              : 'bg-slate-950/90 border-slate-800'
          }`}
        >
          {assembledMorphemes.length === 0 ? (
            <span className="text-xs text-slate-500 italic font-mono w-full text-center py-2">
              Cliquez sur les morphèmes ci-dessous pour assembler le mot...
            </span>
          ) : (
            assembledMorphemes.map((morpheme, idx) => {
              const catConfig = MORPHEME_CATEGORY_CONFIG[morpheme.category];
              return (
                <button
                  type="button"
                  key={`${morpheme.id}-${idx}`}
                  data-testid={`snapped-morpheme-${idx}`}
                  disabled={!!currentResult}
                  onClick={() => handleUnsnapMorpheme(morpheme, idx)}
                  className={`group relative border ${catConfig.bg} ${catConfig.border} ${catConfig.text} px-3.5 py-2 rounded-xl text-sm font-black shadow-md transition-all transform hover:scale-105 cursor-pointer flex items-center space-x-1.5`}
                >
                  <span>{morpheme.text}</span>
                  <span className="text-[10px] font-normal opacity-70 group-hover:opacity-100 text-rose-300">
                    ✕
                  </span>
                  <span className="absolute -top-2 -right-1 text-[9px] bg-slate-900 border border-slate-700 text-slate-300 px-1 rounded font-mono">
                    #{idx + 1}
                  </span>
                </button>
              );
            })
          )}
        </div>

        {/* Live Turkish & French Previews */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
          {/* Live Turkish Word Assembly Preview */}
          <div className="bg-slate-950 border border-cyan-900/60 rounded-xl p-3.5 space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-cyan-400 block">
              🇹🇷 Aperçu Turc Agglutiné (Live Assembly) :
            </span>
            <div
              data-testid="live-turkish-preview"
              className="text-xl font-black text-cyan-200 min-h-[28px] tracking-wide font-mono flex items-center justify-between"
            >
              <span>{assembledText || <span className="text-slate-600 font-normal italic text-sm">...</span>}</span>
              {assembledText && <AudioButton text={assembledText} size="sm" />}
            </div>
          </div>

          {/* Live French Translation Preview */}
          <div className="bg-slate-950 border border-teal-900/60 rounded-xl p-3.5 space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-teal-400 block">
              🇫🇷 Traduction Française en Direct (Live Translation) :
            </span>
            <div
              data-testid="live-french-preview"
              className="text-sm font-semibold text-slate-200 min-h-[28px] italic leading-snug flex items-center"
            >
              {currentFrenchPreview}
            </div>
          </div>
        </div>
      </div>

      {/* MORPHEME BANK */}
      <div className="space-y-2.5 pt-2">
        <span className="text-xs font-extrabold text-slate-400 block uppercase tracking-wider">
          Banque de Morphèmes Disponibles :
        </span>
        <div data-testid="morpheme-bank" className="flex flex-wrap gap-2.5">
          {availableMorphemes.length === 0 ? (
            <span className="text-xs text-slate-500 italic">
              Tous les morphèmes ont été placés dans l'assemblage.
            </span>
          ) : (
            availableMorphemes.map((morpheme) => {
              const catConfig = MORPHEME_CATEGORY_CONFIG[morpheme.category];
              return (
                <button
                  type="button"
                  key={morpheme.id}
                  data-testid={`morpheme-chip-${morpheme.id}`}
                  disabled={!!currentResult}
                  onClick={() => handleSnapMorpheme(morpheme)}
                  className={`border ${catConfig.bg} ${catConfig.border} ${catConfig.text} px-4 py-2.5 rounded-xl text-sm font-black transition-all duration-200 hover:shadow-lg hover:scale-105 active:scale-95 cursor-pointer flex flex-col items-start gap-0.5`}
                >
                  <div className="flex items-center space-x-2">
                    <span className="text-base">{morpheme.text}</span>
                    <span className={`text-[9px] px-1.5 py-0.2 rounded font-mono ${catConfig.badgeBg} ${catConfig.badgeText}`}>
                      {catConfig.badgeLabel}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-300 font-normal italic">
                    {morpheme.labelFr}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Answer Submission Form */}
      <form onSubmit={handleSubmit} className="space-y-4 pt-2 border-t border-slate-800">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-400 block">
            Chaîne Morphologique Assemblée :
          </label>
          <input
            id="answer-input"
            data-testid="answer-input"
            type="text"
            readOnly
            value={assembledText}
            placeholder="Cliquez sur les morphèmes pour construire le mot..."
            className="w-full bg-slate-950/90 border border-slate-800 font-mono text-cyan-300 font-bold rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-cyan-500/50"
          />
        </div>

        {!currentResult && (
          <button
            id="submit-btn"
            data-testid="submit-btn"
            type="submit"
            disabled={assembledMorphemes.length === 0}
            className="w-full py-3.5 px-4 bg-gradient-to-r from-cyan-500 via-teal-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-slate-950 font-black text-sm rounded-xl shadow-xl transition-all duration-200 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transform hover:scale-[1.01] active:scale-[0.99]"
          >
            Valider la Construction Morphologique →
          </button>
        )}
      </form>

      {/* Explanation Note */}
      {exercise.explanationFr && (
        <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3.5 space-y-1 text-xs">
          <span className="text-cyan-400 font-bold block">💡 Note Linguistique & Règles Turques :</span>
          <p className="text-slate-300 leading-relaxed">{exercise.explanationFr}</p>
        </div>
      )}

      {/* Inline Feedback when submitted */}
      {currentResult && (
        <InlineFeedbackCard result={currentResult} onNextStep={onNextStep || (() => {})} />
      )}

    </div>
  );
}
