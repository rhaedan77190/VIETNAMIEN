import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface AudioButtonProps {
  text: string;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  speed?: number; // default rate
  rate?: number;
  showSpeedToggles?: boolean;
}

export const AudioButton: React.FC<AudioButtonProps> = ({
  text,
  size = 'md',
  label,
  speed = 0.85,
  rate,
  showSpeedToggles = true
}) => {
  const initialSpeed = rate || speed || 0.85;
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentRate, setCurrentRate] = useState<number>(initialSpeed);

  const speak = (selectedRate: number) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      console.warn('Web Speech API not supported in this browser.');
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'vi-VN'; // Northern Vietnamese locale
      utterance.rate = selectedRate;

      const voices = window.speechSynthesis.getVoices();
      const viVoice = voices.find(v => v.lang === 'vi-VN' || v.lang.startsWith('vi'));
      if (viVoice) {
        utterance.voice = viVoice;
      }

      utterance.onstart = () => setIsPlaying(true);
      utterance.onend = () => setIsPlaying(false);
      utterance.onerror = () => setIsPlaying(false);

      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.error('Speech synthesis error:', e);
      setIsPlaying(false);
    }
  };

  const handlePlayRate = (targetRate: number) => {
    setCurrentRate(targetRate);
    speak(targetRate);
  };

  const iconSizes = {
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  };

  const btnPadding = {
    sm: 'px-2 py-1 text-[11px]',
    md: 'px-3 py-1.5 text-xs',
    lg: 'px-4 py-2 text-sm'
  };

  return (
    <div className="inline-flex items-center space-x-1.5 flex-wrap gap-y-1">
      {/* Primary Listen Button */}
      <button
        type="button"
        onClick={() => handlePlayRate(currentRate)}
        className={`inline-flex items-center space-x-1.5 rounded-xl font-bold transition-all cursor-pointer border shadow-sm ${
          isPlaying
            ? 'bg-rose-950 border-rose-500 text-rose-300 shadow-md animate-pulse'
            : 'bg-slate-900 border-slate-800 text-rose-400 hover:border-rose-700 hover:bg-slate-850'
        } ${btnPadding[size]}`}
        title={`Écouter la prononciation Hanoï (${currentRate}x)`}
      >
        {isPlaying ? (
          <VolumeX className={iconSizes[size]} />
        ) : (
          <Volume2 className={iconSizes[size]} />
        )}
        <span>{label || `🔊 Écouter (${currentRate}x)`}</span>
      </button>

      {/* Explicit Speed Toggles */}
      {showSpeedToggles && (
        <div className="inline-flex items-center space-x-1 bg-slate-950 p-0.5 rounded-xl border border-slate-800/80">
          <button
            type="button"
            onClick={() => handlePlayRate(0.65)}
            className={`px-2 py-1 text-[10px] font-mono font-bold rounded-lg transition-all cursor-pointer border ${
              currentRate === 0.65
                ? 'bg-amber-500/20 border-amber-400 text-amber-300 font-extrabold shadow-sm'
                : 'border-transparent text-slate-400 hover:text-amber-300 hover:bg-slate-900'
            }`}
            title="Vitesse très lente (0.65x)"
          >
            🐢 0.65x
          </button>

          <button
            type="button"
            onClick={() => handlePlayRate(0.85)}
            className={`px-2 py-1 text-[10px] font-mono font-bold rounded-lg transition-all cursor-pointer border ${
              currentRate === 0.85
                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 font-extrabold shadow-sm'
                : 'border-transparent text-slate-400 hover:text-emerald-300 hover:bg-slate-900'
            }`}
            title="Vitesse naturelle Hanoï (0.85x)"
          >
            ⚡ 0.85x
          </button>

          <button
            type="button"
            onClick={() => handlePlayRate(1.0)}
            className={`px-2 py-1 text-[10px] font-mono font-bold rounded-lg transition-all cursor-pointer border ${
              currentRate === 1.0
                ? 'bg-rose-500/20 border-rose-400 text-rose-300 font-extrabold shadow-sm'
                : 'border-transparent text-slate-400 hover:text-rose-300 hover:bg-slate-900'
            }`}
            title="Vitesse standard (1.0x)"
          >
            ▶ 1.0x
          </button>

          <button
            type="button"
            onClick={() => handlePlayRate(1.25)}
            className={`px-2 py-1 text-[10px] font-mono font-bold rounded-lg transition-all cursor-pointer border ${
              currentRate === 1.25
                ? 'bg-blue-500/20 border-blue-400 text-blue-300 font-extrabold shadow-sm'
                : 'border-transparent text-slate-400 hover:text-blue-300 hover:bg-slate-900'
            }`}
            title="Vitesse accélérée (1.25x)"
          >
            🚀 1.25x
          </button>
        </div>
      )}
    </div>
  );
};

export default AudioButton;
