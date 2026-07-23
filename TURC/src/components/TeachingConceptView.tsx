import { useState } from 'react';
import { VocabularyItem, GrammarRule } from '../types/curriculum';
import { AudioButton } from './AudioButton';

interface TeachingConceptViewProps {
  vocabularyItems: VocabularyItem[];
  grammarRules: GrammarRule[];
  level: string;
  onStartExercises: () => void;
}

export function TeachingConceptView({
  vocabularyItems,
  grammarRules,
  level,
  onStartExercises
}: TeachingConceptViewProps) {
  const [activeTab, setActiveTab] = useState<'grammar' | 'vocab'>(
    grammarRules.length > 0 ? 'grammar' : 'vocab'
  );
  const [expandedVocabId, setExpandedVocabId] = useState<string | null>(
    vocabularyItems[0]?.id || null
  );

  const getRoleBadgeStyle = (role: string) => {
    switch (role) {
      case 'ROOT':
        return 'bg-emerald-950/80 border-emerald-700/60 text-emerald-300';
      case 'TENSE':
        return 'bg-cyan-950/80 border-cyan-700/60 text-cyan-300';
      case 'PERSON':
        return 'bg-violet-950/80 border-violet-700/60 text-violet-300';
      case 'CASE':
        return 'bg-amber-950/80 border-amber-700/60 text-amber-300';
      case 'PLURAL':
        return 'bg-indigo-950/80 border-indigo-700/60 text-indigo-300';
      default:
        return 'bg-slate-800 border-slate-700 text-slate-300';
    }
  };

  return (
    <div
      id="teaching-concept-view"
      data-testid="teaching-concept-view"
      className="w-full space-y-6 animate-fade-in"
    >
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-cyan-950/60 via-slate-900 to-teal-950/60 border border-cyan-800/50 rounded-2xl p-5 shadow-lg flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-extrabold uppercase tracking-widest text-cyan-400 bg-cyan-950 border border-cyan-800 px-2.5 py-0.5 rounded-full">
              Phase 1
            </span>
            <span className="text-xs font-semibold text-slate-400">
              Apprentissage & Présentation
            </span>
          </div>
          <h2 className="text-xl font-bold text-slate-100">
            Leçon du Jour — {level} CEFR
          </h2>
          <p className="text-xs text-slate-400">
            Passez en revue les concepts grammaticaux et le vocabulaire contextuel (Comprehensible Input) avant la pratique.
          </p>
        </div>

        <button
          id="start-exercises-btn"
          data-testid="start-exercises-btn"
          onClick={onStartExercises}
          className="hidden md:flex items-center space-x-2 py-2.5 px-5 bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-slate-950 font-extrabold rounded-xl shadow-lg transition-all duration-200 transform hover:scale-[1.02] cursor-pointer text-sm"
        >
          <span>Commencer les Exercices</span>
          <span>→</span>
        </button>
      </div>

      {/* Concept Switcher Tabs */}
      <div className="flex border-b border-slate-800 space-x-4">
        {grammarRules.length > 0 && (
          <button
            onClick={() => setActiveTab('grammar')}
            className={`pb-2.5 text-sm font-bold transition-all relative ${
              activeTab === 'grammar'
                ? 'text-cyan-400 border-b-2 border-cyan-400'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            📖 Règles Grammaticales ({grammarRules.length})
          </button>
        )}

        {vocabularyItems.length > 0 && (
          <button
            onClick={() => setActiveTab('vocab')}
            className={`pb-2.5 text-sm font-bold transition-all relative ${
              activeTab === 'vocab'
                ? 'text-cyan-400 border-b-2 border-cyan-400'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            🎴 Vocabulaire Contextuel ({vocabularyItems.length})
          </button>
        )}
      </div>

      {/* Grammar Rules View */}
      {activeTab === 'grammar' && (
        <div className="space-y-6">
          {grammarRules.map((rule) => (
            <div
              key={rule.id}
              className="bg-slate-950/70 border border-slate-800/90 hover:border-slate-700/90 rounded-2xl p-5 shadow-xl space-y-4 transition-all"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800/60">
                      {rule.cefrLevel}
                    </span>
                    <h3 className="text-lg font-bold text-slate-100">
                      {rule.title}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    {rule.explanation}
                  </p>
                </div>
              </div>

              {/* Pattern Formula Box */}
              {rule.patternFormula && (
                <div className="bg-slate-900 border border-cyan-900/60 rounded-xl p-3.5 space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 block">
                    Formule & Structure :
                  </span>
                  <div className="font-mono text-sm font-semibold text-teal-300 tracking-wide">
                    {rule.patternFormula}
                  </div>
                </div>
              )}

              {/* Harmony rules pills */}
              {(rule.vowelHarmonyRules || rule.consonantHarmonyRules) && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {rule.vowelHarmonyRules?.map((v, i) => (
                    <span
                      key={i}
                      className="text-[11px] bg-slate-900 border border-slate-700 text-slate-300 px-2.5 py-1 rounded-lg"
                    >
                      {v}
                    </span>
                  ))}
                  {rule.consonantHarmonyRules?.map((c, i) => (
                    <span
                      key={i}
                      className="text-[11px] bg-slate-900 border border-slate-700 text-slate-300 px-2.5 py-1 rounded-lg"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              )}

              {/* Grammar Mnemonics & Pitfalls Callout Boxes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1 text-xs">
                {rule.mnemonic && (
                  <div className="bg-cyan-950/40 border border-cyan-800/50 rounded-xl p-3 space-y-1">
                    <span className="text-cyan-400 font-bold flex items-center space-x-1">
                      <span>💡</span>
                      <span>Astuce Mémoire (Mnémotechnique) :</span>
                    </span>
                    <p className="text-slate-300 text-[11px] leading-relaxed">{rule.mnemonic}</p>
                  </div>
                )}
                {rule.pitfalls && rule.pitfalls.length > 0 && (
                  <div className="bg-amber-950/40 border border-amber-800/50 rounded-xl p-3 space-y-1">
                    <span className="text-amber-400 font-bold flex items-center space-x-1">
                      <span>⚠️</span>
                      <span>Pièges à Éviter :</span>
                    </span>
                    <div className="text-slate-300 text-[11px] leading-relaxed space-y-0.5">
                      {rule.pitfalls.map((pitfall, pIdx) => (
                        <p key={pIdx}>{pitfall}</p>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Morphological Breakdown Example Sentences */}
              {rule.exampleSentences && rule.exampleSentences.length > 0 && (
                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                    Décomposition Morphologique (Exemples Sentences) :
                  </h4>
                  <div className="space-y-3">
                    {rule.exampleSentences.map((sent, sIdx) => (
                      <div
                        key={sent.id || sIdx}
                        className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 space-y-2.5"
                      >
                        <div className="flex justify-between items-center">
                          <div className="flex items-center space-x-2">
                            <span className="text-sm font-bold text-slate-100">
                              🇹🇷 {sent.turkish}
                            </span>
                            <AudioButton text={sent.turkish} size="sm" />
                          </div>
                          <span className="text-xs text-slate-400 italic">
                            🇫🇷 {sent.french || sent.english}
                          </span>
                        </div>

                        {/* Tokens chips */}
                        {sent.breakdown && sent.breakdown.length > 0 && (
                          <div className="flex flex-wrap gap-2 pt-1">
                            {sent.breakdown.map((token, tIdx) => (
                              <div
                                key={tIdx}
                                className={`px-2.5 py-1 rounded-lg border text-xs font-mono space-x-1.5 ${getRoleBadgeStyle(
                                  token.role
                                )}`}
                              >
                                <span className="font-bold">{token.token}</span>
                                <span className="opacity-75 text-[10px]">
                                  ({token.role}: {token.gloss})
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Vocabulary Items View ("Comprehensible Input") */}
      {activeTab === 'vocab' && (
        <div className="grid grid-cols-1 gap-4">
          {vocabularyItems.map((item) => {
            const isExpanded = expandedVocabId === item.id;
            return (
              <div
                key={item.id}
                onClick={() => setExpandedVocabId(isExpanded ? null : item.id)}
                className={`bg-slate-950/70 border rounded-2xl p-4 shadow-xl space-y-3 transition-all cursor-pointer ${
                  isExpanded
                    ? 'border-cyan-500/80 ring-1 ring-cyan-500/30'
                    : 'border-slate-800/80 hover:border-slate-700/80'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-lg font-bold text-cyan-300">
                      {item.word}
                    </span>
                    <AudioButton text={item.word} size="sm" />
                    {item.pronunciationHint && (
                      <span className="text-xs text-slate-500 italic font-mono">
                        [{item.pronunciationHint}]
                      </span>
                    )}
                    <span className="text-[10px] font-bold uppercase tracking-wider text-teal-400 bg-teal-950/80 border border-teal-800/60 px-2 py-0.5 rounded-md">
                      {item.partOfSpeech}
                    </span>
                  </div>

                  <span className="text-sm font-semibold text-slate-200">
                    {item.translation}
                  </span>
                </div>

                {/* Suffix Breakdown chips */}
                {item.morphology && (
                  <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 space-y-1.5 text-xs">
                    <span className="text-cyan-400 font-bold block">Décomposition Morphologique (Racine & Suffixes) :</span>
                    <div className="flex flex-wrap gap-2 items-center">
                      <span className="bg-emerald-950 border border-emerald-700 text-emerald-300 text-xs px-2.5 py-1 rounded-lg font-bold">
                        Racine: {item.morphology.root}
                      </span>
                      {item.morphology.suffixes.map((suf, idx) => (
                        <span key={idx} className="bg-cyan-950 border border-cyan-700 text-cyan-300 text-xs px-2.5 py-1 rounded-lg">
                          <strong>{suf.suffix}</strong> ({suf.type}) — {suf.meaningFr}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Comprehensible Input Example Sentence */}
                {item.exampleSentence && (
                  <div className="bg-slate-900/90 border border-slate-800/90 rounded-xl p-3 space-y-1.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-200">
                        Contextual Example:
                      </span>
                      <span className="text-[10px] text-cyan-400 uppercase font-semibold">
                        Comprehensible Input
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-teal-200 font-medium text-sm">
                        "{item.exampleSentence.turkish}"
                      </p>
                      <AudioButton text={item.exampleSentence.turkish} size="sm" />
                    </div>
                    <p className="text-slate-400 italic">
                      "{item.exampleSentence.french || item.exampleSentence.english}"
                    </p>

                    {item.exampleSentence.tokens && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {item.exampleSentence.tokens.map((tok, tIdx) => (
                          <span
                            key={tIdx}
                            className="bg-slate-950 border border-slate-800 text-[10px] font-mono px-2 py-0.5 rounded text-slate-300"
                          >
                            <strong className="text-cyan-400">{tok.token}</strong> = {tok.meaning}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Memory Mnemonics & Common Pitfalls */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1 text-xs">
                  {item.mnemonic && (
                    <div className="bg-cyan-950/40 border border-cyan-800/50 rounded-xl p-3 space-y-1">
                      <span className="text-cyan-400 font-bold flex items-center space-x-1">
                        <span>💡</span>
                        <span>Astuce Mémoire (Mnémotechnique) :</span>
                      </span>
                      <p className="text-slate-300 text-[11px] leading-relaxed">{item.mnemonic}</p>
                    </div>
                  )}

                  {item.pitfalls && item.pitfalls.length > 0 && (
                    <div className="bg-amber-950/40 border border-amber-800/50 rounded-xl p-3 space-y-1">
                      <span className="text-amber-400 font-bold flex items-center space-x-1">
                        <span>⚠️</span>
                        <span>Piège Classique & Harmonie :</span>
                      </span>
                      <div className="text-slate-300 text-[11px] leading-relaxed space-y-0.5">
                        {item.pitfalls.map((pitfall, pIdx) => (
                          <p key={pIdx}>{pitfall}</p>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {item.tags && item.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[10px] bg-slate-900 text-slate-400 px-2 py-0.5 rounded-full border border-slate-800"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Main Action Footer */}
      <div className="pt-2">
        <button
          id="start-exercises-btn-mobile"
          data-testid="start-exercises-btn-mobile"
          onClick={onStartExercises}
          className="w-full py-3.5 px-5 bg-gradient-to-r from-cyan-500 via-teal-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-slate-950 font-extrabold text-base rounded-2xl shadow-xl transition-all duration-200 cursor-pointer flex items-center justify-center space-x-2"
        >
          <span>Commencer les Exercices (Phase 2)</span>
          <span className="text-lg">→</span>
        </button>
      </div>
    </div>
  );
}
