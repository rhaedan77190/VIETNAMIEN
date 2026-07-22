/**
 * Immersion Reader Data Structures & Morphological Token Breakdown Engine (TURC Draft v4)
 * Provides comprehensive immersion texts (articles, stories, dialogues) across A2-C2 levels
 * with full sentence French translations and token-level morphological breakdown chips.
 */

import { CEFRLevel, MorphologicalToken } from '../../types/curriculum';

export type ImmersionLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
export type ImmersionType = 'article' | 'story' | 'dialogue';

export type MorphTag =
  | 'root'
  | 'case'
  | 'possessive'
  | 'plural'
  | 'tense'
  | 'person'
  | 'negation'
  | 'passive'
  | 'causative'
  | 'modal'
  | 'derivation'
  | 'suffix'
  | 'question';

export interface MorphChip {
  text: string;
  tag: MorphTag | string;
  meaning?: string;
}

export interface ImmersionToken {
  token: string;
  frenchTranslation?: string;
  chips?: MorphChip[];
  gloss?: string;
  role?: string;
}

export interface ImmersionSentence {
  id: string;
  turkish: string;
  french: string;
  english?: string;
  speaker?: string;
  tokens: ImmersionToken[];
}

export interface ImmersionParagraph {
  id: string;
  sentences: ImmersionSentence[];
}

export interface ImmersionArticle {
  id: string;
  title: string;
  titleFr: string;
  cefrLevel: CEFRLevel;
  topic: string;
  summaryFr: string;
  paragraphs: ImmersionParagraph[];
}

export interface ImmersionText {
  id: string;
  title: string;
  titleFr?: string;
  level: ImmersionLevel;
  cefrLevel?: CEFRLevel;
  type: ImmersionType;
  description: string;
  topic?: string;
  sentences: ImmersionSentence[];
}

// RICH IMMERSION TEXTS DATASET ACROSS A2-C2 AND ARTICLE/STORY/DIALOGUE
export const IMMERSION_TEXTS: ImmersionText[] = [
  // -------------------------------------------------------------
  // LEVEL A2
  // -------------------------------------------------------------
  {
    id: 'immersion-a2-dialogue-1',
    title: 'Kahvehanede Sohbet',
    level: 'A2',
    cefrLevel: 'A2',
    type: 'dialogue',
    description: 'Deux amis se rencontrent dans un café traditionnel à Istanbul et commandent du thé.',
    topic: 'Vie quotidienne',
    sentences: [
      {
        id: 's-a2-d1-1',
        speaker: 'Ahmet',
        turkish: 'Merhaba Elif, nasılsın bugün?',
        french: 'Bonjour Elif, comment vas-tu aujourd\'hui ?',
        english: 'Hello Elif, how are you today?',
        tokens: [
          {
            token: 'Merhaba',
            frenchTranslation: 'Bonjour',
            chips: [{ text: 'merhaba', tag: 'root', meaning: 'bonjour' }]
          },
          {
            token: 'Elif,',
            frenchTranslation: 'Elif,',
            chips: [{ text: 'Elif', tag: 'root', meaning: 'prénom Elif' }]
          },
          {
            token: 'nasılsın',
            frenchTranslation: 'comment vas-tu',
            chips: [
              { text: 'nasıl', tag: 'root', meaning: 'comment' },
              { text: 'sın', tag: 'person', meaning: 'tu (2e pers. sing.)' }
            ]
          },
          {
            token: 'bugün?',
            frenchTranslation: 'aujourd\'hui ?',
            chips: [{ text: 'bugün', tag: 'root', meaning: 'aujourd\'hui' }]
          }
        ]
      },
      {
        id: 's-a2-d1-2',
        speaker: 'Elif',
        turkish: 'İyiyim Ahmet, teşekkür ederim. Sen ne içmek istiyorsun?',
        french: 'Je vais bien Ahmet, merci. Que veux-tu boire ?',
        english: 'I am fine Ahmet, thank you. What do you want to drink?',
        tokens: [
          {
            token: 'İyiyim',
            frenchTranslation: 'Je vais bien',
            chips: [
              { text: 'iyi', tag: 'root', meaning: 'bien' },
              { text: 'yim', tag: 'person', meaning: 'je suis' }
            ]
          },
          {
            token: 'Ahmet,',
            frenchTranslation: 'Ahmet,',
            chips: [{ text: 'Ahmet', tag: 'root', meaning: 'prénom Ahmet' }]
          },
          {
            token: 'teşekkür',
            frenchTranslation: 'remerciement',
            chips: [{ text: 'teşekkür', tag: 'root', meaning: 'remerciement' }]
          },
          {
            token: 'ederim.',
            frenchTranslation: 'je fais / merci',
            chips: [
              { text: 'et', tag: 'root', meaning: 'faire' },
              { text: 'er', tag: 'tense', meaning: 'présent simple (aoriste)' },
              { text: 'im', tag: 'person', meaning: 'je' }
            ]
          },
          {
            token: 'Sen',
            frenchTranslation: 'Toi',
            chips: [{ text: 'sen', tag: 'root', meaning: 'toi / tu' }]
          },
          {
            token: 'ne',
            frenchTranslation: 'quoi',
            chips: [{ text: 'ne', tag: 'root', meaning: 'quoi' }]
          },
          {
            token: 'içmek',
            frenchTranslation: 'boire',
            chips: [
              { text: 'iç', tag: 'root', meaning: 'boire' },
              { text: 'mek', tag: 'suffix', meaning: 'infinitif' }
            ]
          },
          {
            token: 'istiyorsun?',
            frenchTranslation: 'veux-tu ?',
            chips: [
              { text: 'iste', tag: 'root', meaning: 'vouloir' },
              { text: 'yor', tag: 'tense', meaning: 'présent continu' },
              { text: 'sun', tag: 'person', meaning: 'tu' }
            ]
          }
        ]
      },
      {
        id: 's-a2-d1-3',
        speaker: 'Ahmet',
        turkish: 'Ben demli bir Türk çayı istiyorum.',
        french: 'Je veux un thé turc bien infusé.',
        english: 'I want a well-steeped Turkish tea.',
        tokens: [
          {
            token: 'Ben',
            frenchTranslation: 'Moi / Je',
            chips: [{ text: 'ben', tag: 'root', meaning: 'je' }]
          },
          {
            token: 'demli',
            frenchTranslation: 'infusé / fort',
            chips: [
              { text: 'dem', tag: 'root', meaning: 'infusion' },
              { text: 'li', tag: 'derivation', meaning: 'avec / doté de' }
            ]
          },
          {
            token: 'bir',
            frenchTranslation: 'un',
            chips: [{ text: 'bir', tag: 'root', meaning: 'un' }]
          },
          {
            token: 'Türk',
            frenchTranslation: 'Turc',
            chips: [{ text: 'Türk', tag: 'root', meaning: 'Turc' }]
          },
          {
            token: 'çayı',
            frenchTranslation: 'thé (accusatif/complément)',
            chips: [
              { text: 'çay', tag: 'root', meaning: 'thé' },
              { text: 'ı', tag: 'case', meaning: 'accusatif' }
            ]
          },
          {
            token: 'istiyorum.',
            frenchTranslation: 'je veux.',
            chips: [
              { text: 'iste', tag: 'root', meaning: 'vouloir' },
              { text: 'yor', tag: 'tense', meaning: 'présent' },
              { text: 'um', tag: 'person', meaning: 'je' }
            ]
          }
        ]
      }
    ]
  },

  {
    id: 'immersion-a2-story-1',
    title: 'Köye Yolculuk',
    level: 'A2',
    cefrLevel: 'A2',
    type: 'story',
    description: 'Une petite histoire sur un voyage en bus vers un village enneigé ou verdoyant au printemps.',
    topic: 'Voyage',
    sentences: [
      {
        id: 's-a2-s1-1',
        turkish: 'Güneşli bir bahar sabahı otobüse bindik.',
        french: 'Un matin de printemps ensoleillé, nous sommes montés dans l\'autobus.',
        tokens: [
          {
            token: 'Güneşli',
            frenchTranslation: 'Ensoleillé',
            chips: [
              { text: 'güneş', tag: 'root', meaning: 'soleil' },
              { text: 'li', tag: 'derivation', meaning: 'doté de' }
            ]
          },
          {
            token: 'bir',
            frenchTranslation: 'un',
            chips: [{ text: 'bir', tag: 'root', meaning: 'un' }]
          },
          {
            token: 'bahar',
            frenchTranslation: 'printemps',
            chips: [{ text: 'bahar', tag: 'root', meaning: 'printemps' }]
          },
          {
            token: 'sabahı',
            frenchTranslation: 'matin (de)',
            chips: [
              { text: 'sabah', tag: 'root', meaning: 'matin' },
              { text: 'ı', tag: 'possessive', meaning: 'suffixe composé' }
            ]
          },
          {
            token: 'otobüse',
            frenchTranslation: 'dans le bus',
            chips: [
              { text: 'otobüs', tag: 'root', meaning: 'autobus' },
              { text: 'e', tag: 'case', meaning: 'datif (vers)' }
            ]
          },
          {
            token: 'bindik.',
            frenchTranslation: 'nous sommes montés.',
            chips: [
              { text: 'bin', tag: 'root', meaning: 'monter' },
              { text: 'di', tag: 'tense', meaning: 'passé défini' },
              { text: 'k', tag: 'person', meaning: 'nous' }
            ]
          }
        ]
      }
    ]
  },

  {
    id: 'immersion-a2-article-1',
    title: 'İstanbul\'da Günlük Yaşam',
    level: 'A2',
    cefrLevel: 'A2',
    type: 'article',
    description: 'Un article descriptif illustrant la vie quotidienne, la traversée du Bosphore et l\'ambiance des quartiers d\'Istanbul.',
    topic: 'Culture & Tourisme',
    sentences: [
      {
        id: 's-a2-a1-1',
        turkish: 'İstanbul, tarihi ve kültürel zenginliğiyle ünlü büyük bir şehirdir.',
        french: 'Istanbul est une grande ville célèbre pour sa richesse historique et culturelle.',
        tokens: [
          { token: 'İstanbul,', frenchTranslation: 'Istanbul,', chips: [{ text: 'İstanbul', tag: 'root', meaning: 'ville d\'Istanbul' }] },
          { token: 'tarihi', frenchTranslation: 'historique', chips: [{ text: 'tarih', tag: 'root', meaning: 'histoire' }, { text: 'i', tag: 'derivation', meaning: 'adjectival' }] },
          { token: 've', frenchTranslation: 'et', chips: [{ text: 've', tag: 'root', meaning: 'et' }] },
          { token: 'kültürel', frenchTranslation: 'culturelle', chips: [{ text: 'kültürel', tag: 'root', meaning: 'culturel' }] },
          { token: 'zenginliğiyle', frenchTranslation: 'avec sa richesse', chips: [{ text: 'zengin', tag: 'root', meaning: 'riche' }, { text: 'lik', tag: 'derivation', meaning: 'nominalisation' }, { text: 'i', tag: 'possessive', meaning: 'sa' }, { text: 'yle', tag: 'case', meaning: 'instrumental (avec)' }] },
          { token: 'ünlü', frenchTranslation: 'célèbre', chips: [{ text: 'ünlü', tag: 'root', meaning: 'célèbre' }] },
          { token: 'bir', frenchTranslation: 'une', chips: [{ text: 'bir', tag: 'root', meaning: 'une' }] },
          { token: 'şehirdir.', frenchTranslation: 'est une ville.', chips: [{ text: 'şehir', tag: 'root', meaning: 'ville' }, { text: 'dir', tag: 'modal', meaning: 'copule assertive (est)' }] }
        ]
      },
      {
        id: 's-a2-a1-2',
        turkish: 'Her sabah binlerce insan Boğaz vapurlarına binerek Asya\'dan Avrupa\'ya seyahat eder.',
        french: 'Chaque matin, des milliers de personnes prennent les ferries du Bosphore pour voyager d\'Asie en Europe.',
        tokens: [
          { token: 'Her', frenchTranslation: 'Chaque', chips: [{ text: 'her', tag: 'root', meaning: 'chaque' }] },
          { token: 'sabah', frenchTranslation: 'matin', chips: [{ text: 'sabah', tag: 'root', meaning: 'matin' }] },
          { token: 'binlerce', frenchTranslation: 'des milliers de', chips: [{ text: 'bin', tag: 'root', meaning: 'mille' }, { text: 'lerce', tag: 'derivation', meaning: 'des milliers' }] },
          { token: 'insan', frenchTranslation: 'personnes', chips: [{ text: 'insan', tag: 'root', meaning: 'humain/personne' }] },
          { token: 'Boğaz', frenchTranslation: 'du Bosphore', chips: [{ text: 'Boğaz', tag: 'root', meaning: 'Bosphore' }] },
          { token: 'vapurlarına', frenchTranslation: 'à leurs ferries', chips: [{ text: 'vapur', tag: 'root', meaning: 'ferry/bateau' }, { text: 'ları', tag: 'possessive', meaning: 'leurs' }, { text: 'na', tag: 'case', meaning: 'datif (à/vers)' }] },
          { token: 'binerek', frenchTranslation: 'en montant', chips: [{ text: 'bin', tag: 'root', meaning: 'monter' }, { text: 'erek', tag: 'derivation', meaning: 'gérondif (en faisant)' }] },
          { token: 'Asya\'dan', frenchTranslation: 'depuis l\'Asie', chips: [{ text: 'Asya', tag: 'root', meaning: 'Asie' }, { text: 'dan', tag: 'case', meaning: 'ablatif (de/depuis)' }] },
          { token: 'Avrupa\'ya', frenchTranslation: 'vers l\'Europe', chips: [{ text: 'Avrupa', tag: 'root', meaning: 'Europe' }, { text: 'ya', tag: 'case', meaning: 'datif (vers)' }] },
          { token: 'seyahat eder.', frenchTranslation: 'voyagent.', chips: [{ text: 'seyahat', tag: 'root', meaning: 'voyage' }, { text: 'eder', tag: 'root', meaning: 'fait' }] }
        ]
      },
      {
        id: 's-a2-a1-3',
        turkish: 'Tarihi Yarımada\'da yer alan Ayasofya ve Sultanahmet Camii ziyaretçileri büyülemektedir.',
        french: 'Sainte-Sophie et la Mosquée Bleue situées sur la Péninsule Historique émerveillent les visiteurs.',
        tokens: [
          { token: 'Tarihi', frenchTranslation: 'Historique', chips: [{ text: 'tarih', tag: 'root', meaning: 'histoire' }, { text: 'i', tag: 'derivation', meaning: 'adjectival' }] },
          { token: 'Yarımada\'da', frenchTranslation: 'sur la Péninsule', chips: [{ text: 'yarımada', tag: 'root', meaning: 'péninsule' }, { text: 'da', tag: 'case', meaning: 'locatif (sur)' }] },
          { token: 'yer alan', frenchTranslation: 'située', chips: [{ text: 'yer', tag: 'root', meaning: 'lieu' }, { text: 'alan', tag: 'root', meaning: 'prenant' }] },
          { token: 'Ayasofya', frenchTranslation: 'Sainte-Sophie', chips: [{ text: 'Ayasofya', tag: 'root', meaning: 'Sainte-Sophie' }] },
          { token: 've', frenchTranslation: 'et', chips: [{ text: 've', tag: 'root', meaning: 'et' }] },
          { token: 'Sultanahmet', frenchTranslation: 'Sultanahmet', chips: [{ text: 'Sultanahmet', tag: 'root', meaning: 'Mosquée Bleue' }] },
          { token: 'Camii', frenchTranslation: 'sa Mosquée', chips: [{ text: 'cami', tag: 'root', meaning: 'mosquée' }, { text: 'i', tag: 'possessive', meaning: 'sa' }] },
          { token: 'ziyaretçileri', frenchTranslation: 'les visiteurs', chips: [{ text: 'ziyaretçi', tag: 'root', meaning: 'visiteur' }, { text: 'leri', tag: 'case', meaning: 'accusatif pluriel' }] },
          { token: 'büyülemektedir.', frenchTranslation: 'émerveillent.', chips: [{ text: 'büyüle', tag: 'root', meaning: 'fasciner/émerveiller' }, { text: 'mektedir', tag: 'derivation', meaning: 'présent formel' }] }
        ]
      },
      {
        id: 's-a2-a1-4',
        turkish: 'Kapalıçarşı\'da geleneksel Türk çayı içmek ve baharat kokularını hissetmek unutulmaz bir deneyimdir.',
        french: 'Boire du thé turc traditionnel au Grand Bazar et sentir le parfum des épices est une expérience inoubliable.',
        tokens: [
          { token: 'Kapalıçarşı\'da', frenchTranslation: 'au Grand Bazar', chips: [{ text: 'Kapalıçarşı', tag: 'root', meaning: 'Grand Bazar' }, { text: 'da', tag: 'case', meaning: 'locatif (dans/à)' }] },
          { token: 'geleneksel', frenchTranslation: 'traditionnel', chips: [{ text: 'gelenek', tag: 'root', meaning: 'tradition' }, { text: 'sel', tag: 'derivation', meaning: 'relatif à' }] },
          { token: 'Türk', frenchTranslation: 'turc', chips: [{ text: 'Türk', tag: 'root', meaning: 'turc' }] },
          { token: 'çayı', frenchTranslation: 'thé', chips: [{ text: 'çay', tag: 'root', meaning: 'thé' }, { text: 'ı', tag: 'possessive', meaning: 'accusatif/spécifique' }] },
          { token: 'içmek', frenchTranslation: 'boire', chips: [{ text: 'iç', tag: 'root', meaning: 'boire' }, { text: 'mek', tag: 'infinitive', meaning: 'infinitif' }] },
          { token: 've', frenchTranslation: 'et', chips: [{ text: 've', tag: 'root', meaning: 'et' }] },
          { token: 'baharat', frenchTranslation: 'épices', chips: [{ text: 'baharat', tag: 'root', meaning: 'épice' }] },
          { token: 'kokularını', frenchTranslation: 'ses odeurs', chips: [{ text: 'koku', tag: 'root', meaning: 'odeur' }, { text: 'ları', tag: 'possessive', meaning: 'ses/leurs' }, { text: 'nı', tag: 'case', meaning: 'accusatif' }] },
          { token: 'hissetmek', frenchTranslation: 'sentir/ressentir', chips: [{ text: 'hisset', tag: 'root', meaning: 'sentir' }, { text: 'mek', tag: 'infinitive', meaning: 'infinitif' }] },
          { token: 'unutulmaz', frenchTranslation: 'inoubliable', chips: [{ text: 'unut', tag: 'root', meaning: 'oublier' }, { text: 'ul', tag: 'derivation', meaning: 'passif' }, { text: 'maz', tag: 'modal', meaning: 'impossible (inoubliable)' }] },
          { token: 'bir', frenchTranslation: 'une', chips: [{ text: 'bir', tag: 'root', meaning: 'une' }] },
          { token: 'deneyimdir.', frenchTranslation: 'est une expérience.', chips: [{ text: 'deneyim', tag: 'root', meaning: 'expérience' }, { text: 'dir', tag: 'modal', meaning: 'est' }] }
        ]
      },
      {
        id: 's-a2-a1-5',
        turkish: 'Mahalle kültürünün hâlâ yaşadığı Kadıköy sokaklarında sıcak ve samimi sohbetler edilir.',
        french: 'Dans les rues de Kadıköy où la culture de quartier vit toujours, des conversations chaleureuses et sincères s\'engagent.',
        tokens: [
          { token: 'Mahalle', frenchTranslation: 'de Quartier', chips: [{ text: 'mahalle', tag: 'root', meaning: 'quartier' }] },
          { token: 'kültürünün', frenchTranslation: 'de sa culture', chips: [{ text: 'kültür', tag: 'root', meaning: 'culture' }, { text: 'ünün', tag: 'possessive', meaning: 'génitif' }] },
          { token: 'hâlâ', frenchTranslation: 'toujours', chips: [{ text: 'hâlâ', tag: 'root', meaning: 'encore/toujours' }] },
          { token: 'yaşadığı', frenchTranslation: 'où elle vit', chips: [{ text: 'yaşa', tag: 'root', meaning: 'vivre' }, { text: 'dığı', tag: 'derivation', meaning: 'proposition relative' }] },
          { token: 'Kadıköy', frenchTranslation: 'Kadıköy', chips: [{ text: 'Kadıköy', tag: 'root', meaning: 'quartier Kadıköy' }] },
          { token: 'sokaklarında', frenchTranslation: 'dans ses rues', chips: [{ text: 'sokak', tag: 'root', meaning: 'rue' }, { text: 'ları', tag: 'possessive', meaning: 'ses' }, { text: 'nda', tag: 'case', meaning: 'locatif (dans)' }] },
          { token: 'sıcak', frenchTranslation: 'chaleureuses', chips: [{ text: 'sıcak', tag: 'root', meaning: 'chaud/chaleureux' }] },
          { token: 've', frenchTranslation: 'et', chips: [{ text: 've', tag: 'root', meaning: 'et' }] },
          { token: 'samimi', frenchTranslation: 'sincères', chips: [{ text: 'samimi', tag: 'root', meaning: 'sincère' }] },
          { token: 'sohbetler', frenchTranslation: 'discussions', chips: [{ text: 'sohbet', tag: 'root', meaning: 'discussion' }, { text: 'ler', tag: 'plural', meaning: 'pluriel' }] },
          { token: 'edilir.', frenchTranslation: 'sont faites.', chips: [{ text: 'et', tag: 'root', meaning: 'faire' }, { text: 'ilir', tag: 'derivation', meaning: 'passif présent' }] }
        ]
      },
      {
        id: 's-a2-a1-6',
        turkish: 'Akşamları Boğaz kenarında taze balık yemek ve gün batımını izlemek kent yaşamının ayrılmaz parçasıdır.',
        french: 'Le soir, manger du poisson frais au bord du Bosphore et regarder le coucher du soleil fait partie intégrante de la vie urbaine.',
        tokens: [
          { token: 'Akşamları', frenchTranslation: 'Les soirs', chips: [{ text: 'akşam', tag: 'root', meaning: 'soir' }, { text: 'ları', tag: 'plural', meaning: 'habitude du soir' }] },
          { token: 'Boğaz', frenchTranslation: 'du Bosphore', chips: [{ text: 'Boğaz', tag: 'root', meaning: 'Bosphore' }] },
          { token: 'kenarında', frenchTranslation: 'au bord de', chips: [{ text: 'kenar', tag: 'root', meaning: 'bord' }, { text: 'ında', tag: 'case', meaning: 'locatif (au bord de)' }] },
          { token: 'taze', frenchTranslation: 'frais', chips: [{ text: 'taze', tag: 'root', meaning: 'frais' }] },
          { token: 'balık', frenchTranslation: 'poisson', chips: [{ text: 'balık', tag: 'root', meaning: 'poisson' }] },
          { token: 'yemek', frenchTranslation: 'manger', chips: [{ text: 'ye', tag: 'root', meaning: 'manger' }, { text: 'mek', tag: 'infinitive', meaning: 'infinitif' }] },
          { token: 've', frenchTranslation: 'et', chips: [{ text: 've', tag: 'root', meaning: 'et' }] },
          { token: 'gün batımını', frenchTranslation: 'le coucher du soleil', chips: [{ text: 'gün batımı', tag: 'root', meaning: 'coucher du soleil' }, { text: 'nı', tag: 'case', meaning: 'accusatif' }] },
          { token: 'izlemek', frenchTranslation: 'regarder/observer', chips: [{ text: 'izle', tag: 'root', meaning: 'regarder' }, { text: 'mek', tag: 'infinitive', meaning: 'infinitif' }] },
          { token: 'kent', frenchTranslation: 'ville', chips: [{ text: 'kent', tag: 'root', meaning: 'ville/cité' }] },
          { token: 'yaşamının', frenchTranslation: 'de sa vie', chips: [{ text: 'yaşam', tag: 'root', meaning: 'vie' }, { text: 'ının', tag: 'possessive', meaning: 'génitif' }] },
          { token: 'ayrılmaz', frenchTranslation: 'indissociable', chips: [{ text: 'ayrıl', tag: 'root', meaning: 'séparer' }, { text: 'maz', tag: 'derivation', meaning: 'inseparable' }] },
          { token: 'parçasıdır.', frenchTranslation: 'est une partie.', chips: [{ text: 'parça', tag: 'root', meaning: 'partie' }, { text: 'sı', tag: 'possessive', meaning: 'sa' }, { text: 'dır', tag: 'modal', meaning: 'est' }] }
        ]
      }
    ]
  },

  // -------------------------------------------------------------
  // LEVEL B1
  // -------------------------------------------------------------
  {
    id: 'immersion-b1-dialogue-1',
    title: 'Kiralık Daire Arama',
    level: 'B1',
    cefrLevel: 'B1',
    type: 'dialogue',
    description: 'Une conversation chez l\'agent immobilier pour louer un appartement dans le centre-ville.',
    topic: 'Logement & Services',
    sentences: [
      {
        id: 's-b1-d1-1',
        speaker: 'Müşteri',
        turkish: 'Şehir merkezine yakın, iki odalı bir daire arıyorum.',
        french: 'Je cherche un appartement de deux pièces proche du centre-ville.',
        tokens: [
          {
            token: 'Şehir',
            frenchTranslation: 'Ville',
            chips: [{ text: 'şehir', tag: 'root', meaning: 'ville' }]
          },
          {
            token: 'merkezine',
            frenchTranslation: 'à son centre',
            chips: [
              { text: 'merkez', tag: 'root', meaning: 'centre' },
              { text: 'i', tag: 'possessive', meaning: 'son' },
              { text: 'ne', tag: 'case', meaning: 'datif (à/vers)' }
            ]
          },
          {
            token: 'yakın,',
            frenchTranslation: 'proche,',
            chips: [{ text: 'yakın', tag: 'root', meaning: 'proche' }]
          },
          {
            token: 'iki',
            frenchTranslation: 'deux',
            chips: [{ text: 'iki', tag: 'root', meaning: 'deux' }]
          },
          {
            token: 'odalı',
            frenchTranslation: 'avec pièces',
            chips: [
              { text: 'oda', tag: 'root', meaning: 'chambre/pièce' },
              { text: 'lı', tag: 'derivation', meaning: 'avec' }
            ]
          },
          {
            token: 'bir',
            frenchTranslation: 'un',
            chips: [{ text: 'bir', tag: 'root', meaning: 'un' }]
          },
          {
            token: 'daire',
            frenchTranslation: 'appartement',
            chips: [{ text: 'daire', tag: 'root', meaning: 'appartement' }]
          },
          {
            token: 'arıyorum.',
            frenchTranslation: 'je cherche.',
            chips: [
              { text: 'ara', tag: 'root', meaning: 'chercher' },
              { text: 'yor', tag: 'tense', meaning: 'présent' },
              { text: 'um', tag: 'person', meaning: 'je' }
            ]
          }
        ]
      }
    ]
  },

  {
    id: 'immersion-b1-story-1',
    title: 'Kayıp Çanta',
    level: 'B1',
    cefrLevel: 'B1',
    type: 'story',
    description: 'Une histoire captivante sur la découverte d\'un vieux sac mystérieux dans un grenier.',
    topic: 'Mystère & Souvenirs',
    sentences: [
      {
        id: 's-b1-s1-1',
        turkish: 'Eski evin tavan arasında tozlu bir çanta buldum.',
        french: 'J\'ai trouvé un sac poussiéreux dans le grenier de la vieille maison.',
        tokens: [
          {
            token: 'Eski',
            frenchTranslation: 'Vieille',
            chips: [{ text: 'eski', tag: 'root', meaning: 'vieux' }]
          },
          {
            token: 'evin',
            frenchTranslation: 'de la maison',
            chips: [
              { text: 'ev', tag: 'root', meaning: 'maison' },
              { text: 'in', tag: 'case', meaning: 'génitif' }
            ]
          },
          {
            token: 'tavan',
            frenchTranslation: 'plafond / grenier',
            chips: [{ text: 'tavan', tag: 'root', meaning: 'plafond' }]
          },
          {
            token: 'arasında',
            frenchTranslation: 'dans l\'espace de',
            chips: [
              { text: 'ara', tag: 'root', meaning: 'intervalle' },
              { text: 'sı', tag: 'possessive', meaning: 'son' },
              { text: 'nda', tag: 'case', meaning: 'locatif' }
            ]
          },
          {
            token: 'tozlu',
            frenchTranslation: 'poussiéreux',
            chips: [
              { text: 'toz', tag: 'root', meaning: 'poussière' },
              { text: 'lu', tag: 'derivation', meaning: 'avec' }
            ]
          },
          {
            token: 'bir',
            frenchTranslation: 'un',
            chips: [{ text: 'bir', tag: 'root', meaning: 'un' }]
          },
          {
            token: 'çanta',
            frenchTranslation: 'sac',
            chips: [{ text: 'çanta', tag: 'root', meaning: 'sac' }]
          },
          {
            token: 'buldum.',
            frenchTranslation: 'j\'ai trouvé.',
            chips: [
              { text: 'bul', tag: 'root', meaning: 'trouver' },
              { text: 'du', tag: 'tense', meaning: 'passé' },
              { text: 'm', tag: 'person', meaning: 'je' }
            ]
          }
        ]
      }
    ]
  },

  {
    id: 'immersion-b1-article-1',
    title: 'Türk Çay Kültürü',
    level: 'B1',
    cefrLevel: 'B1',
    type: 'article',
    description: 'Un aperçu culturel sur le rôle central du thé dans la sociabilité turque.',
    topic: 'Tradition & Société',
    sentences: [
      {
        id: 's-b1-a1-1',
        turkish: 'Çay, Türk toplumunda misafirperverliğin ve dostluğun en önemli simgesidir.',
        french: 'Le thé est le symbole le plus important de l\'hospitalité et de l\'amitié dans la société turque.',
        tokens: [
          {
            token: 'Çay,',
            frenchTranslation: 'Le thé,',
            chips: [{ text: 'çay', tag: 'root', meaning: 'thé' }]
          },
          {
            token: 'Türk',
            frenchTranslation: 'turque',
            chips: [{ text: 'Türk', tag: 'root', meaning: 'Turc' }]
          },
          {
            token: 'toplumunda',
            frenchTranslation: 'dans sa société',
            chips: [
              { text: 'toplum', tag: 'root', meaning: 'société' },
              { text: 'u', tag: 'possessive', meaning: 'sa' },
              { text: 'nda', tag: 'case', meaning: 'locatif' }
            ]
          },
          {
            token: 'misafirperverliğin',
            frenchTranslation: 'de l\'hospitalité',
            chips: [
              { text: 'misafirperver', tag: 'root', meaning: 'hospitalier' },
              { text: 'lik', tag: 'derivation', meaning: 'qualité' },
              { text: 'in', tag: 'case', meaning: 'génitif' }
            ]
          },
          {
            token: 've',
            frenchTranslation: 'et',
            chips: [{ text: 've', tag: 'root', meaning: 'et' }]
          },
          {
            token: 'dostluğun',
            frenchTranslation: 'de l\'amitié',
            chips: [
              { text: 'dost', tag: 'root', meaning: 'ami' },
              { text: 'luk', tag: 'derivation', meaning: 'amitié' },
              { text: 'un', tag: 'case', meaning: 'génitif' }
            ]
          },
          {
            token: 'en',
            frenchTranslation: 'le plus',
            chips: [{ text: 'en', tag: 'root', meaning: 'superlatif' }]
          },
          {
            token: 'önemli',
            frenchTranslation: 'important',
            chips: [
              { text: 'önem', tag: 'root', meaning: 'importance' },
              { text: 'li', tag: 'derivation', meaning: 'avec' }
            ]
          },
          {
            token: 'simgesidir.',
            frenchTranslation: 'est le symbole.',
            chips: [
              { text: 'simge', tag: 'root', meaning: 'symbole' },
              { text: 'si', tag: 'possessive', meaning: 'son' },
              { text: 'dir', tag: 'modal', meaning: 'copule assertive' }
            ]
          }
        ]
      }
    ]
  },

  // -------------------------------------------------------------
  // LEVEL B2
  // -------------------------------------------------------------
  {
    id: 'immersion-b2-dialogue-1',
    title: 'İş Mülakatı',
    level: 'B2',
    cefrLevel: 'B2',
    type: 'dialogue',
    description: 'Entretien d\'embauche professionnel abordant le parcours professionnel.',
    topic: 'Monde du travail',
    sentences: [
      {
        id: 's-b2-d1-1',
        speaker: 'İK Müdürü',
        turkish: 'Önceki projelerinizde karşılaştığınız en büyük zorluğu nasıl aştınız?',
        french: 'Comment avez-vous surmonté la plus grande difficulté rencontrée dans vos projets précédents ?',
        tokens: [
          {
            token: 'Önceki',
            frenchTranslation: 'Précédents',
            chips: [
              { text: 'önce', tag: 'root', meaning: 'avant' },
              { text: 'ki', tag: 'derivation', meaning: 'qui est dans' }
            ]
          },
          {
            token: 'projelerinizde',
            frenchTranslation: 'dans vos projets',
            chips: [
              { text: 'proje', tag: 'root', meaning: 'projet' },
              { text: 'ler', tag: 'plural', meaning: 'pluriel' },
              { text: 'iniz', tag: 'possessive', meaning: 'votre' },
              { text: 'de', tag: 'case', meaning: 'locatif' }
            ]
          },
          {
            token: 'karşılaştığınız',
            frenchTranslation: 'que vous avez rencontrée',
            chips: [
              { text: 'karşılaş', tag: 'root', meaning: 'se rencontrer / affronter' },
              { text: 'tık', tag: 'derivation', meaning: 'participe passé' },
              { text: 'ınız', tag: 'possessive', meaning: 'votre' }
            ]
          },
          {
            token: 'en',
            frenchTranslation: 'le plus',
            chips: [{ text: 'en', tag: 'root', meaning: 'superlatif' }]
          },
          {
            token: 'büyük',
            frenchTranslation: 'grande',
            chips: [{ text: 'büyük', tag: 'root', meaning: 'grand' }]
          },
          {
            token: 'zorluğu',
            frenchTranslation: 'la difficulté (COD)',
            chips: [
              { text: 'zor', tag: 'root', meaning: 'difficile' },
              { text: 'luk', tag: 'derivation', meaning: 'difficulté' },
              { text: 'u', tag: 'case', meaning: 'accusatif' }
            ]
          },
          {
            token: 'nasıl',
            frenchTranslation: 'comment',
            chips: [{ text: 'nasıl', tag: 'root', meaning: 'comment' }]
          },
          {
            token: 'aştınız?',
            frenchTranslation: 'avez-vous franchi ?',
            chips: [
              { text: 'aş', tag: 'root', meaning: 'surmonter/dépasser' },
              { text: 'tı', tag: 'tense', meaning: 'passé' },
              { text: 'nız', tag: 'person', meaning: 'vous' }
            ]
          }
        ]
      }
    ]
  },

  {
    id: 'immersion-b2-story-1',
    title: 'Eski Bir Anı',
    level: 'B2',
    cefrLevel: 'B2',
    type: 'story',
    description: 'Récit mélancolique sur les retrouvailles inattendues avec un ami d\'enfance au bord du Bosphore.',
    topic: 'Nostalgie & Relations',
    sentences: [
      {
        id: 's-b2-s1-1',
        turkish: 'Yıllar sonra karşılaştığımızda, zamanın hiç geçmediğini hissettik.',
        french: 'Lorsque nous nous sommes recroisés des années plus tard, nous avons eu l\'impression que le temps n\'avait pas passé.',
        tokens: [
          {
            token: 'Yıllar',
            frenchTranslation: 'Des années',
            chips: [
              { text: 'yıl', tag: 'root', meaning: 'année' },
              { text: 'lar', tag: 'plural', meaning: 'pluriel' }
            ]
          },
          {
            token: 'sonra',
            frenchTranslation: 'plus tard',
            chips: [{ text: 'sonra', tag: 'root', meaning: 'après/plus tard' }]
          },
          {
            token: 'karşılaştığımızda,',
            frenchTranslation: 'quand nous nous sommes croisés,',
            chips: [
              { text: 'karşılaş', tag: 'root', meaning: 'se rencontrer' },
              { text: 'dık', tag: 'derivation', meaning: 'participe temporelle' },
              { text: 'ımız', tag: 'possessive', meaning: 'notre' },
              { text: 'da', tag: 'case', meaning: 'locatif' }
            ]
          },
          {
            token: 'zamanın',
            frenchTranslation: 'du temps',
            chips: [
              { text: 'zaman', tag: 'root', meaning: 'temps' },
              { text: 'ın', tag: 'case', meaning: 'génitif' }
            ]
          },
          {
            token: 'hiç',
            frenchTranslation: 'du tout',
            chips: [{ text: 'hiç', tag: 'root', meaning: 'jamais' }]
          },
          {
            token: 'geçmediğini',
            frenchTranslation: 'qu\'il n\'était pas passé',
            chips: [
              { text: 'geç', tag: 'root', meaning: 'passer' },
              { text: 'me', tag: 'negation', meaning: 'négation' },
              { text: 'dik', tag: 'derivation', meaning: 'nom verbal' },
              { text: 'i', tag: 'possessive', meaning: 'son' },
              { text: 'ni', tag: 'case', meaning: 'accusatif' }
            ]
          },
          {
            token: 'hissettik.',
            frenchTranslation: 'nous avons ressenti.',
            chips: [
              { text: 'hisset', tag: 'root', meaning: 'ressentir' },
              { text: 'ti', tag: 'tense', meaning: 'passé' },
              { text: 'k', tag: 'person', meaning: 'nous' }
            ]
          }
        ]
      }
    ]
  },

  {
    id: 'immersion-b2-article-1',
    title: 'Sürdürülebilir Yaşam',
    level: 'B2',
    cefrLevel: 'B2',
    type: 'article',
    description: 'Article sur l\'éco-responsabilité et la préservation des ressources naturelles.',
    topic: 'Environnement',
    sentences: [
      {
        id: 's-b2-a1-1',
        turkish: 'Doğal kaynakların korunması, gelecek nesiller için hayati bir sorumluluktur.',
        french: 'La préservation des ressources naturelles est une responsabilité vitale pour les générations futures.',
        tokens: [
          {
            token: 'Doğal',
            frenchTranslation: 'Naturelles',
            chips: [{ text: 'doğal', tag: 'root', meaning: 'naturel' }]
          },
          {
            token: 'kaynakların',
            frenchTranslation: 'des ressources',
            chips: [
              { text: 'kaynak', tag: 'root', meaning: 'ressource' },
              { text: 'lar', tag: 'plural', meaning: 'pluriel' },
              { text: 'ın', tag: 'case', meaning: 'génitif' }
            ]
          },
          {
            token: 'korunması,',
            frenchTranslation: 'la protection de,',
            chips: [
              { text: 'koru', tag: 'root', meaning: 'protéger' },
              { text: 'n', tag: 'passive', meaning: 'passif' },
              { text: 'ma', tag: 'derivation', meaning: 'nominalisation' },
              { text: 'sı', tag: 'possessive', meaning: 'sa' }
            ]
          },
          {
            token: 'gelecek',
            frenchTranslation: 'futures',
            chips: [{ text: 'gel', tag: 'root', meaning: 'venir' }, { text: 'ecek', tag: 'tense', meaning: 'futur' }]
          },
          {
            token: 'nesiller',
            frenchTranslation: 'générations',
            chips: [{ text: 'nesil', tag: 'root', meaning: 'génération' }, { text: 'ler', tag: 'plural', meaning: 'pluriel' }]
          },
          {
            token: 'için',
            frenchTranslation: 'pour',
            chips: [{ text: 'için', tag: 'root', meaning: 'pour' }]
          },
          {
            token: 'hayati',
            frenchTranslation: 'vitale',
            chips: [{ text: 'hayati', tag: 'root', meaning: 'vital' }]
          },
          {
            token: 'bir',
            frenchTranslation: 'une',
            chips: [{ text: 'bir', tag: 'root', meaning: 'une' }]
          },
          {
            token: 'sorumluluktur.',
            frenchTranslation: 'est une responsabilité.',
            chips: [
              { text: 'sorumlu', tag: 'root', meaning: 'responsable' },
              { text: 'luk', tag: 'derivation', meaning: 'statut' },
              { text: 'tur', tag: 'modal', meaning: 'copule' }
            ]
          }
        ]
      }
    ]
  },

  // -------------------------------------------------------------
  // LEVEL C1
  // -------------------------------------------------------------
  {
    id: 'immersion-c1-dialogue-1',
    title: 'Akademik Tartışma',
    level: 'C1',
    cefrLevel: 'C1',
    type: 'dialogue',
    description: 'Débat intellectuel entre chercheurs sur l\'impact de la numérisation sur la littérature moderne.',
    topic: 'Sciences Humaines',
    sentences: [
      {
        id: 's-c1-d1-1',
        speaker: 'Prof. Yılmaz',
        turkish: 'Dijitalleşmenin edebiyat üzerindeki dönüştürücü etkisini göz ardı edemeyiz.',
        french: 'Nous ne pouvons pas ignorer l\'effet transformateur de la numérisation sur la littérature.',
        tokens: [
          {
            token: 'Dijitalleşmenin',
            frenchTranslation: 'De la numérisation',
            chips: [
              { text: 'dijital', tag: 'root', meaning: 'numérique' },
              { text: 'leş', tag: 'derivation', meaning: 'devenir' },
              { text: 'me', tag: 'derivation', meaning: 'nomination' },
              { text: 'nin', tag: 'case', meaning: 'génitif' }
            ]
          },
          {
            token: 'edebiyat',
            frenchTranslation: 'littérature',
            chips: [{ text: 'edebiyat', tag: 'root', meaning: 'littérature' }]
          },
          {
            token: 'üzerindeki',
            frenchTranslation: 'qui est sur',
            chips: [
              { text: 'üzer', tag: 'root', meaning: 'dessus' },
              { text: 'i', tag: 'possessive', meaning: 'son' },
              { text: 'nde', tag: 'case', meaning: 'locatif' },
              { text: 'ki', tag: 'derivation', meaning: 'relatif' }
            ]
          },
          {
            token: 'dönüştürücü',
            frenchTranslation: 'transformateur',
            chips: [
              { text: 'dönüş', tag: 'root', meaning: 'se transformer' },
              { text: 'tür', tag: 'causative', meaning: 'causatif' },
              { text: 'ücü', tag: 'derivation', meaning: 'agentif' }
            ]
          },
          {
            token: 'etkisini',
            frenchTranslation: 'son effet (COD)',
            chips: [
              { text: 'etki', tag: 'root', meaning: 'effet' },
              { text: 'si', tag: 'possessive', meaning: 'son' },
              { text: 'ni', tag: 'case', meaning: 'accusatif' }
            ]
          },
          {
            token: 'göz',
            frenchTranslation: 'œil',
            chips: [{ text: 'göz', tag: 'root', meaning: 'œil' }]
          },
          {
            token: 'ardı',
            frenchTranslation: 'derrière',
            chips: [{ text: 'ardı', tag: 'root', meaning: 'derrière' }]
          },
          {
            token: 'edemeyiz.',
            frenchTranslation: 'nous ne pouvons pas faire (ignorer).',
            chips: [
              { text: 'et', tag: 'root', meaning: 'faire' },
              { text: 'e', tag: 'modal', meaning: 'possibilité' },
              { text: 'me', tag: 'negation', meaning: 'négation' },
              { text: 'yiz', tag: 'person', meaning: 'nous' }
            ]
          }
        ]
      }
    ]
  },

  {
    id: 'immersion-c1-story-1',
    title: 'Karanlık ve Işık',
    level: 'C1',
    cefrLevel: 'C1',
    type: 'story',
    description: 'Une nouvelle poétique et complexe explorant l\'introspection et la perception du temps.',
    topic: 'Philosophie',
    sentences: [
      {
        id: 's-c1-s1-1',
        turkish: 'Sessizliğin derinliklerinde kaybolan zihin, kendi hakikatini aramaya koyuldu.',
        french: 'L\'esprit perdu dans les profondeurs du silence se mit en quête de sa propre vérité.',
        tokens: [
          {
            token: 'Sessizliğin',
            frenchTranslation: 'Du silence',
            chips: [
              { text: 'ses', tag: 'root', meaning: 'voix' },
              { text: 'siz', tag: 'derivation', meaning: 'sans' },
              { text: 'lik', tag: 'derivation', meaning: 'état' },
              { text: 'in', tag: 'case', meaning: 'génitif' }
            ]
          },
          {
            token: 'derinliklerinde',
            frenchTranslation: 'dans ses profondeurs',
            chips: [
              { text: 'derin', tag: 'root', meaning: 'profond' },
              { text: 'lik', tag: 'derivation', meaning: 'état' },
              { text: 'ler', tag: 'plural', meaning: 'pluriel' },
              { text: 'i', tag: 'possessive', meaning: 'ses' },
              { text: 'nde', tag: 'case', meaning: 'locatif' }
            ]
          },
          {
            token: 'kaybolan',
            frenchTranslation: 'perdu',
            chips: [{ text: 'kayıp', tag: 'root', meaning: 'perte' }, { text: 'ol', tag: 'root', meaning: 'devenir' }]
          },
          {
            token: 'zihin,',
            frenchTranslation: 'l\'esprit,',
            chips: [{ text: 'zihin', tag: 'root', meaning: 'esprit' }]
          },
          {
            token: 'kendi',
            frenchTranslation: 'sa propre',
            chips: [{ text: 'kendi', tag: 'root', meaning: 'soi-même' }]
          },
          {
            token: 'hakikatini',
            frenchTranslation: 'sa vérité (COD)',
            chips: [
              { text: 'hakikat', tag: 'root', meaning: 'vérité' },
              { text: 'i', tag: 'possessive', meaning: 'sa' },
              { text: 'ni', tag: 'case', meaning: 'accusatif' }
            ]
          },
          {
            token: 'aramaya',
            frenchTranslation: 'à la recherche',
            chips: [{ text: 'ara', tag: 'root', meaning: 'chercher' }, { text: 'ma', tag: 'derivation', meaning: 'nominalisation' }]
          },
          {
            token: 'koyuldu.',
            frenchTranslation: 's\'est mis à.',
            chips: [{ text: 'koy', tag: 'root', meaning: 'poser' }, { text: 'ul', tag: 'passive', meaning: 'réfléchi' }, { text: 'du', tag: 'tense', meaning: 'passé' }]
          }
        ]
      }
    ]
  },

  {
    id: 'immersion-c1-article-1',
    title: 'Yapay Zekânın Geleceği',
    level: 'C1',
    cefrLevel: 'C1',
    type: 'article',
    description: 'Analyse approfondie sur les implications éthiques et technologiques des modèles d\'IA avancés.',
    topic: 'Technologie',
    sentences: [
      {
        id: 's-c1-a1-1',
        turkish: 'Yapay zekâ algoritmalarının gelişimi, insan-makine etkileşimini kökten değiştirmektedir.',
        french: 'Le développement des algorithmes d\'intelligence artificielle modifie radicalement l\'interaction homme-machine.',
        tokens: [
          {
            token: 'Yapay',
            frenchTranslation: 'Artificielle',
            chips: [{ text: 'yapay', tag: 'root', meaning: 'artificiel' }]
          },
          {
            token: 'zekâ',
            frenchTranslation: 'intelligence',
            chips: [{ text: 'zekâ', tag: 'root', meaning: 'intelligence' }]
          },
          {
            token: 'algoritmalarının',
            frenchTranslation: 'de ses algorithmes',
            chips: [
              { text: 'algoritma', tag: 'root', meaning: 'algorithme' },
              { text: 'lar', tag: 'plural', meaning: 'pluriel' },
              { text: 'ı', tag: 'possessive', meaning: 'ses' },
              { text: 'nın', tag: 'case', meaning: 'génitif' }
            ]
          },
          {
            token: 'gelişimi,',
            frenchTranslation: 'son développement,',
            chips: [{ text: 'geliş', tag: 'root', meaning: 'développement' }, { text: 'i', tag: 'possessive', meaning: 'son' }]
          },
          {
            token: 'insan-makine',
            frenchTranslation: 'homme-machine',
            chips: [{ text: 'insan-makine', tag: 'root', meaning: 'homme-machine' }]
          },
          {
            token: 'etkileşimini',
            frenchTranslation: 'son interaction (COD)',
            chips: [{ text: 'etki', tag: 'root', meaning: 'effet' }, { text: 'leş', tag: 'derivation', meaning: 'réciproque' }, { text: 'im', tag: 'derivation', meaning: 'nominalisation' }]
          },
          {
            token: 'kökten',
            frenchTranslation: 'radicalement',
            chips: [{ text: 'kök', tag: 'root', meaning: 'racine' }, { text: 'ten', tag: 'case', meaning: 'ablatif' }]
          },
          {
            token: 'değiştirmektedir.',
            frenchTranslation: 'est en train de modifier.',
            chips: [
              { text: 'değiş', tag: 'root', meaning: 'changer' },
              { text: 'tir', tag: 'causative', meaning: 'faire changer' },
              { text: 'mekte', tag: 'tense', meaning: 'aspect continu' },
              { text: 'dir', tag: 'modal', meaning: 'copule formal' }
            ]
          }
        ]
      }
    ]
  },

  // -------------------------------------------------------------
  // LEVEL C2
  // -------------------------------------------------------------
  {
    id: 'immersion-c2-dialogue-1',
    title: 'Felsefi Diyalog',
    level: 'C2',
    cefrLevel: 'C2',
    type: 'dialogue',
    description: 'Une joute oratoire sophistiquée sur l\'ontologie et le langage.',
    topic: 'Métaphysique',
    sentences: [
      {
        id: 's-c2-d1-1',
        speaker: 'Filozof A',
        turkish: 'Dilin sınırları, varlığın anlamsal katmanlarını kavramamızda belirleyici bir rol oynar.',
        french: 'Les limites du langage jouent un rôle déterminant dans notre appréhension des strates sémiotiques de l\'être.',
        tokens: [
          {
            token: 'Dilin',
            frenchTranslation: 'Du langage',
            chips: [{ text: 'dil', tag: 'root', meaning: 'langue' }, { text: 'in', tag: 'case', meaning: 'génitif' }]
          },
          {
            token: 'sınırları,',
            frenchTranslation: 'ses frontières,',
            chips: [{ text: 'sınır', tag: 'root', meaning: 'limite' }, { text: 'lar', tag: 'plural', meaning: 'pluriel' }, { text: 'ı', tag: 'possessive', meaning: 'ses' }]
          },
          {
            token: 'varlığın',
            frenchTranslation: 'de l\'existence',
            chips: [{ text: 'var', tag: 'root', meaning: 'existant' }, { text: 'lık', tag: 'derivation', meaning: 'état' }, { text: 'ın', tag: 'case', meaning: 'génitif' }]
          },
          {
            token: 'anlamsal',
            frenchTranslation: 'sémantiques',
            chips: [{ text: 'anlam', tag: 'root', meaning: 'sens' }, { text: 'sal', tag: 'derivation', meaning: 'adjectival' }]
          },
          {
            token: 'katmanlarını',
            frenchTranslation: 'ses couches (COD)',
            chips: [{ text: 'katman', tag: 'root', meaning: 'strate' }, { text: 'lar', tag: 'plural', meaning: 'pluriel' }, { text: 'ı', tag: 'possessive', meaning: 'ses' }, { text: 'nı', tag: 'case', meaning: 'accusatif' }]
          },
          {
            token: 'kavramamızda',
            frenchTranslation: 'dans notre compréhension',
            chips: [{ text: 'kavra', tag: 'root', meaning: 'saisir' }, { text: 'ma', tag: 'derivation', meaning: 'nominalisation' }, { text: 'mız', tag: 'possessive', meaning: 'notre' }, { text: 'da', tag: 'case', meaning: 'locatif' }]
          },
          {
            token: 'belirleyici',
            frenchTranslation: 'déterminant',
            chips: [{ text: 'belirle', tag: 'root', meaning: 'déterminer' }, { text: 'yici', tag: 'derivation', meaning: 'adjectival' }]
          },
          {
            token: 'bir',
            frenchTranslation: 'un',
            chips: [{ text: 'bir', tag: 'root', meaning: 'un' }]
          },
          {
            token: 'rol',
            frenchTranslation: 'rôle',
            chips: [{ text: 'rol', tag: 'root', meaning: 'rôle' }]
          },
          {
            token: 'oynar.',
            frenchTranslation: 'joue.',
            chips: [{ text: 'oyna', tag: 'root', meaning: 'jouer' }, { text: 'r', tag: 'tense', meaning: 'présent' }]
          }
        ]
      }
    ]
  },

  {
    id: 'immersion-c2-story-1',
    title: 'Zamanın İzinde',
    level: 'C2',
    cefrLevel: 'C2',
    type: 'story',
    description: 'Une prose littéraire magistrale décrivant les résonances du temps.',
    topic: 'Haute Littérature',
    sentences: [
      {
        id: 's-c2-s1-1',
        turkish: 'Zamanın yıprattığı surların gölgesinde, geçmişin yankıları sükûtu sarmalamaktaydı.',
        french: 'À l\'ombre des remparts érodés par le temps, les échos du passé enveloppaient le silence.',
        tokens: [
          {
            token: 'Zamanın',
            frenchTranslation: 'Du temps',
            chips: [{ text: 'zaman', tag: 'root', meaning: 'temps' }, { text: 'ın', tag: 'case', meaning: 'génitif' }]
          },
          {
            token: 'yıprattığı',
            frenchTranslation: 'qu\'il a usé',
            chips: [{ text: 'yıpran', tag: 'root', meaning: 's\'user' }, { text: 't', tag: 'causative', meaning: 'user' }, { text: 'dığı', tag: 'derivation', meaning: 'participe' }]
          },
          {
            token: 'surların',
            frenchTranslation: 'des remparts',
            chips: [{ text: 'sur', tag: 'root', meaning: 'rempart' }, { text: 'lar', tag: 'plural', meaning: 'pluriel' }, { text: 'ın', tag: 'case', meaning: 'génitif' }]
          },
          {
            token: 'gölgesinde,',
            frenchTranslation: 'à son ombre,',
            chips: [{ text: 'gölge', tag: 'root', meaning: 'ombre' }, { text: 'si', tag: 'possessive', meaning: 'son' }, { text: 'nde', tag: 'case', meaning: 'locatif' }]
          },
          {
            token: 'geçmişin',
            frenchTranslation: 'du passé',
            chips: [{ text: 'geç', tag: 'root', meaning: 'passer' }, { text: 'miş', tag: 'derivation', meaning: 'passé' }, { text: 'in', tag: 'case', meaning: 'génitif' }]
          },
          {
            token: 'yankıları',
            frenchTranslation: 'ses échos',
            chips: [{ text: 'yankı', tag: 'root', meaning: 'écho' }, { text: 'lar', tag: 'plural', meaning: 'pluriel' }, { text: 'ı', tag: 'possessive', meaning: 'ses' }]
          },
          {
            token: 'sükûtu',
            frenchTranslation: 'le silence (COD)',
            chips: [{ text: 'sükût', tag: 'root', meaning: 'silence' }, { text: 'u', tag: 'case', meaning: 'accusatif' }]
          },
          {
            token: 'sarmalamaktaydı.',
            frenchTranslation: 'était en train d\'envelopper.',
            chips: [{ text: 'sarmala', tag: 'root', meaning: 'envelopper' }, { text: 'makta', tag: 'tense', meaning: 'présent duratif' }, { text: 'ydı', tag: 'tense', meaning: 'imparfait' }]
          }
        ]
      }
    ]
  },

  {
    id: 'immersion-c2-article-1',
    title: 'Edebiyatta İronik Anlatı',
    level: 'C2',
    cefrLevel: 'C2',
    type: 'article',
    description: 'Essai critique sur la structure narrative ironique dans les romans turcs du XXe siècle.',
    topic: 'Critique Littéraire',
    sentences: [
      {
        id: 's-c2-a1-1',
        turkish: 'İronik anlatı, metnin yüzeysel katmanının ötesinde derin anlamsal çatışmalar barındırır.',
        french: 'Le récit ironique recèle des conflits sémantiques profonds au-delà de la couche superficielle du texte.',
        tokens: [
          {
            token: 'İronik',
            frenchTranslation: 'Ironique',
            chips: [{ text: 'ironik', tag: 'root', meaning: 'ironique' }]
          },
          {
            token: 'anlatı,',
            frenchTranslation: 'le récit,',
            chips: [{ text: 'anlat', tag: 'root', meaning: 'raconter' }, { text: 'ı', tag: 'derivation', meaning: 'récit' }]
          },
          {
            token: 'metnin',
            frenchTranslation: 'du texte',
            chips: [{ text: 'metin', tag: 'root', meaning: 'texte' }, { text: 'in', tag: 'case', meaning: 'génitif' }]
          },
          {
            token: 'yüzeysel',
            frenchTranslation: 'superficielle',
            chips: [{ text: 'yüzey', tag: 'root', meaning: 'surface' }, { text: 'sel', tag: 'derivation', meaning: 'adjectival' }]
          },
          {
            token: 'katmanının',
            frenchTranslation: 'de sa strate',
            chips: [{ text: 'katman', tag: 'root', meaning: 'strate' }, { text: 'ı', tag: 'possessive', meaning: 'sa' }, { text: 'nın', tag: 'case', meaning: 'génitif' }]
          },
          {
            token: 'ötesinde',
            frenchTranslation: 'au-delà de',
            chips: [{ text: 'öte', tag: 'root', meaning: 'au-delà' }, { text: 'si', tag: 'possessive', meaning: 'son' }, { text: 'nde', tag: 'case', meaning: 'locatif' }]
          },
          {
            token: 'derin',
            frenchTranslation: 'profonds',
            chips: [{ text: 'derin', tag: 'root', meaning: 'profond' }]
          },
          {
            token: 'anlamsal',
            frenchTranslation: 'sémantiques',
            chips: [{ text: 'anlamsal', tag: 'root', meaning: 'sémantique' }]
          },
          {
            token: 'çatışmalar',
            frenchTranslation: 'des conflits',
            chips: [{ text: 'çatış', tag: 'root', meaning: 'conflit' }, { text: 'lar', tag: 'plural', meaning: 'pluriel' }]
          },
          {
            token: 'barındırır.',
            frenchTranslation: 'héberge / abrite.',
            chips: [{ text: 'barın', tag: 'root', meaning: 'abriter' }, { text: 'dır', tag: 'causative', meaning: 'causatif' }, { text: 'ır', tag: 'tense', meaning: 'présent' }]
          }
        ]
      }
    ]
  }
];

// IMMERSION ARTICLES FOR DRAFT V4 COMPATIBILITY
export const IMMERSION_ARTICLES: ImmersionArticle[] = IMMERSION_TEXTS.map((t) => ({
  id: t.id,
  title: t.title,
  titleFr: t.titleFr || t.title,
  cefrLevel: (t.cefrLevel || (t.level === 'A1' ? 'A2' : t.level)) as CEFRLevel,
  topic: t.topic || 'General',
  summaryFr: t.description,
  paragraphs: [
    {
      id: `p-${t.id}`,
      sentences: t.sentences
    }
  ]
}));

export function breakdownSentenceToTokens(sentence: string): MorphologicalToken[] {
  if (!sentence || !sentence.trim()) return [];
  const words = sentence.trim().split(/\s+/);
  return words.map((word) => {
    const cleanWord = word.replace(/[.,!?;:]/g, '');
    let role: MorphologicalToken['role'] = 'ROOT';
    let gloss = cleanWord;

    if (cleanWord.match(/(ler|lar)$/i)) {
      role = 'PLURAL';
      gloss = `${cleanWord} (pluriel)`;
    } else if (cleanWord.match(/(iyor|ecek|acak|di|dık|miş|mış)$/i)) {
      role = 'TENSE';
      gloss = `${cleanWord} (temps)`;
    } else if (cleanWord.match(/(me|ma)$/i) && cleanWord.length > 3) {
      role = 'NEGATION';
      gloss = `${cleanWord} (négation)`;
    } else if (cleanWord.match(/(da|de|dan|den|ya|ye|in|un|ün)$/i) && cleanWord.length > 2) {
      role = 'CASE';
      gloss = `${cleanWord} (cas/déclinaison)`;
    }

    return {
      token: cleanWord,
      gloss,
      role
    };
  });
}

export function parseMorphologicalBreakdown(tokens: Array<{ token: string; gloss?: string; role?: any }>): {
  root?: any;
  suffixes: any[];
  roles: string[];
} {
  if (!tokens || tokens.length === 0) {
    return { suffixes: [], roles: [] };
  }

  const root = tokens.find((t) => t.role === 'ROOT') || tokens[0];
  const suffixes = tokens.filter((t) => t !== root);
  const roles = tokens.map((t) => t.role || 'ROOT');

  return { root, suffixes, roles };
}


export function validateImmersionArticle(article: ImmersionArticle): boolean {
  if (!article || !article.id || !article.title || !article.cefrLevel) return false;
  if (!Array.isArray(article.paragraphs) || article.paragraphs.length === 0) return false;
  for (const para of article.paragraphs) {
    if (!para.sentences || !Array.isArray(para.sentences)) return false;
    for (const sent of para.sentences) {
      if (!sent.turkish || !sent.french) return false;
    }
  }
  return true;
}

export function getImmersionArticlesByLevel(level: CEFRLevel): ImmersionArticle[] {
  const articles = (typeof IMMERSION_ARTICLES !== 'undefined' && Array.isArray(IMMERSION_ARTICLES))
    ? IMMERSION_ARTICLES.filter(a => a.cefrLevel === level)
    : [];
  if (articles.length > 0) return articles;

  const texts = IMMERSION_TEXTS.filter(t => t.level === level || t.cefrLevel === level);
  return texts.map(text => ({
    id: text.id,
    title: text.title,
    titleFr: text.titleFr || text.title,
    cefrLevel: (text.cefrLevel || (text.level === 'A1' ? 'A2' : text.level)) as CEFRLevel,
    topic: text.topic || 'General',
    summaryFr: text.description,
    paragraphs: [
      {
        id: 'p1',
        sentences: text.sentences.map(s => ({
          id: s.id,
          turkish: s.turkish,
          french: s.french,
          english: s.english || s.french,
          tokens: (s.tokens || []).map(t => ({
            token: t.token,
            gloss: t.gloss || t.frenchTranslation,
            role: (t.role || t.chips?.[0]?.tag?.toUpperCase() || 'ROOT') as any
          }))
        }))
      }
    ]
  }));
}

export function getImmersionArticleById(id: string): ImmersionArticle | undefined {
  if (typeof IMMERSION_ARTICLES !== 'undefined' && Array.isArray(IMMERSION_ARTICLES)) {
    const article = IMMERSION_ARTICLES.find(a => a.id === id);
    if (article) return article;
  }
  const text = IMMERSION_TEXTS.find(t => t.id === id);
  if (text) {
    return {
      id: text.id,
      title: text.title,
      titleFr: text.titleFr || text.title,
      cefrLevel: (text.cefrLevel || (text.level === 'A1' ? 'A2' : text.level)) as CEFRLevel,
      topic: text.topic || 'General',
      summaryFr: text.description,
      paragraphs: [
        {
          id: 'p1',
          sentences: text.sentences.map(s => ({
            id: s.id,
            turkish: s.turkish,
            french: s.french,
            english: s.english || s.french,
            tokens: (s.tokens || []).map(t => ({
              token: t.token,
              gloss: t.gloss || t.frenchTranslation,
              role: (t.role || t.chips?.[0]?.tag?.toUpperCase() || 'ROOT') as any
            }))
          }))
        }
      ]
    };
  }
  return undefined;
}

export function getImmersionTexts(): ImmersionText[] {
  return IMMERSION_TEXTS;
}

export function getImmersionTextById(id: string): ImmersionText | undefined {
  return IMMERSION_TEXTS.find((text) => text.id === id);
}

export function getImmersionTextsByLevel(level: ImmersionLevel | 'ALL'): ImmersionText[] {
  if (level === 'ALL') return IMMERSION_TEXTS;
  return IMMERSION_TEXTS.filter((text) => text.level === level);
}

export function getImmersionTextsByType(type: ImmersionType | 'ALL'): ImmersionText[] {
  if (type === 'ALL') return IMMERSION_TEXTS;
  return IMMERSION_TEXTS.filter((text) => text.type === type);
}

export function filterImmersionTexts(
  level: ImmersionLevel | 'ALL' = 'ALL',
  type: ImmersionType | 'ALL' = 'ALL'
): ImmersionText[] {
  return IMMERSION_TEXTS.filter((item) => {
    const matchesLevel = level === 'ALL' || item.level === level;
    const matchesType = type === 'ALL' || item.type === type;
    return matchesLevel && matchesType;
  });
}
