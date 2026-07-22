import '@testing-library/jest-dom';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

afterEach(() => {
  cleanup();
});

class MockSpeechSynthesis {
  getVoices() { return []; }
  speak() {}
  cancel() {}
  pause() {}
  resume() {}
}

class MockSpeechSynthesisUtterance {
  text: string;
  lang = '';
  rate = 1;
  voice = null;
  onstart = null;
  onend = null;
  onerror = null;
  constructor(text: string) {
    this.text = text;
  }
}

if (typeof window !== 'undefined') {
  if (!('speechSynthesis' in window)) {
    (window as any).speechSynthesis = new MockSpeechSynthesis();
  }
  if (!('SpeechSynthesisUtterance' in window)) {
    (window as any).SpeechSynthesisUtterance = MockSpeechSynthesisUtterance;
  }
  if (typeof Element !== 'undefined' && !Element.prototype.scrollIntoView) {
    Element.prototype.scrollIntoView = () => {};
  }
}
