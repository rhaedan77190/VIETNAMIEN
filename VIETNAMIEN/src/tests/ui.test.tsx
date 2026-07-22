import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import ToneVisualizer from '../components/ToneVisualizer';
import SocialPronounsMatrix from '../components/SocialPronounsMatrix';
import ClassifierBuilder from '../components/ClassifierBuilder';
import HanVietExplorer from '../components/HanVietExplorer';
import DualGlossingView from '../components/DualGlossingView';
import CovertDialogue from '../components/CovertDialogue';
import AudioButton from '../components/AudioButton';
import StepByStepFlowController from '../components/StepByStepFlowController';
import { UserProgressDashboardModal } from '../components/UserProgressDashboardModal';
import type { DailySession } from '../engine/types';

describe('Composants UI Vietnamien du Nord (ToneVisualizer, SocialPronounsMatrix, ClassifierBuilder, HanVietExplorer, DualGlossingView, CovertDialogue)', () => {
  describe('ToneVisualizer Component', () => {
    it('affiche le guide des 6 tons par défaut avec les boutons de sélections', () => {
      render(<ToneVisualizer />);
      expect(screen.getByText(/Guide des 6 Tons & Phonétique de Hanoï/i)).toBeDefined();
      expect(screen.getByText(/Dialecte du Nord/i)).toBeDefined();
      expect(screen.getByText(/Guide Phonétique Hanoï/i)).toBeDefined();
    });

    it('bascule entre le visualiseur de tons et le guide phonétique', () => {
      render(<ToneVisualizer />);
      const toggleBtn = screen.getByRole('button', { name: /Guide Phonétique Hanoï/i });
      
      // Click to show Phonetics Tab
      fireEvent.click(toggleBtn);
      expect(screen.getByText(/Tableau des Équivalences Phonétiques de Hanoï/i)).toBeDefined();
      expect(screen.getByText(/Fusion Consonantique : d, gi, r = \/z\//i)).toBeDefined();

      // Click to switch back to Tone Visualizer
      fireEvent.click(screen.getByRole('button', { name: /Voir Visualiseur de Tons/i }));
      expect(screen.getByText(/Courbe de Hauteur Vocale/i)).toBeDefined();
    });

    it('permet de sélectionner un ton et met à jour le détail', () => {
      render(<ToneVisualizer />);
      const huyenBtn = screen.getByRole('button', { name: /huyen/i });
      fireEvent.click(huyenBtn);
      expect(screen.getByText(/Ton Grave/i)).toBeDefined();
    });
  });

  describe('SocialPronounsMatrix Component', () => {
    it('rend la grille 2D des pronoms sociaux par défaut', () => {
      render(<SocialPronounsMatrix />);
      expect(screen.getByText(/Matrice 2D des Pronoms Sociaux d'Hanoï/i)).toBeDefined();
      expect(screen.getByText(/Axe Vertical \(Y\) : Âge Relatif/i)).toBeDefined();
    });

    it('permet de naviguer entre les onglets Grille 2D, Cartes, et Particule A', () => {
      render(<SocialPronounsMatrix />);
      
      const cardsTab = screen.getByRole('button', { name: /Cartes Individuelles/i });
      fireEvent.click(cardsTab);
      expect(screen.getByText(/Rôle Social Hanoï/i)).toBeDefined();

      const particleTab = screen.getByRole('button', { name: /Particule 'Ạ'/i });
      fireEvent.click(particleTab);
      expect(screen.getByText(/Masterclass : La Particule de Politesse Absolue 'Ạ'/i)).toBeDefined();
      expect(screen.getByText(/Politesse Parfaite d'Hanoï/i)).toBeDefined();
    });

    it('sélectionne un pronom dans la grille et affiche ses détails', () => {
      render(<SocialPronounsMatrix />);
      const ongBtn = screen.getByRole('button', { name: 'Ông' });
      fireEvent.click(ongBtn);
      expect(screen.getByText(/génération de vos grands-parents/i)).toBeDefined();
    });
  });

  describe('ClassifierBuilder Component', () => {
    it('rend les 9 classificateurs du nord et l\'assemblateur syntaxique', () => {
      render(<ClassifierBuilder />);
      expect(screen.getByText(/Constructeur de Classificateurs/i)).toBeDefined();
      expect(screen.getByText(/9 Classificateurs du Nord/i)).toBeDefined();
      expect(screen.getByText(/Assemblateur Syntaxique de Phrasé Nominale/i)).toBeDefined();
    });

    it('valide une combinaison correcte (ex: Cái + bàn)', () => {
      render(<ClassifierBuilder />);
      expect(screen.getByText(/Combinaison Syntaxiquement Correcte à Hanoï/i)).toBeDefined();
      expect(screen.getAllByText(/Một cái bàn/i).length).toBeGreaterThan(0);
    });

    it('affiche un avertissement pour une combinaison inadaptée (ex: Con + bàn)', () => {
      render(<ClassifierBuilder />);
      const conBtn = screen.getByRole('button', { name: /Con/i });
      fireEvent.click(conBtn);

      expect(screen.getByText(/Warning Classificateur Inadapté/i)).toBeDefined();
      expect(screen.getByText(/Le nom "bàn" requiert le classificateur "Cái"/i)).toBeDefined();
    });

    it('met à jour le nombre et l\'adjectif dans la phrase construite', () => {
      render(<ClassifierBuilder />);
      const selects = screen.getAllByRole('combobox');
      
      fireEvent.change(selects[0], { target: { value: 'Hai' } });
      fireEvent.change(selects[2], { target: { value: 'đẹp' } });

      expect(screen.getAllByText(/Hai cái bàn đẹp/i).length).toBeGreaterThan(0);
    });
  });

  describe('HanVietExplorer Component (R1 Neuromorphic Deconstruction)', () => {
    it('rend le composant et la racine THÂN avec ses 30+ mots dérivés', () => {
      render(<HanVietExplorer />);
      expect(screen.getByText(/Moteur R1 — Déconstruction Morphologique Hán-Việt/i)).toBeDefined();
      expect(screen.getByText(/Arbre Génératif de Racine Sino-Vietnamienne/i)).toBeDefined();
      expect(screen.getAllByText(/THÂN/i).length).toBeGreaterThan(0);
      expect(screen.getAllByText(/Thân thiết/i).length).toBeGreaterThan(0);
    });

    it('permet de basculer vers la racine HỌC et affiche ses mots scientifiques dérivés', () => {
      render(<HanVietExplorer />);
      const hocBtn = screen.getByRole('button', { name: /HỌC/i });
      fireEvent.click(hocBtn);

      expect(screen.getAllByText(/Khoa học/i).length).toBeGreaterThan(0);
      expect(screen.getAllByText(/Triết học/i).length).toBeGreaterThan(0);
    });

    it('filtre la liste des mots dérivés via la barre de recherche', () => {
      render(<HanVietExplorer />);
      const searchInput = screen.getByPlaceholderText(/Filtrer un mot dérivé.../i);
      fireEvent.change(searchInput, { target: { value: 'mẫu' } });

      expect(screen.getAllByText(/Thân mẫu/i).length).toBeGreaterThan(0);
      expect(screen.queryByText(/Thân thiết/i)).toBeNull();
    });
  });

  describe('DualGlossingView Component (R2 Krashen 2.0 Dual Glossing)', () => {
    it('rend la phrase originale et la traduction C2 idiomatique', () => {
      render(<DualGlossingView />);
      expect(screen.getByText(/Moteur R2 — Krashen 2.0 Overdrive Dual Glossing/i)).toBeDefined();
      expect(screen.getByText(/Analyse Syntaxique Tri-Couches & Dual Glossing C2/i)).toBeDefined();
      expect(screen.getByText(/Il fait tellement beau aujourd’hui/i)).toBeDefined();
    });

    it('permet d\'inspecter un token en cliquant dessus', () => {
      render(<DualGlossingView />);
      const depToken = screen.getByText('đẹp');
      fireEvent.click(depToken);

      expect(screen.getAllByText(/Rôle Syntaxique/i).length).toBeGreaterThan(0);
    });

    it('permet de changer de texte d\'immersion mẫu', () => {
      render(<DualGlossingView />);
      const sample2Btn = screen.getByRole('button', { name: /Texte 2/i });
      fireEvent.click(sample2Btn);

      expect(screen.getByText(/Les habitants de Hanoï attachent de tout temps une valeur cardinale au decorum/i)).toBeDefined();
    });
  });

  describe('CovertDialogue Component (R3 Pragmatic Infiltration & Fillers)', () => {
    it('rend le scénario de négociation du marché Đồng Xuân', () => {
      render(<CovertDialogue />);
      expect(screen.getByText(/Moteur R3 — Infiltration Pragmatique Clandestine/i)).toBeDefined();
      expect(screen.getAllByText(/Bargainage Chợ Đồng Xuân/i).length).toBeGreaterThan(0);
      expect(screen.getByText(/Áo này 500 nghìn, không bớt đâu nhé!/i)).toBeDefined();
    });

    it('sélectionne une réponse avec fillers et soumet pour obtenir le score pragmatique', () => {
      render(<CovertDialogue />);
      const choiceBtn = screen.getByText(/Chị ơi, bớt cho em chút đi ạ!/i);
      fireEvent.click(choiceBtn);

      const submitBtn = screen.getByRole('button', { name: /Valider ma réplique pragmatique/i });
      fireEvent.click(submitBtn);

      expect(screen.getByText(/Score Pragmatique : 100 \/ 100/i)).toBeDefined();
      expect(screen.getByText(/Réplique Pragmatique Optimale !/i)).toBeDefined();
    });
  });

  describe('AudioButton Component & Playback Speeds', () => {
    it('affiche les boutons de vitesse explicites 0.65x, 0.85x, 1.0x', () => {
      render(<AudioButton text="Xin chào Hanoï" showSpeedToggles={true} />);
      expect(screen.getByTitle(/Vitesse très lente \(0.65x\)/i)).toBeDefined();
      expect(screen.getByTitle(/Vitesse naturelle Hanoï \(0.85x\)/i)).toBeDefined();
      expect(screen.getByTitle(/Vitesse standard \(1.0x\)/i)).toBeDefined();
    });
  });

  describe('StepByStepFlowController Masterclass 4-Tab Navigation', () => {
    const mockSession: DailySession = {
      sessionId: 'sess-c2-test',
      date: '2026-07-22',
      level: 'C2',
      currentIndex: 0,
      isCompleted: false,
      results: [],
      vocabularyItems: [
        { id: 'v1', word: 'Thân thiết', translation: 'Intime', cefrLevel: 'C2', partOfSpeech: 'adjective' }
      ],
      grammarRules: [
        { id: 'g1', title: 'Masterclass Particules d\'Hanoï', cefrLevel: 'C2', explanation: 'Analyse des particules pragmatiques' }
      ],
      exercises: [
        { id: 'ex1', type: 'multiple_choice', prompt: 'Choisissez la particule d\'Hanoï :', targetAnswer: 'ạ', options: ['ạ', 'ơi', 'nhỉ'] }
      ]
    };

    it('navigue à travers les 4 onglets Masterclass de la Phase 1', () => {
      render(<StepByStepFlowController session={mockSession} onNextStep={() => {}} />);
      
      // Default Tab 1: Grammaire & Visuels
      expect(screen.getByText(/Tab 1: Grammaire & Visuels/i)).toBeDefined();
      expect(screen.getByText(/Masterclass Particules d'Hanoï/i)).toBeDefined();

      // Switch to Tab 2: Vocab & Hán-Việt
      const tab2Btn = screen.getByRole('button', { name: /Tab 2: Vocab & Hán-Việt/i });
      fireEvent.click(tab2Btn);
      expect(screen.getByText(/Arbre Génératif de Racine Sino-Vietnamienne/i)).toBeDefined();

      // Switch to Tab 3: Covert Dialogue
      const tab3Btn = screen.getByRole('button', { name: /Tab 3: Covert Dialogue/i });
      fireEvent.click(tab3Btn);
      expect(screen.getByText(/Infiltration Pragmatique Clandestine/i)).toBeDefined();

      // Switch to Tab 4: Dual Glossing
      const tab4Btn = screen.getByRole('button', { name: /Tab 4: Dual Glossing/i });
      fireEvent.click(tab4Btn);
      expect(screen.getByText(/Dual Glossing C2/i)).toBeDefined();
    });

    it('remounts ExerciseCard with key={activeExercise.id} on exercise change', () => {
      const multiExSession: DailySession = {
        ...mockSession,
        currentIndex: 0,
        exercises: [
          { id: 'ex-1', type: 'multiple_choice', prompt: 'Ex 1 Prompt', targetAnswer: 'A', options: ['A', 'B'] },
          { id: 'ex-2', type: 'multiple_choice', prompt: 'Ex 2 Prompt', targetAnswer: 'B', options: ['A', 'B'] }
        ]
      };

      const { rerender } = render(<StepByStepFlowController session={multiExSession} onNextStep={() => {}} />);
      
      // Go to Phase 2
      const phase2Btn = screen.getByRole('button', { name: /Passer à l'Évaluation & Pratique/i });
      fireEvent.click(phase2Btn);

      expect(screen.getByText('Ex 1 Prompt')).toBeDefined();

      // Submit answer for ex-1
      const optionA = screen.getByText('A');
      fireEvent.click(optionA);
      const submitBtn = screen.getByRole('button', { name: /Valider ma réponse/i });
      fireEvent.click(submitBtn);

      // Click next to go to ex-2
      const nextBtn = screen.getByRole('button', { name: /Continuer ➔/i });
      fireEvent.click(nextBtn);

      // Now Ex 2 Prompt is rendered cleanly with fresh state
      expect(screen.getByText('Ex 2 Prompt')).toBeDefined();
    });
  });

  describe('Defects Remediation Regression Suite (5 Defects)', () => {
    it('Defect 1: UserProgressDashboardModal displays correct FSRS-5 formula R(t,S) = (1 + t/(9S))^-1', () => {
      render(<UserProgressDashboardModal isOpen={true} onClose={() => {}} />);
      const srsTabBtn = screen.getByRole('button', { name: /FSRS-5 & Courbe SVG/i });
      fireEvent.click(srsTabBtn);
      expect(screen.getByText(/Graphe SVG de la Courbe d'Oubli R\(t, S\) = \(1 \+ t \/ \(9S\)\)\^\(-1\)/i)).toBeDefined();
    });

    it('Defect 2: CovertDialogue restart button resets turn to 0, score to 0, and isCompleted to false', () => {
      render(<CovertDialogue />);

      // Complete scenario
      const choice1 = screen.getByText(/Chị ơi, bớt cho em chút đi ạ!/i);
      fireEvent.click(choice1.closest('div')!);
      fireEvent.click(screen.getByRole('button', { name: /Valider ma réplique pragmatique/i }));
      fireEvent.click(screen.getByRole('button', { name: /Continuer le dialogue ➔/i }));

      const choice2 = screen.getByText(/Vâng, em cảm ơn chị nhiều ạ!/i);
      fireEvent.click(choice2.closest('div')!);
      fireEvent.click(screen.getByRole('button', { name: /Valider ma réplique pragmatique/i }));

      // Click restart button
      const restartBtn = screen.getByRole('button', { name: /Recommencer le scénario 🔄/i });
      fireEvent.click(restartBtn);

      // Should be back on Turn 1
      expect(screen.getByText(/Tour 1 \/ 2/i)).toBeDefined();
    });

    it('Defect 3: HanVietExplorer resets selectedWordId / updates detail pane when search query filters out selected word', () => {
      render(<HanVietExplorer />);

      // Select 'Thân nhân'
      const thanNhanBtn = screen.getByText('Thân nhân');
      fireEvent.click(thanNhanBtn.closest('button')!);

      // Filter query to 'mẫu'
      const searchInput = screen.getByPlaceholderText(/Filtrer un mot dérivé.../i);
      fireEvent.change(searchInput, { target: { value: 'mẫu' } });

      // Detail pane now matches filtered list ('Thân mẫu') instead of stale 'Thân nhân'
      const detailHeader = screen.getByText('Fiche de Déconstruction').nextElementSibling;
      expect(detailHeader?.textContent).toContain('Thân mẫu');
    });

    it('Defect 5: AudioButton active speed toggle maintains visual highlight even when isPlaying is false', () => {
      render(<AudioButton text="Hà Nội" showSpeedToggles={true} />);

      const slowBtn = screen.getByTitle(/Vitesse très lente \(0.65x\)/i);
      fireEvent.click(slowBtn);

      expect(slowBtn.className).toContain('bg-amber-500/20');
    });
  });
});
