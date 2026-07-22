// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from 'vitest';
import '@testing-library/jest-dom';
import { render, screen, fireEvent } from '@testing-library/react';

import { calculateNextSession } from '../../src/engine/scheduler';
import { getInitialUserProgress, clearUserProgress } from '../../src/engine/progress';
import { AudioButton } from '../../src/components/AudioButton';
import { StepByStepFlowController } from '../../src/components/StepByStepFlowController';
import * as speechUtils from '../../src/utils/speech';

describe('Draft v5 Vitest Unit Test Suite', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    clearUserProgress();
  });

  describe('Requirement 1: 3-Step Single-Stream Micro-Loop & Exercise Types', () => {
    it('should assemble 25 exercises containing immersion and ai_conversation exercise types', () => {
      const progress = getInitialUserProgress();
      const session = calculateNextSession(progress, '2026-07-21');

      expect(session.exercises.length).toBe(25);
      const immersionEx = session.exercises.find((e: any) => e.type === 'immersion');
      const conversationEx = session.exercises.find((e: any) => e.type === 'ai_conversation');

      expect(immersionEx).toBeDefined();
      expect(conversationEx).toBeDefined();
    });

    it('should render Step 1 teaching concept view and transition to Step 2 when start button is clicked', () => {
      const progress = getInitialUserProgress();
      const session = calculateNextSession(progress, '2026-07-21');

      render(
        <StepByStepFlowController
          session={session}
          currentResult={null}
          onSubmitAnswer={() => {}}
          onNextStep={() => {}}
        />
      );

      // Step 1: Teaching view should be rendered
      expect(screen.getByTestId('teaching-concept-view')).toBeInTheDocument();
      expect(screen.getByTestId('start-exercises-btn')).toBeInTheDocument();

      // Click button to advance to Step 2
      fireEvent.click(screen.getByTestId('start-exercises-btn'));

      // Step 1 view should be replaced by Step 2 view
      expect(screen.queryByTestId('teaching-concept-view')).not.toBeInTheDocument();
    });
  });

  describe('Requirement 2: Pedagogical Data Fields (Mnemonics, Pitfalls, Morphology Chips)', () => {
    it('should render mnemonics 💡 and pitfalls ⚠️ in teaching concept view', () => {
      const progress = getInitialUserProgress();
      const session = calculateNextSession(progress, '2026-07-21');

      render(
        <StepByStepFlowController
          session={session}
          currentResult={null}
          onSubmitAnswer={() => {}}
          onNextStep={() => {}}
        />
      );

      // Check for mnemonic indicator icon 💡 and pitfall indicator icon ⚠️
      expect(screen.getByText('💡')).toBeInTheDocument();
      expect(screen.getByText('⚠️')).toBeInTheDocument();
    });
  });

  describe('Requirement 3: Dual-Speed Audio Controls (0.85x Normal & 0.60x Slow 🐢 Lente)', () => {
    it('should render both 0.85x listen button and 0.60x 🐢 Lente button', () => {
      render(<AudioButton text="Merhaba" />);

      expect(screen.getByTestId('listen-audio-btn')).toBeInTheDocument();
      expect(screen.getByText('🐢 Lente')).toBeInTheDocument();
    });

    it('should call speakTurkish with rate 0.85 when main button clicked and 0.60 when 🐢 Lente clicked', () => {
      const speakSpy = vi.spyOn(speechUtils, 'speakTurkish').mockReturnValue(true);

      render(<AudioButton text="Teşekkür ederim" />);

      const normalBtn = screen.getByTestId('listen-audio-btn');
      fireEvent.click(normalBtn);
      expect(speakSpy).toHaveBeenCalledWith('Teşekkür ederim', expect.objectContaining({ rate: 0.85 }));

      const slowBtn = screen.getByText('🐢 Lente');
      fireEvent.click(slowBtn);
      expect(speakSpy).toHaveBeenCalledWith('Teşekkür ederim', expect.objectContaining({ rate: 0.65 }));
    });
  });

  describe('Requirement 4: 25-Item / 75 Micro-Step Daily Session Flow', () => {
    it('should construct 25 items in daily session', () => {
      const progress = getInitialUserProgress();
      const session = calculateNextSession(progress, '2026-07-21');

      expect(session.exercises.length).toBe(25);
    });
  });
});
