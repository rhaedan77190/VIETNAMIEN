import React, { useState } from 'react';
import { speakTurkish } from '../utils/speech';

interface AudioButtonProps {
  text: string;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  testId?: string;
  rate?: number;
  showSpeedToggles?: boolean;
}

export const AudioEqualizer: React.FC<{ isPlaying: boolean }> = ({ isPlaying }) => {
  return (
    <div className="flex items-end justify-center space-x-[2px] h-4 w-4 shrink-0 py-0.5" aria-hidden="true">
      <span
        className={`w-[2.5px] rounded-full bg-current transition-all duration-300 ${
          isPlaying ? 'animate-eq-bar-1 h-3.5' : 'h-1.5 opacity-75'
        }`}
      />
      <span
        className={`w-[2.5px] rounded-full bg-current transition-all duration-300 ${
          isPlaying ? 'animate-eq-bar-2 h-4' : 'h-3 opacity-90'
        }`}
      />
      <span
        className={`w-[2.5px] rounded-full bg-current transition-all duration-300 ${
          isPlaying ? 'animate-eq-bar-3 h-2.5' : 'h-2 opacity-80'
        }`}
      />
      <span
        className={`w-[2.5px] rounded-full bg-current transition-all duration-300 ${
          isPlaying ? 'animate-eq-bar-4 h-3.5' : 'h-2.5 opacity-85'
        }`}
      />
    </div>
  );
};

export const AudioButton: React.FC<AudioButtonProps> = ({
  text,
  label = 'Écouter',
  size = 'sm',
  className = '',
  testId = 'listen-audio-btn',
  rate: defaultRate = 0.85,
  showSpeedToggles = true
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeRate, setActiveRate] = useState<number>(defaultRate);

  const handlePlay = (e: React.MouseEvent, rate = defaultRate) => {
    e.stopPropagation();
    setIsPlaying(true);
    setActiveRate(rate);
    speakTurkish(text, {
      rate,
      onEnd: () => setIsPlaying(false),
      onError: () => setIsPlaying(false)
    });
    setTimeout(() => setIsPlaying(false), 2000);
  };

  const sizeClasses =
    size === 'sm'
      ? 'px-2.5 py-1 text-xs'
      : size === 'lg'
      ? 'px-4 py-2 text-base'
      : 'px-3 py-1.5 text-sm';

  return (
    <div className="inline-flex items-center space-x-1.5 flex-wrap gap-y-1">
      {/* Main Audio Button */}
      <button
        type="button"
        id="audio-btn"
        data-testid={testId}
        onClick={(e) => handlePlay(e, defaultRate)}
        title={`Écouter la prononciation turque: "${text}"`}
        className={`inline-flex items-center space-x-2 rounded-xl font-bold transition-all cursor-pointer ${
          isPlaying && activeRate >= 0.8
            ? 'bg-amber-400 text-stone-950 border border-amber-300 shadow-amber-500/50 shadow-lg scale-[1.02]'
            : 'bg-rose-950/80 hover:bg-rose-900 border border-amber-500/40 text-amber-200 hover:text-amber-100 shadow-sm'
        } ${sizeClasses} ${className}`}
      >
        <AudioEqualizer isPlaying={isPlaying && activeRate >= 0.8} />
        {label && <span>{label}</span>}
      </button>

      {/* Speed Toggles: 0.65x (🐢 Lente), 0.85x, 1.0x, 1.25x */}
      {showSpeedToggles && (
        <div className="inline-flex items-center space-x-1 bg-stone-950/80 p-0.5 rounded-xl border border-stone-800 text-[10px] font-bold">
          <button
            type="button"
            data-testid="speed-btn-065"
            onClick={(e) => handlePlay(e, 0.6)}
            title={`Écouter en prononciation lente (0.65x / 0.6x): "${text}"`}
            className={`px-1.5 py-0.5 rounded-lg transition-all cursor-pointer flex items-center space-x-1 ${
              isPlaying && activeRate < 0.8
                ? 'bg-amber-400 text-stone-950 font-black shadow-sm'
                : 'bg-stone-900 hover:bg-stone-800 border border-stone-700/80 text-stone-300 hover:text-amber-300'
            }`}
          >
            <span>🐢 Lente</span>
            <span className="text-[9px] opacity-75 font-mono">0.65x</span>
          </button>

          <button
            type="button"
            data-testid="speed-btn-085"
            onClick={(e) => handlePlay(e, 0.85)}
            title={`Écouter en vitesse normale (0.85x): "${text}"`}
            className={`px-1.5 py-0.5 rounded-lg transition-all cursor-pointer ${
              isPlaying && activeRate === 0.85
                ? 'bg-amber-400 text-stone-950 font-black shadow-sm'
                : 'bg-stone-900 hover:bg-stone-800 border border-stone-700/80 text-stone-300 hover:text-amber-300'
            }`}
          >
            ⚡ 0.85x
          </button>

          <button
            type="button"
            data-testid="speed-btn-100"
            onClick={(e) => handlePlay(e, 1.0)}
            title={`Écouter en vitesse 1.0x: "${text}"`}
            className={`px-1.5 py-0.5 rounded-lg transition-all cursor-pointer ${
              isPlaying && activeRate === 1.0
                ? 'bg-amber-400 text-stone-950 font-black shadow-sm'
                : 'bg-stone-900 hover:bg-stone-800 border border-stone-700/80 text-stone-300 hover:text-amber-300'
            }`}
          >
            ▶ 1.0x
          </button>

          <button
            type="button"
            data-testid="speed-btn-125"
            onClick={(e) => handlePlay(e, 1.25)}
            title={`Écouter en vitesse 1.25x: "${text}"`}
            className={`px-1.5 py-0.5 rounded-lg transition-all cursor-pointer ${
              isPlaying && activeRate === 1.25
                ? 'bg-amber-400 text-stone-950 font-black shadow-sm'
                : 'bg-stone-900 hover:bg-stone-800 border border-stone-700/80 text-stone-300 hover:text-amber-300'
            }`}
          >
            🚀 1.25x
          </button>
        </div>
      )}
    </div>
  );
};
