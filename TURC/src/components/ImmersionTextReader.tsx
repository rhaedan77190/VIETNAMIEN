import React, { useState } from 'react';
import {
  ImmersionSentence,
  ImmersionToken,
  ImmersionLevel,
  ImmersionType,
  IMMERSION_TEXTS,
  filterImmersionTexts
} from '../data/curriculum/immersion';

import { speakTurkish } from '../utils/speech';

interface ImmersionTextReaderProps {
  initialTextId?: string;
  initialLevel?: ImmersionLevel | 'ALL';
  initialType?: ImmersionType | 'ALL';
  onBack?: () => void;
  className?: string;
}

export const ImmersionTextReader: React.FC<ImmersionTextReaderProps> = ({
  initialTextId,
  initialLevel = 'ALL',
  initialType = 'ALL',
  onBack,
  className = ''
}) => {
  const [selectedLevel, setSelectedLevel] = useState<ImmersionLevel | 'ALL'>(initialLevel);
  const [selectedType, setSelectedType] = useState<ImmersionType | 'ALL'>(initialType);
  const [activeTextId, setActiveTextId] = useState<string | null>(initialTextId || null);

  const [activeSentenceId, setActiveSentenceId] = useState<string | null>(null);
  const [activeTokenModal, setActiveTokenModal] = useState<{
    sentenceId: string;
    token: ImmersionToken;
  } | null>(null);

  const [playbackSpeed, setPlaybackSpeed] = useState<0.85 | 0.6>(0.85);
  const [currentlySpeakingSentenceId, setCurrentlySpeakingSentenceId] = useState<string | null>(null);
  const [isPlayingFullText, setIsPlayingFullText] = useState(false);

  const filteredTexts = filterImmersionTexts(selectedLevel, selectedType);
  const activeText = activeTextId ? IMMERSION_TEXTS.find((t) => t.id === activeTextId) : null;

  // Handle Playback for single sentence or single word
  const handlePlayAudio = (text: string, rate: number = playbackSpeed, sentenceId?: string) => {
    if (sentenceId) {
      setCurrentlySpeakingSentenceId(sentenceId);
    }
    speakTurkish(text, {
      rate,
      onEnd: () => {
        if (sentenceId) setCurrentlySpeakingSentenceId(null);
      },
      onError: () => {
        if (sentenceId) setCurrentlySpeakingSentenceId(null);
      }
    });
  };

  // Handle Playback for entire text sentence-by-sentence
  const handlePlayFullText = async () => {
    if (!activeText || activeText.sentences.length === 0) return;
    setIsPlayingFullText(true);

    for (let i = 0; i < activeText.sentences.length; i++) {
      const sentence = activeText.sentences[i];
      setCurrentlySpeakingSentenceId(sentence.id);
      setActiveSentenceId(sentence.id);

      await new Promise<void>((resolve) => {
        const spoken = speakTurkish(sentence.turkish, {
          rate: playbackSpeed,
          onEnd: () => resolve(),
          onError: () => resolve()
        });
        if (!spoken) resolve();
      });

      // Pause briefly between sentences
      await new Promise((r) => setTimeout(r, 600));
    }

    setCurrentlySpeakingSentenceId(null);
    setIsPlayingFullText(false);
  };

  // Toggle sentence translation banner
  const handleSentenceClick = (sentence: ImmersionSentence, e: React.MouseEvent) => {
    // If click was directly on a word token button, don't collapse sentence banner
    const target = e.target as HTMLElement;
    if (target.closest('[data-is-token="true"]')) {
      return;
    }
    setActiveSentenceId((prev) => (prev === sentence.id ? null : sentence.id));
  };

  // Open word breakdown popover/modal
  const handleWordClick = (sentenceId: string, token: ImmersionToken, e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveTokenModal({ sentenceId, token });
    // Also highlight sentence
    setActiveSentenceId(sentenceId);
  };

  const getTagBadgeColor = (tag: string) => {
    switch (tag) {
      case 'root':
        return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40';
      case 'plural':
        return 'bg-purple-500/20 text-purple-300 border-purple-500/40';
      case 'possessive':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'case':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
      case 'tense':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/40';
      case 'person':
        return 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40';
      case 'negation':
        return 'bg-rose-500/20 text-rose-300 border-rose-500/40';
      case 'passive':
      case 'causative':
      case 'modal':
        return 'bg-teal-500/20 text-teal-300 border-teal-500/40';
      default:
        return 'bg-slate-700/40 text-slate-300 border-slate-600/40';
    }
  };

  const getLevelBadgeColor = (level: ImmersionLevel) => {
    switch (level) {
      case 'A1':
        return 'bg-teal-950/80 text-teal-300 border-teal-700/60';
      case 'A2':
        return 'bg-emerald-950/80 text-emerald-300 border-emerald-700/60';
      case 'B1':
        return 'bg-cyan-950/80 text-cyan-300 border-cyan-700/60';
      case 'B2':
        return 'bg-blue-950/80 text-blue-300 border-blue-700/60';
      case 'C1':
        return 'bg-purple-950/80 text-purple-300 border-purple-700/60';
      case 'C2':
      default:
        return 'bg-amber-950/80 text-amber-300 border-amber-700/60';
    }
  };

  const getTypeLabel = (type: ImmersionType) => {
    switch (type) {
      case 'article':
        return '📰 Article';
      case 'story':
        return '📖 Histoire';
      case 'dialogue':
        return '💬 Dialogue';
    }
  };

  return (
    <div
      data-testid="immersion-reader-container"
      className={`w-full max-w-5xl mx-auto p-4 md:p-6 bg-slate-900/90 text-slate-100 rounded-2xl border border-slate-800 shadow-2xl backdrop-blur-md ${className}`}
    >
      {/* HEADER BAR */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400">
            🇹🇷 Immersion & Input Compréhensible
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Explorez des textes turcs interactifs avec traductions et décompositions morphologiques.
          </p>
        </div>

        {onBack && (
          <button
            type="button"
            onClick={onBack}
            data-testid="immersion-back-btn"
            className="px-3 py-1.5 text-xs font-semibold rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-all cursor-pointer"
          >
            ← Retour
          </button>
        )}
      </div>

      {/* VIEW 1: TEXT SELECTOR GRID */}
      {!activeText ? (
        <div className="space-y-6" data-testid="immersion-selector-view">
          {/* LEVEL & TYPE FILTERS */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-xl bg-slate-950/60 border border-slate-800">
            {/* Level Selector */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-xs font-bold text-slate-400 mr-2 uppercase tracking-wider">Niveau CEFR:</span>
              {(['ALL', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  data-testid={`immersion-level-filter-${lvl.toLowerCase()}`}
                  onClick={() => setSelectedLevel(lvl)}
                  className={`px-3 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                    selectedLevel === lvl
                      ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                      : 'bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-slate-700/60'
                  }`}
                >
                  {lvl === 'ALL' ? 'Tous' : lvl}
                </button>
              ))}
            </div>

            {/* Type Selector */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-xs font-bold text-slate-400 mr-2 uppercase tracking-wider">Format:</span>
              {(['ALL', 'article', 'story', 'dialogue'] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  data-testid={`immersion-type-filter-${type.toLowerCase()}`}
                  onClick={() => setSelectedType(type)}
                  className={`px-3 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                    selectedType === type
                      ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                      : 'bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-slate-700/60'
                  }`}
                >
                  {type === 'ALL'
                    ? 'Tous'
                    : type === 'article'
                    ? '📰 Articles'
                    : type === 'story'
                    ? '📖 Histoires'
                    : '💬 Dialogues'}
                </button>
              ))}
            </div>
          </div>

          {/* CARDS GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTexts.map((textItem) => (
              <div
                key={textItem.id}
                data-testid={`immersion-text-card-${textItem.id}`}
                onClick={() => {
                  setActiveTextId(textItem.id);
                  setActiveSentenceId(null);
                }}
                className="group p-5 rounded-2xl bg-slate-950/70 hover:bg-slate-800/80 border border-slate-800 hover:border-cyan-500/50 shadow-lg hover:shadow-cyan-500/10 transition-all cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`px-2.5 py-0.5 text-xs font-extrabold rounded-md border ${getLevelBadgeColor(
                        textItem.level
                      )}`}
                    >
                      {textItem.level}
                    </span>
                    <span className="text-xs font-medium text-slate-400 bg-slate-800/80 px-2 py-0.5 rounded-md border border-slate-700">
                      {getTypeLabel(textItem.type)}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-100 group-hover:text-cyan-300 transition-colors mb-2">
                    {textItem.title}
                  </h3>

                  <p className="text-xs text-slate-400 line-clamp-3 mb-4 leading-relaxed">
                    {textItem.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                  <span className="text-cyan-400 font-medium">
                    {textItem.sentences.length} phrase{textItem.sentences.length > 1 ? 's' : ''}
                  </span>
                  <span className="font-semibold text-slate-300 group-hover:translate-x-1 transition-transform">
                    Lire le texte →
                  </span>
                </div>
              </div>
            ))}
          </div>

          {filteredTexts.length === 0 && (
            <div className="text-center py-12 bg-slate-950/40 rounded-2xl border border-slate-800 text-slate-400">
              Aucun texte trouvé pour les filtres sélectionnés.
            </div>
          )}
        </div>
      ) : (
        /* VIEW 2: INTERACTIVE TEXT READER */
        <div className="space-y-6" data-testid="immersion-reader-view">
          {/* NAVIGATION & CONTROLS HEADER */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-950/80 border border-slate-800">
            <button
              type="button"
              data-testid="immersion-list-back-btn"
              onClick={() => {
                setActiveTextId(null);
                setActiveSentenceId(null);
                setActiveTokenModal(null);
              }}
              className="inline-flex items-center gap-1 text-xs font-bold text-cyan-400 hover:text-cyan-300 cursor-pointer"
            >
              ← Revenir à la liste des textes
            </button>

            {/* AUDIO CONTROL BAR */}
            <div className="flex items-center gap-3 flex-wrap">
              {/* SPEED TOGGLE */}
              <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
                <span className="text-[11px] font-bold text-slate-400 px-2">Vitesse:</span>
                <button
                  type="button"
                  data-testid="speed-085-btn"
                  onClick={() => setPlaybackSpeed(0.85)}
                  className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                    playbackSpeed === 0.85
                      ? 'bg-cyan-500 text-slate-950 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  0.85x (Normal)
                </button>
                <button
                  type="button"
                  data-testid="speed-06-btn"
                  onClick={() => setPlaybackSpeed(0.6)}
                  className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                    playbackSpeed === 0.6
                      ? 'bg-cyan-500 text-slate-950 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  0.6x (Lent 🐢)
                </button>
              </div>

              {/* PLAY ALL BUTTON */}
              <button
                type="button"
                data-testid="play-full-text-btn"
                onClick={handlePlayFullText}
                disabled={isPlayingFullText}
                className={`px-4 py-2 text-xs font-bold rounded-xl transition-all shadow-md inline-flex items-center gap-2 cursor-pointer ${
                  isPlayingFullText
                    ? 'bg-amber-500 text-slate-950 animate-pulse'
                    : 'bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-slate-950 shadow-cyan-500/20'
                }`}
              >
                <span>{isPlayingFullText ? '🔊 Lecture en cours...' : '▶ Écouter tout le texte'}</span>
              </button>
            </div>
          </div>

          {/* TEXT METADATA BANNER */}
          <div className="p-4 rounded-xl bg-slate-950/50 border border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span
                  className={`px-2 py-0.5 text-xs font-extrabold rounded border ${getLevelBadgeColor(
                    activeText.level
                  )}`}
                >
                  {activeText.level}
                </span>
                <span className="text-xs font-medium text-slate-300">
                  {getTypeLabel(activeText.type)}
                </span>
                {activeText.topic && (
                  <span className="text-xs text-slate-400">• {activeText.topic}</span>
                )}
              </div>
              <h2 className="text-xl font-bold text-slate-100">{activeText.title}</h2>
            </div>
            <div className="text-xs text-slate-400 italic">
              💡 Astuce: Cliquez sur une phrase pour sa traduction complète, ou sur un mot pour son analyse grammaticale.
            </div>
          </div>

          {/* SENTENCES CONTAINER */}
          <div className="space-y-4" data-testid="immersion-sentences-list">
            {activeText.sentences.map((sentence, index) => {
              const isSentenceActive = activeSentenceId === sentence.id;
              const isSpeaking = currentlySpeakingSentenceId === sentence.id;

              return (
                <div
                  key={sentence.id}
                  data-testid={`sentence-${sentence.id}`}
                  onClick={(e) => handleSentenceClick(sentence, e)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    isSpeaking
                      ? 'bg-cyan-950/40 border-cyan-400 shadow-lg shadow-cyan-500/10'
                      : isSentenceActive
                      ? 'bg-slate-950 border-cyan-500/70 shadow-md'
                      : 'bg-slate-950/60 hover:bg-slate-950/90 border-slate-800/80 hover:border-slate-700'
                  }`}
                >
                  {/* SENTENCE HEADER / SPEAKER */}
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold text-slate-400 bg-slate-900 px-2 py-0.5 rounded-md border border-slate-800">
                        #{index + 1}
                      </span>
                      {sentence.speaker && (
                        <span className="text-xs font-bold text-emerald-400 bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-800/60">
                          👤 {sentence.speaker}
                        </span>
                      )}
                    </div>

                    {/* SENTENCE AUDIO & TRANSLATE ACTIONS */}
                    <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        data-testid={`play-sentence-btn-${sentence.id}`}
                        onClick={() => handlePlayAudio(sentence.turkish, playbackSpeed, sentence.id)}
                        className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-cyan-400 hover:text-cyan-300 border border-slate-700/80 transition-all text-xs font-bold cursor-pointer"
                        title="Écouter la phrase"
                      >
                        🔊
                      </button>
                      <button
                        type="button"
                        data-testid={`toggle-translation-btn-${sentence.id}`}
                        onClick={() =>
                          setActiveSentenceId((prev) => (prev === sentence.id ? null : sentence.id))
                        }
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                          isSentenceActive
                            ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                            : 'bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-800'
                        }`}
                      >
                        {isSentenceActive ? 'Masquer trad.' : '🇫🇷 Traduction'}
                      </button>
                    </div>
                  </div>

                  {/* TURKISH SENTENCE WORD TOKENS */}
                  <div className="text-lg md:text-xl font-medium leading-relaxed text-slate-100 flex flex-wrap items-center gap-x-2 gap-y-1.5 py-1">
                    {sentence.tokens.map((tokenObj, tokenIdx) => (
                      <button
                        key={`${sentence.id}-token-${tokenIdx}`}
                        type="button"
                        data-is-token="true"
                        data-testid={`word-token-${tokenObj.token.replace(/[^a-zA-Z0-9çğışöüÇĞİŞÖÜ]/g, '')}`}
                        onClick={(e) => handleWordClick(sentence.id, tokenObj, e)}
                        className="px-1.5 py-0.5 rounded-lg hover:bg-cyan-500/20 hover:text-cyan-300 underline decoration-cyan-500/40 underline-offset-4 decoration-2 transition-all cursor-pointer text-left"
                      >
                        {tokenObj.token}
                      </button>
                    ))}
                  </div>

                  {/* SENTENCE FRENCH TRANSLATION BANNER */}
                  {isSentenceActive && (
                    <div
                      data-testid={`sentence-translation-${sentence.id}`}
                      className="mt-3 p-3 rounded-xl bg-cyan-950/40 border border-cyan-800/60 text-cyan-200 text-sm font-medium animate-fadeIn flex items-start gap-2"
                    >
                      <span className="text-base leading-none">🇫🇷</span>
                      <div className="flex-1">
                        <span className="font-semibold text-cyan-300">Traduction: </span>
                        {sentence.french}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* WORD MORPHOLOGICAL BREAKDOWN MODAL / POPOVER */}
      {activeTokenModal && (
        <div
          data-testid="word-breakdown-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn"
          onClick={() => setActiveTokenModal(null)}
        >
          <div
            className="w-full max-w-lg p-6 rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            {/* MODAL HEADER */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-cyan-400">
                  Analyse Morphologique
                </span>
                <h3 className="text-2xl font-black text-slate-100 mt-0.5">
                  {activeTokenModal.token.token}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  data-testid="word-audio-btn"
                  onClick={() => handlePlayAudio(activeTokenModal.token.token, 0.85)}
                  className="px-3 py-1.5 rounded-xl bg-cyan-950 hover:bg-cyan-900 border border-cyan-700 text-cyan-300 text-xs font-bold transition-all cursor-pointer"
                >
                  🔊 Écouter
                </button>
                <button
                  type="button"
                  data-testid="close-word-modal-btn"
                  onClick={() => setActiveTokenModal(null)}
                  className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 transition-all cursor-pointer"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* WORD TRANSLATION */}
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400">Traduction directe en français:</span>
              <span className="text-base font-bold text-emerald-400">
                {activeTokenModal.token.frenchTranslation}
              </span>
            </div>

            {/* MORPHOLOGICAL BREAKDOWN CHIPS CHAIN */}
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                Décomposition des Suffixes & Racine:
              </h4>

              <div className="flex flex-wrap items-center gap-2">
                {(activeTokenModal.token.chips || []).map((chip, idx) => (
                  <React.Fragment key={idx}>
                    {idx > 0 && <span className="text-slate-600 font-bold text-sm">+</span>}
                    <div
                      data-testid={`morph-chip-${chip.tag}`}
                      className={`px-3 py-2 rounded-xl border text-xs font-bold flex flex-col gap-0.5 shadow-sm ${getTagBadgeColor(
                        chip.tag
                      )}`}
                    >
                      <div className="flex items-center gap-1.5">
                        <span className="text-sm font-black">{chip.text}</span>
                        <span className="text-[10px] uppercase font-extrabold px-1.5 py-0.2 bg-slate-950/60 rounded">
                          {chip.tag}
                        </span>
                      </div>
                      {chip.meaning && (
                        <span className="text-[11px] font-normal opacity-90 italic">
                          {chip.meaning}
                        </span>
                      )}
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* MODAL FOOTER CLOSE */}
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveTokenModal(null)}
                className="px-4 py-2 text-xs font-bold rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all cursor-pointer"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
