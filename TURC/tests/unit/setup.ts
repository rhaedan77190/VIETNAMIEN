import '@testing-library/jest-dom';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';
import { MockSpeechSynthesis, MockSpeechSynthesisUtterance, MockLocalStorage } from '../harness';

afterEach(() => {
  cleanup();
});

if (!globalThis.localStorage || typeof globalThis.localStorage.setItem !== 'function') {
  const mockStorage = new MockLocalStorage();
  (globalThis as any).localStorage = mockStorage;
  if (typeof window !== 'undefined') {
    Object.defineProperty(window, 'localStorage', { value: mockStorage, writable: true });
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
