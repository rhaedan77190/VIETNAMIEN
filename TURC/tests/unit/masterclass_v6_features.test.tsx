// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from 'vitest';
import '@testing-library/jest-dom';
import { render, screen, fireEvent } from '@testing-library/react';

import { AgglutinationTreeVisualizer, AGGLUTINATION_TREE_DATA } from '../../src/components/AgglutinationTreeVisualizer';
import { DualGlossingView } from '../../src/components/DualGlossingView';
import { AudioButton } from '../../src/components/AudioButton';
import { StepByStepFlowController } from '../../src/components/StepByStepFlowController';
import { calculateNextSession } from '../../src/engine/scheduler';
import { getInitialUserProgress, clearUserProgress } from '../../src/engine/progress';

describe('Masterclass & Neuromorphic Engine Vitest Unit Test Suite', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    clearUserProgress();
  });

  describe('R1: Neuromorphic Morphological Deconstruction Engine (Agglutination Tree Visualizer)', () => {
    it('should contain 50+ derived words for root göz', () => {
      const gozData = AGGLUTINATION_TREE_DATA['göz'];
      expect(gozData).toBeDefined();
      expect(gozData.derivedWords.length).toBeGreaterThanOrEqual(50);
    });

    it('should render AgglutinationTreeVisualizer component with root summary and search filter', () => {
      render(<AgglutinationTreeVisualizer />);

      expect(screen.getByTestId('agglutination-tree-visualizer')).toBeInTheDocument();
      expect(screen.getByText(/Automate Générateur Morphologique R1/i)).toBeInTheDocument();
      expect(screen.getByText(/52 Mots/i)).toBeInTheDocument();

      // Filter by branch 'Verbs & Causatives'
      const verbBranchBtn = screen.getByRole('button', { name: 'Verbs & Causatives' });
      fireEvent.click(verbBranchBtn);

      expect(screen.getByText('gözlemek')).toBeInTheDocument();
    });

    it('should inspect derived word when clicked in visualizer', () => {
      render(<AgglutinationTreeVisualizer />);

      const wordCard = screen.getByText('gözlükçülük');
      fireEvent.click(wordCard);

      expect(screen.getAllByText("métier d'opticien / optique").length).toBeGreaterThan(0);
      expect(screen.getByText('Inspecteur Morphologique')).toBeInTheDocument();
    });
  });

  describe('R2: Krashen 2.0 Audio-Visual Overdrive & Dual/Triple Glossing Engine', () => {
    it('should render DualGlossingView with 3 scaffolding layers', () => {
      render(<DualGlossingView />);

      expect(screen.getByTestId('dual-glossing-view')).toBeInTheDocument();
      expect(screen.getByText(/Layer 1 : Décomposition Morphème par Morphème/i)).toBeInTheDocument();
      expect(screen.getByText(/Layer 2 : Graphe de Dépendance Syntaxique/i)).toBeInTheDocument();
      expect(screen.getByText(/Layer 3 : Traduction Idiomatique Niveau C2/i)).toBeInTheDocument();
    });

    it('should support audio playback speed toggles (0.65x, 0.85x, 1.0x, 1.25x)', () => {
      render(<DualGlossingView />);

      expect(screen.getByTestId('gloss-speed-065')).toBeInTheDocument();
      expect(screen.getByTestId('gloss-speed-085')).toBeInTheDocument();
      expect(screen.getByTestId('gloss-speed-100')).toBeInTheDocument();
      expect(screen.getByTestId('gloss-speed-125')).toBeInTheDocument();

      fireEvent.click(screen.getByTestId('gloss-speed-125'));
      expect(screen.getByTestId('gloss-speed-125')).toHaveClass('bg-amber-400');
    });

    it('should render explicit speed toggles on AudioButton (0.65x, 0.85x, 1.0x, 1.25x)', () => {
      render(<AudioButton text="Test Audio" />);

      expect(screen.getByTestId('speed-btn-065')).toBeInTheDocument();
      expect(screen.getByTestId('speed-btn-085')).toBeInTheDocument();
      expect(screen.getByTestId('speed-btn-100')).toBeInTheDocument();
      expect(screen.getByTestId('speed-btn-125')).toBeInTheDocument();
    });
  });

  describe('Masterclass 4-Tab Navigation & Integration', () => {
    it('should render all 4 masterclass tabs in Phase 1 and switch between them', () => {
      const progress = getInitialUserProgress();
      const session = calculateNextSession(progress, '2026-07-22');

      render(
        <StepByStepFlowController
          session={session}
          currentResult={null}
          onSubmitAnswer={() => {}}
          onNextStep={() => {}}
        />
      );

      // Tab 1 (Grammar) is active by default
      expect(screen.getByText(/1. Grammaire/i)).toBeInTheDocument();
      expect(screen.getByTestId('agglutination-tree-visualizer')).toBeInTheDocument();

      // Switch to Tab 2 (Vocab)
      fireEvent.click(screen.getByText(/2. Vocabulaire/i));
      expect(screen.getByText(/Zipf's Law Root Deconstruction/i)).toBeInTheDocument();

      // Switch to Tab 3 (Dialogue)
      fireEvent.click(screen.getByText(/3. Dialogue IA/i));
      expect(screen.getByTestId('conversation-simulator')).toBeInTheDocument();

      // Switch to Tab 4 (Immersion)
      fireEvent.click(screen.getByText(/4. Immersion/i));
      expect(screen.getByTestId('dual-glossing-view')).toBeInTheDocument();
    });
  });
});
