import React, { useState } from 'react';
import { BookOpen, Layers, Sparkles, Volume2, Search, SlidersHorizontal, Info } from 'lucide-react';
import { AudioButton } from './AudioButton';
import { SentenceShadowingStudio } from './SentenceShadowingStudio';

export interface GlossedToken {
  token: string;
  literalGlossFr: string;
  syntacticRole: string; // Subject, Classifier, Topic Marker, Verb, Aspect, Particle, etc.
  tone?: string;
  sinoVietnamese?: string;
  ipa?: string;
  note?: string;
}

export interface ImmersionGlossedSentence {
  id: string;
  vietnameseOriginal: string;
  frenchIdiomaticC2: string;
  contextNote: string;
  tokens: GlossedToken[];
}

export const IMMERSION_GLOSSED_SAMPLES: ImmersionGlossedSentence[] = [
  {
    id: 'g1',
    vietnameseOriginal: 'Hôm nay trời đẹp quá, em xin phép anh cho em về sớm ạ.',
    frenchIdiomaticC2: 'Il fait tellement beau aujourd’hui; si vous me le permettez, je sollicite l’autorisation de m’en aller un peu plus tôt.',
    contextNote: 'Phrase modèle de politesse hanoïenne combinant pronom hiérarchique (em/anh), particule d’assentiment (xin phép) et particule finale d’éligibilité (ạ).',
    tokens: [
      { token: 'Hôm', literalGlossFr: 'Jour', syntacticRole: 'Marqueur Temporel', tone: 'ngang', sinoVietnamese: '今' },
      { token: 'nay', literalGlossFr: 'Présent', syntacticRole: 'Adverbe Temporel', tone: 'ngang' },
      { token: 'trời', literalGlossFr: 'Ciel/Temps', syntacticRole: 'Sujet', tone: 'huyen' },
      { token: 'đẹp', literalGlossFr: 'Beau', syntacticRole: 'Adjectif/Verbe d\'état', tone: 'nang' },
      { token: 'quá', literalGlossFr: 'Excessivement', syntacticRole: 'Particule d\'Intensité', tone: 'sac' },
      { token: 'em', literalGlossFr: 'Moi (cadet)', syntacticRole: 'Sujet Politime', tone: 'ngang' },
      { token: 'xin phép', literalGlossFr: 'Demander permission', syntacticRole: 'Auxiliaire de Politesse', tone: 'sac', note: 'Tournure de respect nordique' },
      { token: 'anh', literalGlossFr: 'Vous (aîné)', syntacticRole: 'Objet Respectueux', tone: 'ngang' },
      { token: 'cho', literalGlossFr: 'Accorder/Donner', syntacticRole: 'Verbe Causatif', tone: 'ngang' },
      { token: 'em', literalGlossFr: 'Moi (cadet)', syntacticRole: 'Sujet Complément', tone: 'ngang' },
      { token: 'về', literalGlossFr: 'Rentrer', syntacticRole: 'Verbe Principal', tone: 'huyen' },
      { token: 'sớm', literalGlossFr: 'Tôt', syntacticRole: 'Adverbe', tone: 'sac' },
      { token: 'ạ', literalGlossFr: '[Respect Absolu]', syntacticRole: 'Particule Finale Hanoï', tone: 'nang', note: 'Obligatoire à Hanoï' }
    ]
  },
  {
    id: 'g2',
    vietnameseOriginal: 'Người Hà Nội vốn trọng lễ nghĩa, ăn nói dịu dàng mà sâu sắc.',
    frenchIdiomaticC2: 'Les habitants de Hanoï attachent de tout temps une valeur cardinale au decorum et aux bienséances, s’exprimant avec suavité tout en faisant preuve d’une grande profondeur d’esprit.',
    contextNote: 'Extrait d’un essai socioculturel sur l’élégance pragmatique et le parlé feutré d’Hanoï (Tràng An).',
    tokens: [
      { token: 'Người', literalGlossFr: 'Personne/Gens', syntacticRole: 'Classificateur/Sujet', tone: 'huyen' },
      { token: 'Hà Nội', literalGlossFr: 'Hanoï (Inter-Fleuves)', syntacticRole: 'Nom Propre', tone: 'huyen-sac', sinoVietnamese: '河內' },
      { token: 'vốn', literalGlossFr: 'Origine/Par nature', syntacticRole: 'Adverbe d\'Aspect', tone: 'sac', sinoVietnamese: '本' },
      { token: 'trọng', literalGlossFr: 'Honorer/Accorder poids', syntacticRole: 'Verbe Principal', tone: 'nang', sinoVietnamese: '重' },
      { token: 'lễ nghĩa', literalGlossFr: 'Bienséance & Rites', syntacticRole: 'Objet Direct', tone: 'sac-nga', sinoVietnamese: '禮義' },
      { token: 'ăn nói', literalGlossFr: 'Manger-parler (Manière)', syntacticRole: 'Nom Verbal', tone: 'ngang-sac' },
      { token: 'dịu dàng', literalGlossFr: 'Doux/Suave', syntacticRole: 'Adjectif Modificateur', tone: 'nang-huyen' },
      { token: 'mà', literalGlossFr: 'Mais pourtant', syntacticRole: 'Conjonction d\'Opposition', tone: 'huyen' },
      { token: 'sâu sắc', literalGlossFr: 'Profond & Aiguisé', syntacticRole: 'Adjectif C2', tone: 'ngang-sac' }
    ]
  },
  {
    id: 'g3',
    vietnameseOriginal: 'Chao ôi, cái nắng mùa thu Hà Nội sao mà vương vấn đến thế!',
    frenchIdiomaticC2: 'Ciel ! Que la lumière automnale de Hanoï laisse empreinte en l’âme une nostalgie indéfinissable !',
    contextNote: 'Prose poétique évoquant l’automne à Hanoï avec l’interjection affective nordique « Chao ôi » et le marqueur « sao mà ».',
    tokens: [
      { token: 'Chao ôi', literalGlossFr: 'Ô/Ciel !', syntacticRole: 'Interjection Affective Nord', tone: 'ngang' },
      { token: 'cái', literalGlossFr: '[Classificateur Inanimé]', syntacticRole: 'Classificateur Spécifique', tone: 'sac' },
      { token: 'nắng', literalGlossFr: 'Ensoleillement', syntacticRole: 'Sujet', tone: 'sac' },
      { token: 'mùa thu', literalGlossFr: 'Saison d\'Automne', syntacticRole: 'Complément du Nom', tone: 'huyen-ngang', sinoVietnamese: '秋' },
      { token: 'Hà Nội', literalGlossFr: 'Hanoï', syntacticRole: 'Complément de Lieu', tone: 'huyen-sac' },
      { token: 'sao mà', literalGlossFr: 'Pourquoi/Combien', syntacticRole: 'Exclamatif Emphatique', tone: 'ngang-huyen' },
      { token: 'vương vấn', literalGlossFr: 'S\'accrocher à l\'âme', syntacticRole: 'Verbe d\'État Littéraire', tone: 'ngang-sac' },
      { token: 'đến thế', literalGlossFr: 'Jusqu\'à ce point', syntacticRole: 'Particule d\'Intensité', tone: 'sac-sac' }
    ]
  }
];

export const DualGlossingView: React.FC = () => {
  const [selectedSampleIndex, setSelectedSampleIndex] = useState<number>(0);
  const [selectedTokenIndex, setSelectedTokenIndex] = useState<number | null>(0);
  const [activeLayer, setActiveLayer] = useState<'all' | 'literal' | 'syntactic'>('all');
  const [showAdvanced, setShowAdvanced] = useState(true);

  const currentSentence = IMMERSION_GLOSSED_SAMPLES[selectedSampleIndex] || IMMERSION_GLOSSED_SAMPLES[0];
  const activeToken = selectedTokenIndex !== null ? currentSentence.tokens[selectedTokenIndex] : null;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Banner */}
      <div className="bg-slate-950/90 border border-teal-500/40 rounded-3xl p-6 shadow-2xl space-y-4 glass-card-glow">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-teal-950 border border-teal-500/50 rounded-2xl text-teal-300">
              <Layers className="w-6 h-6 text-teal-400" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-teal-400 bg-teal-950 border border-teal-800 px-2.5 py-0.5 rounded-full">
                Moteur R2 — Krashen 2.0 Overdrive Dual Glossing
              </span>
              <h2 className="text-xl font-black text-slate-100 mt-1">Analyse Syntaxique Tri-Couches C2</h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <AudioButton text={currentSentence.vietnameseOriginal} size="md" showSpeedToggles={true} />
            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="text-xs font-bold text-teal-400 bg-teal-950/40 hover:bg-teal-900/60 px-4 py-2 rounded-xl border border-teal-800/40 transition-colors"
            >
              {showAdvanced ? 'Fermer Filtres Avancés' : '⚙️ Filtres Avancés'}
            </button>
          </div>
        </div>

        {/* Text Selector Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-2">
          <div className="flex flex-wrap items-center bg-slate-900 p-1.5 rounded-2xl border border-slate-800">
            {IMMERSION_GLOSSED_SAMPLES.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => {
                  setSelectedSampleIndex(idx);
                  setSelectedTokenIndex(0);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedSampleIndex === idx
                    ? 'bg-teal-950 border border-teal-500/50 text-teal-200 shadow-md'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                Texte {idx + 1}
              </button>
            ))}
          </div>

          <button
            onClick={async () => {
              const topic = prompt('Entrez le sujet C2 académique souhaité (ex: L\'élégance du café trứng, La géopolitique du Fleuve Rouge, Truyện Kiều):', 'L\'élégance de la littérature hanoïenne');
              if (topic) {
                const { generateDynamicC2Article } = await import('../engine/gemini_c2_generator');
                const article = await generateDynamicC2Article(topic);
                if (article && article.sentences.length > 0) {
                  const newSentence = article.sentences[0];
                  IMMERSION_GLOSSED_SAMPLES.push(newSentence);
                  setSelectedSampleIndex(IMMERSION_GLOSSED_SAMPLES.length - 1);
                  setSelectedTokenIndex(0);
                  alert(`✨ Nouveau texte C2 sur "${topic}" généré avec succès !`);
                }
              }
            }}
            className="px-4 py-2.5 bg-gradient-to-r from-teal-600/90 to-emerald-600/90 hover:from-teal-500 hover:to-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg cursor-pointer transition-all flex items-center space-x-2 border border-teal-400/30"
          >
            <Sparkles className="w-4 h-4 text-emerald-300" />
            <span>Générer un article IA</span>
          </button>
        </div>
      </div>

      {/* Layer Visibility Controls */}
      {showAdvanced && (
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-slate-900/60 border border-slate-800 p-4 rounded-2xl gap-4 animate-fade-in">
          <span className="text-slate-400 font-mono font-bold flex items-center space-x-1.5 text-xs">
            <SlidersHorizontal className="w-4 h-4 text-teal-400" />
            <span>Filtres de Couches d'Analyse :</span>
          </span>

          <div className="flex flex-wrap space-x-1.5 bg-slate-900 p-1.5 rounded-xl border border-slate-800 text-xs">
            <button
              onClick={() => setActiveLayer('all')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                activeLayer === 'all' ? 'bg-teal-500 text-slate-950 shadow-sm' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              Vue Tri-Couches
            </button>
            <button
              onClick={() => setActiveLayer('literal')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                activeLayer === 'literal' ? 'bg-teal-500 text-slate-950 shadow-sm' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              Mot-à-Mot
            </button>
            <button
              onClick={() => setActiveLayer('syntactic')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                activeLayer === 'syntactic' ? 'bg-teal-500 text-slate-950 shadow-sm' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              Graphe Syntaxique
            </button>
          </div>
        </div>
      )}

      {/* Main Dual Glossing Display Box */}
      <div className="bg-slate-950/90 border border-teal-900/80 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl backdrop-blur-xl">
        <div className="space-y-1">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-teal-400">
            Couche 1 : Phrasé Original Vietnamien (Hanoï) — Cliquez sur chaque mot pour l'inspecter
          </span>
          {/* Aligned Token Grid */}
          <div className="flex flex-wrap gap-2 pt-3">
            {currentSentence.tokens.map((tok, idx) => {
              const isSelected = selectedTokenIndex === idx;
              return (
                <div
                  key={idx}
                  onClick={() => setSelectedTokenIndex(idx)}
                  className={`p-3 rounded-2xl border transition-all cursor-pointer flex flex-col items-center justify-between min-w-[80px] shadow-sm hover:scale-[1.03] ${
                    isSelected
                      ? 'bg-teal-950 border-teal-400 text-teal-100 ring-2 ring-teal-500/50 scale-[1.03]'
                      : 'bg-slate-900 border-slate-800 text-slate-200 hover:border-teal-700 hover:bg-slate-850'
                  }`}
                >
                  <span className="text-base font-black text-rose-300">{tok.token}</span>

                  {(activeLayer === 'all' || activeLayer === 'literal') && (
                    <span className="text-[11px] font-bold text-emerald-400 mt-1 text-center font-mono">
                      {tok.literalGlossFr}
                    </span>
                  )}

                  {(activeLayer === 'all' || activeLayer === 'syntactic') && (
                    <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 bg-slate-950 text-slate-400 rounded mt-1 border border-slate-800 text-center">
                      {tok.syntacticRole}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* C2 Idiomatic French Translation Box */}
        <div className="bg-slate-900/90 border border-rose-900/60 rounded-2xl p-5 space-y-2 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-rose-400 flex items-center space-x-1.5">
              <Sparkles className="w-3.5 h-3.5 text-rose-400" />
              <span>Couche 4 : Traduction C2 Idiomatique Polie & Littéraire :</span>
            </span>
            <span className="text-[10px] font-mono text-slate-400">Registre Élevé d'Hanoï</span>
          </div>

          <p className="text-lg font-bold text-rose-100 leading-relaxed italic">
            "{currentSentence.frenchIdiomaticC2}"
          </p>

          <p className="text-xs text-slate-400 border-t border-slate-800 pt-2 font-mono">
            💡 {currentSentence.contextNote}
          </p>
        </div>

        {/* Couche 5: Interactive Motor Shadowing & Repetition Studio */}
        <div className="pt-2">
          <SentenceShadowingStudio 
            vietnameseText={currentSentence.vietnameseOriginal}
            frenchTranslation={currentSentence.frenchIdiomaticC2}
          />
        </div>
      </div>

      {/* Selected Token Inspector Card */}
      {activeToken && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-3 shadow-lg">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <div className="flex items-center space-x-3">
              <span className="text-2xl font-black text-rose-300">{activeToken.token}</span>
              <AudioButton text={activeToken.token} size="sm" />
            </div>
            <span className="text-xs font-mono text-teal-300 bg-teal-950 px-2.5 py-1 rounded border border-teal-800">
              Rôle Syntaxique : {activeToken.syntacticRole}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-500 font-bold uppercase block">Sens Mot-à-Mot :</span>
              <span className="text-emerald-300 font-bold text-sm">{activeToken.literalGlossFr}</span>
            </div>

            {activeToken.sinoVietnamese && (
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-500 font-bold uppercase block">Caractère Hán (漢字) :</span>
                <span className="text-amber-300 font-bold text-sm">{activeToken.sinoVietnamese}</span>
              </div>
            )}

            {activeToken.tone && (
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-500 font-bold uppercase block">Ton Phonétique :</span>
                <span className="text-rose-300 font-bold text-sm">Ton {activeToken.tone}</span>
              </div>
            )}
          </div>

          {activeToken.note && (
            <div className="bg-teal-950/40 border border-teal-800/50 rounded-xl p-3 text-xs">
              <span className="text-teal-400 font-bold text-[10px] uppercase block">Remarque Pragmatique :</span>
              <p className="text-slate-300">{activeToken.note}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default DualGlossingView;
