import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import ToneVisualizer from '../components/ToneVisualizer';
import SocialPronounsMatrix from '../components/SocialPronounsMatrix';
import ClassifierBuilder from '../components/ClassifierBuilder';

describe('Composants UI Vietnamien du Nord (ToneVisualizer, SocialPronounsMatrix, ClassifierBuilder)', () => {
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
      // Click on 'huyen' tone button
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
      
      // Switch to Cards tab
      const cardsTab = screen.getByRole('button', { name: /Cartes Individuelles/i });
      fireEvent.click(cardsTab);
      expect(screen.getByText(/Rôle Social Hanoï/i)).toBeDefined();

      // Switch to Particle A tab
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
      // 'Cái' classifier is selected by default, 'bàn' is selected by default
      expect(screen.getByText(/Combinaison Syntaxiquement Correcte à Hanoï/i)).toBeDefined();
      expect(screen.getAllByText(/Một cái bàn/i).length).toBeGreaterThan(0);
    });

    it('affiche un avertissement pour une combinaison inadaptée (ex: Con + bàn)', () => {
      render(<ClassifierBuilder />);
      // Select 'Con' classifier button
      const conBtn = screen.getByRole('button', { name: /Con/i });
      fireEvent.click(conBtn);

      expect(screen.getByText(/Warning Classificateur Inadapté/i)).toBeDefined();
      expect(screen.getByText(/Le nom "bàn" requiert le classificateur "Cái"/i)).toBeDefined();
    });

    it('met à jour le nombre et l\'adjectif dans la phrase construite', () => {
      render(<ClassifierBuilder />);
      const selects = screen.getAllByRole('combobox');
      
      // Select number 'Hai' (selects[0])
      fireEvent.change(selects[0], { target: { value: 'Hai' } });
      
      // Select adjective 'đẹp' (selects[2])
      fireEvent.change(selects[2], { target: { value: 'đẹp' } });

      expect(screen.getAllByText(/Hai cái bàn đẹp/i).length).toBeGreaterThan(0);
    });
  });
});
