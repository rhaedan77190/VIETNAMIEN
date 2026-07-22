import { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { CEFRLevel } from '../types/curriculum';

interface LevelUpModalProps {
  newLevel: CEFRLevel | string;
  onClose: () => void;
}

export function LevelUpModal({ newLevel, onClose }: LevelUpModalProps) {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.5 }
        });
      } catch {}
    }
  }, []);

  const levelDescriptions: Record<string, { title: string; subtitle: string; perks: string[] }> = {
    A2: {
      title: 'A2 — Éléments de Base',
      subtitle: 'Compréhension des phrases isolées et expressions fréquentes.',
      perks: ['Vocabulaire de la vie quotidienne', 'Phrases simples & questions', 'Formes courantes sur le présent']
    },
    B1: {
      title: 'B1 — Intermédiaire Autonome',
      subtitle: 'Capable d\'exprimer des idées, des événements et des projets.',
      perks: ['Passé, futur & phrases complexes', 'Vocabulaire élargi (Voyage & Travail)', 'Récits & opinions personnelles']
    },
    B2: {
      title: 'B2 — Intermédiaire Avancé',
      subtitle: 'Compréhension de textes complexes et conversation fluide.',
      perks: ['Grammaire nuancée & suffixes indirects', 'Expressions idiomatiques turques', 'Débats & textes abstraits']
    },
    C1: {
      title: 'C1 — Autonome / Opérationnel',
      subtitle: 'S\'exprimer spontanément sans chercher ses mots.',
      perks: ['Registre académique & professionnel', 'Nuances stylistiques et subtilités', 'Structure de phrase avancée']
    },
    C2: {
      title: 'C2 — Maîtrise Bilingue Totale',
      subtitle: 'Compréhension sans effort de tout ce qui est lu ou entendu.',
      perks: ['Maîtrise complète de la langue turque', 'Subtilités littéraires & culturelles', 'Fluidité équivalente natif']
    }
  };

  const info = levelDescriptions[newLevel] || levelDescriptions.B1;

  return (
    <div
      id="level-up-modal"
      data-testid="level-up-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in"
    >
      <div className="w-full max-w-lg bg-slate-900 border border-amber-500/50 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 text-center animate-flame-glow relative overflow-hidden">
        {/* Background Decorative Rays */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-teal-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-tr from-amber-500 to-orange-400 text-slate-950 text-4xl shadow-xl animate-bounce">
          🚀
        </div>

        <div className="space-y-2">
          <span className="text-xs font-black uppercase tracking-widest text-amber-400 bg-amber-950/80 border border-amber-800/80 px-3 py-1 rounded-full">
            Niveau CEFR Débloqué !
          </span>
          <h2 className="text-3xl font-black text-slate-100 tracking-tight">
            Félicitations ! Passage en Niveau {newLevel}
          </h2>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            Vous avez franchi une étape majeure dans votre apprentissage du turc.
          </p>
        </div>

        {/* Level Perks Card */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-5 text-left space-y-3 shadow-inner">
          <div className="border-b border-slate-800 pb-2">
            <h3 className="text-sm font-extrabold text-amber-300">{info.title}</h3>
            <p className="text-xs text-slate-400">{info.subtitle}</p>
          </div>

          <span className="text-[11px] font-bold uppercase tracking-wider text-teal-400 block pt-1">
            Nouveautés débloquées :
          </span>
          <ul className="space-y-2 text-xs text-slate-300">
            {info.perks.map((perk, idx) => (
              <li key={idx} className="flex items-center space-x-2">
                <span className="text-amber-400 font-bold">✓</span>
                <span>{perk}</span>
              </li>
            ))}
          </ul>
        </div>

        <button
          id="dismiss-level-up-btn"
          data-testid="dismiss-level-up-btn"
          onClick={onClose}
          className="w-full py-4 px-6 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-sm rounded-xl shadow-xl transition-all cursor-pointer transform hover:scale-[1.02] active:scale-[0.98]"
        >
          Poursuivre mon Apprentissage →
        </button>
      </div>
    </div>
  );
}
