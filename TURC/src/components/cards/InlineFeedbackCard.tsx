import { ExerciseResult } from '../../engine/types';
import { AudioButton } from '../AudioButton';

interface InlineFeedbackCardProps {
  result: ExerciseResult;
  onNextStep: () => void;
  mnemonic?: string;
  pitfalls?: string[];
}

export function InlineFeedbackCard({ result, onNextStep, mnemonic, pitfalls }: InlineFeedbackCardProps) {
  const isCorrect = result.isCorrect;

  return (
    <div
      id="feedback-message"
      data-testid="feedback-message"
      className={`w-full rounded-2xl p-5 border shadow-xl space-y-4 animate-fade-in ${
        isCorrect
          ? 'bg-emerald-950/70 border-emerald-500/50 text-emerald-100 shadow-emerald-950/40'
          : 'bg-rose-950/70 border-rose-500/50 text-rose-100 shadow-rose-950/40'
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-3">
          <span className="text-3xl">{isCorrect ? '🎉' : '❌'}</span>
          <div>
            <h4 className="text-base font-extrabold tracking-tight">
              {isCorrect ? 'Excellente réponse !' : 'Oups, ce n\'est pas tout à fait ça'}
            </h4>
            <p className="text-xs text-slate-300 mt-0.5 font-medium">{result.feedback}</p>
          </div>
        </div>

        {result.correctAnswer && <AudioButton text={result.correctAnswer} size="sm" />}
      </div>

      {!isCorrect && result.correctAnswer && (
        <div className="bg-slate-900/90 p-3.5 rounded-xl border border-slate-800 text-xs space-y-1 flex items-center justify-between">
          <div>
            <span className="text-slate-400 block font-bold text-[11px] uppercase tracking-wider">Réponse attendue :</span>
            <span className="text-emerald-400 font-extrabold text-sm tracking-wide">
              {result.correctAnswer.includes('/') ? result.correctAnswer.split('/').map(s => s.trim()).join(' (ou : ') + ')' : result.correctAnswer}
            </span>
          </div>
          <AudioButton text={result.correctAnswer} size="sm" />
        </div>
      )}

      {/* Memory Mnemonics Callout */}
      {mnemonic && (
        <div className="bg-cyan-950/80 border border-cyan-700/60 rounded-xl p-3.5 text-xs space-y-1 shadow-sm">
          <span className="text-cyan-300 font-extrabold flex items-center space-x-1.5">
            <span>💡</span>
            <span>Astuce Mémoire :</span>
          </span>
          <p className="text-slate-200 text-xs leading-relaxed">{mnemonic}</p>
        </div>
      )}

      {/* Learner Pitfalls Callout */}
      {pitfalls && pitfalls.length > 0 && (
        <div className="bg-amber-950/80 border border-amber-700/60 rounded-xl p-3.5 text-xs space-y-1 shadow-sm">
          <span className="text-amber-300 font-extrabold flex items-center space-x-1.5">
            <span>⚠️</span>
            <span>Pièges à Éviter :</span>
          </span>
          <div className="text-slate-200 text-xs leading-relaxed space-y-0.5">
            {pitfalls.map((pitfall, pIdx) => (
              <p key={pIdx}>{pitfall}</p>
            ))}
          </div>
        </div>
      )}

      <button
        id="continue-feedback-btn"
        data-testid="continue-feedback-btn"
        onClick={onNextStep}
        className="w-full py-3.5 px-4 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 text-slate-950 font-black text-base rounded-xl shadow-lg transition-all duration-200 cursor-pointer transform hover:scale-[1.01]"
      >
        Continuer ➔
      </button>
    </div>
  );
}

