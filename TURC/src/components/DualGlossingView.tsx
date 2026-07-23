import { useState } from 'react';
import { AudioButton } from './AudioButton';
import { Layers, GitBranch, Sparkles } from 'lucide-react';
import { SentenceShadowingStudio } from './SentenceShadowingStudio';

export interface GlossedSentence {
  id: string;
  turkishFull: string;
  literalMorphemeGloss: {
    turkishMorpheme: string;
    literalMeaningFr: string;
    grammaticalTag: string;
  }[];
  syntacticNodes: {
    id: string;
    label: string;
    role: 'Subject' | 'Object' | 'Verb' | 'Modifier' | 'Case Suffix' | 'Particle';
    relationTo: string | null;
  }[];
  c2IdiomaticTranslationFr: string;
  c2IdiomaticTranslationEn: string;
}

export const SAMPLE_GLOSSED_SENTENCES: GlossedSentence[] = [
  {
    id: 'gloss-1',
    turkishFull: 'Gözlemleyemediklerimizden dolayı sorumluluk alamayız.',
    literalMorphemeGloss: [
      { turkishMorpheme: 'göz-lem-le-', literalMeaningFr: 'observer (racine+deriv)', grammaticalTag: 'VERB_ROOT' },
      { turkishMorpheme: '-y-e-me-', literalMeaningFr: 'impossibilité ne pas', grammaticalTag: 'NEG_ABILITY' },
      { turkishMorpheme: '-dik-ler-imiz-den', literalMeaningFr: 'fait-les-nos-parmi', grammaticalTag: 'PARTICIPLE_PL_POSS_ABL' },
      { turkishMorpheme: 'dolayı', literalMeaningFr: 'en raison de', grammaticalTag: 'POSTPOSITION' },
      { turkishMorpheme: 'sorumluluk', literalMeaningFr: 'responsabilité', grammaticalTag: 'NOUN' },
      { turkishMorpheme: 'al-a-may-ız', literalMeaningFr: 'prendre-ne-pouvois-nous', grammaticalTag: 'VERB_NEG_ABILITY_1PL' }
    ],
    syntacticNodes: [
      { id: 'n1', label: 'Gözlemleyemediklerimizden', role: 'Modifier', relationTo: 'n2' },
      { id: 'n2', label: 'dolayı', role: 'Particle', relationTo: 'n5' },
      { id: 'n3', label: 'sorumluluk', role: 'Object', relationTo: 'n5' },
      { id: 'n4', label: '[Biz]', role: 'Subject', relationTo: 'n5' },
      { id: 'n5', label: 'alamayız', role: 'Verb', relationTo: null }
    ],
    c2IdiomaticTranslationFr: "Nous ne saurions assumer la responsabilité d'éléments qu'il nous a été impossible d'observer.",
    c2IdiomaticTranslationEn: 'We cannot take responsibility for what we were unable to observe.'
  },
  {
    id: 'gloss-2',
    turkishFull: 'Valla hani meğerse söylediklerinizin arkasında hiç durmamışsınız.',
    literalMorphemeGloss: [
      { turkishMorpheme: 'Valla', literalMeaningFr: 'En vérité / franchement', grammaticalTag: 'FILLER_NATIVE' },
      { turkishMorpheme: 'hani', literalMeaningFr: 'tu sais / comme qui dirait', grammaticalTag: 'PRAGMATIC_MARKER' },
      { turkishMorpheme: 'meğerse', literalMeaningFr: 'il s\'avère que / contre toute attente', grammaticalTag: 'EVIDENTIAL_PARTICLE' },
      { turkishMorpheme: 'söyle-dik-ler-iniz-in', literalMeaningFr: 'dire-ce que-les-vos-de', grammaticalTag: 'PARTICIPLE_GENITIVE' },
      { turkishMorpheme: 'arkasında', literalMeaningFr: 'derrière-son-dans', grammaticalTag: 'LOCATIVE' },
      { turkishMorpheme: 'hiç', literalMeaningFr: 'jamais / aucunement', grammaticalTag: 'ADVERB' },
      { turkishMorpheme: 'dur-ma-mış-sınız', literalMeaningFr: 'se tenir-ne pas-apparemment-vous', grammaticalTag: 'INDIRECT_PAST_NEG_2PL' }
    ],
    syntacticNodes: [
      { id: 'n1', label: 'Valla / hani / meğerse', role: 'Particle', relationTo: 'n5' },
      { id: 'n2', label: 'söylediklerinizin arkasında', role: 'Modifier', relationTo: 'n5' },
      { id: 'n3', label: 'hiç', role: 'Modifier', relationTo: 'n5' },
      { id: 'n4', label: '[Siz]', role: 'Subject', relationTo: 'n5' },
      { id: 'n5', label: 'durmamışsınız', role: 'Verb', relationTo: null }
    ],
    c2IdiomaticTranslationFr: "Franchement, il s'avère qu'au fond vous n'avez aucunement assumé vos propres déclarations.",
    c2IdiomaticTranslationEn: 'Honestly, as it turns out, you never stood by what you said.'
  }
];

export function DualGlossingView({
  sentences = SAMPLE_GLOSSED_SENTENCES
}: {
  sentences?: GlossedSentence[];
}) {
  const [activeSentenceIndex, setActiveSentenceIndex] = useState<number>(0);
  const [activeLayer, setActiveLayer] = useState<'all' | 'literal' | 'graph' | 'c2'>('all');
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(0.85);
  const [showAdvanced, setShowAdvanced] = useState(true);

  const sentence = sentences[activeSentenceIndex] || sentences[0];

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'Subject': return 'bg-rose-950 text-rose-300 border-rose-700';
      case 'Object': return 'bg-sky-950 text-sky-300 border-sky-700';
      case 'Verb': return 'bg-amber-950 text-amber-300 border-amber-700';
      case 'Modifier': return 'bg-emerald-950 text-emerald-300 border-emerald-700';
      case 'Particle': return 'bg-purple-950 text-purple-300 border-purple-700';
      default: return 'bg-stone-800 text-stone-300 border-stone-700';
    }
  };

  return (
    <div
      id="dual-glossing-view"
      data-testid="dual-glossing-view"
      className="w-full bg-stone-950/90 border border-amber-500/40 rounded-3xl p-6 space-y-6 shadow-2xl backdrop-blur-xl border-glow-iznik animate-fade-in"
    >
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-rose-900/60 pb-5 gap-4">
        <div className="space-y-2">
          <div className="flex items-center space-x-3">
            <span className="p-2 rounded-xl bg-amber-950/80 border border-amber-500/60 text-amber-300">
              <Layers className="w-5 h-5" />
            </span>
            <span className="text-xs font-black uppercase tracking-widest text-amber-300 bg-rose-950 border border-rose-800 px-3 py-1 rounded-full">
              Triple-Layer Scaffolding
            </span>
          </div>
          <h3 className="text-xl md:text-2xl font-black text-amber-100 font-heading">
            Glose Morphologique & C2
          </h3>
        </div>

        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="text-xs font-bold text-amber-400 bg-amber-950/40 hover:bg-amber-900/60 px-4 py-2 rounded-xl border border-amber-800/40 transition-colors"
        >
          {showAdvanced ? 'Fermer Filtres Avancés' : '⚙️ Filtres Avancés'}
        </button>
      </div>

      {showAdvanced && (
        <div className="bg-stone-900/60 p-4 rounded-2xl border border-stone-800 flex flex-wrap items-center gap-4 animate-fade-in">
          {/* Speed Controls (0.65x, 0.85x, 1.0x, 1.25x) */}
          <div className="flex items-center space-x-1.5 bg-stone-900 p-1.5 rounded-xl border border-stone-800 text-xs font-bold font-mono">
            <span className="text-stone-400 text-[10px] uppercase px-2">Vitesse :</span>
            {[0.65, 0.85, 1.0, 1.25].map(speed => {
              const testId = speed === 1.0 ? 'gloss-speed-100' : speed === 0.65 ? 'gloss-speed-065' : speed === 0.85 ? 'gloss-speed-085' : 'gloss-speed-125';
              return (
                <button
                  key={speed}
                  type="button"
                  data-testid={testId}
                  onClick={() => setPlaybackSpeed(speed)}
                  className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                    playbackSpeed === speed ? 'bg-amber-400 text-stone-950 font-black shadow-sm' : 'text-stone-400 hover:bg-stone-800'
                  }`}
                >
                  {speed}x
                </button>
              );
            })}
          </div>

          {/* Layer Visibility Filter */}
          <div className="flex items-center space-x-1 text-xs bg-stone-900 p-1.5 rounded-xl border border-stone-800">
            <span className="text-stone-400 text-[10px] uppercase px-2 font-mono font-bold">Vues :</span>
            {[
              { id: 'all', label: 'Tout' },
              { id: 'literal', label: 'Morphèmes' },
              { id: 'graph', label: 'Graphe' },
              { id: 'c2', label: 'Traduction' }
            ].map(layer => (
              <button
                key={layer.id}
                onClick={() => setActiveLayer(layer.id as any)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeLayer === layer.id ? 'bg-amber-500 text-stone-950 shadow-sm' : 'text-stone-400 hover:bg-stone-800'
                }`}
              >
                {layer.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Sentence Selector Tabs & Dynamic Gemini Generator */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-2">
        <div className="flex flex-wrap items-center bg-stone-900 p-1.5 rounded-2xl border border-stone-800">
          {sentences.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setActiveSentenceIndex(idx)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeSentenceIndex === idx
                  ? 'bg-rose-900 border border-amber-500/50 text-amber-200 shadow-md'
                  : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800'
              }`}
            >
              Phrase {idx + 1}
            </button>
          ))}
        </div>
        
        <button
          onClick={async () => {
            const topic = prompt("Entrez le sujet C2 turc souhaité (ex: Boğaziçi medeniyeti, Sait Faik hikayeciliği, Osmanlı mimarisi):", "Osmanlı tarihi ve estetiği");
            if (topic) {
              const { generateDynamicTurkishC2Article } = await import('../services/gemini_c2_generator');
              const article = await generateDynamicTurkishC2Article(topic);
              if (article && article.sentences.length > 0) {
                sentences.push(...(article.sentences as any));
                setActiveSentenceIndex(sentences.length - 1);
                alert(`✨ Nouveau texte C2 sur "${topic}" généré avec succès !`);
              }
            }
          }}
          className="px-4 py-2.5 bg-gradient-to-r from-amber-600/90 to-rose-700/90 hover:from-amber-500 hover:to-rose-600 text-amber-50 font-bold text-xs rounded-xl shadow-lg cursor-pointer transition-all flex items-center space-x-2 border border-amber-400/30"
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>Générer un article IA</span>
        </button>
      </div>

      {/* Main Full Turkish Sentence Card */}
      <div className="bg-stone-900 border border-amber-500/40 rounded-2xl p-6 space-y-3 shadow-xl">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-extrabold text-amber-400 uppercase tracking-widest">
            🇹🇷 Phrase Turc Authentique :
          </span>
          <AudioButton text={sentence.turkishFull} rate={playbackSpeed} size="md" />
        </div>
        <p className="text-xl md:text-2xl font-black text-amber-100 leading-relaxed font-heading">
          "{sentence.turkishFull}"
        </p>
      </div>

      {/* LAYER 1: LITERAL MORPHEME-BY-MORPHEME GLOSSING */}
      {(activeLayer === 'all' || activeLayer === 'literal') && (
        <div className="bg-stone-900/80 border border-stone-800 rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between border-b border-stone-800 pb-2">
            <span className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center space-x-1.5">
              <span>🔬</span>
              <span>Layer 1 : Décomposition Morphème par Morphème (Mot-à-Mot Littéral)</span>
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
            {sentence.literalMorphemeGloss.map((item, idx) => (
              <div key={idx} className="bg-stone-950 border border-rose-900/40 rounded-xl p-3 space-y-1 text-center shadow-inner">
                <span className="text-sm font-black text-amber-200 font-mono block">{item.turkishMorpheme}</span>
                <span className="text-[10px] text-rose-300 font-bold uppercase block bg-rose-950/80 px-1 py-0.5 rounded border border-rose-800/40">
                  {item.grammaticalTag}
                </span>
                <span className="text-[11px] text-stone-300 italic block leading-tight font-sans">
                  {item.literalMeaningFr}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* LAYER 2: SYNTACTIC DEPENDENCY GRAPH */}
      {(activeLayer === 'all' || activeLayer === 'graph') && (
        <div className="bg-stone-900/80 border border-stone-800 rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between border-b border-stone-800 pb-2">
            <span className="text-xs font-bold text-sky-300 uppercase tracking-wider flex items-center space-x-1.5">
              <GitBranch className="w-4 h-4 text-sky-400" />
              <span>Layer 2 : Graphe de Dépendance Syntaxique (Relations & Rôles SOV)</span>
            </span>
          </div>

          <div className="flex flex-wrap gap-3 items-center justify-center p-4 bg-stone-950 rounded-xl border border-stone-800 font-mono">
            {sentence.syntacticNodes.map((node) => (
              <div key={node.id} className="flex items-center space-x-2">
                <div className={`p-3 rounded-xl border flex flex-col items-center shadow-md ${getRoleBadge(node.role)}`}>
                  <span className="text-xs font-black">{node.label}</span>
                  <span className="text-[9px] uppercase font-bold opacity-80">{node.role}</span>
                </div>
                {node.relationTo && (
                  <span className="text-amber-400 text-xs font-bold">➔</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* LAYER 3: C2 IDIOMATIC TRANSLATION */}
      {(activeLayer === 'all' || activeLayer === 'c2') && (
        <div className="bg-stone-900/80 border border-emerald-500/40 rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between border-b border-emerald-900/40 pb-2">
            <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider flex items-center space-x-1.5">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>Layer 3 : Traduction Idiomatique Niveau C2 (Français Énigmatique & Naturel)</span>
            </span>
          </div>

          <div className="bg-stone-950 border border-emerald-900/60 p-4 rounded-xl space-y-1">
            <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider block">🇫🇷 Français C2 :</span>
            <p className="text-base font-extrabold text-emerald-100 italic">
              "{sentence.c2IdiomaticTranslationFr}"
            </p>
          </div>
          <div className="bg-stone-950 border border-stone-800 p-3 rounded-xl space-y-0.5">
            <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">🇬🇧 English C2 :</span>
            <p className="text-xs font-medium text-stone-300 italic">
              "{sentence.c2IdiomaticTranslationEn}"
            </p>
          </div>
        </div>
      )}

      {/* LAYER 4: INTERACTIVE SENTENCE REPETITION & MOTOR SHADOWING STUDIO */}
      <SentenceShadowingStudio
        turkishText={sentence.turkishFull}
        frenchTranslation={sentence.c2IdiomaticTranslationFr}
      />
    </div>
  );
}
