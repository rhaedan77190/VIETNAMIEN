import React from 'react';
import type { CEFRLevel } from '../types';
import { X, Award, CheckCircle2, ChevronRight } from 'lucide-react';
import confetti from 'canvas-confetti';

interface CEFRLevelModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLevel: CEFRLevel;
  onSelectLevel: (level: CEFRLevel) => void;
  isLevelUpCelebration?: boolean;
}

export const CEFR_LEVEL_DETAILS: Record<CEFRLevel, {
  name: string;
  badgeColor: string;
  borderColor: string;
  textColor: string;
  glowColor: string;
  description: string;
  skillsCovered: string[];
}> = {
  A1: {
    name: 'A1 — Débutant',
    badgeColor: 'bg-rose-950/90',
    borderColor: 'border-rose-700/80',
    textColor: 'text-rose-300',
    glowColor: 'shadow-rose-500/20',
    description: 'Bases fondamentales du dialecte de Hanoï, salutations courtoises et pronoms sociaux.',
    skillsCovered: ['Les 6 Tons d\'Hanoï', 'Particule de politesse "ạ"', 'Pronoms Anh/Chị/Em']
  },
  A2: {
    name: 'A2 — Élémentaire',
    badgeColor: 'bg-purple-950/90',
    borderColor: 'border-purple-700/80',
    textColor: 'text-purple-300',
    glowColor: 'shadow-purple-500/20',
    description: 'Classificateurs d\'objets, commande au café et restaurant à Hanoï.',
    skillsCovered: ['Classificateurs Cái/Con/Quả', 'Expressions Bát & Cốc', 'Phở bò & Cà phê trứng']
  },
  B1: {
    name: 'B1 — Intermédiaire',
    badgeColor: 'bg-teal-950/90',
    borderColor: 'border-teal-700/80',
    textColor: 'text-teal-300',
    glowColor: 'shadow-teal-500/20',
    description: 'Nuances temporelles, différence entre Không et Chưa, phraséologie.',
    skillsCovered: ['Négation temporelle Chưa', 'Aspects Đã/Đang/Sẽ', 'Dialogue d\'affaires à Hanoï']
  },
  B2: {
    name: 'B2 — Avancé',
    badgeColor: 'bg-amber-950/90',
    borderColor: 'border-amber-700/80',
    textColor: 'text-amber-300',
    glowColor: 'shadow-amber-500/20',
    description: 'Connecteurs logiques complexes, concession et tournures de politesse formelle.',
    skillsCovered: ['Tuy nhiên & Mặc dù', 'Discours formel du Nord', 'Structures concessives']
  },
  C1: {
    name: 'C1 — Autonome',
    badgeColor: 'bg-emerald-950/90',
    borderColor: 'border-emerald-700/80',
    textColor: 'text-emerald-300',
    glowColor: 'shadow-emerald-500/20',
    description: 'Vocabulaire sino-vietnamien (Hán-Việt), histoire et rhétorique.',
    skillsCovered: ['Termes Hán-Việt', 'Patrimoine & Văn hóa', 'Textes d\'actualité d\'Hanoï']
  },
  C2: {
    name: 'C2 — Bilingue / Maîtrise',
    badgeColor: 'bg-cyan-950/90',
    borderColor: 'border-cyan-700/80',
    textColor: 'text-cyan-300',
    glowColor: 'shadow-cyan-500/20',
    description: 'Proverbes anciens (Thành ngữ), idiomes à 4 caractères et maîtrise bilingue fluide.',
    skillsCovered: ['Thành ngữ (Idiomes)', 'Poésie & Littérature', 'Subtilités absolues de Hanoï']
  }
};

export const CEFRLevelModal: React.FC<CEFRLevelModalProps> = ({
  isOpen,
  onClose,
  currentLevel,
  onSelectLevel,
  isLevelUpCelebration = false
}) => {
  if (!isOpen) return null;

  const levelsOrder: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  const triggerCelebration = () => {
    try {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.5 }
      });
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div
        className="fixed inset-0"
        onClick={onClose}
      />

      <div className="relative w-full max-w-2xl bg-slate-900/95 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden z-10 space-y-6 p-6 sm:p-8 glass-panel-glow">
        {/* Modal Header */}
        <div className="flex items-start justify-between border-b border-slate-800/80 pb-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-gradient-to-tr from-rose-950 to-teal-950 border border-rose-700/80 rounded-2xl text-rose-300 shadow-lg">
              <Award className="w-6 h-6 text-rose-400" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-rose-950 border border-rose-700 text-rose-300">
                  {isLevelUpCelebration ? '🎉 Félicitations ! Level-Up CEFR' : 'Parcours & Niveaux CEFR'}
                </span>
              </div>
              <h2 className="text-xl font-black text-slate-100 mt-1">
                {isLevelUpCelebration ? 'Nouveau Niveau Débloqué !' : 'Niveaux CEFR — Vietnamien du Nord'}
              </h2>
              <p className="text-xs text-slate-400">
                Sélectionnez un niveau pour adapter votre session guidée quotidienne
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-100 hover:bg-slate-800 rounded-xl transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Levels Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[60vh] overflow-y-auto pr-1">
          {levelsOrder.map(lvl => {
            const detail = CEFR_LEVEL_DETAILS[lvl];
            const isActive = currentLevel === lvl;

            return (
              <div
                key={lvl}
                onClick={() => {
                  onSelectLevel(lvl);
                  if (lvl !== currentLevel) triggerCelebration();
                  onClose();
                }}
                className={`relative p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 ${
                  isActive
                    ? `${detail.badgeColor} ${detail.borderColor} shadow-xl ring-2 ring-rose-500/50 scale-[1.02]`
                    : 'bg-slate-950/80 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/90'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-black font-mono px-3 py-1 rounded-xl border ${detail.badgeColor} ${detail.borderColor} ${detail.textColor}`}>
                    {lvl} CEFR
                  </span>

                  {isActive ? (
                    <span className="flex items-center space-x-1 text-[11px] font-extrabold text-emerald-400 bg-emerald-950/80 border border-emerald-700 px-2 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Actif</span>
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center space-x-1">
                      <span>Sélectionner</span>
                      <ChevronRight className="w-3 h-3" />
                    </span>
                  )}
                </div>

                <div>
                  <h3 className={`text-sm font-extrabold ${isActive ? 'text-slate-100' : 'text-slate-200'}`}>
                    {detail.name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {detail.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1 pt-1">
                  {detail.skillsCovered.map((skill, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950/60 border border-slate-800 text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Button */}
        <div className="pt-2">
          <button
            onClick={onClose}
            className="w-full py-4 px-6 bg-gradient-to-r from-rose-500 via-teal-500 to-emerald-500 hover:from-rose-400 hover:to-emerald-400 text-slate-950 font-black text-sm rounded-2xl shadow-xl transition-all cursor-pointer flex items-center justify-center space-x-2"
          >
            <span>Continuer la Session Guidée ➔</span>
          </button>
        </div>
      </div>
    </div>
  );
};
