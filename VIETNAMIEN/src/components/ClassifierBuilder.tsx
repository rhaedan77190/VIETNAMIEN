import React, { useState } from 'react';
import { CLASSIFIERS } from '../data/curriculum/repository';
import type { ClassifierItem } from '../types';
import { AudioButton } from './AudioButton';

const CLASSIFIER_BADGES: Record<string, string> = {
  'Cái': '📦',
  'Con': '🐶',
  'Quả': '🍎',
  'Bát': '🥣',
  'Cốc': '🥛',
  'Chiếc': '🛵',
  'Tờ': '📄',
  'Bức': '🖼️',
  'Ngôi': '🏠'
};

const NUMBERS = [
  { text: 'Một', val: 1 },
  { text: 'Hai', val: 2 },
  { text: 'Ba', val: 3 },
  { text: 'Bốn', val: 4 },
  { text: 'Năm', val: 5 }
];

interface SampleNoun {
  noun: string;
  meaningFr: string;
  allowedClassifiers: string[];
  icon: string;
}

const SAMPLE_NOUNS: SampleNoun[] = [
  { noun: 'bàn', meaningFr: 'table', allowedClassifiers: ['Cái'], icon: '🪑' },
  { noun: 'ghế', meaningFr: 'chaise', allowedClassifiers: ['Cái'], icon: '🛋️' },
  { noun: 'mèo', meaningFr: 'chat', allowedClassifiers: ['Con'], icon: '🐱' },
  { noun: 'chó', meaningFr: 'chien', allowedClassifiers: ['Con'], icon: '🐶' },
  { noun: 'cá', meaningFr: 'poisson', allowedClassifiers: ['Con'], icon: '🐟' },
  { noun: 'đường', meaningFr: 'rue sinueuse', allowedClassifiers: ['Con'], icon: '🛣️' },
  { noun: 'táo', meaningFr: 'pomme', allowedClassifiers: ['Quả'], icon: '🍎' },
  { noun: 'chuối', meaningFr: 'banane', allowedClassifiers: ['Quả'], icon: '🍌' },
  { noun: 'bưởi', meaningFr: 'pamplemousse', allowedClassifiers: ['Quả'], icon: '🍊' },
  { noun: 'phở bò', meaningFr: 'phở au bœuf', allowedClassifiers: ['Bát'], icon: '🍜' },
  { noun: 'bún chả', meaningFr: 'bún chả Hanoï', allowedClassifiers: ['Bát'], icon: '🥣' },
  { noun: 'cà phê trứng', meaningFr: 'café à l\'œuf', allowedClassifiers: ['Cốc'], icon: '☕' },
  { noun: 'trà đá', meaningFr: 'thé glacé', allowedClassifiers: ['Cốc'], icon: '🥤' },
  { noun: 'xe máy', meaningFr: 'moto', allowedClassifiers: ['Chiếc'], icon: '🛵' },
  { noun: 'xe đạp', meaningFr: 'vélo', allowedClassifiers: ['Chiếc'], icon: '🚲' },
  { noun: 'báo', meaningFr: 'journal', allowedClassifiers: ['Tờ'], icon: '📰' },
  { noun: 'tranh', meaningFr: 'tableau / peinture', allowedClassifiers: ['Bức'], icon: '🖼️' },
  { noun: 'nhà cổ', meaningFr: 'maison ancienne', allowedClassifiers: ['Ngôi'], icon: '🏠' },
  { noun: 'chùa', meaningFr: 'pagode vénérable', allowedClassifiers: ['Ngôi'], icon: '⛩️' },
  { noun: 'sao', meaningFr: 'étoile', allowedClassifiers: ['Ngôi'], icon: '⭐' }
];

const ADJECTIVES = [
  { text: '', meaningFr: '' },
  { text: 'nóng', meaningFr: 'chaud(e)' },
  { text: 'tươi', meaningFr: 'frais/fraîche' },
  { text: 'đẹp', meaningFr: 'beau/belle' },
  { text: 'cổ', meaningFr: 'ancien(ne)' },
  { text: 'ngon', meaningFr: 'délicieux/délicieuse' },
  { text: 'mới', meaningFr: 'nouveau/nouvelle' }
];

export const ClassifierBuilder: React.FC = () => {
  const [selectedClassifier, setSelectedClassifier] = useState<ClassifierItem>(CLASSIFIERS[0]);
  const [selectedNumber, setSelectedNumber] = useState<string>('Một');
  const [selectedNoun, setSelectedNoun] = useState<SampleNoun>(SAMPLE_NOUNS[0]);
  const [selectedAdj, setSelectedAdj] = useState<string>('');

  const builtPhrase = `${selectedNumber} ${selectedClassifier.classifier.toLowerCase()} ${selectedNoun.noun} ${selectedAdj}`.trim();
  const isValidCombination = selectedNoun.allowedClassifiers.includes(selectedClassifier.classifier);

  return (
    <div className="glass-panel-emerald rounded-2xl p-5 space-y-5 shadow-2xl border border-emerald-500/30">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-emerald-800/60 pb-3">
        <div className="flex items-center space-x-2">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-emerald-200 bg-emerald-950/90 border border-emerald-600/60 px-3 py-1 rounded-full animate-water-shimmer">
            📦 Constructeur de Classificateurs
          </span>
          <span className="text-xs text-emerald-300 font-mono">Nombre + Classificateur + Nom</span>
        </div>
        <span className="text-xs text-rose-300 font-bold bg-rose-950/80 px-2.5 py-0.5 rounded-full border border-rose-800">
          9 Classificateurs du Nord
        </span>
      </div>

      {/* Grid of 9 Classifiers with Category Icons/Badges */}
      <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-9 gap-1.5">
        {CLASSIFIERS.map(c => {
          const badge = CLASSIFIER_BADGES[c.classifier] || '📦';
          const isSelected = selectedClassifier.classifier === c.classifier;

          return (
            <button
              key={c.classifier}
              type="button"
              onClick={() => setSelectedClassifier(c)}
              className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                isSelected
                  ? 'bg-rose-950/90 border-rose-500 text-rose-100 shadow-lg ring-2 ring-rose-500/50 scale-105'
                  : 'bg-slate-950/80 border-emerald-800/40 text-slate-300 hover:border-emerald-500/60'
              }`}
            >
              <div className="text-base">{badge}</div>
              <span className="text-base font-black block text-emerald-300">{c.classifier}</span>
              <span className="text-[9px] font-semibold block text-slate-400 mt-0.5 truncate">
                {c.categoryFr.split('&')[0]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Interactive Constructor Work Area */}
      <div className="bg-slate-950/90 border border-emerald-800/60 rounded-2xl p-4 space-y-4 glass-card-glow-emerald">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-300 flex items-center space-x-1.5">
            <span>🛠️ Assemblateur Syntaxique de Phrasé Nominale (Hanoï)</span>
          </span>
          <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
            Valideur syntaxique temps réel
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
          {/* 1. Number */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-emerald-400 uppercase block">1. Nombre :</label>
            <select
              value={selectedNumber}
              onChange={e => setSelectedNumber(e.target.value)}
              className="w-full bg-slate-900 border border-emerald-800/80 text-rose-300 font-bold p-2.5 rounded-xl outline-none focus:border-rose-500"
            >
              {NUMBERS.map(n => (
                <option key={n.text} value={n.text}>{n.text}</option>
              ))}
            </select>
          </div>

          {/* 2. Classifier */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-emerald-400 uppercase block">2. Classificateur Sélectionné :</label>
            <div className="bg-slate-900 border border-emerald-700 text-emerald-200 font-black p-2.5 rounded-xl text-center flex items-center justify-center space-x-1.5">
              <span>{CLASSIFIER_BADGES[selectedClassifier.classifier] || '📦'}</span>
              <span className="text-rose-300 text-sm font-black">{selectedClassifier.classifier}</span>
            </div>
          </div>

          {/* 3. Noun */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-emerald-400 uppercase block">3. Nom (Échantillon Hanoï) :</label>
            <select
              value={selectedNoun.noun}
              onChange={e => {
                const found = SAMPLE_NOUNS.find(n => n.noun === e.target.value);
                if (found) setSelectedNoun(found);
              }}
              className="w-full bg-slate-900 border border-emerald-800/80 text-emerald-200 font-bold p-2.5 rounded-xl outline-none focus:border-emerald-500"
            >
              {SAMPLE_NOUNS.map(n => (
                <option key={n.noun} value={n.noun}>
                  {n.icon} {n.noun} ({n.meaningFr})
                </option>
              ))}
            </select>
          </div>

          {/* 4. Adjective */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-emerald-400 uppercase block">4. Adjectif (Optionnel) :</label>
            <select
              value={selectedAdj}
              onChange={e => setSelectedAdj(e.target.value)}
              className="w-full bg-slate-900 border border-emerald-800/80 text-amber-300 font-bold p-2.5 rounded-xl outline-none focus:border-amber-500"
            >
              {ADJECTIVES.map(a => (
                <option key={a.text} value={a.text}>
                  {a.text ? `${a.text} (${a.meaningFr})` : '— Aucun —'}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Live Syntax Result & Validation Feedback */}
        <div className={`p-4 rounded-xl border transition-all ${
          isValidCombination
            ? 'bg-emerald-950/60 border-emerald-500/80 text-emerald-100 shadow-lg'
            : 'bg-rose-950/60 border-rose-500/80 text-rose-100 shadow-lg'
        }`}>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider block">
                {isValidCombination ? '✅ Combinaison Syntaxiquement Correcte à Hanoï :' : '⚠️ Warning Classificateur Inadapté :'}
              </span>
              <h3 className="text-2xl font-black text-slate-100 font-sans">
                {CLASSIFIER_BADGES[selectedClassifier.classifier]} "{builtPhrase}"
              </h3>
              <p className="text-xs text-slate-300 italic">
                {isValidCombination
                  ? `Traduction : "${selectedNumber.toLowerCase()} ${selectedNoun.meaningFr}${selectedAdj ? ' ' + ADJECTIVES.find(a=>a.text===selectedAdj)?.meaningFr : ''}"`
                  : `Le nom "${selectedNoun.noun}" requiert le classificateur "${selectedNoun.allowedClassifiers.join(' / ')}" à Hanoï !`}
              </p>
            </div>

            <AudioButton text={builtPhrase} size="md" />
          </div>
        </div>
      </div>

      {/* Classifiers Reference Rule Card */}
      <div className="bg-slate-950/90 border border-emerald-800/60 rounded-xl p-4 space-y-2">
        <div className="flex items-baseline justify-between border-b border-emerald-900 pb-2">
          <div className="flex items-center space-x-2">
            <span className="text-lg">{CLASSIFIER_BADGES[selectedClassifier.classifier]}</span>
            <h4 className="text-base font-extrabold text-rose-300">{selectedClassifier.classifier}</h4>
          </div>
          <span className="text-xs text-emerald-300 font-mono">{selectedClassifier.categoryFr}</span>
        </div>
        <p className="text-xs text-slate-200 leading-relaxed">{selectedClassifier.usageRule}</p>
        <div className="bg-slate-900 p-2.5 rounded-lg text-xs flex items-center justify-between border border-emerald-900/60">
          <span className="text-emerald-200 font-bold font-mono">{selectedClassifier.examplePhrase}</span>
          <span className="text-slate-400 italic">= {selectedClassifier.translationFr}</span>
        </div>
      </div>
    </div>
  );
};

export default ClassifierBuilder;
