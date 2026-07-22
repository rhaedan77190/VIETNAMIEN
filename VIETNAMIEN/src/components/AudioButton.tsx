import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface AudioButtonProps {
  text: string;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  speed?: number; // 0.85 by default, 0.60 for slow
  rate?: number;
}

export const AudioButton: React.FC<AudioButtonProps> = ({
  text,
  size = 'md',
  label,
  speed = 0.85,
  rate
}) => {
  const targetSpeed = rate || speed;
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentRate, setCurrentRate] = useState<number>(targetSpeed);

  const speak = (rate: number) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      console.warn('Web Speech API not supported in this browser.');
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'vi-VN'; // Northern Vietnamese locale
      utterance.rate = rate;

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
    <div className="inline-flex items-center space-x-1">
      <button
        type="button"
        onClick={() => {
          setCurrentRate(0.85);
          speak(0.85);
        }}
        className={`inline-flex items-center space-x-1.5 rounded-xl font-bold transition-all cursor-pointer border ${
          isPlaying && currentRate === 0.85
            ? 'bg-rose-950 border-rose-500 text-rose-300 shadow-md animate-pulse'
            : 'bg-slate-900 border-slate-800 text-rose-400 hover:border-rose-700 hover:bg-slate-850'
        } ${btnPadding[size]}`}
        title="Écouter la prononciation de Hanoï (Vitesse normale 0.85x)"
      >
        {isPlaying && currentRate === 0.85 ? (
          <VolumeX className={iconSizes[size]} />
        ) : (
          <Volume2 className={iconSizes[size]} />
        )}
        <span>{label || '🔊 Écouter'}</span>
      </button>

      <button
        type="button"
        onClick={() => {
          setCurrentRate(0.60);
          speak(0.60);
        }}
        className="px-2 py-1 text-[10px] font-mono font-bold bg-slate-950 border border-slate-800 text-amber-400 hover:border-amber-700 rounded-lg transition-all cursor-pointer"
        title="Écouter à vitesse lente (0.60x)"
      >
        🐢 0.60x
      </button>
    </div>
  );
};
