import React, { useState } from 'react';
import { SOCIAL_PRONOUNS } from '../data/curriculum/repository';
import type { SocialPronoun } from '../types';
import { AudioButton } from './AudioButton';

// Pronoun positioning in 2D Social Hierarchy Grid (X: Respect/Status 0..100%, Y: Age 0..100%)
interface PronounGridNode {
  term: string;
  x: number; // 0: Familier/Égal -> 100: Vénérable/Hiérarchie Élevée
  y: number; // 0: Cadet/Junior -> 100: Grand-parent/Très Âgé
  badgeColor: string;
}

const PRONOUN_GRID_NODES: PronounGridNode[] = [
  { term: 'Cụ', x: 92, y: 92, badgeColor: 'bg-amber-950 text-amber-200 border-amber-600' },
  { term: 'Ông', x: 78, y: 82, badgeColor: 'bg-emerald-950 text-emerald-200 border-emerald-600' },
  { term: 'Bà', x: 72, y: 82, badgeColor: 'bg-emerald-950 text-emerald-200 border-emerald-600' },
  { term: 'Bác', x: 80, y: 68, badgeColor: 'bg-rose-950 text-rose-200 border-rose-600' },
  { term: 'Cô', x: 65, y: 55, badgeColor: 'bg-teal-950 text-teal-200 border-teal-600' },
  { term: 'Chú', x: 60, y: 55, badgeColor: 'bg-teal-950 text-teal-200 border-teal-600' },
  { term: 'Anh', x: 50, y: 38, badgeColor: 'bg-sky-950 text-sky-200 border-sky-600' },
  { term: 'Chị', x: 45, y: 38, badgeColor: 'bg-sky-950 text-sky-200 border-sky-600' },
  { term: 'Tôi', x: 25, y: 25, badgeColor: 'bg-slate-900 text-slate-200 border-slate-700' },
  { term: 'Em', x: 15, y: 12, badgeColor: 'bg-rose-950 text-rose-300 border-rose-600' }
];

export const SocialPronounsMatrix: React.FC = () => {
  const [selectedPronoun, setSelectedPronoun] = useState<SocialPronoun>(SOCIAL_PRONOUNS[0]);
  const [activeTab, setActiveTab] = useState<'grid' | 'cards' | 'particle_a'>('grid');

  return (
    <div className="glass-panel-emerald rounded-2xl p-5 space-y-4 shadow-2xl border border-emerald-500/30">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-emerald-800/60 pb-3 gap-2">
        <div className="flex items-center space-x-2">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-emerald-200 bg-emerald-950/90 border border-emerald-600/60 px-3 py-1 rounded-full animate-water-shimmer">
            👥 Matrice 2D des Pronoms Sociaux d'Hanoï
          </span>
          <span className="text-xs text-emerald-300 font-mono">Hiérarchie & Respect</span>
        </div>

        <div className="flex space-x-1.5 self-stretch sm:self-auto">
          <button
            type="button"
            onClick={() => setActiveTab('grid')}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all cursor-pointer ${
              activeTab === 'grid'
                ? 'bg-emerald-950 border border-emerald-400 text-emerald-100 shadow-md'
                : 'bg-slate-950/80 border border-emerald-900 text-slate-300 hover:text-white'
            }`}
          >
            📊 Grille 2D (Âge vs Status)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('cards')}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all cursor-pointer ${
              activeTab === 'cards'
                ? 'bg-emerald-950 border border-emerald-400 text-emerald-100 shadow-md'
                : 'bg-slate-950/80 border border-emerald-900 text-slate-300 hover:text-white'
            }`}
          >
            🎴 Cartes Individuelles
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('particle_a')}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all cursor-pointer ${
              activeTab === 'particle_a'
                ? 'bg-rose-950 border border-rose-500 text-rose-200 shadow-md'
                : 'bg-slate-950/80 border border-emerald-900 text-slate-300 hover:text-white'
            }`}
          >
            🙏 Particule 'Ạ'
          </button>
        </div>
      </div>

      {activeTab === 'grid' && (
        /* 2D Social Hierarchy Grid (Age vs Respect Status) */
        <div className="space-y-4 animate-fade-in">
          <div className="bg-slate-950/90 border border-emerald-800/60 rounded-2xl p-4 space-y-3 glass-card-glow-emerald">
            <div className="flex justify-between items-center text-xs font-mono border-b border-emerald-900/60 pb-2">
              <span className="text-emerald-300 font-bold">Axe Vertical (Y) : Âge Relatif</span>
              <span className="text-rose-400 font-bold">Axe Horizontal (X) : Niveau de Respect & Déférence</span>
            </div>

            {/* 2D Coordinate Graph Container */}
            <div className="relative h-72 w-full bg-slate-900/90 border border-emerald-900/80 rounded-xl p-4 overflow-hidden flex flex-col justify-between">
              {/* Background Grid Lines */}
              <div className="absolute inset-0 pointer-events-none opacity-20 bg-[linear-gradient(to_right,#059669_1px,transparent_1px),linear-gradient(to_bottom,#059669_1px,transparent_1px)] bg-[size:2rem_2rem]" />

              {/* Axis Labels */}
              <div className="absolute left-2 top-2 text-[10px] font-bold text-amber-400 uppercase tracking-wider font-mono">
                ↑ Très Âgé / Vénérable (&gt;80 ans)
              </div>
              <div className="absolute left-2 bottom-2 text-[10px] font-bold text-rose-400 uppercase tracking-wider font-mono">
                ↓ Junior / Même Âge
              </div>
              <div className="absolute right-2 bottom-2 text-[10px] font-bold text-teal-300 uppercase tracking-wider font-mono">
                Respect Absolu →
              </div>

              {/* Grid Interactive Nodes */}
              <div className="relative w-full h-full">
                {PRONOUN_GRID_NODES.map(node => {
                  const pronounObj = SOCIAL_PRONOUNS.find(p => p.term === node.term) || SOCIAL_PRONOUNS[0];
                  const isSelected = selectedPronoun.term === node.term;

                  return (
                    <button
                      key={node.term}
                      type="button"
                      onClick={() => setSelectedPronoun(pronounObj)}
                      style={{
                        left: `${node.x}%`,
                        bottom: `${node.y}%`,
                        transform: 'translate(-50%, 50%)'
                      }}
                      className={`absolute px-3 py-1.5 rounded-xl border text-xs font-extrabold transition-all cursor-pointer shadow-lg ${
                        isSelected
                          ? 'bg-rose-950 border-rose-400 text-rose-100 ring-2 ring-rose-500 scale-125 z-20'
                          : `${node.badgeColor} hover:scale-110 z-10 opacity-90 hover:opacity-100`
                      }`}
                    >
                      {node.term}
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="text-[11px] text-slate-300 italic text-center">
              💡 Cliquez sur n'importe quel pronom dans la grille 2D pour afficher son guide d'utilisation à Hanoï.
            </p>
          </div>

          {/* Active Selected Pronoun Details */}
          <div className="bg-slate-950/90 border border-emerald-800/60 rounded-xl p-4 space-y-3">
            <div className="flex items-baseline justify-between">
              <div>
                <h4 className="text-2xl font-black text-rose-300">{selectedPronoun.term}</h4>
                <p className="text-xs text-emerald-200 font-semibold">{selectedPronoun.meaningFr}</p>
              </div>
              <AudioButton text={selectedPronoun.exampleSentence} size="md" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-900/90 border border-emerald-900/60 p-3 rounded-lg space-y-1">
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block">Contexte d'Âge & Genre :</span>
                <p className="text-slate-200 font-medium">{selectedPronoun.ageGenderContext}</p>
              </div>

              <div className="bg-slate-900/90 border border-emerald-900/60 p-3 rounded-lg space-y-1">
                <span className="text-[10px] font-bold text-rose-400 uppercase tracking-wider block">Pronom Réciproque (Soi-même) :</span>
                <p className="text-rose-200 font-bold">{selectedPronoun.reciprocalTerm}</p>
              </div>
            </div>

            <div className="bg-emerald-950/50 border border-emerald-800/60 p-3.5 rounded-xl text-xs space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-emerald-300 uppercase tracking-wider">Exemple de Phrasé Polie à Hanoï :</span>
                <AudioButton text={selectedPronoun.exampleSentence} size="sm" />
              </div>
              <p className="text-sm font-bold text-emerald-100 font-mono">"{selectedPronoun.exampleSentence}"</p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'cards' && (
        /* Cards View of 9 Pronouns */
        <div className="space-y-4 animate-fade-in">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
            {SOCIAL_PRONOUNS.map(p => (
              <button
                key={p.term}
                type="button"
                onClick={() => setSelectedPronoun(p)}
                className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                  selectedPronoun.term === p.term
                    ? 'bg-rose-950/90 border-rose-500 text-rose-100 ring-2 ring-rose-500/50 scale-105'
                    : 'bg-slate-950/80 border-emerald-900/60 text-slate-300 hover:border-emerald-500/60'
                }`}
              >
                <span className="text-xl font-black block text-emerald-300">{p.term}</span>
                <span className="text-[10px] font-medium block text-slate-400 mt-1 truncate">
                  {p.meaningFr.split('/')[0]}
                </span>
              </button>
            ))}
          </div>

          {/* Active Card Detail */}
          <div className="bg-slate-950/90 border border-emerald-800/60 rounded-xl p-4 space-y-3">
            <div className="flex items-baseline justify-between">
              <div>
                <h4 className="text-2xl font-black text-rose-300">{selectedPronoun.term}</h4>
                <p className="text-xs text-emerald-200 font-semibold">{selectedPronoun.meaningFr}</p>
              </div>
              <AudioButton text={selectedPronoun.exampleSentence} size="md" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-900/90 border border-emerald-900/60 p-3 rounded-lg space-y-1">
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block">Rôle Social Hanoï :</span>
                <p className="text-slate-200 font-medium">{selectedPronoun.socialRole}</p>
              </div>

              <div className="bg-slate-900/90 border border-emerald-900/60 p-3 rounded-lg space-y-1">
                <span className="text-[10px] font-bold text-rose-400 uppercase tracking-wider block">Pronom Réciproque :</span>
                <p className="text-rose-200 font-bold">{selectedPronoun.reciprocalTerm}</p>
              </div>
            </div>

            <div className="bg-emerald-950/50 border border-emerald-800/60 p-3.5 rounded-xl text-xs space-y-1">
              <span className="text-[10px] font-bold text-emerald-300 uppercase tracking-wider block">Exemple à Hanoï :</span>
              <p className="text-sm font-bold text-emerald-100 font-mono">"{selectedPronoun.exampleSentence}"</p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'particle_a' && (
        /* Particule 'Ạ' Masterclass Card */
        <div className="bg-slate-950/90 border border-emerald-800/60 rounded-2xl p-5 space-y-4 animate-fade-in text-xs glass-card-glow-emerald">
          <div className="flex items-center justify-between border-b border-emerald-900 pb-3">
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-rose-300 bg-rose-950 border border-rose-700 px-3 py-0.5 rounded-full">
                Thanh Nặng (Point sous-critique Hanoï)
              </span>
              <h4 className="text-xl font-black text-rose-300 mt-1.5">Masterclass : La Particule de Politesse Absolue 'Ạ'</h4>
            </div>
            <AudioButton text="Dạ, em chào anh ạ!" size="md" />
          </div>

          <p className="text-slate-200 leading-relaxed text-[11px]">
            À Hanoï et dans tout le Nord du Vietnam, placer la particule <code className="text-rose-400 font-bold bg-slate-900 px-1.5 py-0.5 rounded border border-rose-900">ạ</code> à la fin absolue de vos phrases exprime un respect total et une élégance courtoise envers un interlocuteur plus âgé, un client, un professeur ou un ancien.
          </p>

          <div className="bg-slate-900/90 border border-rose-900/60 p-4 rounded-xl space-y-2">
            <span className="text-xs font-bold text-rose-400 uppercase tracking-wider block">Formule d'Encadrement Courtoise d'Hanoï :</span>
            <div className="font-mono text-sm text-emerald-300 font-bold bg-slate-950 p-3 rounded-lg border border-emerald-900/80">
              Dạ + [Pronom Sujet] + [Verbe] + [Pronom Destinataire] + ạ
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="bg-rose-950/40 border border-rose-900/80 p-3.5 rounded-xl space-y-1">
              <span className="text-[10px] font-bold text-rose-400 uppercase tracking-wider block">❌ Sans Particule (Froid / Familier) :</span>
              <p className="text-slate-300 font-mono text-sm font-bold">"Chào anh."</p>
              <p className="text-slate-400 italic text-[10px]">Peut paraître trop sec ou impoli à Hanoï devant un aîné.</p>
            </div>

            <div className="bg-emerald-950/50 border border-emerald-800/80 p-3.5 rounded-xl space-y-1">
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block">✅ Politesse Parfaite d'Hanoï :</span>
              <p className="text-emerald-200 font-mono text-sm font-bold">"Em chào anh ạ!"</p>
              <p className="text-emerald-300/90 italic text-[10px]">Harmonieux, très respectueux et chaleureux.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SocialPronounsMatrix;
