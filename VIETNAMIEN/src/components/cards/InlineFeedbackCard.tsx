import React from 'react';
import { CheckCircle2, XCircle, ArrowRight } from 'lucide-react';
import { AudioButton } from '../AudioButton';

interface InlineFeedbackCardProps {
  isCorrect: boolean;
  targetAnswer: string;
  userAnswer?: string;
  explanation?: string;
  onNext: () => void;
}

export const InlineFeedbackCard: React.FC<InlineFeedbackCardProps> = ({
  isCorrect,
  targetAnswer,
  userAnswer,
  explanation,
  onNext
}) => {
  return (
    <div
      className={`w-full rounded-3xl p-6 border shadow-2xl space-y-4 animate-fade-in backdrop-blur-xl ${
        isCorrect
          ? 'bg-emerald-950/90 border-emerald-700/80 text-emerald-100 ring-1 ring-emerald-500/30'
          : 'bg-rose-950/90 border-rose-700/80 text-rose-100 ring-1 ring-rose-500/30'
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          {isCorrect ? (
            <div className="p-2 bg-emerald-900/80 border border-emerald-600 rounded-2xl">
              <CheckCircle2 className="w-7 h-7 text-emerald-300" />
            </div>
          ) : (
            <div className="p-2 bg-rose-900/80 border border-rose-600 rounded-2xl">
              <XCircle className="w-7 h-7 text-rose-300" />
            </div>
          )}
          <div>
            <h4 className="text-lg font-black tracking-tight">
              {isCorrect ? 'Excellente réponse ! 🎉' : 'Oups, ce n\'est pas tout à fait ça'}
            </h4>
            <p className="text-xs opacity-80">
              {isCorrect ? 'Excellente maîtrise des règles du Nord !' : 'Pensez aux spécificités du parler d\'Hanoï.'}
            </p>
          </div>
        </div>

        <AudioButton text={targetAnswer} size="sm" />
      </div>

      {!isCorrect && (
        <div className="bg-slate-950/80 border border-slate-800/80 rounded-2xl p-4 text-xs space-y-2">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Réponse attendue :</span>
            <p className="text-base font-extrabold text-emerald-400 mt-0.5">
              {targetAnswer.includes('/') ? targetAnswer.split('/').map(s => s.trim()).join(' (ou : ') + ')' : targetAnswer}
            </p>
          </div>
          {userAnswer && (
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Votre réponse :</span>
              <p className="text-xs line-through text-rose-400 font-mono">{userAnswer}</p>
            </div>
          )}
        </div>
      )}

      {explanation && (
        <div className="bg-slate-950/50 border border-white/5 p-4 rounded-xl text-xs leading-relaxed opacity-95">
          <span className="font-bold block mb-1">💡 Explication :</span>
          <p>{explanation}</p>
        </div>
      )}

      <button
        onClick={onNext}
        className={`w-full py-4 px-6 font-black text-sm rounded-2xl shadow-xl transition-all cursor-pointer flex items-center justify-center space-x-2 ${
          isCorrect
            ? 'bg-emerald-400 hover:bg-emerald-300 text-slate-950'
            : 'bg-rose-500 hover:bg-rose-400 text-slate-950'
        }`}
      >
        <span>Continuer ➔</span>
        <ArrowRight className="w-4 h-4 text-slate-950" />
      </button>
    </div>
  );
};
