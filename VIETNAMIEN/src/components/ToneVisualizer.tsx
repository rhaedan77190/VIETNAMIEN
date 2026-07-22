import React, { useState, useEffect } from 'react';
import { NORTHERN_TONES } from '../data/curriculum/repository';
import type { ToneInfo } from '../types';
import { AudioButton } from './AudioButton';

const TONE_SVG_PATHS: Record<string, { d: string; color: string; glottalBreak?: { x: number; y: number } }> = {
  ngang: {
    d: 'M 20 30 L 280 30',
    color: '#38bdf8' // sky blue
  },
  huyen: {
    d: 'M 20 30 L 280 80',
    color: '#059669' // bamboo jade emerald
  },
  hoi: {
    d: 'M 20 45 Q 150 95 280 40',
    color: '#facc15' // lotus yellow
  },
  nga: {
    d: 'M 20 60 Q 110 40 135 45 M 165 38 Q 220 20 280 15',
    color: '#f43f5e', // red river lotus crimson
    glottalBreak: { x: 150, y: 42 }
  },
  sac: {
    d: 'M 20 85 Q 150 55 280 15',
    color: '#fb923c' // lotus orange
  },
  nang: {
    d: 'M 20 50 L 170 92',
    color: '#c084fc', // lotus purple
    glottalBreak: { x: 170, y: 92 }
  }
};

export const ToneVisualizer: React.FC = () => {
  const [selectedTone, setSelectedTone] = useState<ToneInfo>(NORTHERN_TONES[0]);
  const [showPhoneticsTab, setShowPhoneticsTab] = useState<boolean>(false);
  const [animKey, setAnimKey] = useState<number>(0);

  const activeSvg = TONE_SVG_PATHS[selectedTone.name] || TONE_SVG_PATHS.ngang;

  useEffect(() => {
    // Trigger SVG stroke-dashoffset animation restart when tone changes
    setAnimKey(prev => prev + 1);
  }, [selectedTone]);

  return (
    <div className="glass-panel-emerald rounded-2xl p-5 space-y-4 shadow-2xl border border-emerald-500/30">
      <div className="flex items-center justify-between border-b border-emerald-800/60 pb-3">
        <div className="flex items-center space-x-2">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-rose-300 bg-rose-950/80 border border-rose-700/60 px-3 py-1 rounded-full animate-water-shimmer">
            🇻🇳 Guide des 6 Tons & Phonétique de Hanoï
          </span>
          <span className="text-xs text-emerald-300 font-mono">Dialecte du Nord</span>
        </div>

        <button
          type="button"
          onClick={() => setShowPhoneticsTab(!showPhoneticsTab)}
          className="text-xs font-bold px-3 py-1.5 rounded-xl border transition-all cursor-pointer bg-slate-950/90 border-emerald-500/40 text-emerald-300 hover:border-rose-500 hover:text-rose-200"
        >
          {showPhoneticsTab ? '📊 Voir Visualiseur de Tons' : '🗣️ Guide Phonétique Hanoï (d, gi, r = /z/)'}
        </button>
      </div>

      {!showPhoneticsTab ? (
        <>
          {/* Tone Select Chips */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {NORTHERN_TONES.map(tone => (
              <button
                key={tone.name}
                type="button"
                onClick={() => setSelectedTone(tone)}
                className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                  selectedTone.name === tone.name
                    ? 'bg-rose-950/90 border-rose-500 text-rose-100 shadow-lg ring-2 ring-rose-500/50 scale-105'
                    : 'bg-slate-950/70 border-emerald-800/40 text-slate-300 hover:border-emerald-500/60 hover:bg-slate-900/80'
                }`}
              >
                <span className="text-lg font-black block text-rose-300">{tone.exampleWord}</span>
                <span className="text-[10px] font-bold uppercase tracking-wider block text-emerald-400 mt-0.5">
                  {tone.name}
                </span>
              </button>
            ))}
          </div>

          {/* Dynamic SVG Pitch Contour Visualizer */}
          <div className="bg-slate-950/90 border border-emerald-800/60 rounded-xl p-4 space-y-4 glass-card-glow-emerald">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-lg font-extrabold text-rose-300">{selectedTone.nameFr}</h4>
                <p className="text-xs text-slate-300 font-mono mt-0.5">
                  Symbole : <span className="text-rose-400 font-bold">{selectedTone.symbol}</span> | Exemple : <span className="text-emerald-200 font-bold">{selectedTone.exampleWord}</span> = "{selectedTone.exampleTranslation}"
                </p>
              </div>
              <AudioButton text={selectedTone.exampleWord} size="md" />
            </div>

            {/* Visual SVG Contour Graph with Animated Stroke Drawing */}
            <div className="bg-slate-900/90 border border-emerald-900/80 rounded-xl p-3 relative space-y-1">
              <div className="flex justify-between items-center text-[10px] font-mono text-emerald-400 border-b border-emerald-900/60 pb-1">
                <span>Courbe de Hauteur Vocale (Pitch Contour Animated)</span>
                <span className="text-rose-400 font-bold">Axe Y : Hauteur (1-5) | Axe X : Durée</span>
              </div>

              <div className="relative h-32 w-full flex items-center justify-center">
                <svg key={animKey} viewBox="0 0 300 110" className="w-full h-full">
                  {/* Grid lines */}
                  <line x1="20" y1="20" x2="280" y2="20" stroke="#064e3b" strokeDasharray="3 3" strokeWidth="1" />
                  <line x1="20" y1="55" x2="280" y2="55" stroke="#064e3b" strokeDasharray="3 3" strokeWidth="1" />
                  <line x1="20" y1="90" x2="280" y2="90" stroke="#064e3b" strokeDasharray="3 3" strokeWidth="1" />

                  {/* Pitch labels */}
                  <text x="5" y="23" fill="#34d399" fontSize="9" fontFamily="monospace">5 (Aigu)</text>
                  <text x="5" y="58" fill="#34d399" fontSize="9" fontFamily="monospace">3 (Moyen)</text>
                  <text x="5" y="93" fill="#34d399" fontSize="9" fontFamily="monospace">1 (Grave)</text>

                  {/* Main Pitch Contour Path with Animated Stroke Drawing */}
                  <path
                    d={activeSvg.d}
                    fill="none"
                    stroke={activeSvg.color}
                    strokeWidth="4"
                    strokeLinecap="round"
                    className="animate-draw-stroke"
                    style={{
                      filter: `drop-shadow(0 0 6px ${activeSvg.color})`
                    }}
                  />

                  {/* Glottal break highlight if present */}
                  {activeSvg.glottalBreak && (
                    <g className="animate-fade-in">
                      <circle cx={activeSvg.glottalBreak.x} cy={activeSvg.glottalBreak.y} r="6" fill="#f43f5e" />
                      <text x={activeSvg.glottalBreak.x - 24} y={activeSvg.glottalBreak.y - 12} fill="#f43f5e" fontSize="9" fontWeight="bold" fontFamily="sans-serif">
                        ✂️ Coup de Glotte (Hanoï)
                      </text>
                    </g>
                  )}
                </svg>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-900/90 border border-emerald-800/60 p-3.5 rounded-xl space-y-1">
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block">Trajectoire Acoustique :</span>
                <p className="text-slate-200 leading-relaxed">{selectedTone.pitchDescription}</p>
              </div>

              <div className="bg-rose-950/40 border border-rose-800/60 p-3.5 rounded-xl space-y-1">
                <span className="text-[10px] font-bold text-rose-400 uppercase tracking-wider block">Spécificité Hanoï (Accent du Nord) :</span>
                <p className="text-slate-200 leading-relaxed text-[11px]">{selectedTone.hanoiGlottalNote}</p>
              </div>
            </div>
          </div>
        </>
      ) : (
        /* Northern Phonetics Reference Guide */
        <div className="bg-slate-950/90 border border-emerald-800/60 rounded-xl p-5 space-y-4 animate-fade-in text-xs">
          <div className="border-b border-emerald-900 pb-2">
            <h4 className="text-base font-extrabold text-rose-300">🗣️ Tableau des Équivalences Phonétiques de Hanoï</h4>
            <p className="text-emerald-300/80 text-[11px] mt-0.5">
              Le parler de Hanoï se distingue par la fusion des consonnes d, gi, r = /z/ et une glottalisation marquée des tons Ngã et Nặng.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-slate-900/90 border border-emerald-800/60 p-3.5 rounded-xl space-y-2">
              <span className="text-xs font-black text-rose-300 uppercase tracking-wider block">1. Fusion Consonantique : d, gi, r = /z/</span>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                À Hanoï, les consonnes <code className="text-rose-400 font-bold bg-slate-950 px-1 py-0.5 rounded">d</code>, <code className="text-rose-400 font-bold bg-slate-950 px-1 py-0.5 rounded">gi</code>, et <code className="text-rose-400 font-bold bg-slate-950 px-1 py-0.5 rounded">r</code> sont TOUTES prononcées <span className="font-mono text-emerald-400 font-bold">/z/</span>.
              </p>
              <div className="bg-slate-950 p-2.5 rounded-lg border border-emerald-900/60 text-[11px] space-y-1 font-mono text-slate-300">
                <p>• <span className="text-amber-300 font-bold">da</span> (peau), <span className="text-amber-300 font-bold">gia</span> (famille), <span className="text-amber-300 font-bold">ra</span> (sortir) = homophones /za/</p>
              </div>
            </div>

            <div className="bg-slate-900/90 border border-emerald-800/60 p-3.5 rounded-xl space-y-2">
              <span className="text-xs font-black text-rose-300 uppercase tracking-wider block">2. Non-Rétroflexion : ch, tr = /tɕ/</span>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                Contrairement au Sud, Hanoï ne fait pas de distinction rétroflexe. <code className="text-rose-400 font-bold bg-slate-950 px-1 py-0.5 rounded">ch</code> et <code className="text-rose-400 font-bold bg-slate-950 px-1 py-0.5 rounded">tr</code> se prononcent de la même façon : <span className="font-mono text-emerald-400 font-bold">/tɕ/</span> (un 'ch' palatal doux).
              </p>
              <div className="bg-slate-950 p-2.5 rounded-lg border border-emerald-900/60 text-[11px] space-y-1 font-mono text-slate-300">
                <p>• <span className="text-amber-300 font-bold">cho</span> (donner) et <span className="text-amber-300 font-bold">tro</span> (cendre) se prononcent avec /tɕ/</p>
              </div>
            </div>

            <div className="bg-slate-900/90 border border-emerald-800/60 p-3.5 rounded-xl space-y-2">
              <span className="text-xs font-black text-rose-300 uppercase tracking-wider block">3. Labiodentale : v = /v/</span>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                À Hanoï, la lettre <code className="text-rose-400 font-bold bg-slate-950 px-1 py-0.5 rounded">v</code> est toujours prononcée avec un son labiodental net <span className="font-mono text-emerald-400 font-bold">/v/</span> (ex: <i>Việt Nam</i> = /vjeʔt naːm/), jamais remplacée par /j/.
              </p>
            </div>

            <div className="bg-slate-900/90 border border-emerald-800/60 p-3.5 rounded-xl space-y-2">
              <span className="text-xs font-black text-rose-300 uppercase tracking-wider block">4. Glottalisation & Coup de Glotte</span>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                Les tons <code className="text-rose-400 font-bold bg-slate-950 px-1 py-0.5 rounded">Ngã (~)</code> et <code className="text-rose-400 font-bold bg-slate-950 px-1 py-0.5 rounded">Nặng (.)</code> imposent une fermeture soudaine des cordes vocales (*Khép thanh môn*), créant l'intonation hanoïenne typique.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ToneVisualizer;
