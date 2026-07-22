import { useState, useEffect, useRef } from 'react';
import { SCENARIO_PRESETS, Scenario } from '../data/curriculum/scenarios';
import * as geminiService from '../services/gemini';
import { ChatMessage, GeminiCorrection } from '../services/gemini';
import { speakTurkishText } from '../utils/speech';
import {
  MessageSquare,
  Volume2,
  Send,
  RefreshCw,
  Lightbulb,
  AlertTriangle,
  Sparkles,
  SlidersHorizontal,
  User,
  Bot,
  ChevronDown,
  ChevronUp
} from 'lucide-react';


interface DisplayMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  correction?: GeminiCorrection | null;
  naturalAlternative?: string | null;
}

interface ConversationSimulatorProps {
  initialScenarioId?: string;
}

export function ConversationSimulator({ initialScenarioId }: ConversationSimulatorProps = {}) {
  const initialScenario = SCENARIO_PRESETS.find(s => s.id === initialScenarioId) || SCENARIO_PRESETS[0];
  const [selectedScenario, setSelectedScenario] = useState<Scenario>(initialScenario);
  const [levelFilter, setLevelFilter] = useState<string>('ALL');
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [messages, setMessages] = useState<DisplayMessage[]>([]);
  const [inputText, setInputText] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [activeSpeakingId, setActiveSpeakingId] = useState<string | null>(null);
  const [playbackSpeed, setPlaybackSpeed] = useState<0.85 | 0.6>(0.85);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Update selectedScenario if initialScenarioId changes
  useEffect(() => {
    if (initialScenarioId) {
      const matched = SCENARIO_PRESETS.find(s => s.id === initialScenarioId);
      if (matched) setSelectedScenario(matched);
    }
  }, [initialScenarioId]);

  // Initialize conversation when scenario changes
  useEffect(() => {
    const initialMsg: DisplayMessage = {
      id: `initial-${Date.now()}`,
      role: 'assistant',
      content: selectedScenario.initialMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages([initialMsg]);
  }, [selectedScenario]);

  // Auto-scroll timeline to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView?.({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputText).trim();
    if (!text || isLoading) return;

    const userMsg: DisplayMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    const apiHistory: ChatMessage[] = messages.map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      content: m.content,
    }));

    try {
      const response = await geminiService.sendConversationMessage(text, apiHistory, selectedScenario);

      const aiMsg: DisplayMessage = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: response.replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        correction: response.correction,
        naturalAlternative: response.naturalAlternative,
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      console.error('Failed to send conversation message:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAudioPlayback = (messageId: string, text: string, rate: number = playbackSpeed) => {
    setActiveSpeakingId(messageId);
    speakTurkishText(text, {
      rate,
      onEnd: () => setActiveSpeakingId(null),
      onError: () => setActiveSpeakingId(null),
    });
  };

  const handleResetConversation = () => {
    const initialMsg: DisplayMessage = {
      id: `initial-${Date.now()}`,
      role: 'assistant',
      content: selectedScenario.initialMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages([initialMsg]);
  };

  const filteredScenarios =
    levelFilter === 'ALL'
      ? SCENARIO_PRESETS
      : SCENARIO_PRESETS.filter((s) => s.level === levelFilter);

  const getLevelBadgeColor = (lvl: string) => {
    switch (lvl) {
      case 'A2':
        return 'bg-cyan-950/80 text-cyan-300 border-cyan-700/60';
      case 'B1':
        return 'bg-teal-950/80 text-teal-300 border-teal-700/60';
      case 'B2':
        return 'bg-emerald-950/80 text-emerald-300 border-emerald-700/60';
      case 'C1':
        return 'bg-purple-950/80 text-purple-300 border-purple-700/60';
      case 'C2':
        return 'bg-amber-950/80 text-amber-300 border-amber-700/60';
      default:
        return 'bg-slate-800 text-slate-300 border-slate-700';
    }
  };

  return (
    <div
      id="conversation-simulator"
      data-testid="conversation-simulator"
      className="w-full max-w-4xl mx-auto space-y-4"
    >
      {/* Top Header Card */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-2xl backdrop-blur-xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-2xl bg-cyan-950/80 border border-cyan-800/60 text-cyan-400">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-xl font-black tracking-tight text-slate-100">
                  {selectedScenario.titleTr}
                </h2>
                <span
                  className={`text-xs px-2.5 py-0.5 rounded-full font-bold border ${getLevelBadgeColor(
                    selectedScenario.level
                  )}`}
                >
                  {selectedScenario.level}
                </span>
              </div>
              <p className="text-xs font-medium text-slate-400 mt-0.5">
                Persona: <span className="text-cyan-300 font-semibold">{selectedScenario.aiPersona}</span> • {selectedScenario.category}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 flex-wrap gap-y-1">
            {/* Speed Control Toggle */}
            <div className="flex items-center space-x-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-[11px] font-bold">
              <button
                type="button"
                data-testid="sim-speed-085-btn"
                onClick={() => setPlaybackSpeed(0.85)}
                className={`px-2 py-0.5 rounded-lg transition-all cursor-pointer ${
                  playbackSpeed === 0.85
                    ? 'bg-cyan-500 text-slate-950 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                0.85x
              </button>
              <button
                type="button"
                data-testid="sim-speed-060-btn"
                onClick={() => setPlaybackSpeed(0.6)}
                className={`px-2 py-0.5 rounded-lg transition-all cursor-pointer ${
                  playbackSpeed === 0.6
                    ? 'bg-cyan-500 text-slate-950 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                🐢 0.60x Lente
              </button>
            </div>

            <button
              id="reset-conversation-btn"
              data-testid="reset-conversation-btn"
              onClick={handleResetConversation}
              className="bg-slate-800/80 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-slate-100 px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all cursor-pointer"
              title="Réinitialiser la conversation"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Réinitialiser</span>
            </button>

            <button
              id="scenario-drawer-toggle"
              data-testid="scenario-drawer-toggle"
              onClick={() => setIsDrawerOpen(!isDrawerOpen)}
              className="bg-cyan-950/80 hover:bg-cyan-900/80 border border-cyan-700/80 text-cyan-200 px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-cyan-400" />
              <span>Scénarios</span>
              {isDrawerOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Scenario Drawer / Cards Selection */}
        {isDrawerOpen && (
          <div
            id="scenario-selection-drawer"
            data-testid="scenario-selection-drawer"
            className="bg-slate-950/90 border border-slate-800/90 rounded-2xl p-4 space-y-3 shadow-inner animate-fadeIn"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Sélection du Scénario (A2 - C2)
              </span>
              <div className="flex flex-wrap gap-1">
                {['ALL', 'A2', 'B1', 'B2', 'C1', 'C2'].map((lvl) => (
                  <button
                    key={lvl}
                    id={`filter-${lvl}`}
                    data-testid={`filter-${lvl}`}
                    onClick={() => setLevelFilter(lvl)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition-all cursor-pointer ${
                      levelFilter === lvl
                        ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                        : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-60 overflow-y-auto pr-1">
              {filteredScenarios.map((sc) => {
                const isSelected = sc.id === selectedScenario.id;
                return (
                  <div
                    key={sc.id}
                    id={`scenario-card-${sc.id}`}
                    data-testid={`scenario-card-${sc.id}`}
                    onClick={() => {
                      setSelectedScenario(sc);
                      setIsDrawerOpen(false);
                    }}
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-cyan-950/40 border-cyan-500/80 shadow-lg shadow-cyan-950/50'
                        : 'bg-slate-900/80 hover:bg-slate-900 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-bold text-slate-100">{sc.titleTr}</span>
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full font-black border ${getLevelBadgeColor(
                          sc.level
                        )}`}
                      >
                        {sc.level}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 line-clamp-2">{sc.descriptionTr}</p>
                    <p className="text-[11px] text-cyan-400 font-medium mt-1.5">
                      👤 {sc.aiPersona}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Chat Messages Timeline */}
        <div
          id="chat-timeline"
          data-testid="chat-timeline"
          className="min-h-[360px] max-h-[520px] overflow-y-auto space-y-4 pr-2 scrollbar-thin scrollbar-thumb-slate-800"
        >
          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={msg.id}
                data-testid="chat-message-item"
                className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} space-y-1.5`}
              >
                {/* Role Header */}
                <div className="flex items-center space-x-1.5 text-[11px] font-bold text-slate-400 px-1">
                  {isUser ? (
                    <>
                      <span>Vous</span>
                      <User className="w-3 h-3 text-cyan-400" />
                    </>
                  ) : (
                    <>
                      <Bot className="w-3 h-3 text-teal-400" />
                      <span className="text-teal-300">{selectedScenario.aiPersona}</span>
                    </>
                  )}
                  <span className="text-slate-600">• {msg.timestamp}</span>
                </div>

                {/* Message Bubble Container */}
                <div
                  className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 shadow-lg text-sm leading-relaxed space-y-3 ${
                    isUser
                      ? 'bg-gradient-to-r from-cyan-600 to-teal-600 text-slate-950 font-medium rounded-tr-none'
                      : 'bg-slate-950/90 border border-slate-800 text-slate-100 rounded-tl-none'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="whitespace-pre-wrap">{msg.content}</p>

                    {/* Dual-Speed Audio Playback Buttons for AI Messages */}
                    {!isUser && (
                      <div className="flex items-center space-x-1 flex-shrink-0">
                        <button
                          id={`play-audio-btn-${msg.id}`}
                          data-testid="audio-playback-btn"
                          onClick={() => handleAudioPlayback(msg.id, msg.content, 0.85)}
                          className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                            activeSpeakingId === msg.id && playbackSpeed === 0.85
                              ? 'bg-teal-500 text-slate-950 border-teal-400 animate-pulse'
                              : 'bg-slate-900 hover:bg-slate-800 text-teal-400 border-slate-800 hover:border-teal-700/60'
                          }`}
                          title="Écouter (0.85x Normal)"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                        <button
                          id={`play-audio-slow-btn-${msg.id}`}
                          data-testid="audio-playback-slow-btn"
                          onClick={() => handleAudioPlayback(msg.id, msg.content, 0.6)}
                          className="px-2 py-1 rounded-lg border border-amber-800/60 bg-amber-950/60 text-amber-300 hover:bg-amber-900 transition-all cursor-pointer text-[10px] font-bold"
                          title="Écouter (0.60x Lente 🐢)"
                        >
                          🐢 0.60x Lente
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Instant Grammatical Correction Card */}
                  {msg.correction && (
                    <div
                      id={`correction-card-${msg.id}`}
                      data-testid="correction-card"
                      className="bg-amber-950/60 border border-amber-600/70 rounded-xl p-3 text-xs space-y-1.5 shadow-md text-amber-100"
                    >
                      <div className="flex items-center space-x-1.5 font-bold text-amber-400">
                        <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0" />
                        <span>Correction Grammaticale — </span>
                        <span>Dil Bilgisi Düzeltmesi</span>
                      </div>
                      <div className="space-y-1 font-mono text-[11px]">
                        <div>
                          <span className="text-red-400 font-bold">Incorrect :</span>{' '}
                          <span className="line-through decoration-red-400 bg-red-950/50 px-1 py-0.5 rounded text-red-200">
                            {msg.correction.original}
                          </span>
                        </div>
                        <div>
                          <span className="text-emerald-400 font-bold">Correct :</span>{' '}
                          <span className="bg-emerald-950/50 px-1 py-0.5 rounded text-emerald-200 font-bold">
                            {msg.correction.corrected}
                          </span>
                        </div>
                      </div>
                      <p className="text-[11px] text-amber-200/90 italic pt-0.5 border-t border-amber-800/50">
                        💡 {msg.correction.explanation}
                      </p>
                    </div>
                  )}

                  {/* Natural Alternative Suggestion Badge */}
                  {msg.naturalAlternative && (
                    <div
                      id={`natural-alternative-badge-${msg.id}`}
                      data-testid="natural-alternative-badge"
                      className="bg-cyan-950/60 border border-cyan-600/70 rounded-xl p-2.5 text-xs space-y-1 shadow-md text-cyan-100"
                    >
                      <div className="flex items-center space-x-1.5 font-bold text-cyan-300">
                        <Lightbulb className="w-3.5 h-3.5 text-cyan-300 flex-shrink-0" />
                        <span>Suggestion de Formulation Naturelle</span>
                      </div>
                      <p className="font-semibold text-cyan-200 bg-cyan-950/80 px-2 py-1 rounded border border-cyan-800/60">
                        "{msg.naturalAlternative}"
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {/* Loading Typing Indicator */}
          {isLoading && (
            <div className="flex items-center space-x-2 text-slate-400 text-xs font-medium pl-2 py-2">
              <Sparkles className="w-4 h-4 text-cyan-400 animate-spin" />
              <span>{selectedScenario.aiPersona} écrit une réponse...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Action Suggestion Chips */}
        <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-1">
            Suggestions de Phrases Rapides :
          </span>
          <div className="flex flex-wrap gap-1.5">
            {selectedScenario.suggestedQuickActions.map((actionText, idx) => (
              <button
                key={idx}
                data-testid="quick-action-btn"
                onClick={() => handleSendMessage(actionText)}
                disabled={isLoading}
                className="bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-cyan-700/60 text-slate-300 hover:text-cyan-300 text-xs px-3 py-1.5 rounded-full transition-all cursor-pointer disabled:opacity-50"
              >
                "{actionText}"
              </button>
            ))}
          </div>
        </div>

        {/* Chat Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center space-x-2 pt-1"
        >
          <input
            id="chat-input"
            data-testid="chat-input"
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={`Discutez en turc avec ${selectedScenario.aiPersona}...`}
            disabled={isLoading}
          />

          <button
            id="send-message-btn"
            data-testid="send-message-btn"
            type="submit"
            disabled={!inputText.trim() || isLoading}
            className="bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-slate-950 font-black p-3 rounded-2xl transition-all shadow-lg shadow-cyan-500/20 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center"
            title="Gönder"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
