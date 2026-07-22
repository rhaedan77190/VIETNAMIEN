import { useState } from 'react';
import { AudioButton } from './AudioButton';
import { Sparkles, GitFork, Search } from 'lucide-react';

export interface DerivedWordNode {
  id: string;
  word: string;
  morphemeChain: string[];
  suffixBreakdown: { text: string; category: string; meaningFr: string }[];
  partOfSpeech: string;
  translationFr: string;
  translationEn: string;
  cefrLevel: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  categoryBranch: 'Nouns & Derivatives' | 'Verbs & Causatives' | 'Adjectives & States' | 'Idioms & Compounds' | 'Complex Agglutinations';
}

export interface RootTreeData {
  root: string;
  rootMeaningFr: string;
  rootMeaningEn: string;
  partOfSpeech: string;
  derivedWords: DerivedWordNode[];
}

export const AGGLUTINATION_TREE_DATA: Record<string, RootTreeData> = {
  göz: {
    root: 'göz',
    rootMeaningFr: 'œil / regard',
    rootMeaningEn: 'eye / sight',
    partOfSpeech: 'Nom (Root)',
    derivedWords: [
      {
        id: 'goz-1',
        word: 'göz',
        morphemeChain: ['göz'],
        suffixBreakdown: [{ text: 'göz', category: 'root', meaningFr: 'œil' }],
        partOfSpeech: 'nom',
        translationFr: 'œil',
        translationEn: 'eye',
        cefrLevel: 'A1',
        categoryBranch: 'Nouns & Derivatives'
      },
      {
        id: 'goz-2',
        word: 'gözlük',
        morphemeChain: ['göz', '-lük'],
        suffixBreakdown: [
          { text: 'göz', category: 'root', meaningFr: 'œil' },
          { text: '-lük', category: 'derivational', meaningFr: 'outil / objet pour' }
        ],
        partOfSpeech: 'nom',
        translationFr: 'lunettes',
        translationEn: 'glasses / spectacles',
        cefrLevel: 'A1',
        categoryBranch: 'Nouns & Derivatives'
      },
      {
        id: 'goz-3',
        word: 'gözlükçü',
        morphemeChain: ['göz', '-lük', '-çü'],
        suffixBreakdown: [
          { text: 'göz', category: 'root', meaningFr: 'œil' },
          { text: '-lük', category: 'derivational', meaningFr: 'objet' },
          { text: '-çü', category: 'derivational', meaningFr: 'professionnel / fabricant' }
        ],
        partOfSpeech: 'nom',
        translationFr: 'opticien',
        translationEn: 'optician',
        cefrLevel: 'A2',
        categoryBranch: 'Nouns & Derivatives'
      },
      {
        id: 'goz-4',
        word: 'gözlükçülük',
        morphemeChain: ['göz', '-lük', '-çü', '-lük'],
        suffixBreakdown: [
          { text: 'göz', category: 'root', meaningFr: 'œil' },
          { text: '-lük', category: 'derivational', meaningFr: 'objet' },
          { text: '-çü', category: 'derivational', meaningFr: 'professionnel' },
          { text: '-lük', category: 'derivational', meaningFr: 'métier / abstraction' }
        ],
        partOfSpeech: 'nom',
        translationFr: "métier d'opticien / optique",
        translationEn: 'optometry / optician business',
        cefrLevel: 'B1',
        categoryBranch: 'Nouns & Derivatives'
      },
      {
        id: 'goz-5',
        word: 'gözlüksüz',
        morphemeChain: ['göz', '-lük', '-süz'],
        suffixBreakdown: [
          { text: 'göz', category: 'root', meaningFr: 'œil' },
          { text: '-lük', category: 'derivational', meaningFr: 'lunettes' },
          { text: '-süz', category: 'privative', meaningFr: 'sans' }
        ],
        partOfSpeech: 'adjectif',
        translationFr: 'sans lunettes',
        translationEn: 'without glasses',
        cefrLevel: 'A2',
        categoryBranch: 'Adjectives & States'
      },
      {
        id: 'goz-6',
        word: 'gözlüksüzlük',
        morphemeChain: ['göz', '-lük', '-süz', '-lük'],
        suffixBreakdown: [
          { text: 'göz', category: 'root', meaningFr: 'œil' },
          { text: '-lük', category: 'derivational', meaningFr: 'lunettes' },
          { text: '-süz', category: 'privative', meaningFr: 'sans' },
          { text: '-lük', category: 'abstract', meaningFr: 'état de' }
        ],
        partOfSpeech: 'nom',
        translationFr: 'état de ne pas porter de lunettes',
        translationEn: 'state of not wearing glasses',
        cefrLevel: 'B2',
        categoryBranch: 'Adjectives & States'
      },
      {
        id: 'goz-7',
        word: 'gözlüklü',
        morphemeChain: ['göz', '-lük', '-lü'],
        suffixBreakdown: [
          { text: 'göz', category: 'root', meaningFr: 'œil' },
          { text: '-lük', category: 'derivational', meaningFr: 'lunettes' },
          { text: '-lü', category: 'possessive', meaningFr: 'qui porte' }
        ],
        partOfSpeech: 'adjectif',
        translationFr: 'qui porte des lunettes / binoclard',
        translationEn: 'wearing glasses',
        cefrLevel: 'A2',
        categoryBranch: 'Adjectives & States'
      },
      {
        id: 'goz-8',
        word: 'gözlem',
        morphemeChain: ['göz', '-lem'],
        suffixBreakdown: [
          { text: 'göz', category: 'root', meaningFr: 'œil' },
          { text: '-lem', category: 'derivational', meaningFr: 'acte d\'observer' }
        ],
        partOfSpeech: 'nom',
        translationFr: 'observation',
        translationEn: 'observation',
        cefrLevel: 'B1',
        categoryBranch: 'Nouns & Derivatives'
      },
      {
        id: 'goz-9',
        word: 'gözlemci',
        morphemeChain: ['göz', '-lem', '-ci'],
        suffixBreakdown: [
          { text: 'göz', category: 'root', meaningFr: 'œil' },
          { text: '-lem', category: 'derivational', meaningFr: 'observation' },
          { text: '-ci', category: 'agent', meaningFr: 'personne qui fait' }
        ],
        partOfSpeech: 'nom',
        translationFr: 'observateur',
        translationEn: 'observer',
        cefrLevel: 'B1',
        categoryBranch: 'Nouns & Derivatives'
      },
      {
        id: 'goz-10',
        word: 'gözlemcilik',
        morphemeChain: ['göz', '-lem', '-ci', '-lik'],
        suffixBreakdown: [
          { text: 'göz', category: 'root', meaningFr: 'œil' },
          { text: '-lem', category: 'derivational', meaningFr: 'observation' },
          { text: '-ci', category: 'agent', meaningFr: 'observateur' },
          { text: '-lik', category: 'abstract', meaningFr: 'rôle / posture de' }
        ],
        partOfSpeech: 'nom',
        translationFr: "posture d'observateur / observatariat",
        translationEn: 'observership',
        cefrLevel: 'B2',
        categoryBranch: 'Nouns & Derivatives'
      },
      {
        id: 'goz-11',
        word: 'gözlemevi',
        morphemeChain: ['göz', '-lem', 'ev', '-i'],
        suffixBreakdown: [
          { text: 'göz', category: 'root', meaningFr: 'œil' },
          { text: '-lem', category: 'derivational', meaningFr: 'observation' },
          { text: 'ev', category: 'root', meaningFr: 'maison' },
          { text: '-i', category: 'compound', meaningFr: 'maison de' }
        ],
        partOfSpeech: 'nom',
        translationFr: 'observatoire astronomical',
        translationEn: 'observatory',
        cefrLevel: 'B2',
        categoryBranch: 'Nouns & Derivatives'
      },
      {
        id: 'goz-12',
        word: 'gözlemek',
        morphemeChain: ['göz', '-le', '-mek'],
        suffixBreakdown: [
          { text: 'göz', category: 'root', meaningFr: 'œil' },
          { text: '-le', category: 'verbalizer', meaningFr: 'transformer en verbe' },
          { text: '-mek', category: 'infinitive', meaningFr: 'infinitif' }
        ],
        partOfSpeech: 'verbe',
        translationFr: 'guetter / observer attentivement',
        translationEn: 'to observe / to watch',
        cefrLevel: 'B1',
        categoryBranch: 'Verbs & Causatives'
      },
      {
        id: 'goz-13',
        word: 'gözlemlemek',
        morphemeChain: ['göz', '-lem', '-le', '-mek'],
        suffixBreakdown: [
          { text: 'göz', category: 'root', meaningFr: 'œil' },
          { text: '-lem', category: 'derivational', meaningFr: 'observation' },
          { text: '-le', category: 'verbalizer', meaningFr: 'verbe' },
          { text: '-mek', category: 'infinitive', meaningFr: 'infinitif' }
        ],
        partOfSpeech: 'verbe',
        translationFr: 'observer de manière scientifique',
        translationEn: 'to monitor / to observe scientifically',
        cefrLevel: 'B2',
        categoryBranch: 'Verbs & Causatives'
      },
      {
        id: 'goz-14',
        word: 'gözlemlenmek',
        morphemeChain: ['göz', '-lem', '-le', '-n', '-mek'],
        suffixBreakdown: [
          { text: 'göz', category: 'root', meaningFr: 'œil' },
          { text: '-lem', category: 'derivational', meaningFr: 'observation' },
          { text: '-le', category: 'verbalizer', meaningFr: 'verbe' },
          { text: '-n', category: 'passive', meaningFr: 'passif' },
          { text: '-mek', category: 'infinitive', meaningFr: 'infinitif' }
        ],
        partOfSpeech: 'verbe',
        translationFr: 'être observé',
        translationEn: 'to be observed',
        cefrLevel: 'B2',
        categoryBranch: 'Verbs & Causatives'
      },
      {
        id: 'goz-15',
        word: 'gözletmek',
        morphemeChain: ['göz', '-le', '-t', '-mek'],
        suffixBreakdown: [
          { text: 'göz', category: 'root', meaningFr: 'œil' },
          { text: '-le', category: 'verbalizer', meaningFr: 'verbe' },
          { text: '-t', category: 'causative', meaningFr: 'faire faire' },
          { text: '-mek', category: 'infinitive', meaningFr: 'infinitif' }
        ],
        partOfSpeech: 'verbe',
        translationFr: 'faire surveiller',
        translationEn: 'to cause to watch',
        cefrLevel: 'C1',
        categoryBranch: 'Verbs & Causatives'
      },
      {
        id: 'goz-16',
        word: 'gözletilmek',
        morphemeChain: ['göz', '-le', '-t', '-il', '-mek'],
        suffixBreakdown: [
          { text: 'göz', category: 'root', meaningFr: 'œil' },
          { text: '-le', category: 'verbalizer', meaningFr: 'verbe' },
          { text: '-t', category: 'causative', meaningFr: 'causatif' },
          { text: '-il', category: 'passive', meaningFr: 'passif' },
          { text: '-mek', category: 'infinitive', meaningFr: 'infinitif' }
        ],
        partOfSpeech: 'verbe',
        translationFr: 'être fait surveiller par quelqu\'un',
        translationEn: 'to be made to be watched',
        cefrLevel: 'C2',
        categoryBranch: 'Verbs & Causatives'
      },
      {
        id: 'goz-17',
        word: 'gözleşmek',
        morphemeChain: ['göz', '-le', '-ş', '-mek'],
        suffixBreakdown: [
          { text: 'göz', category: 'root', meaningFr: 'œil' },
          { text: '-le', category: 'verbalizer', meaningFr: 'verbe' },
          { text: '-ş', category: 'reciprocal', meaningFr: 'réciproque' },
          { text: '-mek', category: 'infinitive', meaningFr: 'infinitif' }
        ],
        partOfSpeech: 'verbe',
        translationFr: 'se regarder dans les yeux',
        translationEn: 'to lock eyes / look at each other',
        cefrLevel: 'C1',
        categoryBranch: 'Verbs & Causatives'
      },
      {
        id: 'goz-18',
        word: 'gözaltı',
        morphemeChain: ['göz', 'alt', '-ı'],
        suffixBreakdown: [
          { text: 'göz', category: 'root', meaningFr: 'œil' },
          { text: 'alt', category: 'root', meaningFr: 'dessous' },
          { text: '-ı', category: 'possessive', meaningFr: 'le dessous de' }
        ],
        partOfSpeech: 'nom',
        translationFr: 'garde à vue / cernes sous les yeux',
        translationEn: 'custody / eye bags',
        cefrLevel: 'B2',
        categoryBranch: 'Idioms & Compounds'
      },
      {
        id: 'goz-19',
        word: 'gözaltına almak',
        morphemeChain: ['göz', 'alt', '-ı', '-na', 'al-'],
        suffixBreakdown: [
          { text: 'gözaltı', category: 'compound', meaningFr: 'garde à vue' },
          { text: '-na', category: 'dative', meaningFr: 'en' },
          { text: 'almak', category: 'verb', meaningFr: 'prendre' }
        ],
        partOfSpeech: 'expression',
        translationFr: 'placer en garde à vue',
        translationEn: 'to detain / take into custody',
        cefrLevel: 'C1',
        categoryBranch: 'Idioms & Compounds'
      },
      {
        id: 'goz-20',
        word: 'gözardı',
        morphemeChain: ['göz', 'ard', '-ı'],
        suffixBreakdown: [
          { text: 'göz', category: 'root', meaningFr: 'œil' },
          { text: 'ard', category: 'root', meaningFr: 'arrière' },
          { text: '-ı', category: 'possessive', meaningFr: 'derrière' }
        ],
        partOfSpeech: 'nom',
        translationFr: 'omission / dédaigné',
        translationEn: 'disregard',
        cefrLevel: 'B2',
        categoryBranch: 'Idioms & Compounds'
      },
      {
        id: 'goz-21',
        word: 'gözardı etmek',
        morphemeChain: ['gözardı', 'et-'],
        suffixBreakdown: [
          { text: 'gözardı', category: 'noun', meaningFr: 'omission' },
          { text: 'etmek', category: 'auxiliary', meaningFr: 'faire' }
        ],
        partOfSpeech: 'expression',
        translationFr: 'ignorer / passer sous silence / négliger',
        translationEn: 'to ignore / overlook',
        cefrLevel: 'B2',
        categoryBranch: 'Idioms & Compounds'
      },
      {
        id: 'goz-22',
        word: 'gözetim',
        morphemeChain: ['göz', '-et', '-im'],
        suffixBreakdown: [
          { text: 'göz', category: 'root', meaningFr: 'œil' },
          { text: '-et', category: 'verbalizer', meaningFr: 'veiller' },
          { text: '-im', category: 'deverbal', meaningFr: 'action / statut' }
        ],
        partOfSpeech: 'nom',
        translationFr: 'surveillance / tutelle',
        translationEn: 'supervision / surveillance',
        cefrLevel: 'B2',
        categoryBranch: 'Nouns & Derivatives'
      },
      {
        id: 'goz-23',
        word: 'gözetmek',
        morphemeChain: ['göz', '-et', '-mek'],
        suffixBreakdown: [
          { text: 'göz', category: 'root', meaningFr: 'œil' },
          { text: '-et', category: 'verbalizer', meaningFr: 'veiller' },
          { text: '-mek', category: 'infinitive', meaningFr: 'infinitif' }
        ],
        partOfSpeech: 'verbe',
        translationFr: 'veiller sur / protéger / prendre en compte',
        translationEn: 'to protect / consider',
        cefrLevel: 'B2',
        categoryBranch: 'Verbs & Causatives'
      },
      {
        id: 'goz-24',
        word: 'gözetlenmek',
        morphemeChain: ['göz', '-et', '-le', '-n', '-mek'],
        suffixBreakdown: [
          { text: 'göz', category: 'root', meaningFr: 'œil' },
          { text: '-et', category: 'verbalizer', meaningFr: 'veiller' },
          { text: '-le', category: 'verbalizer', meaningFr: 'verbe' },
          { text: '-n', category: 'passive', meaningFr: 'passif' },
          { text: '-mek', category: 'infinitive', meaningFr: 'infinitif' }
        ],
        partOfSpeech: 'verbe',
        translationFr: 'être espionné / guetté',
        translationEn: 'to be stalked / spied on',
        cefrLevel: 'C1',
        categoryBranch: 'Verbs & Causatives'
      },
      {
        id: 'goz-25',
        word: 'gözetleyici',
        morphemeChain: ['göz', '-et', '-le', '-yi', '-ci'],
        suffixBreakdown: [
          { text: 'göz', category: 'root', meaningFr: 'œil' },
          { text: '-et', category: 'verbalizer', meaningFr: 'veiller' },
          { text: '-ci', category: 'agent', meaningFr: 'surveillant' }
        ],
        partOfSpeech: 'nom',
        translationFr: 'surveillant / gardien',
        translationEn: 'watcher / overseer',
        cefrLevel: 'C1',
        categoryBranch: 'Nouns & Derivatives'
      },
      {
        id: 'goz-26',
        word: 'gözenek',
        morphemeChain: ['göz', '-e', '-nek'],
        suffixBreakdown: [
          { text: 'göz', category: 'root', meaningFr: 'œil' },
          { text: '-e', category: 'derivational', meaningFr: 'cellule' },
          { text: '-nek', category: 'diminutive', meaningFr: 'petit orifice' }
        ],
        partOfSpeech: 'nom',
        translationFr: 'pore (peau / plante)',
        translationEn: 'pore / stomata',
        cefrLevel: 'B2',
        categoryBranch: 'Nouns & Derivatives'
      },
      {
        id: 'goz-27',
        word: 'gözenekli',
        morphemeChain: ['göz', '-e', '-nek', '-li'],
        suffixBreakdown: [
          { text: 'gözenek', category: 'noun', meaningFr: 'pore' },
          { text: '-li', category: 'possessive', meaningFr: 'avec' }
        ],
        partOfSpeech: 'adjectif',
        translationFr: 'poreux',
        translationEn: 'porous',
        cefrLevel: 'B2',
        categoryBranch: 'Adjectives & States'
      },
      {
        id: 'goz-28',
        word: 'gözeneksiz',
        morphemeChain: ['göz', '-e', '-nek', '-siz'],
        suffixBreakdown: [
          { text: 'gözenek', category: 'noun', meaningFr: 'pore' },
          { text: '-siz', category: 'privative', meaningFr: 'sans' }
        ],
        partOfSpeech: 'adjectif',
        translationFr: 'non poreux / imperméable',
        translationEn: 'non-porous',
        cefrLevel: 'C1',
        categoryBranch: 'Adjectives & States'
      },
      {
        id: 'goz-29',
        word: 'gözeneklilik',
        morphemeChain: ['göz', '-e', '-nek', '-li', '-lik'],
        suffixBreakdown: [
          { text: 'gözenekli', category: 'adj', meaningFr: 'poreux' },
          { text: '-lik', category: 'abstract', meaningFr: 'porosité' }
        ],
        partOfSpeech: 'nom',
        translationFr: 'porosité (physique/chimie)',
        translationEn: 'porosity',
        cefrLevel: 'C2',
        categoryBranch: 'Nouns & Derivatives'
      },
      {
        id: 'goz-30',
        word: 'gözüpek',
        morphemeChain: ['göz', '-ü', 'pek'],
        suffixBreakdown: [
          { text: 'göz', category: 'root', meaningFr: 'œil' },
          { text: '-ü', category: 'possessive', meaningFr: 'son' },
          { text: 'pek', category: 'adj', meaningFr: 'dur / fort' }
        ],
        partOfSpeech: 'adjectif',
        translationFr: 'intrépide / audacieux',
        translationEn: 'fearless / intrepid',
        cefrLevel: 'C1',
        categoryBranch: 'Idioms & Compounds'
      },
      {
        id: 'goz-31',
        word: 'gözüpeklik',
        morphemeChain: ['göz', '-ü', 'pek', '-lik'],
        suffixBreakdown: [
          { text: 'gözüpek', category: 'compound', meaningFr: 'intrépide' },
          { text: '-lik', category: 'abstract', meaningFr: 'intrépidité' }
        ],
        partOfSpeech: 'nom',
        translationFr: 'intrépidité / témérité',
        translationEn: 'intrepidity / fearlessness',
        cefrLevel: 'C2',
        categoryBranch: 'Idioms & Compounds'
      },
      {
        id: 'goz-32',
        word: 'gözyaşı',
        morphemeChain: ['göz', 'yaş', '-ı'],
        suffixBreakdown: [
          { text: 'göz', category: 'root', meaningFr: 'œil' },
          { text: 'yaş', category: 'root', meaningFr: 'larmes / humidité' },
          { text: '-ı', category: 'possessive', meaningFr: 'larme de' }
        ],
        partOfSpeech: 'nom',
        translationFr: 'larme',
        translationEn: 'teardrop',
        cefrLevel: 'A2',
        categoryBranch: 'Idioms & Compounds'
      },
      {
        id: 'goz-33',
        word: 'gözyaşları',
        morphemeChain: ['göz', 'yaş', '-lar', '-ı'],
        suffixBreakdown: [
          { text: 'gözyaşı', category: 'compound', meaningFr: 'larme' },
          { text: '-lar', category: 'plural', meaningFr: 'les' },
          { text: '-ı', category: 'possessive', meaningFr: 'larmes' }
        ],
        partOfSpeech: 'nom',
        translationFr: 'larmes (pluriel)',
        translationEn: 'tears',
        cefrLevel: 'B1',
        categoryBranch: 'Idioms & Compounds'
      },
      {
        id: 'goz-34',
        word: 'gözdağı',
        morphemeChain: ['göz', 'dağ', '-ı'],
        suffixBreakdown: [
          { text: 'göz', category: 'root', meaningFr: 'œil' },
          { text: 'dağ', category: 'root', meaningFr: 'brûlure / marque' },
          { text: '-ı', category: 'possessive', meaningFr: 'intimidation' }
        ],
        partOfSpeech: 'nom',
        translationFr: 'intimidation / menace',
        translationEn: 'threat / intimidation',
        cefrLevel: 'C1',
        categoryBranch: 'Idioms & Compounds'
      },
      {
        id: 'goz-35',
        word: 'gözdağı vermek',
        morphemeChain: ['gözdağı', 'ver-'],
        suffixBreakdown: [
          { text: 'gözdağı', category: 'noun', meaningFr: 'intimidation' },
          { text: 'vermek', category: 'verb', meaningFr: 'donner' }
        ],
        partOfSpeech: 'expression',
        translationFr: 'intimider / menacer',
        translationEn: 'to intimidate / threaten',
        cefrLevel: 'C1',
        categoryBranch: 'Idioms & Compounds'
      },
      {
        id: 'goz-36',
        word: 'gözüaçık',
        morphemeChain: ['göz', '-ü', 'açık'],
        suffixBreakdown: [
          { text: 'göz', category: 'root', meaningFr: 'œil' },
          { text: '-ü', category: 'possessive', meaningFr: 'ouvert' },
          { text: 'açık', category: 'adj', meaningFr: 'ouvert' }
        ],
        partOfSpeech: 'adjectif',
        translationFr: 'avisé / débrouillard / aux aguets',
        translationEn: 'shrewd / alert',
        cefrLevel: 'B2',
        categoryBranch: 'Idioms & Compounds'
      },
      {
        id: 'goz-37',
        word: 'gözüaçıklık',
        morphemeChain: ['gözüaçık', '-lik'],
        suffixBreakdown: [
          { text: 'gözüaçık', category: 'adj', meaningFr: 'avisé' },
          { text: '-lik', category: 'abstract', meaningFr: 'perspicacité' }
        ],
        partOfSpeech: 'nom',
        translationFr: 'perspicacité / débrouillardise',
        translationEn: 'shrewdness',
        cefrLevel: 'C2',
        categoryBranch: 'Idioms & Compounds'
      },
      {
        id: 'goz-38',
        word: 'gözüdoymaz',
        morphemeChain: ['göz', '-ü', 'doy-', '-maz'],
        suffixBreakdown: [
          { text: 'göz', category: 'root', meaningFr: 'œil' },
          { text: 'doymaz', category: 'verb+neg', meaningFr: 'qui ne se rassasie pas' }
        ],
        partOfSpeech: 'adjectif',
        translationFr: 'insatiable / avide',
        translationEn: 'insatiable / greedy',
        cefrLevel: 'C1',
        categoryBranch: 'Idioms & Compounds'
      },
      {
        id: 'goz-39',
        word: 'gözüdoymazlık',
        morphemeChain: ['gözüdoymaz', '-lik'],
        suffixBreakdown: [
          { text: 'gözüdoymaz', category: 'adj', meaningFr: 'insatiable' },
          { text: '-lik', category: 'abstract', meaningFr: 'insatiabilité' }
        ],
        partOfSpeech: 'nom',
        translationFr: 'insatiabilité / avidité',
        translationEn: 'insatiability / greed',
        cefrLevel: 'C2',
        categoryBranch: 'Idioms & Compounds'
      },
      {
        id: 'goz-40',
        word: 'gözübağlı',
        morphemeChain: ['göz', '-ü', 'bağ', '-lı'],
        suffixBreakdown: [
          { text: 'göz', category: 'root', meaningFr: 'œil' },
          { text: 'bağlı', category: 'adj', meaningFr: 'attaché' }
        ],
        partOfSpeech: 'adjectif',
        translationFr: 'les yeux bandés / crédule',
        translationEn: 'blindfolded / credulous',
        cefrLevel: 'B2',
        categoryBranch: 'Idioms & Compounds'
      },
      {
        id: 'goz-41',
        word: 'gözübağlılık',
        morphemeChain: ['gözübağlı', '-lik'],
        suffixBreakdown: [
          { text: 'gözübağlı', category: 'adj', meaningFr: 'crédule' },
          { text: '-lik', category: 'abstract', meaningFr: 'crédulité' }
        ],
        partOfSpeech: 'nom',
        translationFr: 'blindé par la foi / crédulité aveugle',
        translationEn: 'blind obedience',
        cefrLevel: 'C2',
        categoryBranch: 'Idioms & Compounds'
      },
      {
        id: 'goz-42',
        word: 'gözlükçüye',
        morphemeChain: ['göz', '-lük', '-çü', '-ye'],
        suffixBreakdown: [
          { text: 'gözlükçü', category: 'noun', meaningFr: 'opticien' },
          { text: '-ye', category: 'dative', meaningFr: 'chez / vers' }
        ],
        partOfSpeech: 'déclinaison',
        translationFr: "chez l'opticien (datif)",
        translationEn: 'to the optician',
        cefrLevel: 'A2',
        categoryBranch: 'Complex Agglutinations'
      },
      {
        id: 'goz-43',
        word: 'gözlükçüden',
        morphemeChain: ['göz', '-lük', '-çü', '-den'],
        suffixBreakdown: [
          { text: 'gözlükçü', category: 'noun', meaningFr: 'opticien' },
          { text: '-den', category: 'ablative', meaningFr: 'de chez' }
        ],
        partOfSpeech: 'déclinaison',
        translationFr: "de chez l'opticien (ablatif)",
        translationEn: 'from the optician',
        cefrLevel: 'A2',
        categoryBranch: 'Complex Agglutinations'
      },
      {
        id: 'goz-44',
        word: 'gözlemlerimizden',
        morphemeChain: ['göz', '-lem', '-ler', '-imiz', '-den'],
        suffixBreakdown: [
          { text: 'gözlem', category: 'noun', meaningFr: 'observation' },
          { text: '-ler', category: 'plural', meaningFr: 'les' },
          { text: '-imiz', category: 'possessive', meaningFr: 'nos' },
          { text: '-den', category: 'ablative', meaningFr: 'de / depuis' }
        ],
        partOfSpeech: 'déclinaison complex',
        translationFr: 'de nos observations',
        translationEn: 'from our observations',
        cefrLevel: 'B2',
        categoryBranch: 'Complex Agglutinations'
      },
      {
        id: 'goz-45',
        word: 'gözlemlenemeyenler',
        morphemeChain: ['göz', '-lem', '-le', '-n', '-e', '-me', '-yen', '-ler'],
        suffixBreakdown: [
          { text: 'gözlemle', category: 'verb', meaningFr: 'observer' },
          { text: '-n', category: 'passive', meaningFr: 'passif' },
          { text: '-e', category: 'ability', meaningFr: 'pouvoir' },
          { text: '-me', category: 'negation', meaningFr: 'ne pas' },
          { text: '-yen', category: 'participle', meaningFr: 'qui' },
          { text: '-ler', category: 'plural', meaningFr: 'ceux' }
        ],
        partOfSpeech: 'nom participe',
        translationFr: 'ceux qui ne peuvent pas être observés',
        translationEn: 'unobservable ones',
        cefrLevel: 'C1',
        categoryBranch: 'Complex Agglutinations'
      },
      {
        id: 'goz-46',
        word: 'gözlemleyemediklerimizden',
        morphemeChain: ['gözlemle-', '-y-e', '-me', '-dik', '-ler', '-imiz', '-den'],
        suffixBreakdown: [
          { text: 'gözlemle', category: 'verb', meaningFr: 'observer' },
          { text: '-e', category: 'impossibility', meaningFr: 'impossibilité' },
          { text: '-me', category: 'negation', meaningFr: 'ne pas' },
          { text: '-dik', category: 'participle', meaningFr: 'fait de' },
          { text: '-ler', category: 'plural', meaningFr: 'choses' },
          { text: '-imiz', category: 'possessive', meaningFr: 'nos' },
          { text: '-den', category: 'ablative', meaningFr: 'parmi' }
        ],
        partOfSpeech: 'hyper-agglutination',
        translationFr: "parmi les choses que nous n'avons pas pu observer",
        translationEn: 'from among those we could not observe',
        cefrLevel: 'C2',
        categoryBranch: 'Complex Agglutinations'
      },
      {
        id: 'goz-47',
        word: 'gözlemletilebileceklerindendir',
        morphemeChain: ['gözlemle-', '-t', '-il', '-ebil', '-ecek', '-ler', '-in', '-den', '-dir'],
        suffixBreakdown: [
          { text: 'gözlemle', category: 'verb', meaningFr: 'observer' },
          { text: '-t', category: 'causative', meaningFr: 'faire' },
          { text: '-il', category: 'passive', meaningFr: 'être fait' },
          { text: '-ebil', category: 'possibility', meaningFr: 'pouvoir' },
          { text: '-ecek', category: 'future', meaningFr: 'futur' },
          { text: '-ler', category: 'plural', meaningFr: 'ceux' },
          { text: '-in', category: 'genitive', meaningFr: 'de' },
          { text: '-den', category: 'ablative', meaningFr: 'parmi' },
          { text: '-dir', category: 'assertive', meaningFr: 'c\'est' }
        ],
        partOfSpeech: 'hyper-agglutination C2',
        translationFr: "c'est l'un de ceux qui pourront être faits observer",
        translationEn: 'it is one of those that can be made to be observed',
        cefrLevel: 'C2',
        categoryBranch: 'Complex Agglutinations'
      },
      {
        id: 'goz-48',
        word: 'göz bebeği',
        morphemeChain: ['göz', 'bebek', '-i'],
        suffixBreakdown: [
          { text: 'göz', category: 'root', meaningFr: 'œil' },
          { text: 'bebek', category: 'root', meaningFr: 'bébé / prunelle' },
          { text: '-i', category: 'possessive', meaningFr: 'prunelle de l\'œil' }
        ],
        partOfSpeech: 'nom composé',
        translationFr: 'prunelle de l\'œil / chouchou',
        translationEn: 'pupil of the eye / apple of my eye',
        cefrLevel: 'B1',
        categoryBranch: 'Idioms & Compounds'
      },
      {
        id: 'goz-49',
        word: 'göz kırpmak',
        morphemeChain: ['göz', 'kırp-'],
        suffixBreakdown: [
          { text: 'göz', category: 'root', meaningFr: 'œil' },
          { text: 'kırpmak', category: 'verb', meaningFr: 'cligner' }
        ],
        partOfSpeech: 'expression',
        translationFr: 'cligner des yeux / faire un clin d\'œil',
        translationEn: 'to wink / blink',
        cefrLevel: 'A2',
        categoryBranch: 'Idioms & Compounds'
      },
      {
        id: 'goz-50',
        word: 'gözü yükseklerde',
        morphemeChain: ['göz', '-ü', 'yüksek', '-ler', '-de'],
        suffixBreakdown: [
          { text: 'göz', category: 'root', meaningFr: 'œil' },
          { text: 'yükseklerde', category: 'locative', meaningFr: 'dans les hauteurs' }
        ],
        partOfSpeech: 'expression',
        translationFr: 'avoir des visées ambitieuses / viser haut',
        translationEn: 'aiming high / ambitious',
        cefrLevel: 'C1',
        categoryBranch: 'Idioms & Compounds'
      },
      {
        id: 'goz-51',
        word: 'göz değmek',
        morphemeChain: ['göz', 'değ-'],
        suffixBreakdown: [
          { text: 'göz', category: 'root', meaningFr: 'œil' },
          { text: 'değmek', category: 'verb', meaningFr: 'toucher' }
        ],
        partOfSpeech: 'expression culturelle',
        translationFr: 'recevoir le mauvais œil (nazar)',
        translationEn: 'to get the evil eye',
        cefrLevel: 'B1',
        categoryBranch: 'Idioms & Compounds'
      },
      {
        id: 'goz-52',
        word: 'gözden geçirmek',
        morphemeChain: ['göz', '-den', 'geçir-'],
        suffixBreakdown: [
          { text: 'gözden', category: 'ablative', meaningFr: 'par l\'œil' },
          { text: 'geçirmek', category: 'causative', meaningFr: 'faire passer' }
        ],
        partOfSpeech: 'expression',
        translationFr: 'passer en revue / réviser',
        translationEn: 'to review / revise',
        cefrLevel: 'B1',
        categoryBranch: 'Idioms & Compounds'
      }
    ]
  }
};

export function AgglutinationTreeVisualizer() {
  const [activeRootKey, setActiveRootKey] = useState<string>('göz');
  const [selectedBranch, setSelectedBranch] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedNode, setSelectedNode] = useState<DerivedWordNode | null>(null);

  const treeData = AGGLUTINATION_TREE_DATA[activeRootKey] || AGGLUTINATION_TREE_DATA['göz'];

  const filteredWords = treeData.derivedWords.filter(item => {
    const matchesBranch = selectedBranch === 'ALL' || item.categoryBranch === selectedBranch;
    const matchesQuery = searchQuery === '' || 
      item.word.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.translationFr.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.morphemeChain.join('').toLowerCase().includes(searchQuery.toLowerCase());
    return matchesBranch && matchesQuery;
  });

  const getBranchBadgeColor = (branch: string) => {
    switch (branch) {
      case 'Nouns & Derivatives':
        return 'bg-sky-950 border-sky-600 text-sky-300';
      case 'Verbs & Causatives':
        return 'bg-amber-950 border-amber-600 text-amber-300';
      case 'Adjectives & States':
        return 'bg-emerald-950 border-emerald-600 text-emerald-300';
      case 'Idioms & Compounds':
        return 'bg-rose-950 border-rose-600 text-rose-300';
      case 'Complex Agglutinations':
      default:
        return 'bg-purple-950 border-purple-600 text-purple-300';
    }
  };

  const getCefrColor = (level: string) => {
    switch (level) {
      case 'A1': return 'bg-teal-950 text-teal-300 border-teal-700';
      case 'A2': return 'bg-emerald-950 text-emerald-300 border-emerald-700';
      case 'B1': return 'bg-cyan-950 text-cyan-300 border-cyan-700';
      case 'B2': return 'bg-blue-950 text-blue-300 border-blue-700';
      case 'C1': return 'bg-purple-950 text-purple-300 border-purple-700';
      case 'C2': return 'bg-amber-950 text-amber-300 border-amber-700';
      default: return 'bg-stone-800 text-stone-300 border-stone-700';
    }
  };

  return (
    <div
      id="agglutination-tree-visualizer"
      data-testid="agglutination-tree-visualizer"
      className="w-full bg-stone-950/90 border border-amber-500/40 rounded-3xl p-6 space-y-6 shadow-2xl backdrop-blur-xl border-glow-iznik animate-fade-in"
    >
      {/* Header Banner */}
      <div className="flex flex-wrap items-center justify-between border-b border-rose-900/60 pb-4 gap-3">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="p-2 rounded-xl bg-amber-950/80 border border-amber-500/60 text-amber-300">
              <GitFork className="w-5 h-5" />
            </span>
            <span className="text-xs font-black uppercase tracking-widest text-amber-300 bg-rose-950 border border-rose-800 px-3 py-1 rounded-full">
              Automate Générateur Morphologique R1
            </span>
          </div>
          <h3 className="text-xl font-black text-amber-100 font-heading">
            Arbre Morphologique de Dérivation Agglutinée ({treeData.derivedWords.length}+ Mots Dérivés)
          </h3>
          <p className="text-xs text-stone-300">
            Une seule racine turque débloque plus de 50 mots dérivés complexes et expressions agglutinées.
          </p>
        </div>

        {/* Root Selector Badges */}
        <div className="flex items-center space-x-2 bg-stone-900 p-1.5 rounded-2xl border border-stone-800">
          {Object.keys(AGGLUTINATION_TREE_DATA).map(rootKey => (
            <button
              key={rootKey}
              onClick={() => {
                setActiveRootKey(rootKey);
                setSelectedNode(null);
              }}
              className={`px-3 py-1.5 text-xs font-mono font-bold rounded-xl transition-all cursor-pointer ${
                activeRootKey === rootKey
                  ? 'bg-amber-400 text-stone-950 font-black shadow-md scale-105'
                  : 'bg-stone-950 text-stone-400 hover:text-stone-200 border border-stone-800'
              }`}
            >
              🌱 {rootKey}
            </button>
          ))}
        </div>
      </div>

      {/* Root Summary Metric Banner */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 p-4 bg-stone-900/80 border border-amber-500/30 rounded-2xl text-xs font-mono">
        <div className="space-y-0.5">
          <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">Racine Source</span>
          <span className="text-lg font-black text-amber-300">"{treeData.root}"</span>
        </div>
        <div className="space-y-0.5">
          <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">Sens de Base</span>
          <span className="text-sm font-bold text-stone-200">{treeData.rootMeaningFr}</span>
        </div>
        <div className="space-y-0.5">
          <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">Mots Débloqués</span>
          <span className="text-lg font-black text-emerald-400">{treeData.derivedWords.length} Mots</span>
        </div>
        <div className="space-y-0.5">
          <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">Étendue CEFR</span>
          <span className="text-sm font-bold text-sky-400">Niveaux A1 ➔ C2</span>
        </div>
      </div>

      {/* Controls: Branch Filter & Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Branch Filter Buttons */}
        <div className="flex flex-wrap gap-1.5 w-full sm:w-auto">
          {['ALL', 'Nouns & Derivatives', 'Verbs & Causatives', 'Adjectives & States', 'Idioms & Compounds', 'Complex Agglutinations'].map(branch => (
            <button
              key={branch}
              onClick={() => setSelectedBranch(branch)}
              className={`px-2.5 py-1 text-[11px] font-bold rounded-xl transition-all cursor-pointer ${
                selectedBranch === branch
                  ? 'bg-rose-900 border border-amber-400 text-amber-200 shadow-md font-extrabold'
                  : 'bg-stone-900 text-stone-400 hover:text-stone-200 border border-stone-800'
              }`}
            >
              {branch === 'ALL' ? 'Tous' : branch}
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-stone-500 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filtrer suffixe ou mot..."
            className="w-full bg-stone-900 border border-stone-800 focus:border-amber-400 rounded-xl pl-9 pr-3 py-1.5 text-xs text-stone-200 focus:outline-none"
          />
        </div>
      </div>

      {/* Main Grid & Inspector View */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left 2 Cols: Derived Words Tree Chips Grid */}
        <div className="lg:col-span-2 space-y-3 max-h-[500px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-stone-800">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {filteredWords.map((node) => {
              const isSelected = selectedNode?.id === node.id;
              return (
                <div
                  key={node.id}
                  onClick={() => setSelectedNode(node)}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-2 ${
                    isSelected
                      ? 'bg-amber-950/70 border-amber-400 shadow-xl shadow-amber-500/20 scale-[1.01]'
                      : 'bg-stone-900/80 hover:bg-stone-900 border-stone-800 hover:border-amber-500/40'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="space-y-0.5">
                      <div className="flex items-center space-x-2">
                        <span className="text-base font-black text-amber-200 font-mono tracking-wide">{node.word}</span>
                        <span className={`text-[9px] px-1.5 py-0.2 rounded font-extrabold border ${getCefrColor(node.cefrLevel)}`}>
                          {node.cefrLevel}
                        </span>
                      </div>
                      <p className="text-xs text-stone-300 font-medium italic">{node.translationFr}</p>
                    </div>
                    <AudioButton text={node.word} size="sm" />
                  </div>

                  {/* Morpheme Suffix Path Chips */}
                  <div className="flex flex-wrap gap-1 items-center text-[10px] font-mono pt-1">
                    {node.suffixBreakdown.map((s, idx) => (
                      <span
                        key={idx}
                        className={`px-1.5 py-0.5 rounded font-bold ${
                          s.category === 'root'
                            ? 'bg-rose-950 border border-rose-800 text-rose-200'
                            : 'bg-amber-950 border border-amber-800 text-amber-300'
                        }`}
                      >
                        {s.text}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Col: Interactive Inspector Panel */}
        <div className="lg:col-span-1 bg-stone-900 border border-amber-500/40 rounded-2xl p-5 space-y-4 shadow-xl flex flex-col justify-between">
          {selectedNode ? (
            <div className="space-y-4 animate-fade-in">
              <div className="border-b border-rose-900/60 pb-3 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-400">
                    Inspecteur Morphologique
                  </span>
                  <h4 className="text-xl font-black text-amber-200 font-heading">{selectedNode.word}</h4>
                </div>
                <AudioButton text={selectedNode.word} size="md" />
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between items-center bg-stone-950 p-2.5 rounded-xl border border-stone-800">
                  <span className="text-stone-400 font-bold">Traduction FR:</span>
                  <span className="font-extrabold text-amber-300 text-sm">{selectedNode.translationFr}</span>
                </div>
                <div className="flex justify-between items-center bg-stone-950 p-2.5 rounded-xl border border-stone-800">
                  <span className="text-stone-400 font-bold">Traduction EN:</span>
                  <span className="font-semibold text-stone-200 italic">{selectedNode.translationEn}</span>
                </div>
                <div className="flex justify-between items-center bg-stone-950 p-2.5 rounded-xl border border-stone-800">
                  <span className="text-stone-400 font-bold">Nature Grammaticale:</span>
                  <span className="font-mono text-cyan-300 font-bold uppercase">{selectedNode.partOfSpeech}</span>
                </div>
                <div className="flex justify-between items-center bg-stone-950 p-2.5 rounded-xl border border-stone-800">
                  <span className="text-stone-400 font-bold">Branche Morphologique:</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded font-extrabold border ${getBranchBadgeColor(selectedNode.categoryBranch)}`}>
                    {selectedNode.categoryBranch}
                  </span>
                </div>
              </div>

              {/* Detailed Suffix Sequence Breakdown */}
              <div className="space-y-2 pt-1">
                <span className="text-[11px] font-bold text-amber-300 block uppercase tracking-wider">
                  Séquence des Morphèmes Dérivatifs :
                </span>
                <div className="space-y-1.5 font-mono text-xs">
                  {selectedNode.suffixBreakdown.map((s, idx) => (
                    <div key={idx} className="bg-stone-950 p-2 rounded-xl border border-stone-800 flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="text-amber-400 font-bold">#{idx + 1}</span>
                        <span className="font-extrabold text-amber-200">{s.text}</span>
                      </div>
                      <span className="text-[11px] text-stone-400 italic font-sans">{s.meaningFr}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 space-y-3">
              <Sparkles className="w-8 h-8 text-amber-400 mx-auto animate-pulse" />
              <p className="text-xs text-stone-400 font-medium">
                Cliquez sur n'importe quel mot de l'arbre ci-contre pour inspecter sa décomposition morphologique complète !
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
