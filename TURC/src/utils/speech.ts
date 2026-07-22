/**
 * Web Speech API Utility for Native Turkish Audio Pronunciation (tr-TR locale)
 */

export function isSpeechSynthesisSupported(): boolean {
  const win = typeof window !== 'undefined' ? window : (globalThis as any);
  return (
    typeof win !== 'undefined' &&
    win !== null &&
    'speechSynthesis' in win &&
    typeof win.SpeechSynthesisUtterance !== 'undefined'
  );
}

export interface SpeechOptions {
  rate?: number;  // Default: 0.85 (clear, paced for learning)
  pitch?: number; // Default: 1.0
  onEnd?: () => void;
  onError?: (err: any) => void;
}

export function speakTurkish(text: string, options?: SpeechOptions): boolean {
  if (!text || !text.trim()) return false;

  if (!isSpeechSynthesisSupported()) {
    console.warn('[SpeechSynthesis] Web Speech API is not supported in this environment.');
    if (options?.onError) options.onError('Speech API unsupported');
    return false;
  }

  try {
    const win = typeof window !== 'undefined' ? window : (globalThis as any);
    const synth = win.speechSynthesis;
    synth.cancel(); // Cancel any active speech synthesis queue to prevent overlap

    const cleanText = text.replace(/[/\[\]]/g, '').trim();
    const UtteranceClass = win.SpeechSynthesisUtterance || (globalThis as any).SpeechSynthesisUtterance;
    const utterance = new UtteranceClass(cleanText);
    utterance.lang = 'tr-TR';
    utterance.rate = options?.rate ?? 0.85;
    utterance.pitch = options?.pitch ?? 1.0;

    if (typeof synth.getVoices === 'function') {
      const voices = synth.getVoices() || [];
      const turkishVoice = voices.find(
        (v: any) => v.lang === 'tr-TR' || (v.lang && v.lang.startsWith('tr'))
      );
      if (turkishVoice) {
        utterance.voice = turkishVoice;
      }
    }

    if (options?.onEnd) utterance.onend = options.onEnd;
    if (options?.onError) utterance.onerror = options.onError;

    synth.speak(utterance);
    return true;
  } catch (error) {
    console.error('[SpeechSynthesis] Error executing speakTurkish:', error);
    if (options?.onError) options.onError(error);
    return false;
  }
}

export const speakTurkishText = speakTurkish;
