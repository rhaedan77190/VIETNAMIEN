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
    description: "Deux amis se rencontrent dans un café traditionnel à Istanbul et commandent du thé.",
    topic: 'Vie quotidienne',
    sentences: [
      {
        id: 's-a2-d1-1',
        speaker: 'Ahmet',
        turkish: "Merhaba Elif, nasılsın bugün?",
        french: "Bonjour Elif, comment vas-tu aujourd'hui ?",
        tokens: [
          { token: 'Merhaba', frenchTranslation: 'Bonjour', chips: [{ text: 'merhaba', tag: 'root', meaning: 'bonjour' }] },
          { token: 'Elif,', frenchTranslation: 'Elif,', chips: [{ text: 'Elif', tag: 'root', meaning: 'prénom Elif' }] },
          { token: 'nasılsın', frenchTranslation: 'comment vas-tu', chips: [{ text: 'nasıl', tag: 'root', meaning: 'comment' }, { text: 'sın', tag: 'person', meaning: 'tu' }] },
          { token: 'bugün?', frenchTranslation: "aujourd'hui ?", chips: [{ text: 'bugün', tag: 'root', meaning: "aujourd'hui" }] }
        ]
      },
      {
        id: 's-a2-d1-2',
        speaker: 'Elif',
        turkish: "İyiyim Ahmet, teşekkür ederim. Sen ne içmek istiyorsun?",
        french: "Je vais bien Ahmet, merci. Que veux-tu boire ?",
        tokens: [
          { token: 'İyiyim', frenchTranslation: 'Je vais bien', chips: [{ text: 'iyi', tag: 'root', meaning: 'bien' }, { text: 'yim', tag: 'person', meaning: 'je suis' }] },
          { token: 'Ahmet,', frenchTranslation: 'Ahmet,', chips: [{ text: 'Ahmet', tag: 'root', meaning: 'prénom Ahmet' }] },
          { token: 'teşekkür', frenchTranslation: 'remerciement', chips: [{ text: 'teşekkür', tag: 'root', meaning: 'remerciement' }] },
          { token: 'ederim.', frenchTranslation: 'merci', chips: [{ text: 'et', tag: 'root', meaning: 'faire' }, { text: 'erim', tag: 'person', meaning: 'je fais' }] },
          { token: 'Sen', frenchTranslation: 'Toi', chips: [{ text: 'sen', tag: 'root', meaning: 'toi' }] },
          { token: 'ne', frenchTranslation: 'quoi', chips: [{ text: 'ne', tag: 'root', meaning: 'quoi' }] },
          { token: 'içmek', frenchTranslation: 'boire', chips: [{ text: 'iç', tag: 'root', meaning: 'boire' }, { text: 'mek', tag: 'suffix', meaning: 'infinitif' }] },
          { token: 'istiyorsun?', frenchTranslation: 'veux-tu ?', chips: [{ text: 'iste', tag: 'root', meaning: 'vouloir' }, { text: 'yorsun', tag: 'person', meaning: 'tu veux' }] }
        ]
      },
      {
        id: 's-a2-d1-3',
        speaker: 'Ahmet',
        turkish: "Ben demli bir Türk çayı istiyorum.",
        french: "Je veux un thé turc bien infusé.",
        tokens: [
          { token: 'Ben', frenchTranslation: 'Je', chips: [{ text: 'ben', tag: 'root', meaning: 'je' }] },
          { token: 'demli', frenchTranslation: 'infusé', chips: [{ text: 'dem', tag: 'root', meaning: 'infusion' }, { text: 'li', tag: 'derivation', meaning: 'avec' }] },
          { token: 'bir', frenchTranslation: 'un', chips: [{ text: 'bir', tag: 'root', meaning: 'un' }] },
          { token: 'Türk', frenchTranslation: 'turc', chips: [{ text: 'Türk', tag: 'root', meaning: 'turc' }] },
          { token: 'çayı', frenchTranslation: 'thé', chips: [{ text: 'çay', tag: 'root', meaning: 'thé' }, { text: 'ı', tag: 'case', meaning: 'accusatif' }] },
          { token: 'istiyorum.', frenchTranslation: 'je veux.', chips: [{ text: 'iste', tag: 'root', meaning: 'vouloir' }, { text: 'yorum', tag: 'person', meaning: 'je veux' }] }
        ]
      },
      {
        id: 's-a2-d1-4',
        speaker: 'Elif',
        turkish: "Garson bey! Bize iki çay ve bir taze simit getirir misiniz?",
        french: "Garçon ! Pourriez-vous nous apporter deux thés et un simit frais ?",
        tokens: [
          { token: 'Garson', frenchTranslation: 'Garçon', chips: [{ text: 'garson', tag: 'root', meaning: 'garçon' }] },
          { token: 'bey!', frenchTranslation: 'monsieur !', chips: [{ text: 'bey', tag: 'root', meaning: 'monsieur' }] },
          { token: 'Bize', frenchTranslation: 'À nous', chips: [{ text: 'biz', tag: 'root', meaning: 'nous' }, { text: 'e', tag: 'case', meaning: 'datif' }] },
          { token: 'iki', frenchTranslation: 'deux', chips: [{ text: 'iki', tag: 'root', meaning: 'deux' }] },
          { token: 'çay', frenchTranslation: 'thés', chips: [{ text: 'çay', tag: 'root', meaning: 'thé' }] },
          { token: 've', frenchTranslation: 'et', chips: [{ text: 've', tag: 'root', meaning: 'et' }] },
          { token: 'bir', frenchTranslation: 'un', chips: [{ text: 'bir', tag: 'root', meaning: 'un' }] },
          { token: 'taze', frenchTranslation: 'frais', chips: [{ text: 'taze', tag: 'root', meaning: 'frais' }] },
          { token: 'simit', frenchTranslation: 'simit', chips: [{ text: 'simit', tag: 'root', meaning: 'pain au sésame' }] },
          { token: 'getirir misiniz?', frenchTranslation: 'apporteriez-vous ?', chips: [{ text: 'getir', tag: 'root', meaning: 'apporter' }, { text: 'ir', tag: 'tense', meaning: 'aoriste' }, { text: 'misiniz', tag: 'question', meaning: 'politesse vous' }] }
        ]
      },
      {
        id: 's-a2-d1-5',
        speaker: 'Ahmet',
        turkish: "Hava bugün çok güzel, çaylarımızı bahçede içelim.",
        french: "Le temps est très beau aujourd'hui, buvons nos thés dans le jardin.",
        tokens: [
          { token: 'Hava', frenchTranslation: 'Le temps', chips: [{ text: 'hava', tag: 'root', meaning: 'temps' }] },
          { token: 'bugün', frenchTranslation: "aujourd'hui", chips: [{ text: 'bugün', tag: 'root', meaning: "aujourd'hui" }] },
          { token: 'çok', frenchTranslation: 'très', chips: [{ text: 'çok', tag: 'root', meaning: 'très' }] },
          { token: 'güzel,', frenchTranslation: 'beau,', chips: [{ text: 'güzel', tag: 'root', meaning: 'beau' }] },
          { token: 'çaylarımızı', frenchTranslation: 'nos thés', chips: [{ text: 'çay', tag: 'root', meaning: 'thé' }, { text: 'larımız', tag: 'possessive', meaning: 'nos' }, { text: 'ı', tag: 'case', meaning: 'accusatif' }] },
          { token: 'bahçede', frenchTranslation: 'dans le jardin', chips: [{ text: 'bahçe', tag: 'root', meaning: 'jardin' }, { text: 'de', tag: 'case', meaning: 'locatif' }] },
          { token: 'içelim.', frenchTranslation: 'buvons.', chips: [{ text: 'iç', tag: 'root', meaning: 'boire' }, { text: 'elim', tag: 'modal', meaning: 'optatif' }] }
        ]
      },
      {
        id: 's-a2-d1-6',
        speaker: 'Elif',
        turkish: "Harika bir fikir! İstanbul kahvehanelerinin atmosferi gerçekten eşsizdir.",
        french: "Excellente idée ! L'atmosphère des cafés d'Istanbul est vraiment unique.",
        tokens: [
          { token: 'Harika', frenchTranslation: 'Superbe', chips: [{ text: 'harika', tag: 'root', meaning: 'superbe' }] },
          { token: 'bir', frenchTranslation: 'une', chips: [{ text: 'bir', tag: 'root', meaning: 'une' }] },
          { token: 'fikir!', frenchTranslation: 'idée !', chips: [{ text: 'fikir', tag: 'root', meaning: 'idée' }] },
          { token: 'İstanbul', frenchTranslation: "d'Istanbul", chips: [{ text: 'İstanbul', tag: 'root', meaning: 'Istanbul' }] },
          { token: 'kahvehanelerinin', frenchTranslation: 'de leurs cafés', chips: [{ text: 'kahvehane', tag: 'root', meaning: 'café' }, { text: 'lerinin', tag: 'possessive', meaning: 'génitif' }] },
          { token: 'atmosferi', frenchTranslation: 'son atmosphère', chips: [{ text: 'atmosfer', tag: 'root', meaning: 'atmosphère' }, { text: 'i', tag: 'possessive', meaning: 'son' }] },
          { token: 'gerçekten', frenchTranslation: 'vraiment', chips: [{ text: 'gerçek', tag: 'root', meaning: 'vrai' }, { text: 'ten', tag: 'case', meaning: 'ablatif' }] },
          { token: 'eşsizdir.', frenchTranslation: 'est unique.', chips: [{ text: 'eş', tag: 'root', meaning: 'égal' }, { text: 'siz', tag: 'derivation', meaning: 'sans' }, { text: 'dir', tag: 'modal', meaning: 'est' }] }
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
    description: "Un voyage en bus vers un village traditionnel d'Anatolie centrale.",
    topic: 'Voyage & Nature',
    sentences: [
      {
        id: 's-a2-s1-1',
        turkish: "Mustafa yaz tatilinde dedesinin köyüne gitmeye karar verdi.",
        french: "Mustafa a décidé d'aller au village de son grand-père pendant les vacances d'été.",
        tokens: [
          { token: 'Mustafa', frenchTranslation: 'Mustafa', chips: [{ text: 'Mustafa', tag: 'root', meaning: 'Mustafa' }] },
          { token: 'yaz', frenchTranslation: 'été', chips: [{ text: 'yaz', tag: 'root', meaning: 'été' }] },
          { token: 'tatilinde', frenchTranslation: 'pendant ses vacances', chips: [{ text: 'tatil', tag: 'root', meaning: 'vacances' }, { text: 'inde', tag: 'case', meaning: 'locatif' }] },
          { token: 'dedesinin', frenchTranslation: 'de son grand-père', chips: [{ text: 'dede', tag: 'root', meaning: 'grand-père' }, { text: 'sinin', tag: 'case', meaning: 'génitif' }] },
          { token: 'köyüne', frenchTranslation: 'à son village', chips: [{ text: 'köy', tag: 'root', meaning: 'village' }, { text: 'üne', tag: 'case', meaning: 'datif' }] },
          { token: 'gitmeye', frenchTranslation: "d'aller", chips: [{ text: 'git', tag: 'root', meaning: 'aller' }, { text: 'meye', tag: 'case', meaning: 'datif infinitif' }] },
          { token: 'karar verdi.', frenchTranslation: 'a décidé.', chips: [{ text: 'karar', tag: 'root', meaning: 'décision' }, { text: 'verdi', tag: 'root', meaning: 'a donné' }] }
        ]
      },
      {
        id: 's-a2-s1-2',
        turkish: "Otobüs sabah erken saatte otogardan hareket etti.",
        french: "Le bus a quitté la gare routière tôt le matin.",
        tokens: [
          { token: 'Otobüs', frenchTranslation: 'Le bus', chips: [{ text: 'otobüs', tag: 'root', meaning: 'bus' }] },
          { token: 'sabah', frenchTranslation: 'matin', chips: [{ text: 'sabah', tag: 'root', meaning: 'matin' }] },
          { token: 'erken', frenchTranslation: 'tôt', chips: [{ text: 'erken', tag: 'root', meaning: 'tôt' }] },
          { token: 'saatte', frenchTranslation: "à l'heure", chips: [{ text: 'saat', tag: 'root', meaning: 'heure' }, { text: 'te', tag: 'case', meaning: 'locatif' }] },
          { token: 'otogardan', frenchTranslation: 'de la gare routière', chips: [{ text: 'otogar', tag: 'root', meaning: 'gare' }, { text: 'dan', tag: 'case', meaning: 'ablatif' }] },
          { token: 'hareket etti.', frenchTranslation: 'est parti.', chips: [{ text: 'hareket', tag: 'root', meaning: 'départ' }, { text: 'etti', tag: 'root', meaning: 'a fait' }] }
        ]
      },
      {
        id: 's-a2-s1-3',
        turkish: "Yol boyunca yeşil dağları ve sarı buğday tarlalarını seyretti.",
        french: "Tout au long du chemin, il a contemplé les montagnes vertes et les champs de blé jaunes.",
        tokens: [
          { token: 'Yol', frenchTranslation: 'Route', chips: [{ text: 'yol', tag: 'root', meaning: 'chemin' }] },
          { token: 'boyunca', frenchTranslation: 'le long de', chips: [{ text: 'boyunca', tag: 'derivation', meaning: 'le long de' }] },
          { token: 'yeşil', frenchTranslation: 'vertes', chips: [{ text: 'yeşil', tag: 'root', meaning: 'vert' }] },
          { token: 'dağları', frenchTranslation: 'les montagnes', chips: [{ text: 'dağ', tag: 'root', meaning: 'montagne' }, { text: 'ları', tag: 'case', meaning: 'accusatif pluriel' }] },
          { token: 've', frenchTranslation: 'et', chips: [{ text: 've', tag: 'root', meaning: 'et' }] },
          { token: 'sarı', frenchTranslation: 'jaunes', chips: [{ text: 'sarı', tag: 'root', meaning: 'jaune' }] },
          { token: 'buğday', frenchTranslation: 'blé', chips: [{ text: 'buğday', tag: 'root', meaning: 'blé' }] },
          { token: 'tarlalarını', frenchTranslation: 'ses champs', chips: [{ text: 'tarla', tag: 'root', meaning: 'champ' }, { text: 'larını', tag: 'case', meaning: 'accusatif' }] },
          { token: 'seyretti.', frenchTranslation: 'il a contemplé.', chips: [{ text: 'seyret', tag: 'root', meaning: 'observer' }, { text: 'ti', tag: 'tense', meaning: 'passé' }] }
        ]
      },
      {
        id: 's-a2-s1-4',
        turkish: "Köye vardığında dedesi onu güler yüzle karşıladı.",
        french: "Lorsqu'il est arrivé au village, son grand-père l'a accueilli chaleureusement.",
        tokens: [
          { token: 'Köye', frenchTranslation: 'Au village', chips: [{ text: 'köy', tag: 'root', meaning: 'village' }, { text: 'e', tag: 'case', meaning: 'datif' }] },
          { token: 'vardığında', frenchTranslation: 'quand il est arrived', chips: [{ text: 'var', tag: 'root', meaning: 'arriver' }, { text: 'dığında', tag: 'derivation', meaning: 'quand' }] },
          { token: 'dedesi', frenchTranslation: 'son grand-père', chips: [{ text: 'dede', tag: 'root', meaning: 'grand-père' }, { text: 'si', tag: 'possessive', meaning: 'son' }] },
          { token: 'onu', frenchTranslation: 'le', chips: [{ text: 'o', tag: 'root', meaning: 'lui' }, { text: 'nu', tag: 'case', meaning: 'accusatif' }] },
          { token: 'güler', frenchTranslation: 'souriant', chips: [{ text: 'gül', tag: 'root', meaning: 'sourire' }, { text: 'er', tag: 'derivation', meaning: 'participe' }] },
          { token: 'yüzle', frenchTranslation: 'avec visage', chips: [{ text: 'yüz', tag: 'root', meaning: 'visage' }, { text: 'le', tag: 'case', meaning: 'instrumental' }] },
          { token: 'karşıladı.', frenchTranslation: 'a accueilli.', chips: [{ text: 'karşı', tag: 'root', meaning: 'en face' }, { text: 'ladı', tag: 'tense', meaning: 'passé' }] }
        ]
      },
      {
        id: 's-a2-s1-5',
        turkish: "Babaannesi odun fırınında taze ev ekmeği pişirmişti.",
        french: "Sa grand-mère avait cuit du pain maison frais dans le four à bois.",
        tokens: [
          { token: 'Babaannesi', frenchTranslation: 'Sa grand-mère', chips: [{ text: 'babaanne', tag: 'root', meaning: 'grand-mère' }, { text: 'si', tag: 'possessive', meaning: 'sa' }] },
          { token: 'odun', frenchTranslation: 'bois', chips: [{ text: 'odun', tag: 'root', meaning: 'bois' }] },
          { token: 'fırınında', frenchTranslation: 'dans son four', chips: [{ text: 'fırın', tag: 'root', meaning: 'four' }, { text: 'ında', tag: 'case', meaning: 'locatif' }] },
          { token: 'taze', frenchTranslation: 'frais', chips: [{ text: 'taze', tag: 'root', meaning: 'frais' }] },
          { token: 'ev ekmeği', frenchTranslation: 'pain maison', chips: [{ text: 'ev', tag: 'root', meaning: 'maison' }, { text: 'ekmek', tag: 'root', meaning: 'pain' }] },
          { token: 'pişirmişti.', frenchTranslation: 'avait cuit.', chips: [{ text: 'pişir', tag: 'root', meaning: 'cuire' }, { text: 'mişti', tag: 'tense', meaning: 'plus-que-parfait' }] }
        ]
      },
      {
        id: 's-a2-s1-6',
        turkish: "Şehrin gürültüsünden uzak bu sessiz akşam Mustafa'ya büyük bir huzur verdi.",
        french: "Cette soirée paisible loin du bruit de la ville a apporté une grande sérénité à Mustafa.",
        tokens: [
          { token: 'Şehrin', frenchTranslation: 'De la ville', chips: [{ text: 'şehir', tag: 'root', meaning: 'ville' }, { text: 'in', tag: 'case', meaning: 'génitif' }] },
          { token: 'gürültüsünden', frenchTranslation: 'de son bruit', chips: [{ text: 'gürültü', tag: 'root', meaning: 'bruit' }, { text: 'sünden', tag: 'case', meaning: 'ablatif' }] },
          { token: 'uzak', frenchTranslation: 'loin', chips: [{ text: 'uzak', tag: 'root', meaning: 'loin' }] },
          { token: 'bu', frenchTranslation: 'ce', chips: [{ text: 'bu', tag: 'root', meaning: 'ce' }] },
          { token: 'sessiz', frenchTranslation: 'silencieux', chips: [{ text: 'ses', tag: 'root', meaning: 'son' }, { text: 'siz', tag: 'derivation', meaning: 'sans' }] },
          { token: 'akşam', frenchTranslation: 'soir', chips: [{ text: 'akşam', tag: 'root', meaning: 'soir' }] },
          { token: "Mustafa'ya", frenchTranslation: 'à Mustafa', chips: [{ text: 'Mustafa', tag: 'root', meaning: 'Mustafa' }, { text: 'ya', tag: 'case', meaning: 'datif' }] },
          { token: 'büyük', frenchTranslation: 'grande', chips: [{ text: 'büyük', tag: 'root', meaning: 'grand' }] },
          { token: 'bir', frenchTranslation: 'une', chips: [{ text: 'bir', tag: 'root', meaning: 'une' }] },
          { token: 'huzur', frenchTranslation: 'paix', chips: [{ text: 'huzur', tag: 'root', meaning: 'paix' }] },
          { token: 'verdi.', frenchTranslation: 'a donné.', chips: [{ text: 'ver', tag: 'root', meaning: 'donner' }, { text: 'di', tag: 'tense', meaning: 'passé' }] }
        ]
      }
    ]
  },
  {
    id: 'immersion-a2-article-1',
    title: "İstanbul'da Günlük Yaşam",
    level: 'A2',
    cefrLevel: 'A2',
    type: 'article',
    description: "Un article descriptif illustrant la vie quotidienne, la traversée du Bosphore et l'ambiance des quartiers d'Istanbul.",
    topic: 'Culture & Tourisme',
    sentences: [
      {
        id: 's-a2-a1-1',
        turkish: "İstanbul, tarihi ve kültürel zenginliğiyle ünlü büyük bir şehirdir.",
        french: "Istanbul est une grande ville célèbre pour sa richesse historique et culturelle.",
        tokens: [
          { token: 'İstanbul,', frenchTranslation: 'Istanbul,', chips: [{ text: 'İstanbul', tag: 'root', meaning: "ville d'Istanbul" }] },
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
        turkish: "Her sabah binlerce insan Boğaz vapurlarına binerek Asya'dan Avrupa'ya seyahat eder.",
        french: "Chaque matin, des milliers de personnes prennent les ferries du Bosphore pour voyager d'Asie en Europe.",
        tokens: [
          { token: 'Her', frenchTranslation: 'Chaque', chips: [{ text: 'her', tag: 'root', meaning: 'chaque' }] },
          { token: 'sabah', frenchTranslation: 'matin', chips: [{ text: 'sabah', tag: 'root', meaning: 'matin' }] },
          { token: 'binlerce', frenchTranslation: 'des milliers de', chips: [{ text: 'bin', tag: 'root', meaning: 'mille' }, { text: 'lerce', tag: 'derivation', meaning: 'des milliers' }] },
          { token: 'insan', frenchTranslation: 'personnes', chips: [{ text: 'insan', tag: 'root', meaning: 'humain/personne' }] },
          { token: 'Boğaz', frenchTranslation: 'du Bosphore', chips: [{ text: 'Boğaz', tag: 'root', meaning: 'Bosphore' }] },
          { token: 'vapurlarına', frenchTranslation: 'à leurs ferries', chips: [{ text: 'vapur', tag: 'root', meaning: 'ferry/bateau' }, { text: 'ları', tag: 'possessive', meaning: 'leurs' }, { text: 'na', tag: 'case', meaning: 'datif (à/vers)' }] },
          { token: 'binerek', frenchTranslation: 'en montant', chips: [{ text: 'bin', tag: 'root', meaning: 'monter' }, { text: 'erek', tag: 'derivation', meaning: 'gérondif (en faisant)' }] },
          { token: "Asya'dan", frenchTranslation: "depuis l'Asie", chips: [{ text: 'Asya', tag: 'root', meaning: 'Asie' }, { text: 'dan', tag: 'case', meaning: 'ablatif (de/depuis)' }] },
          { token: "Avrupa'ya", frenchTranslation: "vers l'Europe", chips: [{ text: 'Avrupa', tag: 'root', meaning: 'Europe' }, { text: 'ya', tag: 'case', meaning: 'datif (vers)' }] },
          { token: 'seyahat eder.', frenchTranslation: 'voyagent.', chips: [{ text: 'seyahat', tag: 'root', meaning: 'voyage' }, { text: 'eder', tag: 'root', meaning: 'fait' }] }
        ]
      },
      {
        id: 's-a2-a1-3',
        turkish: "Tarihi Yarımada'da yer alan Ayasofya ve Sultanahmet Camii ziyaretçileri büyülemektedir.",
        french: "Sainte-Sophie et la Mosquée Bleue situées sur la Péninsule Historique émerveillent les visiteurs.",
        tokens: [
          { token: 'Tarihi', frenchTranslation: 'Historique', chips: [{ text: 'tarih', tag: 'root', meaning: 'histoire' }, { text: 'i', tag: 'derivation', meaning: 'adjectival' }] },
          { token: "Yarımada'da", frenchTranslation: 'sur la Péninsule', chips: [{ text: 'yarımada', tag: 'root', meaning: 'péninsule' }, { text: 'da', tag: 'case', meaning: 'locatif (sur)' }] },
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
        turkish: "Kapalıçarşı'da geleneksel Türk çayı içmek ve baharat kokularını hissetmek unutulmaz bir deneyimdir.",
        french: "Boire du thé turc traditionnel au Grand Bazar et sentir le parfum des épices est une expérience inoubliable.",
        tokens: [
          { token: "Kapalıçarşı'da", frenchTranslation: 'au Grand Bazar', chips: [{ text: 'Kapalıçarşı', tag: 'root', meaning: 'Grand Bazar' }, { text: 'da', tag: 'case', meaning: 'locatif (dans/à)' }] },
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
        turkish: "Mahalle kültürünün hâlâ yaşadığı Kadıköy sokaklarında sıcak ve samimi sohbetler edilir.",
        french: "Dans les rues de Kadıköy où la culture de quartier vit toujours, des conversations chaleureuses et sincères s'engagent.",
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
        turkish: "Akşamları Boğaz kenarında taze balık yemek ve gün batımını izlemek kent yaşamının ayrılmaz parçasıdır.",
        french: "Le soir, manger du poisson frais au bord du Bosphore et regarder le coucher du soleil fait partie intégrante de la vie urbaine.",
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
    description: "Une conversation chez l'agent immobilier pour louer un appartement dans le centre-ville.",
    topic: 'Logement & Services',
    sentences: [
      {
        id: 's-b1-d1-1',
        speaker: 'Müşteri',
        turkish: "Şehir merkezine yakın, iki odalı bir daire arıyorum.",
        french: "Je cherche un appartement de deux pièces proche du centre-ville.",
        tokens: [
          { token: 'Şehir', frenchTranslation: 'Ville', chips: [{ text: 'şehir', tag: 'root', meaning: 'ville' }] },
          { token: 'merkezine', frenchTranslation: 'à son centre', chips: [{ text: 'merkez', tag: 'root', meaning: 'centre' }, { text: 'ine', tag: 'case', meaning: 'datif' }] },
          { token: 'yakın,', frenchTranslation: 'proche,', chips: [{ text: 'yakın', tag: 'root', meaning: 'proche' }] },
          { token: 'iki', frenchTranslation: 'deux', chips: [{ text: 'iki', tag: 'root', meaning: 'deux' }] },
          { token: 'odalı', frenchTranslation: 'avec pièces', chips: [{ text: 'oda', tag: 'root', meaning: 'pièce' }, { text: 'lı', tag: 'derivation', meaning: 'avec' }] },
          { token: 'bir', frenchTranslation: 'un', chips: [{ text: 'bir', tag: 'root', meaning: 'un' }] },
          { token: 'daire', frenchTranslation: 'appartement', chips: [{ text: 'daire', tag: 'root', meaning: 'appartement' }] },
          { token: 'arıyorum.', frenchTranslation: 'je cherche.', chips: [{ text: 'ara', tag: 'root', meaning: 'chercher' }, { text: 'yorum', tag: 'person', meaning: 'je cherche' }] }
        ]
      },
      {
        id: 's-b1-d1-2',
        speaker: 'Emlakçı',
        turkish: "Moda mahallesinde deniz manzaralı, çok aydınlık güzel bir dairemiz var.",
        french: "Dans le quartier de Moda, nous avons un très bel appartement lumineux avec vue sur la mer.",
        tokens: [
          { token: 'Moda', frenchTranslation: 'Moda', chips: [{ text: 'Moda', tag: 'root', meaning: 'quartier Moda' }] },
          { token: 'mahallesinde', frenchTranslation: 'dans son quartier', chips: [{ text: 'mahalle', tag: 'root', meaning: 'quartier' }, { text: 'sinde', tag: 'case', meaning: 'locatif' }] },
          { token: 'deniz', frenchTranslation: 'mer', chips: [{ text: 'deniz', tag: 'root', meaning: 'mer' }] },
          { token: 'manzaralı,', frenchTranslation: 'avec vue,', chips: [{ text: 'manzara', tag: 'root', meaning: 'vue' }, { text: 'lı', tag: 'derivation', meaning: 'avec' }] },
          { token: 'çok', frenchTranslation: 'très', chips: [{ text: 'çok', tag: 'root', meaning: 'très' }] },
          { token: 'aydınlık', frenchTranslation: 'lumineux', chips: [{ text: 'aydın', tag: 'root', meaning: 'clair' }, { text: 'lık', tag: 'derivation', meaning: 'qualité' }] },
          { token: 'güzel', frenchTranslation: 'beau', chips: [{ text: 'güzel', tag: 'root', meaning: 'beau' }] },
          { token: 'bir', frenchTranslation: 'un', chips: [{ text: 'bir', tag: 'root', meaning: 'un' }] },
          { token: 'dairemiz', frenchTranslation: 'notre appartement', chips: [{ text: 'daire', tag: 'root', meaning: 'appartement' }, { text: 'miz', tag: 'possessive', meaning: 'notre' }] },
          { token: 'var.', frenchTranslation: 'existe.', chips: [{ text: 'var', tag: 'root', meaning: 'il y a' }] }
        ]
      },
      {
        id: 's-b1-d1-3',
        speaker: 'Müşteri',
        turkish: "Aylık kirası ne kadar ve aidat dahil mi?",
        french: "Quel est le loyer mensuel et les charges sont-elles incluses ?",
        tokens: [
          { token: 'Aylık', frenchTranslation: 'Mensuel', chips: [{ text: 'ay', tag: 'root', meaning: 'mois' }, { text: 'lık', tag: 'derivation', meaning: 'mensuel' }] },
          { token: 'kirası', frenchTranslation: 'son loyer', chips: [{ text: 'kira', tag: 'root', meaning: 'loyer' }, { text: 'sı', tag: 'possessive', meaning: 'son' }] },
          { token: 'ne kadar', frenchTranslation: 'combien', chips: [{ text: 'ne kadar', tag: 'root', meaning: 'combien' }] },
          { token: 've', frenchTranslation: 'et', chips: [{ text: 've', tag: 'root', meaning: 'et' }] },
          { token: 'aidat', frenchTranslation: 'charges', chips: [{ text: 'aidat', tag: 'root', meaning: 'charges' }] },
          { token: 'dahil mi?', frenchTranslation: 'inclus ?', chips: [{ text: 'dahil', tag: 'root', meaning: 'inclus' }, { text: 'mi', tag: 'question', meaning: 'est-ce que' }] }
        ]
      },
      {
        id: 's-b1-d1-4',
        speaker: 'Emlakçı',
        turkish: "Kira yirmi bin lira, bina aidatı ise bin beş yüz liradır.",
        french: "Le loyer est de vingt mille liras, et les charges d'immeuble sont de mille cinq cents liras.",
        tokens: [
          { token: 'Kira', frenchTranslation: 'Le loyer', chips: [{ text: 'kira', tag: 'root', meaning: 'loyer' }] },
          { token: 'yirmi bin', frenchTranslation: 'vingt mille', chips: [{ text: 'yirmi', tag: 'root', meaning: '20' }, { text: 'bin', tag: 'root', meaning: '1000' }] },
          { token: 'lira,', frenchTranslation: 'lira,', chips: [{ text: 'lira', tag: 'root', meaning: 'lira' }] },
          { token: 'bina', frenchTranslation: 'bâtiment', chips: [{ text: 'bina', tag: 'root', meaning: 'bâtiment' }] },
          { token: 'aidatı', frenchTranslation: 'ses charges', chips: [{ text: 'aidat', tag: 'root', meaning: 'charges' }, { text: 'ı', tag: 'possessive', meaning: 'ses' }] },
          { token: 'ise', frenchTranslation: 'quant à', chips: [{ text: 'ise', tag: 'modal', meaning: 'quant à' }] },
          { token: 'bin beş yüz', frenchTranslation: '1500', chips: [{ text: 'bin', tag: 'root', meaning: '1000' }, { text: 'beş yüz', tag: 'root', meaning: '500' }] },
          { token: 'liradır.', frenchTranslation: 'est en liras.', chips: [{ text: 'lira', tag: 'root', meaning: 'lira' }, { text: 'dır', tag: 'modal', meaning: 'est' }] }
        ]
      },
      {
        id: 's-b1-d1-5',
        speaker: 'Müşteri',
        turkish: "Daireyi öğleden sonra saat üçte görebilir miyim?",
        french: "Puis-je voir l'appartement cet après-midi à trois heures ?",
        tokens: [
          { token: 'Daireyi', frenchTranslation: "L'appartement", chips: [{ text: 'daire', tag: 'root', meaning: 'appartement' }, { text: 'yi', tag: 'case', meaning: 'accusatif' }] },
          { token: 'öğleden sonra', frenchTranslation: 'après-midi', chips: [{ text: 'öğle', tag: 'root', meaning: 'midi' }, { text: 'den sonra', tag: 'case', meaning: 'après' }] },
          { token: 'saat üçte', frenchTranslation: 'à 3h', chips: [{ text: 'saat', tag: 'root', meaning: 'heure' }, { text: 'üçte', tag: 'case', meaning: 'à 3h' }] },
          { token: 'görebilir miyim?', frenchTranslation: 'puis-je voir ?', chips: [{ text: 'gör', tag: 'root', meaning: 'voir' }, { text: 'ebilir', tag: 'modal', meaning: 'pouvoir' }, { text: 'miyim', tag: 'question', meaning: 'puis-je' }] }
        ]
      },
      {
        id: 's-b1-d1-6',
        speaker: 'Emlakçı',
        turkish: "Tabii ki, ev sahibi de o saatte dairede olacak.",
        french: "Bien sûr, le propriétaire sera également dans l'appartement à cette heure-là.",
        tokens: [
          { token: 'Tabii ki,', frenchTranslation: 'Bien sûr,', chips: [{ text: 'tabii ki', tag: 'root', meaning: 'bien sûr' }] },
          { token: 'ev sahibi', frenchTranslation: 'propriétaire', chips: [{ text: 'ev', tag: 'root', meaning: 'maison' }, { text: 'sahibi', tag: 'root', meaning: 'propriétaire' }] },
          { token: 'de', frenchTranslation: 'aussi', chips: [{ text: 'de', tag: 'root', meaning: 'aussi' }] },
          { token: 'o saatte', frenchTranslation: 'à cette heure', chips: [{ text: 'o', tag: 'root', meaning: 'cette' }, { text: 'saat', tag: 'root', meaning: 'heure' }, { text: 'te', tag: 'case', meaning: 'locatif' }] },
          { token: 'dairede', frenchTranslation: "dans l'appartement", chips: [{ text: 'daire', tag: 'root', meaning: 'appartement' }, { text: 'de', tag: 'case', meaning: 'locatif' }] },
          { token: 'olacak.', frenchTranslation: 'sera.', chips: [{ text: 'ol', tag: 'root', meaning: 'être' }, { text: 'acak', tag: 'tense', meaning: 'futur' }] }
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
    description: "Une histoire captivante sur la découverte d'un vieux sac mystérieux dans un grenier.",
    topic: 'Mystère & Souvenirs',
    sentences: [
      {
        id: 's-b1-s1-1',
        turkish: "Eski evin tavan arasında tozlu bir çanta buldum.",
        french: "J'ai trouvé un sac poussiéreux dans le grenier de la vieille maison.",
        tokens: [
          { token: 'Eski', frenchTranslation: 'Vieille', chips: [{ text: 'eski', tag: 'root', meaning: 'vieux' }] },
          { token: 'evin', frenchTranslation: 'de la maison', chips: [{ text: 'ev', tag: 'root', meaning: 'maison' }, { text: 'in', tag: 'case', meaning: 'génitif' }] },
          { token: 'tavan', frenchTranslation: 'grenier', chips: [{ text: 'tavan', tag: 'root', meaning: 'plafond' }] },
          { token: 'arasında', frenchTranslation: 'dans', chips: [{ text: 'ara', tag: 'root', meaning: 'intervalle' }, { text: 'sında', tag: 'case', meaning: 'locatif' }] },
          { token: 'tozlu', frenchTranslation: 'poussiéreux', chips: [{ text: 'toz', tag: 'root', meaning: 'poussière' }, { text: 'lu', tag: 'derivation', meaning: 'avec' }] },
          { token: 'bir', frenchTranslation: 'un', chips: [{ text: 'bir', tag: 'root', meaning: 'un' }] },
          { token: 'çanta', frenchTranslation: 'sac', chips: [{ text: 'çanta', tag: 'root', meaning: 'sac' }] },
          { token: 'buldum.', frenchTranslation: "j'ai trouvé.", chips: [{ text: 'bul', tag: 'root', meaning: 'trouver' }, { text: 'dum', tag: 'tense', meaning: 'passé' }] }
        ]
      },
      {
        id: 's-b1-s1-2',
        turkish: "Çantanın içinde doksan yıl öncesine ait sararmış mektuplar vardı.",
        french: "À l'intérieur du sac se trouvaient des lettres jaunies datant d'il y a quatre-vingt-dix ans.",
        tokens: [
          { token: 'Çantanın', frenchTranslation: 'Du sac', chips: [{ text: 'çanta', tag: 'root', meaning: 'sac' }, { text: 'nın', tag: 'case', meaning: 'génitif' }] },
          { token: 'içinde', frenchTranslation: "à l'intérieur", chips: [{ text: 'iç', tag: 'root', meaning: 'intérieur' }, { text: 'inde', tag: 'case', meaning: 'locatif' }] },
          { token: 'doksan yıl', frenchTranslation: '90 ans', chips: [{ text: 'doksan', tag: 'root', meaning: '90' }, { text: 'yıl', tag: 'root', meaning: 'an' }] },
          { token: 'öncesine ait', frenchTranslation: "datant d'avant", chips: [{ text: 'önce', tag: 'root', meaning: 'avant' }, { text: 'sine ait', tag: 'case', meaning: 'appartenant à' }] },
          { token: 'sararmış', frenchTranslation: 'jaunies', chips: [{ text: 'sarı', tag: 'root', meaning: 'jaune' }, { text: 'armış', tag: 'derivation', meaning: 'participe' }] },
          { token: 'mektuplar', frenchTranslation: 'des lettres', chips: [{ text: 'mektup', tag: 'root', meaning: 'lettre' }, { text: 'lar', tag: 'plural', meaning: 'pluriel' }] },
          { token: 'vardı.', frenchTranslation: 'il y avait.', chips: [{ text: 'var', tag: 'root', meaning: 'existence' }, { text: 'dı', tag: 'tense', meaning: 'passé' }] }
        ]
      },
      {
        id: 's-b1-s1-3',
        turkish: "Mektupları okudukça dedemin gençlik yıllarındaki aşk hikayesi ortaya çıktı.",
        french: "Au fur et à mesure que je lisais les lettres, l'histoire d'amour de la jeunesse de mon grand-père s'est révélée.",
        tokens: [
          { token: 'Mektupları', frenchTranslation: 'Les lettres', chips: [{ text: 'mektup', tag: 'root', meaning: 'lettre' }, { text: 'ları', tag: 'case', meaning: 'accusatif pluriel' }] },
          { token: 'okudukça', frenchTranslation: 'en lisant', chips: [{ text: 'oku', tag: 'root', meaning: 'lire' }, { text: 'dukça', tag: 'derivation', meaning: 'au fur et à mesure' }] },
          { token: 'dedemin', frenchTranslation: 'de mon grand-père', chips: [{ text: 'dede', tag: 'root', meaning: 'grand-père' }, { text: 'min', tag: 'possessive', meaning: 'génitif' }] },
          { token: 'gençlik', frenchTranslation: 'jeunesse', chips: [{ text: 'genç', tag: 'root', meaning: 'jeune' }, { text: 'lik', tag: 'derivation', meaning: 'période' }] },
          { token: 'yıllarındaki', frenchTranslation: 'dans ses années', chips: [{ text: 'yıl', tag: 'root', meaning: 'année' }, { text: 'larındaki', tag: 'derivation', meaning: 'qui était dans' }] },
          { token: 'aşk', frenchTranslation: 'amour', chips: [{ text: 'aşk', tag: 'root', meaning: 'amour' }] },
          { token: 'hikayesi', frenchTranslation: 'son histoire', chips: [{ text: 'hikaye', tag: 'root', meaning: 'histoire' }, { text: 'si', tag: 'possessive', meaning: 'sa' }] },
          { token: 'ortaya çıktı.', frenchTranslation: 'a émergé.', chips: [{ text: 'ortaya', tag: 'root', meaning: 'au milieu' }, { text: 'çıktı', tag: 'root', meaning: 'est sorti' }] }
        ]
      },
      {
        id: 's-b1-s1-4',
        turkish: "İki sevdalı savaş yıllarında birbirlerine duygu dolu şiirler yazmışlardı.",
        french: "Les deux amoureux s'étaient écrit des poèmes passionnés pendant les années de guerre.",
        tokens: [
          { token: 'İki', frenchTranslation: 'Deux', chips: [{ text: 'iki', tag: 'root', meaning: '2' }] },
          { token: 'sevdalı', frenchTranslation: 'amoureux', chips: [{ text: 'sevda', tag: 'root', meaning: 'passion' }, { text: 'lı', tag: 'derivation', meaning: 'doté de' }] },
          { token: 'savaş', frenchTranslation: 'guerre', chips: [{ text: 'savaş', tag: 'root', meaning: 'guerre' }] },
          { token: 'yıllarında', frenchTranslation: 'dans ses années', chips: [{ text: 'yıl', tag: 'root', meaning: 'année' }, { text: 'larında', tag: 'case', meaning: 'locatif' }] },
          { token: 'birbirlerine', frenchTranslation: "l'un à l'autre", chips: [{ text: 'birbiri', tag: 'root', meaning: "l'un l'autre" }, { text: 'lerine', tag: 'case', meaning: 'datif' }] },
          { token: 'duygu dolu', frenchTranslation: "plein d'émotion", chips: [{ text: 'duygu', tag: 'root', meaning: 'émotion' }, { text: 'dolu', tag: 'root', meaning: 'plein' }] },
          { token: 'şiirler', frenchTranslation: 'des poèmes', chips: [{ text: 'şiir', tag: 'root', meaning: 'poème' }, { text: 'ler', tag: 'plural', meaning: 'pluriel' }] },
          { token: 'yazmışlardı.', frenchTranslation: 'avaient écrit.', chips: [{ text: 'yaz', tag: 'root', meaning: 'écrire' }, { text: 'mışlardı', tag: 'tense', meaning: 'plus-que-parfait' }] }
        ]
      },
      {
        id: 's-b1-s1-5',
        turkish: "Bu tarihi belgeler ailemizin geçmişine ışık tutan paha biçilmez bir hazinedir.",
        french: "Ces documents historiques sont un trésor inestimable qui éclaire le passé de notre famille.",
        tokens: [
          { token: 'Bu', frenchTranslation: 'Ces', chips: [{ text: 'bu', tag: 'root', meaning: 'ce' }] },
          { token: 'tarihi', frenchTranslation: 'historiques', chips: [{ text: 'tarih', tag: 'root', meaning: 'histoire' }, { text: 'i', tag: 'derivation', meaning: 'adjectival' }] },
          { token: 'belgeler', frenchTranslation: 'documents', chips: [{ text: 'belge', tag: 'root', meaning: 'document' }, { text: 'ler', tag: 'plural', meaning: 'pluriel' }] },
          { token: 'ailemizin', frenchTranslation: 'de notre famille', chips: [{ text: 'aile', tag: 'root', meaning: 'famille' }, { text: 'mizin', tag: 'possessive', meaning: 'génitif' }] },
          { token: 'geçmişine', frenchTranslation: 'à son passé', chips: [{ text: 'geçmiş', tag: 'root', meaning: 'passé' }, { text: 'ine', tag: 'case', meaning: 'datif' }] },
          { token: 'ışık tutan', frenchTranslation: 'qui éclaire', chips: [{ text: 'ışık', tag: 'root', meaning: 'lumière' }, { text: 'tutan', tag: 'derivation', meaning: 'tenant' }] },
          { token: 'paha biçilmez', frenchTranslation: 'inestimable', chips: [{ text: 'paha', tag: 'root', meaning: 'prix' }, { text: 'biçilmez', tag: 'derivation', meaning: 'inestimable' }] },
          { token: 'bir', frenchTranslation: 'un', chips: [{ text: 'bir', tag: 'root', meaning: 'un' }] },
          { token: 'hazinedir.', frenchTranslation: 'est un trésor.', chips: [{ text: 'hazine', tag: 'root', meaning: 'trésor' }, { text: 'dir', tag: 'modal', meaning: 'est' }] }
        ]
      },
      {
        id: 's-b1-s1-6',
        turkish: "Mektupları dikkatle katlayıp ahşap kutuda saklamaya karar verdim.",
        french: "J'ai décidé de plier soigneusement les lettres et de les conserver dans une boîte en bois.",
        tokens: [
          { token: 'Mektupları', frenchTranslation: 'Les lettres', chips: [{ text: 'mektup', tag: 'root', meaning: 'lettre' }, { text: 'ları', tag: 'case', meaning: 'accusatif pluriel' }] },
          { token: 'dikkatle', frenchTranslation: 'avec soin', chips: [{ text: 'dikkat', tag: 'root', meaning: 'attention' }, { text: 'le', tag: 'case', meaning: 'instrumental' }] },
          { token: 'katlayıp', frenchTranslation: 'en pliant', chips: [{ text: 'katla', tag: 'root', meaning: 'plier' }, { text: 'yıp', tag: 'derivation', meaning: 'gérondif' }] },
          { token: 'ahşap', frenchTranslation: 'en bois', chips: [{ text: 'ahşap', tag: 'root', meaning: 'bois' }] },
          { token: 'kutuda', frenchTranslation: 'dans la boîte', chips: [{ text: 'kutu', tag: 'root', meaning: 'boîte' }, { text: 'da', tag: 'case', meaning: 'locatif' }] },
          { token: 'saklamaya', frenchTranslation: 'à conserver', chips: [{ text: 'sakla', tag: 'root', meaning: 'cacher/garder' }, { text: 'maya', tag: 'case', meaning: 'datif' }] },
          { token: 'karar verdim.', frenchTranslation: "j'ai décidé.", chips: [{ text: 'karar', tag: 'root', meaning: 'décision' }, { text: 'verdim', tag: 'tense', meaning: 'passé' }] }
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
    description: "Un aperçu culturel sur le rôle central du thé dans la sociabilité turque.",
    topic: 'Tradition & Société',
    sentences: [
      {
        id: 's-b1-a1-1',
        turkish: "Çay, Türk toplumunda misafirperverliğin ve dostluğun en önemli simgesidir.",
        french: "Le thé est le symbole le plus important de l'hospitalité et de l'amitié dans la société turque.",
        tokens: [
          { token: 'Çay,', frenchTranslation: 'Le thé,', chips: [{ text: 'çay', tag: 'root', meaning: 'thé' }] },
          { token: 'Türk', frenchTranslation: 'turque', chips: [{ text: 'Türk', tag: 'root', meaning: 'Turc' }] },
          { token: 'toplumunda', frenchTranslation: 'dans sa société', chips: [{ text: 'toplum', tag: 'root', meaning: 'société' }, { text: 'unda', tag: 'case', meaning: 'locatif' }] },
          { token: 'misafirperverliğin', frenchTranslation: "de l'hospitalité", chips: [{ text: 'misafirperver', tag: 'root', meaning: 'hospitalier' }, { text: 'liğin', tag: 'case', meaning: 'génitif' }] },
          { token: 've', frenchTranslation: 'et', chips: [{ text: 've', tag: 'root', meaning: 'et' }] },
          { token: 'dostluğun', frenchTranslation: "de l'amitié", chips: [{ text: 'dost', tag: 'root', meaning: 'ami' }, { text: 'luğun', tag: 'case', meaning: 'génitif' }] },
          { token: 'en', frenchTranslation: 'le plus', chips: [{ text: 'en', tag: 'root', meaning: 'superlatif' }] },
          { token: 'önemli', frenchTranslation: 'important', chips: [{ text: 'önem', tag: 'root', meaning: 'importance' }, { text: 'li', tag: 'derivation', meaning: 'avec' }] },
          { token: 'simgesidir.', frenchTranslation: 'est son symbole.', chips: [{ text: 'simge', tag: 'root', meaning: 'symbole' }, { text: 'si', tag: 'possessive', meaning: 'son' }, { text: 'dir', tag: 'modal', meaning: 'est' }] }
        ]
      },
      {
        id: 's-b1-a1-2',
        turkish: "Türkiye dünyada kişi başına en çok çay tüketilen ülkelerin başında gelir.",
        french: "La Turquie figure en tête des pays consommant le plus de thé par habitant au monde.",
        tokens: [
          { token: 'Türkiye', frenchTranslation: 'La Turquie', chips: [{ text: 'Türkiye', tag: 'root', meaning: 'Turquie' }] },
          { token: 'dünyada', frenchTranslation: 'dans le monde', chips: [{ text: 'dünya', tag: 'root', meaning: 'monde' }, { text: 'da', tag: 'case', meaning: 'locatif' }] },
          { token: 'kişi başına', frenchTranslation: 'par personne', chips: [{ text: 'kişi', tag: 'root', meaning: 'personne' }, { text: 'başına', tag: 'case', meaning: 'par tête' }] },
          { token: 'en çok', frenchTranslation: 'le plus', chips: [{ text: 'en çok', tag: 'root', meaning: 'le plus' }] },
          { token: 'çay', frenchTranslation: 'thé', chips: [{ text: 'çay', tag: 'root', meaning: 'thé' }] },
          { token: 'tüketilen', frenchTranslation: 'consommé', chips: [{ text: 'tüket', tag: 'root', meaning: 'consommer' }, { text: 'ilen', tag: 'derivation', meaning: 'passif participe' }] },
          { token: 'ülkelerin', frenchTranslation: 'des pays', chips: [{ text: 'ülke', tag: 'root', meaning: 'pays' }, { text: 'lerin', tag: 'case', meaning: 'génitif' }] },
          { token: 'başında gelir.', frenchTranslation: 'vient en tête.', chips: [{ text: 'baş', tag: 'root', meaning: 'tête' }, { text: 'ında', tag: 'case', meaning: 'en tête' }, { text: 'gelir', tag: 'root', meaning: 'vient' }] }
        ]
      },
      {
        id: 's-b1-a1-3',
        turkish: "Çay genellikle çaydanlık adı verilen iki katlı özel bir demlikte pişirilir.",
        french: "Le thé est généralement préparé dans une théière spéciale à deux étages appelée çaydanlık.",
        tokens: [
          { token: 'Çay', frenchTranslation: 'Le thé', chips: [{ text: 'çay', tag: 'root', meaning: 'thé' }] },
          { token: 'genellikle', frenchTranslation: 'généralement', chips: [{ text: 'genel', tag: 'root', meaning: 'général' }, { text: 'likle', tag: 'derivation', meaning: 'adverbe' }] },
          { token: 'çaydanlık', frenchTranslation: 'théière', chips: [{ text: 'çay', tag: 'root', meaning: 'thé' }, { text: 'danlık', tag: 'derivation', meaning: 'récipient à thé' }] },
          { token: 'adı verilen', frenchTranslation: 'nommé', chips: [{ text: 'ad', tag: 'root', meaning: 'nom' }, { text: 'verilen', tag: 'derivation', meaning: 'donné' }] },
          { token: 'iki katlı', frenchTranslation: 'à deux étages', chips: [{ text: 'iki', tag: 'root', meaning: '2' }, { text: 'katlı', tag: 'derivation', meaning: 'étage' }] },
          { token: 'özel', frenchTranslation: 'spéciale', chips: [{ text: 'özel', tag: 'root', meaning: 'spécial' }] },
          { token: 'bir demlikte', frenchTranslation: 'dans une théière', chips: [{ text: 'dem', tag: 'root', meaning: 'infusion' }, { text: 'likte', tag: 'case', meaning: 'locatif' }] },
          { token: 'pişirilir.', frenchTranslation: 'est infusé.', chips: [{ text: 'pişir', tag: 'root', meaning: 'cuire' }, { text: 'ilir', tag: 'derivation', meaning: 'passif' }] }
        ]
      },
      {
        id: 's-b1-a1-4',
        turkish: "İnce belli cam bardaklarda servis edilen çay, tavşan kanı kırmızı rengiyle göz doldurur.",
        french: "Servi dans des verres tulipes en verre fin, le thé séduit par sa couleur rouge sang de lapin.",
        tokens: [
          { token: 'İnce belli', frenchTranslation: 'à taille fine (tulipe)', chips: [{ text: 'ince', tag: 'root', meaning: 'fin' }, { text: 'bel', tag: 'root', meaning: 'taille' }] },
          { token: 'cam', frenchTranslation: 'verre', chips: [{ text: 'cam', tag: 'root', meaning: 'verre' }] },
          { token: 'bardaklarda', frenchTranslation: 'dans verres', chips: [{ text: 'bardak', tag: 'root', meaning: 'verre' }, { text: 'larda', tag: 'case', meaning: 'locatif pluriel' }] },
          { token: 'servis edilen', frenchTranslation: 'servi', chips: [{ text: 'servis', tag: 'root', meaning: 'service' }, { text: 'edilen', tag: 'derivation', meaning: 'fait' }] },
          { token: 'çay,', frenchTranslation: 'thé,', chips: [{ text: 'çay', tag: 'root', meaning: 'thé' }] },
          { token: 'tavşan kanı', frenchTranslation: 'sang de lapin', chips: [{ text: 'tavşan', tag: 'root', meaning: 'lapin' }, { text: 'kanı', tag: 'root', meaning: 'sang' }] },
          { token: 'kırmızı', frenchTranslation: 'rouge', chips: [{ text: 'kırmızı', tag: 'root', meaning: 'rouge' }] },
          { token: 'rengiyle', frenchTranslation: 'avec sa couleur', chips: [{ text: 'renk', tag: 'root', meaning: 'couleur' }, { text: 'iyle', tag: 'case', meaning: 'instrumental' }] },
          { token: 'göz doldurur.', frenchTranslation: 'émerveille les yeux.', chips: [{ text: 'göz', tag: 'root', meaning: 'œil' }, { text: 'doldurur', tag: 'root', meaning: 'remplit' }] }
        ]
      },
      {
        id: 's-b1-a1-5',
        turkish: "Gün boyunca evlerde, iş yerlerinde ve sokak başlarında taze çaylar aralıksız ikram edilir.",
        french: "Tout au long de la journée, le thé frais est offert sans interruption dans les maisons, les bureaux et au coin des rues.",
        tokens: [
          { token: 'Gün boyunca', frenchTranslation: 'toute la journée', chips: [{ text: 'gün', tag: 'root', meaning: 'jour' }, { text: 'boyunca', tag: 'derivation', meaning: 'durant' }] },
          { token: 'evlerde,', frenchTranslation: 'dans les maisons,', chips: [{ text: 'ev', tag: 'root', meaning: 'maison' }, { text: 'lerde', tag: 'case', meaning: 'locatif' }] },
          { token: 'iş yerlerinde', frenchTranslation: 'dans les bureaux', chips: [{ text: 'iş yeri', tag: 'root', meaning: 'lieu de travail' }, { text: 'nde', tag: 'case', meaning: 'locatif' }] },
          { token: 've', frenchTranslation: 'et', chips: [{ text: 've', tag: 'root', meaning: 'et' }] },
          { token: 'sokak başlarında', frenchTranslation: 'aux coins de rue', chips: [{ text: 'sokak başı', tag: 'root', meaning: 'coin de rue' }, { text: 'nda', tag: 'case', meaning: 'locatif' }] },
          { token: 'taze', frenchTranslation: 'frais', chips: [{ text: 'taze', tag: 'root', meaning: 'frais' }] },
          { token: 'çaylar', frenchTranslation: 'thés', chips: [{ text: 'çay', tag: 'root', meaning: 'thé' }, { text: 'lar', tag: 'plural', meaning: 'pluriel' }] },
          { token: 'aralıksız', frenchTranslation: 'sans pause', chips: [{ text: 'aralık', tag: 'root', meaning: 'pause' }, { text: 'sız', tag: 'derivation', meaning: 'sans' }] },
          { token: 'ikram edilir.', frenchTranslation: 'est offert.', chips: [{ text: 'ikram', tag: 'root', meaning: 'offre' }, { text: 'edilir', tag: 'derivation', meaning: 'passif' }] }
        ]
      },
      {
        id: 's-b1-a1-6',
        turkish: "Türk kültüründe Çaysız sohbet, aysız geceye benzer sözü bu geleneğin derinliğini özetler.",
        french: "Dans la culture turque, le dicton Une conversation sans thé ressemble à une nuit sans lune résume la profondeur de cette tradition.",
        tokens: [
          { token: 'Türk', frenchTranslation: 'Turque', chips: [{ text: 'Türk', tag: 'root', meaning: 'Turc' }] },
          { token: 'kültüründe', frenchTranslation: 'dans sa culture', chips: [{ text: 'kültür', tag: 'root', meaning: 'culture' }, { text: 'ünde', tag: 'case', meaning: 'locatif' }] },
          { token: 'Çaysız', frenchTranslation: 'Sans thé', chips: [{ text: 'çay', tag: 'root', meaning: 'thé' }, { text: 'sız', tag: 'derivation', meaning: 'sans' }] },
          { token: 'sohbet,', frenchTranslation: 'discussion,', chips: [{ text: 'sohbet', tag: 'root', meaning: 'discussion' }] },
          { token: 'aysız', frenchTranslation: 'sans lune', chips: [{ text: 'ay', tag: 'root', meaning: 'lune' }, { text: 'sız', tag: 'derivation', meaning: 'sans' }] },
          { token: 'geceye', frenchTranslation: 'à la nuit', chips: [{ text: 'gece', tag: 'root', meaning: 'nuit' }, { text: 'ye', tag: 'case', meaning: 'datif' }] },
          { token: 'benzer', frenchTranslation: 'ressemble', chips: [{ text: 'benzey', tag: 'root', meaning: 'ressembler' }, { text: 'er', tag: 'tense', meaning: 'aoriste' }] },
          { token: 'sözü', frenchTranslation: 'sa parole', chips: [{ text: 'söz', tag: 'root', meaning: 'parole' }, { text: 'ü', tag: 'possessive', meaning: 'sa' }] },
          { token: 'bu geleneğin', frenchTranslation: 'de cette tradition', chips: [{ text: 'bu', tag: 'root', meaning: 'ce' }, { text: 'gelenek', tag: 'root', meaning: 'tradition' }, { text: 'in', tag: 'case', meaning: 'génitif' }] },
          { token: 'derinliğini', frenchTranslation: 'sa profondeur', chips: [{ text: 'derin', tag: 'root', meaning: 'profond' }, { text: 'lik', tag: 'derivation', meaning: 'qualité' }, { text: 'ini', tag: 'case', meaning: 'accusatif' }] },
          { token: 'özetler.', frenchTranslation: 'résume.', chips: [{ text: 'özet', tag: 'root', meaning: 'résumé' }, { text: 'ler', tag: 'derivation', meaning: 'résumer' }] }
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
    description: "Un entretien d'embauche formel dans une grande entreprise technologique d'Istanbul.",
    topic: 'Carrière & Économie',
    sentences: [
      {
        id: 's-b2-d1-1',
        speaker: 'İnsan Kaynakları',
        turkish: "Şirketimizin teknoloji departmanı için başvurunuzu inceledik ve deneyiminizden etkilendik.",
        french: "Nous avons examiné votre candidature pour le département technologie de notre entreprise et avons été impressionnés par votre expérience.",
        tokens: [
          { token: 'Şirketimizin', frenchTranslation: 'De notre entreprise', chips: [{ text: 'şirket', tag: 'root', meaning: 'entreprise' }, { text: 'imizin', tag: 'possessive', meaning: 'génitif' }] },
          { token: 'teknoloji', frenchTranslation: 'technologie', chips: [{ text: 'teknoloji', tag: 'root', meaning: 'technologie' }] },
          { token: 'departmanı', frenchTranslation: 'département', chips: [{ text: 'departman', tag: 'root', meaning: 'département' }, { text: 'ı', tag: 'possessive', meaning: 'son' }] },
          { token: 'için', frenchTranslation: 'pour', chips: [{ text: 'için', tag: 'root', meaning: 'pour' }] },
          { token: 'başvurunuzu', frenchTranslation: 'votre candidature', chips: [{ text: 'başvuru', tag: 'root', meaning: 'candidature' }, { text: 'nuzu', tag: 'case', meaning: 'accusatif' }] },
          { token: 'inceledik', frenchTranslation: 'nous avons examiné', chips: [{ text: 'incele', tag: 'root', meaning: 'examiner' }, { text: 'dik', tag: 'person', meaning: 'nous' }] },
          { token: 've', frenchTranslation: 'et', chips: [{ text: 've', tag: 'root', meaning: 'et' }] },
          { token: 'deneyiminizden', frenchTranslation: 'de votre expérience', chips: [{ text: 'deneyim', tag: 'root', meaning: 'expérience' }, { text: 'inizden', tag: 'case', meaning: 'ablatif' }] },
          { token: 'etkilendik.', frenchTranslation: 'nous avons été impressionnés.', chips: [{ text: 'etki', tag: 'root', meaning: 'effet' }, { text: 'lendik', tag: 'derivation', meaning: 'être influencé' }] }
        ]
      },
      {
        id: 's-b2-d1-2',
        speaker: 'Aday',
        turkish: "Teşekkür ederim, uluslararası projelerde edindiğim tecrübeleri ekibinize aktarmaktan mutluluk duyarım.",
        french: "Merci, je serais ravi de partager avec votre équipe l'expérience acquise dans des projets internationaux.",
        tokens: [
          { token: 'Teşekkür ederim,', frenchTranslation: 'Merci,', chips: [{ text: 'teşekkür ederim', tag: 'root', meaning: 'merci' }] },
          { token: 'uluslararası', frenchTranslation: 'internationaux', chips: [{ text: 'ulus', tag: 'root', meaning: 'nation' }, { text: 'lar arası', tag: 'derivation', meaning: 'international' }] },
          { token: 'projelerde', frenchTranslation: 'dans projets', chips: [{ text: 'proje', tag: 'root', meaning: 'projet' }, { text: 'lerde', tag: 'case', meaning: 'locatif' }] },
          { token: 'edindiğim', frenchTranslation: "que j'ai acquise", chips: [{ text: 'edin', tag: 'root', meaning: 'acquérir' }, { text: 'diğim', tag: 'derivation', meaning: 'participe' }] },
          { token: 'tecrübeleri', frenchTranslation: 'les expériences', chips: [{ text: 'tecrübe', tag: 'root', meaning: 'expérience' }, { text: 'leri', tag: 'case', meaning: 'accusatif' }] },
          { token: 'ekibinize', frenchTranslation: 'à votre équipe', chips: [{ text: 'ekip', tag: 'root', meaning: 'équipe' }, { text: 'inize', tag: 'case', meaning: 'datif' }] },
          { token: 'aktarmaktan', frenchTranslation: 'de transmettre', chips: [{ text: 'aktar', tag: 'root', meaning: 'transmettre' }, { text: 'maktan', tag: 'case', meaning: 'ablatif' }] },
          { token: 'mutluluk', frenchTranslation: 'joie', chips: [{ text: 'mutlu', tag: 'root', meaning: 'heureux' }, { text: 'luk', tag: 'derivation', meaning: 'bonheur' }] },
          { token: 'duyarım.', frenchTranslation: 'je ressentirais.', chips: [{ text: 'duy', tag: 'root', meaning: 'ressentir' }, { text: 'arım', tag: 'person', meaning: 'aoriste je' }] }
        ]
      },
      {
        id: 's-b2-d1-3',
        speaker: 'İnsan Kaynakları',
        turkish: "Kriz anlarında yönetim stratejileriniz ve problem çözme yaklaşımınız nasıldır?",
        french: "Quelles sont vos stratégies de gestion et votre approche de résolution de problèmes en temps de crise ?",
        tokens: [
          { token: 'Kriz', frenchTranslation: 'Crise', chips: [{ text: 'kriz', tag: 'root', meaning: 'crise' }] },
          { token: 'anlarında', frenchTranslation: 'dans ses moments', chips: [{ text: 'an', tag: 'root', meaning: 'moment' }, { text: 'larında', tag: 'case', meaning: 'locatif' }] },
          { token: 'yönetim', frenchTranslation: 'gestion', chips: [{ text: 'yönet', tag: 'root', meaning: 'diriger' }, { text: 'im', tag: 'derivation', meaning: 'gestion' }] },
          { token: 'stratejileriniz', frenchTranslation: 'vos stratégies', chips: [{ text: 'strateji', tag: 'root', meaning: 'stratégie' }, { text: 'leriniz', tag: 'possessive', meaning: 'vos' }] },
          { token: 've', frenchTranslation: 'et', chips: [{ text: 've', tag: 'root', meaning: 'et' }] },
          { token: 'problem', frenchTranslation: 'problème', chips: [{ text: 'problem', tag: 'root', meaning: 'problème' }] },
          { token: 'çözme', frenchTranslation: 'résolution', chips: [{ text: 'çöz', tag: 'root', meaning: 'résoudre' }, { text: 'me', tag: 'derivation', meaning: 'nom de verbe' }] },
          { token: 'yaklaşımınız', frenchTranslation: 'votre approche', chips: [{ text: 'yaklaş', tag: 'root', meaning: 'approcher' }, { text: 'ımınız', tag: 'possessive', meaning: 'votre' }] },
          { token: 'nasıldır?', frenchTranslation: 'comment est-elle ?', chips: [{ text: 'nasıl', tag: 'root', meaning: 'comment' }, { text: 'dır', tag: 'modal', meaning: 'est' }] }
        ]
      },
      {
        id: 's-b2-d1-4',
        speaker: 'Aday',
        turkish: "Öncelikle analitik bir değerlendirme yapıp ekiple şeffaf iletişim kurmayı tercih ederim.",
        french: "Je préfère d'abord faire une évaluation analytique et établir une communication transparente avec l'équipe.",
        tokens: [
          { token: 'Öncelikle', frenchTranslation: "Tout d'abord", chips: [{ text: 'önce', tag: 'root', meaning: 'avant' }, { text: 'likle', tag: 'derivation', meaning: 'adverbe' }] },
          { token: 'analitik', frenchTranslation: 'analytique', chips: [{ text: 'analitik', tag: 'root', meaning: 'analytique' }] },
          { token: 'bir', frenchTranslation: 'une', chips: [{ text: 'bir', tag: 'root', meaning: 'une' }] },
          { token: 'değerlendirme', frenchTranslation: 'évaluation', chips: [{ text: 'değer', tag: 'root', meaning: 'valeur' }, { text: 'lendirme', tag: 'derivation', meaning: 'évaluation' }] },
          { token: 'yapıp', frenchTranslation: 'en faisant', chips: [{ text: 'yap', tag: 'root', meaning: 'faire' }, { text: 'ıp', tag: 'derivation', meaning: 'gérondif' }] },
          { token: 'ekiple', frenchTranslation: "avec l'équipe", chips: [{ text: 'ekip', tag: 'root', meaning: 'équipe' }, { text: 'le', tag: 'case', meaning: 'instrumental' }] },
          { token: 'şeffaf', frenchTranslation: 'transparente', chips: [{ text: 'şeffaf', tag: 'root', meaning: 'transparent' }] },
          { token: 'iletişim', frenchTranslation: 'communication', chips: [{ text: 'iletiş', tag: 'root', meaning: 'communiquer' }, { text: 'im', tag: 'derivation', meaning: 'nom' }] },
          { token: 'kurmayı', frenchTranslation: "d'établir", chips: [{ text: 'kur', tag: 'root', meaning: 'fondér' }, { text: 'mayı', tag: 'case', meaning: 'accusatif' }] },
          { token: 'tercih ederim.', frenchTranslation: 'je préfère.', chips: [{ text: 'tercih', tag: 'root', meaning: 'préférence' }, { text: 'ederim', tag: 'person', meaning: 'je fais' }] }
        ]
      },
      {
        id: 's-b2-d1-5',
        speaker: 'İnsan Kaynakları',
        turkish: "Çok tatmin edici bir yanıt, ikinci aşama mülakatı için haftaya sizinle iletişime geçeceğiz.",
        french: "Une réponse très satisfaisante, nous vous contacterons la semaine prochaine pour la deuxième étape d'entretien.",
        tokens: [
          { token: 'Çok', frenchTranslation: 'Trés', chips: [{ text: 'çok', tag: 'root', meaning: 'très' }] },
          { token: 'tatmin edici', frenchTranslation: 'satisfaisante', chips: [{ text: 'tatmin', tag: 'root', meaning: 'satisfaction' }, { text: 'edici', tag: 'derivation', meaning: 'faisant' }] },
          { token: 'bir', frenchTranslation: 'une', chips: [{ text: 'bir', tag: 'root', meaning: 'une' }] },
          { token: 'yanıt,', frenchTranslation: 'réponse,', chips: [{ text: 'yanıt', tag: 'root', meaning: 'réponse' }] },
          { token: 'ikinci', frenchTranslation: 'deuxième', chips: [{ text: 'iki', tag: 'root', meaning: '2' }, { text: 'nci', tag: 'derivation', meaning: 'ordinal' }] },
          { token: 'aşama', frenchTranslation: 'étape', chips: [{ text: 'aşama', tag: 'root', meaning: 'étape' }] },
          { token: 'mülakatı', frenchTranslation: 'entretien', chips: [{ text: 'mülakat', tag: 'root', meaning: 'entretien' }, { text: 'ı', tag: 'possessive', meaning: 'son' }] },
          { token: 'için', frenchTranslation: 'pour', chips: [{ text: 'için', tag: 'root', meaning: 'pour' }] },
          { token: 'haftaya', frenchTranslation: 'la semaine prochaine', chips: [{ text: 'hafta', tag: 'root', meaning: 'semaine' }, { text: 'ya', tag: 'case', meaning: 'datif' }] },
          { token: 'sizinle', frenchTranslation: 'avec vous', chips: [{ text: 'siz', tag: 'root', meaning: 'vous' }, { text: 'inle', tag: 'case', meaning: 'instrumental' }] },
          { token: 'iletişime', frenchTranslation: 'en contact', chips: [{ text: 'iletişim', tag: 'root', meaning: 'contact' }, { text: 'e', tag: 'case', meaning: 'datif' }] },
          { token: 'geçeceğiz.', frenchTranslation: 'nous passerons.', chips: [{ text: 'geç', tag: 'root', meaning: 'passer' }, { text: 'eceğiz', tag: 'tense', meaning: 'futur nous' }] }
        ]
      },
      {
        id: 's-b2-d1-6',
        speaker: 'Aday',
        turkish: "Değerlendirmeniz için çok teşekkür eder, iyi çalışmalar dilerim.",
        french: "Je vous remercie vivement pour votre évaluation et vous souhaite un bon travail.",
        tokens: [
          { token: 'Değerlendirmeniz', frenchTranslation: 'Votre évaluation', chips: [{ text: 'değerlendir', tag: 'root', meaning: 'évaluer' }, { text: 'meniz', tag: 'possessive', meaning: 'votre' }] },
          { token: 'için', frenchTranslation: 'pour', chips: [{ text: 'için', tag: 'root', meaning: 'pour' }] },
          { token: 'çok', frenchTranslation: 'très', chips: [{ text: 'çok', tag: 'root', meaning: 'très' }] },
          { token: 'teşekkür eder,', frenchTranslation: 'remercie,', chips: [{ text: 'teşekkür', tag: 'root', meaning: 'merci' }, { text: 'eder', tag: 'tense', meaning: 'aoriste' }] },
          { token: 'iyi', frenchTranslation: 'bon', chips: [{ text: 'iyi', tag: 'root', meaning: 'bon' }] },
          { token: 'çalışmalar', frenchTranslation: 'travaux', chips: [{ text: 'çalışma', tag: 'root', meaning: 'travail' }, { text: 'lar', tag: 'plural', meaning: 'pluriel' }] },
          { token: 'dilerim.', frenchTranslation: 'je souhaite.', chips: [{ text: 'dile', tag: 'root', meaning: 'souhaiter' }, { text: 'rim', tag: 'person', meaning: 'je' }] }
        ]
      }
    ]
  },
  {
    id: 'immersion-b2-story-1',
    title: 'Eski İstanbul Sokağında Bir Gün',
    level: 'B2',
    cefrLevel: 'B2',
    type: 'story',
    description: "Une plongée nostalgique dans l'ambiance d'une rue pavée de Balat au déclin du jour.",
    topic: 'Histoire & Atmosphère',
    sentences: [
      {
        id: 's-b2-s1-1',
        turkish: "Balat'ın dik ve taş döşeli sokaklarında güneş yavaş yavaş batıyordu.",
        french: "Le soleil se couchait lentement dans les rues escarpées et pavées de Balat.",
        tokens: [
          { token: "Balat'ın", frenchTranslation: 'De Balat', chips: [{ text: 'Balat', tag: 'root', meaning: 'Balat' }, { text: 'ın', tag: 'case', meaning: 'génitif' }] },
          { token: 'dik', frenchTranslation: 'escarpées', chips: [{ text: 'dik', tag: 'root', meaning: 'raide' }] },
          { token: 've', frenchTranslation: 'et', chips: [{ text: 've', tag: 'root', meaning: 'et' }] },
          { token: 'taş döşeli', frenchTranslation: 'pavées', chips: [{ text: 'taş', tag: 'root', meaning: 'pierre' }, { text: 'döşeli', tag: 'derivation', meaning: 'recouvert' }] },
          { token: 'sokaklarında', frenchTranslation: 'dans ses rues', chips: [{ text: 'sokak', tag: 'root', meaning: 'rue' }, { text: 'larında', tag: 'case', meaning: 'locatif' }] },
          { token: 'güneş', frenchTranslation: 'soleil', chips: [{ text: 'güneş', tag: 'root', meaning: 'soleil' }] },
          { token: 'yavaş yavaş', frenchTranslation: 'lentement', chips: [{ text: 'yavaş', tag: 'root', meaning: 'lent' }] },
          { token: 'batıyordu.', frenchTranslation: 'se couchait.', chips: [{ text: 'bat', tag: 'root', meaning: "s'enfoncer" }, { text: 'ıyordu', tag: 'tense', meaning: 'imparfait' }] }
        ]
      },
      {
        id: 's-b2-s1-2',
        turkish: "Rengârenk ahşap evlerin pencerelerinden taze demlenmiş çay kokusu yükseliyordu.",
        french: "Le parfum du thé fraîchement infusé s'élevait des fenêtres des maisons en bois colorées.",
        tokens: [
          { token: 'Rengârenk', frenchTranslation: 'Colorées', chips: [{ text: 'rengârenk', tag: 'root', meaning: 'multicolore' }] },
          { token: 'ahşap', frenchTranslation: 'en bois', chips: [{ text: 'ahşap', tag: 'root', meaning: 'bois' }] },
          { token: 'evlerin', frenchTranslation: 'des maisons', chips: [{ text: 'ev', tag: 'root', meaning: 'maison' }, { text: 'lerin', tag: 'case', meaning: 'génitif' }] },
          { token: 'pencerelerinden', frenchTranslation: 'de leurs fenêtres', chips: [{ text: 'pencere', tag: 'root', meaning: 'fenêtre' }, { text: 'lerinden', tag: 'case', meaning: 'ablatif' }] },
          { token: 'taze', frenchTranslation: 'fraîchement', chips: [{ text: 'taze', tag: 'root', meaning: 'frais' }] },
          { token: 'demlenmiş', frenchTranslation: 'infusé', chips: [{ text: 'demle', tag: 'root', meaning: 'infuser' }, { text: 'nmiş', tag: 'derivation', meaning: 'participe' }] },
          { token: 'çay kokusu', frenchTranslation: 'odeur de thé', chips: [{ text: 'çay', tag: 'root', meaning: 'thé' }, { text: 'koku', tag: 'root', meaning: 'odeur' }, { text: 'su', tag: 'possessive', meaning: 'sa' }] },
          { token: 'yükseliyordu.', frenchTranslation: "s'élevait.", chips: [{ text: 'yüksel', tag: 'root', meaning: 'monter' }, { text: 'ıyordu', tag: 'tense', meaning: 'imparfait' }] }
        ]
      },
      {
        id: 's-b2-s1-3',
        turkish: "Sokağın köşesindeki antika dükkânının sahibi eski gramofondan taş plak dinletiyordu.",
        french: "Le propriétaire du magasin d'antiquités au coin de la rue faisait jouer un disque 78 tours sur un vieux gramophone.",
        tokens: [
          { token: 'Sokağın', frenchTranslation: 'De la rue', chips: [{ text: 'sokak', tag: 'root', meaning: 'rue' }, { text: 'ın', tag: 'case', meaning: 'génitif' }] },
          { token: 'köşesindeki', frenchTranslation: 'qui est au coin', chips: [{ text: 'köşe', tag: 'root', meaning: 'coin' }, { text: 'sindeki', tag: 'derivation', meaning: 'qui se trouve dans' }] },
          { token: 'antika', frenchTranslation: 'antiquité', chips: [{ text: 'antika', tag: 'root', meaning: 'antiquité' }] },
          { token: 'dükkânının', frenchTranslation: 'de son magasin', chips: [{ text: 'dükkân', tag: 'root', meaning: 'magasin' }, { text: 'ının', tag: 'case', meaning: 'génitif' }] },
          { token: 'sahibi', frenchTranslation: 'son propriétaire', chips: [{ text: 'sahip', tag: 'root', meaning: 'propriétaire' }, { text: 'i', tag: 'possessive', meaning: 'son' }] },
          { token: 'eski', frenchTranslation: 'vieux', chips: [{ text: 'eski', tag: 'root', meaning: 'vieux' }] },
          { token: 'gramofondan', frenchTranslation: 'du gramophone', chips: [{ text: 'gramofon', tag: 'root', meaning: 'gramophone' }, { text: 'dan', tag: 'case', meaning: 'ablatif' }] },
          { token: 'taş plak', frenchTranslation: 'disque 78t', chips: [{ text: 'taş plak', tag: 'root', meaning: 'disque en pierre' }] },
          { token: 'dinletiyordu.', frenchTranslation: 'faisait écouter.', chips: [{ text: 'dinle', tag: 'root', meaning: 'écouter' }, { text: 'tiyordu', tag: 'tense', meaning: 'imparfait causatif' }] }
        ]
      },
      {
        id: 's-b2-s1-4',
        turkish: "Mahalle çocukları kahkahalar atarak sokakta koşturup oyunlar oynuyorlardı.",
        french: "Les enfants du quartier couraient dans la rue en riant aux éclats et jouaient à des jeux.",
        tokens: [
          { token: 'Mahalle', frenchTranslation: 'De quartier', chips: [{ text: 'mahalle', tag: 'root', meaning: 'quartier' }] },
          { token: 'çocukları', frenchTranslation: 'ses enfants', chips: [{ text: 'çocuk', tag: 'root', meaning: 'enfant' }, { text: 'ları', tag: 'plural', meaning: 'les enfants' }] },
          { token: 'kahkahalar', frenchTranslation: 'éclats de rire', chips: [{ text: 'kahkaha', tag: 'root', meaning: 'rires' }, { text: 'lar', tag: 'plural', meaning: 'pluriel' }] },
          { token: 'atarak', frenchTranslation: 'en lançant', chips: [{ text: 'at', tag: 'root', meaning: 'jeter' }, { text: 'arak', tag: 'derivation', meaning: 'gérondif' }] },
          { token: 'sokakta', frenchTranslation: 'dans la rue', chips: [{ text: 'sokak', tag: 'root', meaning: 'rue' }, { text: 'ta', tag: 'case', meaning: 'locatif' }] },
          { token: 'koşturup', frenchTranslation: 'en courant', chips: [{ text: 'koş', tag: 'root', meaning: 'courir' }, { text: 'turup', tag: 'derivation', meaning: 'gérondif' }] },
          { token: 'oyunlar', frenchTranslation: 'des jeux', chips: [{ text: 'oyun', tag: 'root', meaning: 'jeu' }, { text: 'lar', tag: 'plural', meaning: 'pluriel' }] },
          { token: 'oynuyorlardı.', frenchTranslation: 'ils jouaient.', chips: [{ text: 'oyna', tag: 'root', meaning: 'jouer' }, { text: 'yorlardı', tag: 'tense', meaning: 'imparfait pluriel' }] }
        ]
      },
      {
        id: 's-b2-s1-5',
        turkish: "Eski ile yeninin iç içe geçtiği bu semt, İstanbul'un yaşayan tarihini gözler önüne serer.",
        french: "Ce quartier où l'ancien s'entremêle avec le nouveau dévoile l'histoire vivante d'Istanbul.",
        tokens: [
          { token: 'Eski', frenchTranslation: "L'ancien", chips: [{ text: 'eski', tag: 'root', meaning: 'ancien' }] },
          { token: 'ile', frenchTranslation: 'avec', chips: [{ text: 'ile', tag: 'root', meaning: 'avec' }] },
          { token: 'yeninin', frenchTranslation: 'du nouveau', chips: [{ text: 'yeni', tag: 'root', meaning: 'nouveau' }, { text: 'nin', tag: 'case', meaning: 'génitif' }] },
          { token: 'iç içe', frenchTranslation: 'entremêlé', chips: [{ text: 'iç içe', tag: 'root', meaning: "l'un dans l'autre" }] },
          { token: 'geçtiği', frenchTranslation: 'où il passe', chips: [{ text: 'geç', tag: 'root', meaning: 'passer' }, { text: 'tiği', tag: 'derivation', meaning: 'participe' }] },
          { token: 'bu semt,', frenchTranslation: 'ce quartier,', chips: [{ text: 'bu', tag: 'root', meaning: 'ce' }, { text: 'semt', tag: 'root', meaning: 'quartier' }] },
          { token: "İstanbul'un", frenchTranslation: "d'Istanbul", chips: [{ text: 'İstanbul', tag: 'root', meaning: 'Istanbul' }, { text: 'un', tag: 'case', meaning: 'génitif' }] },
          { token: 'yaşayan', frenchTranslation: 'vivante', chips: [{ text: 'yaşa', tag: 'root', meaning: 'vivre' }, { text: 'yan', tag: 'derivation', meaning: 'participe' }] },
          { token: 'tarihini', frenchTranslation: 'son histoire', chips: [{ text: 'tarih', tag: 'root', meaning: 'histoire' }, { text: 'ini', tag: 'case', meaning: 'accusatif' }] },
          { token: 'gözler önüne serer.', frenchTranslation: 'dévoile aux yeux.', chips: [{ text: 'gözler önüne', tag: 'root', meaning: 'devant les yeux' }, { text: 'serer', tag: 'root', meaning: 'étaler' }] }
        ]
      },
      {
        id: 's-b2-s1-6',
        turkish: "Gece çökerken minarelerden yükselen ezan sesi sokaklardaki huzuru tamamlıyordu.",
        french: "Alors que la nuit tombait, l'appel à la prière s'élevant des minarets parachevait la sérénité des rues.",
        tokens: [
          { token: 'Gece', frenchTranslation: 'La nuit', chips: [{ text: 'gece', tag: 'root', meaning: 'nuit' }] },
          { token: 'çökerken', frenchTranslation: 'en tombant', chips: [{ text: 'çök', tag: 'root', meaning: "s'effondrer/tomber" }, { text: 'erken', tag: 'derivation', meaning: 'gérondif' }] },
          { token: 'minarelerden', frenchTranslation: 'des minarets', chips: [{ text: 'minare', tag: 'root', meaning: 'minaret' }, { text: 'lerden', tag: 'case', meaning: 'ablatif pluriel' }] },
          { token: 'yükselen', frenchTranslation: "s'élevant", chips: [{ text: 'yüksel', tag: 'root', meaning: 'monter' }, { text: 'en', tag: 'derivation', meaning: 'participe' }] },
          { token: 'ezan sesi', frenchTranslation: "voix de l'ezan", chips: [{ text: 'ezan', tag: 'root', meaning: 'appel prière' }, { text: 'sesi', tag: 'possessive', meaning: 'voix' }] },
          { token: 'sokaklardaki', frenchTranslation: 'qui est dans les rues', chips: [{ text: 'sokak', tag: 'root', meaning: 'rue' }, { text: 'lardaki', tag: 'derivation', meaning: 'locatif relatif' }] },
          { token: 'huzuru', frenchTranslation: 'la sérénité', chips: [{ text: 'huzur', tag: 'root', meaning: 'sérénité' }, { text: 'u', tag: 'case', meaning: 'accusatif' }] },
          { token: 'tamamlıyordu.', frenchTranslation: 'complétait.', chips: [{ text: 'tamam', tag: 'root', meaning: 'complet' }, { text: 'lıyordu', tag: 'tense', meaning: 'imparfait' }] }
        ]
      }
    ]
  },
  {
    id: 'immersion-b2-article-1',
    title: 'Geleneksel Türk El Sanatları',
    level: 'B2',
    cefrLevel: 'B2',
    type: 'article',
    description: "Un article culturel approfondi sur la tradition millénaire de la céramique d'İznik et de l'Ebru.",
    topic: 'Art & Heritage',
    sentences: [
      {
        id: 's-b2-a1-1',
        turkish: "Türk geleneksel sanatları, yüzyıllar boyunca estetik ve zanaatı ustalıkla harmanlamıştır.",
        french: "Les arts traditionnels turcs ont habilement mêlé esthétique et artisanat au cours des siècles.",
        tokens: [
          { token: 'Türk', frenchTranslation: 'Turcs', chips: [{ text: 'Türk', tag: 'root', meaning: 'turc' }] },
          { token: 'geleneksel', frenchTranslation: 'traditionnels', chips: [{ text: 'gelenek', tag: 'root', meaning: 'tradition' }, { text: 'sel', tag: 'derivation', meaning: 'relatif' }] },
          { token: 'sanatları,', frenchTranslation: 'ses arts,', chips: [{ text: 'sanat', tag: 'root', meaning: 'art' }, { text: 'ları', tag: 'plural', meaning: 'pluriel' }] },
          { token: 'yüzyıllar boyunca', frenchTranslation: 'pendant des siècles', chips: [{ text: 'yüzyıl', tag: 'root', meaning: 'siècle' }, { text: 'lar boyunca', tag: 'derivation', meaning: 'durant' }] },
          { token: 'estetik', frenchTranslation: 'esthétique', chips: [{ text: 'estetik', tag: 'root', meaning: 'esthétique' }] },
          { token: 've', frenchTranslation: 'et', chips: [{ text: 've', tag: 'root', meaning: 'et' }] },
          { token: 'zanaatı', frenchTranslation: "l'artisanat", chips: [{ text: 'zanaat', tag: 'root', meaning: 'artisanat' }, { text: 'ı', tag: 'case', meaning: 'accusatif' }] },
          { token: 'ustalıkla', frenchTranslation: 'avec maîtrise', chips: [{ text: 'usta', tag: 'root', meaning: 'maître' }, { text: 'lıkla', tag: 'case', meaning: 'instrumental' }] },
          { token: 'harmanlamıştır.', frenchTranslation: 'a mélangé.', chips: [{ text: 'harman', tag: 'root', meaning: 'mélange' }, { text: 'lamıştır', tag: 'tense', meaning: "passé d'évidence" }] }
        ]
      },
      {
        id: 's-b2-a1-2',
        turkish: "İznik çinileri, canlı kobalt mavisi ve mercan kırmızı renkleriyle Osmanlı mimarisinin süsü olmuştur.",
        french: "Les céramiques d'İznik, avec leurs couleurs bleu cobalt éclatant et rouge corail, ont été l'ornement de l'architecture ottomane.",
        tokens: [
          { token: 'İznik', frenchTranslation: "D'İznik", chips: [{ text: 'İznik', tag: 'root', meaning: "ville d'İznik" }] },
          { token: 'çinileri,', frenchTranslation: 'ses céramiques,', chips: [{ text: 'çini', tag: 'root', meaning: 'faïence' }, { text: 'leri', tag: 'plural', meaning: 'pluriel' }] },
          { token: 'canlı', frenchTranslation: 'vivants', chips: [{ text: 'can', tag: 'root', meaning: 'vie' }, { text: 'lı', tag: 'derivation', meaning: 'vivant' }] },
          { token: 'kobalt mavisi', frenchTranslation: 'bleu cobalt', chips: [{ text: 'kobalt', tag: 'root', meaning: 'cobalt' }, { text: 'mavi', tag: 'root', meaning: 'bleu' }] },
          { token: 've', frenchTranslation: 'et', chips: [{ text: 've', tag: 'root', meaning: 'et' }] },
          { token: 'mercan kırmızı', frenchTranslation: 'rouge corail', chips: [{ text: 'mercan', tag: 'root', meaning: 'corail' }, { text: 'kırmızı', tag: 'root', meaning: 'rouge' }] },
          { token: 'renkleriyle', frenchTranslation: 'avec leurs couleurs', chips: [{ text: 'renk', tag: 'root', meaning: 'couleur' }, { text: 'leriyle', tag: 'case', meaning: 'instrumental' }] },
          { token: 'Osmanlı', frenchTranslation: 'ottomane', chips: [{ text: 'Osmanlı', tag: 'root', meaning: 'ottoman' }] },
          { token: 'mimarisinin', frenchTranslation: 'de son architecture', chips: [{ text: 'mimari', tag: 'root', meaning: 'architecture' }, { text: 'sinin', tag: 'case', meaning: 'génitif' }] },
          { token: 'süsü', frenchTranslation: 'son ornement', chips: [{ text: 'süs', tag: 'root', meaning: 'ornement' }, { text: 'ü', tag: 'possessive', meaning: 'son' }] },
          { token: 'olmuştur.', frenchTranslation: 'est devenu.', chips: [{ text: 'ol', tag: 'root', meaning: 'être' }, { text: 'muştur', tag: 'tense', meaning: 'passé' }] }
        ]
      },
      {
        id: 's-b2-a1-3',
        turkish: "Ebru sanatı, suyun üzerine damlatılan boyaların kağıda aktarılmasıyla oluşan büyülü bir tezhip türüdür.",
        french: "L'art de l'Ebru est un type de dorure magique formé par le transfert sur papier de pigments déposés sur de l'eau.",
        tokens: [
          { token: 'Ebru sanatı,', frenchTranslation: "L'art de l'Ebru,", chips: [{ text: 'Ebru', tag: 'root', meaning: 'papier marbré' }, { text: 'sanat', tag: 'root', meaning: 'art' }] },
          { token: 'suyun üzerine', frenchTranslation: "sur l'eau", chips: [{ text: 'su', tag: 'root', meaning: 'eau' }, { text: 'yun üzerine', tag: 'case', meaning: 'sur' }] },
          { token: 'damlatılan', frenchTranslation: 'goutté', chips: [{ text: 'damla', tag: 'root', meaning: 'goutte' }, { text: 'tılan', tag: 'derivation', meaning: 'passif participe' }] },
          { token: 'boyaların', frenchTranslation: 'des peintures', chips: [{ text: 'boya', tag: 'root', meaning: 'peinture' }, { text: 'ların', tag: 'case', meaning: 'génitif' }] },
          { token: 'kağıda', frenchTranslation: 'sur papier', chips: [{ text: 'kağıt', tag: 'root', meaning: 'papier' }, { text: 'a', tag: 'case', meaning: 'datif' }] },
          { token: 'aktarılmasıyla', frenchTranslation: 'par son transfert', chips: [{ text: 'aktar', tag: 'root', meaning: 'transférer' }, { text: 'ılmasıyla', tag: 'case', meaning: 'instrumental' }] },
          { token: 'oluşan', frenchTranslation: 'formé', chips: [{ text: 'oluş', tag: 'root', meaning: 'se former' }, { text: 'an', tag: 'derivation', meaning: 'participe' }] },
          { token: 'büyülü', frenchTranslation: 'magique', chips: [{ text: 'büyü', tag: 'root', meaning: 'magie' }, { text: 'lü', tag: 'derivation', meaning: 'doté de' }] },
          { token: 'bir tezhip türüdür.', frenchTranslation: "est un genre d'enluminure.", chips: [{ text: 'tezhip', tag: 'root', meaning: 'enluminure' }, { text: 'tür', tag: 'root', meaning: 'genre' }, { text: 'üdür', tag: 'modal', meaning: 'est' }] }
        ]
      },
      {
        id: 's-b2-a1-4',
        turkish: "Hattatların sabırla yazdığı hüsn-i hat eserleri, hat sanatının zirvesini temsil etmektedir.",
        french: "Les œuvres de calligraphie rédigées avec patience par les calligraphes représentent le sommet de cet art.",
        tokens: [
          { token: 'Hattatların', frenchTranslation: 'Des calligraphes', chips: [{ text: 'hattat', tag: 'root', meaning: 'calligraphe' }, { text: 'ların', tag: 'case', meaning: 'génitif' }] },
          { token: 'sabırla', frenchTranslation: 'avec patience', chips: [{ text: 'sabır', tag: 'root', meaning: 'patience' }, { text: 'la', tag: 'case', meaning: 'instrumental' }] },
          { token: 'yazdığı', frenchTranslation: "qu'ils écribent", chips: [{ text: 'yaz', tag: 'root', meaning: 'écrire' }, { text: 'dığı', tag: 'derivation', meaning: 'participe' }] },
          { token: 'hüsn-i hat', frenchTranslation: 'belle calligraphie', chips: [{ text: 'hüsn-i hat', tag: 'root', meaning: 'calligraphie' }] },
          { token: 'eserleri,', frenchTranslation: 'ses œuvres,', chips: [{ text: 'eser', tag: 'root', meaning: 'œuvre' }, { text: 'leri', tag: 'plural', meaning: 'pluriel' }] },
          { token: 'hat sanatının', frenchTranslation: "de l'art de la calligraphie", chips: [{ text: 'hat', tag: 'root', meaning: 'calligraphie' }, { text: 'sanatının', tag: 'case', meaning: 'génitif' }] },
          { token: 'zirvesini', frenchTranslation: 'son sommet', chips: [{ text: 'zirve', tag: 'root', meaning: 'sommet' }, { text: 'sini', tag: 'case', meaning: 'accusatif' }] },
          { token: 'temsil etmektedir.', frenchTranslation: 'représente.', chips: [{ text: 'temsil', tag: 'root', meaning: 'représentation' }, { text: 'etmektedir', tag: 'derivation', meaning: 'présent formel' }] }
        ]
      },
      {
        id: 's-b2-a1-5',
        turkish: "Günümüzde bu ata yadigarı zanaatlar ustadan çırağa aktarılarak yaşatılmaya devam ediyor.",
        french: "De nos jours, ces artisanats hérités des ancêtres continuent de vivre en se transmettant de maître à apprenti.",
        tokens: [
          { token: 'Günümüzde', frenchTranslation: 'De nos jours', chips: [{ text: 'gün', tag: 'root', meaning: 'jour' }, { text: 'ümüzde', tag: 'case', meaning: 'locatif' }] },
          { token: 'bu ata yadigarı', frenchTranslation: 'cet héritage des ancêtres', chips: [{ text: 'ata', tag: 'root', meaning: 'ancêtre' }, { text: 'yadigarı', tag: 'root', meaning: 'souvenir' }] },
          { token: 'zanaatlar', frenchTranslation: 'artisanats', chips: [{ text: 'zanaat', tag: 'root', meaning: 'artisanat' }, { text: 'lar', tag: 'plural', meaning: 'pluriel' }] },
          { token: 'ustadan', frenchTranslation: 'du maître', chips: [{ text: 'usta', tag: 'root', meaning: 'maître' }, { text: 'dan', tag: 'case', meaning: 'ablatif' }] },
          { token: 'çırağa', frenchTranslation: "à l'apprenti", chips: [{ text: 'çırak', tag: 'root', meaning: 'apprenti' }, { text: 'a', tag: 'case', meaning: 'datif' }] },
          { token: 'aktarılarak', frenchTranslation: 'en transmettant', chips: [{ text: 'aktar', tag: 'root', meaning: 'transmettre' }, { text: 'ılarak', tag: 'derivation', meaning: 'gérondif passif' }] },
          { token: 'yaşatılmaya', frenchTranslation: 'à faire vivre', chips: [{ text: 'yaşa', tag: 'root', meaning: 'vivre' }, { text: 'tılmaya', tag: 'derivation', meaning: 'passif datif' }] },
          { token: 'devam ediyor.', frenchTranslation: 'continue.', chips: [{ text: 'devam', tag: 'root', meaning: 'continuité' }, { text: 'ediyor', tag: 'root', meaning: 'fait' }] }
        ]
      },
      {
        id: 's-b2-a1-6',
        turkish: "Geleneksel motifler modern tasarımlara ilham vererek kültürel mirasımızı geleceğe taşımaktadır.",
        french: "Les motifs traditionnels inspirent les designs modernes et transportent notre patrimoine culturel vers le futur.",
        tokens: [
          { token: 'Geleneksel', frenchTranslation: 'Traditionnels', chips: [{ text: 'gelenek', tag: 'root', meaning: 'tradition' }, { text: 'sel', tag: 'derivation', meaning: 'relatif' }] },
          { token: 'motifler', frenchTranslation: 'motifs', chips: [{ text: 'motif', tag: 'root', meaning: 'motif' }, { text: 'ler', tag: 'plural', meaning: 'pluriel' }] },
          { token: 'modern', frenchTranslation: 'modernes', chips: [{ text: 'modern', tag: 'root', meaning: 'moderne' }] },
          { token: 'tasarımlara', frenchTranslation: 'aux designs', chips: [{ text: 'tasarım', tag: 'root', meaning: 'design' }, { text: 'lara', tag: 'case', meaning: 'datif pluriel' }] },
          { token: 'ilham vererek', frenchTranslation: 'en inspirant', chips: [{ text: 'ilham', tag: 'root', meaning: 'inspiration' }, { text: 'vererek', tag: 'derivation', meaning: 'gérondif' }] },
          { token: 'kültürel', frenchTranslation: 'culturel', chips: [{ text: 'kültürel', tag: 'root', meaning: 'culturel' }] },
          { token: 'mirasımızı', frenchTranslation: 'notre patrimoine', chips: [{ text: 'miras', tag: 'root', meaning: 'héritage' }, { text: 'ımızı', tag: 'case', meaning: 'accusatif possessif' }] },
          { token: 'geleceğe', frenchTranslation: 'vers le futur', chips: [{ text: 'gelecek', tag: 'root', meaning: 'futur' }, { text: 'e', tag: 'case', meaning: 'datif' }] },
          { token: 'taşımaktadır.', frenchTranslation: 'transporte.', chips: [{ text: 'taşı', tag: 'root', meaning: 'porter' }, { text: 'maktadır', tag: 'derivation', meaning: 'présent formel' }] }
        ]
      }
    ]
  },

  // -------------------------------------------------------------
  // LEVEL C1
  // -------------------------------------------------------------
  {
    id: 'immersion-c1-dialogue-1',
    title: 'Diplomatik Resepsiyon',
    level: 'C1',
    cefrLevel: 'C1',
    type: 'dialogue',
    description: "Une négociation diplomatique de haute volée sous les lustres du palais de Çırağan.",
    topic: 'Diplomatie & Géopolitique',
    sentences: [
      {
        id: 's-c1-d1-1',
        speaker: 'Büyükelçi',
        turkish: "İki ülke arasındaki bölgesel iş birliği protokolünün onaylanması diplomatik ilişkilerde yeni bir safha başlatacaktır.",
        french: "La ratification du protocole de coopération régionale entre nos deux pays inaugurera une nouvelle étape dans nos relations diplomatiques.",
        tokens: [
          { token: 'İki ülke', frenchTranslation: 'Deux pays', chips: [{ text: 'iki', tag: 'root', meaning: '2' }, { text: 'ülke', tag: 'root', meaning: 'pays' }] },
          { token: 'arasındaki', frenchTranslation: 'qui est entre', chips: [{ text: 'ara', tag: 'root', meaning: 'espace' }, { text: 'sındaki', tag: 'derivation', meaning: 'qui est entre' }] },
          { token: 'bölgesel', frenchTranslation: 'régionale', chips: [{ text: 'bölge', tag: 'root', meaning: 'région' }, { text: 'sel', tag: 'derivation', meaning: 'relatif' }] },
          { token: 'iş birliği', frenchTranslation: 'coopération', chips: [{ text: 'iş', tag: 'root', meaning: 'travail' }, { text: 'birliği', tag: 'root', meaning: 'union' }] },
          { token: 'protokolünün', frenchTranslation: 'de son protocole', chips: [{ text: 'protokol', tag: 'root', meaning: 'protocole' }, { text: 'ünün', tag: 'case', meaning: 'génitif' }] },
          { token: 'onaylanması', frenchTranslation: 'sa ratification', chips: [{ text: 'onay', tag: 'root', meaning: 'approbation' }, { text: 'lanması', tag: 'derivation', meaning: "action d'être approuvé" }] },
          { token: 'diplomatik', frenchTranslation: 'diplomatique', chips: [{ text: 'diplomatik', tag: 'root', meaning: 'diplomatique' }] },
          { token: 'ilişkilerde', frenchTranslation: 'dans les relations', chips: [{ text: 'ilişki', tag: 'root', meaning: 'relation' }, { text: 'lerde', tag: 'case', meaning: 'locatif' }] },
          { token: 'yeni', frenchTranslation: 'nouvelle', chips: [{ text: 'yeni', tag: 'root', meaning: 'nouveau' }] },
          { token: 'bir safha', frenchTranslation: 'une étape', chips: [{ text: 'safha', tag: 'root', meaning: 'phase' }] },
          { token: 'başlatacaktır.', frenchTranslation: 'initiera.', chips: [{ text: 'başla', tag: 'root', meaning: 'commencer' }, { text: 'tacaktır', tag: 'tense', meaning: 'futur formel' }] }
        ]
      },
      {
        id: 's-c1-d1-2',
        speaker: 'Dışişleri Bakanı',
        turkish: "Mutabakat zaptında yer alan enerji ve ticaret maddelerinin titizlikle uygulanacağı hususunda teminat veriyoruz.",
        french: "Nous garantissons que les clauses relatives à l'énergie et au commerce figurant dans le mémorandum d'entente seront appliquées rigoureusement.",
        tokens: [
          { token: 'Mutabakat zaptında', frenchTranslation: 'dans le mémorandum', chips: [{ text: 'mutabakat', tag: 'root', meaning: 'entente' }, { text: 'zaptı', tag: 'root', meaning: 'procès-verbal' }, { text: 'nda', tag: 'case', meaning: 'locatif' }] },
          { token: 'yer alan', frenchTranslation: 'figurant', chips: [{ text: 'yer', tag: 'root', meaning: 'lieu' }, { text: 'alan', tag: 'derivation', meaning: 'participe' }] },
          { token: 'enerji', frenchTranslation: 'énergie', chips: [{ text: 'enerji', tag: 'root', meaning: 'énergie' }] },
          { token: 've', frenchTranslation: 'et', chips: [{ text: 've', tag: 'root', meaning: 'et' }] },
          { token: 'ticaret maddelerinin', frenchTranslation: 'des articles commerciaux', chips: [{ text: 'ticaret', tag: 'root', meaning: 'commerce' }, { text: 'madde', tag: 'root', meaning: 'article' }, { text: 'lerinin', tag: 'case', meaning: 'génitif' }] },
          { token: 'titizlikle', frenchTranslation: 'avec rigueur', chips: [{ text: 'titiz', tag: 'root', meaning: 'meticuleux' }, { text: 'likle', tag: 'case', meaning: 'instrumental' }] },
          { token: 'uygulanacağı', frenchTranslation: "qu'il sera appliqué", chips: [{ text: 'uygula', tag: 'root', meaning: 'appliquer' }, { text: 'nacağı', tag: 'derivation', meaning: 'futur participe' }] },
          { token: 'hususunda', frenchTranslation: 'au sujet de', chips: [{ text: 'husus', tag: 'root', meaning: 'sujet' }, { text: 'unda', tag: 'case', meaning: 'locatif' }] },
          { token: 'teminat veriyoruz.', frenchTranslation: 'nous donnons garantie.', chips: [{ text: 'teminat', tag: 'root', meaning: 'garantie' }, { text: 'veriyoruz', tag: 'person', meaning: 'nous donnons' }] }
        ]
      },
      {
        id: 's-c1-d1-3',
        speaker: 'Büyükelçi',
        turkish: "Özellikle Karadeniz güvenliği konusundaki yapıcı tavrınız uluslararası kamuoyunda takdirle karşılanmıştır.",
        french: "Votre attitude constructive concernant la sécurité de la Mer Noire a été accueillie avec appréciation par la communauté internationale.",
        tokens: [
          { token: 'Özellikle', frenchTranslation: 'En particulier', chips: [{ text: 'özellik', tag: 'root', meaning: 'particularité' }, { text: 'le', tag: 'case', meaning: 'adverbe' }] },
          { token: 'Karadeniz', frenchTranslation: 'Mer Noire', chips: [{ text: 'Karadeniz', tag: 'root', meaning: 'Mer Noire' }] },
          { token: 'güvenliği', frenchTranslation: 'sa sécurité', chips: [{ text: 'güvenlik', tag: 'root', meaning: 'sécurité' }, { text: 'i', tag: 'possessive', meaning: 'sa' }] },
          { token: 'konusundaki', frenchTranslation: 'qui est sur le sujet', chips: [{ text: 'konu', tag: 'root', meaning: 'sujet' }, { text: 'sındaki', tag: 'derivation', meaning: 'qui est sur' }] },
          { token: 'yapıcı', frenchTranslation: 'constructive', chips: [{ text: 'yap', tag: 'root', meaning: 'faire' }, { text: 'ıcı', tag: 'derivation', meaning: 'constructif' }] },
          { token: 'tavrınız', frenchTranslation: 'votre attitude', chips: [{ text: 'tavır', tag: 'root', meaning: 'attitude' }, { text: 'ınız', tag: 'possessive', meaning: 'votre' }] },
          { token: 'uluslararası', frenchTranslation: 'internationale', chips: [{ text: 'uluslararası', tag: 'root', meaning: 'international' }] },
          { token: 'kamuoyunda', frenchTranslation: "dans l'opinion publique", chips: [{ text: 'kamuoyu', tag: 'root', meaning: 'opinion publique' }, { text: 'nda', tag: 'case', meaning: 'locatif' }] },
          { token: 'takdirle', frenchTranslation: 'avec appréciation', chips: [{ text: 'takdir', tag: 'root', meaning: 'appréciation' }, { text: 'le', tag: 'case', meaning: 'instrumental' }] },
          { token: 'karşılanmıştır.', frenchTranslation: 'a été accueilli.', chips: [{ text: 'karşı', tag: 'root', meaning: 'face' }, { text: 'lanmıştır', tag: 'derivation', meaning: 'passif passé' }] }
        ]
      },
      {
        id: 's-c1-d1-4',
        speaker: 'Dışişleri Bakanı',
        turkish: "Bölgesel istikrarın korunması, jeopolitik dengelerin sürdürülebilirliği açısından hayatî bir öneme haizdir.",
        french: "La préservation de la stabilité régionale revêt une importance vitale pour la durabilité des équilibres géopolitiques.",
        tokens: [
          { token: 'Bölgesel', frenchTranslation: 'Régionale', chips: [{ text: 'bölge', tag: 'root', meaning: 'région' }, { text: 'sel', tag: 'derivation', meaning: 'relatif' }] },
          { token: 'istikrarın', frenchTranslation: 'de la stabilité', chips: [{ text: 'istikrar', tag: 'root', meaning: 'stabilité' }, { text: 'ın', tag: 'case', meaning: 'génitif' }] },
          { token: 'korunması,', frenchTranslation: 'sa préservation,', chips: [{ text: 'koru', tag: 'root', meaning: 'protéger' }, { text: 'nması', tag: 'derivation', meaning: 'nom de verbe passif' }] },
          { token: 'jeopolitik', frenchTranslation: 'géopolitiques', chips: [{ text: 'jeopolitik', tag: 'root', meaning: 'géopolitique' }] },
          { token: 'dengelerin', frenchTranslation: 'des équilibres', chips: [{ text: 'denge', tag: 'root', meaning: 'équilibre' }, { text: 'lerin', tag: 'case', meaning: 'génitif' }] },
          { token: 'sürdürülebilirliği', frenchTranslation: 'sa durabilité', chips: [{ text: 'sürdür', tag: 'root', meaning: 'poursuivre' }, { text: 'ülebilirliği', tag: 'derivation', meaning: 'durabilité' }] },
          { token: 'açısından', frenchTranslation: 'du point de vue', chips: [{ text: 'açı', tag: 'root', meaning: 'angle' }, { text: 'sından', tag: 'case', meaning: 'ablatif' }] },
          { token: 'hayatî', frenchTranslation: 'vitale', chips: [{ text: 'hayatî', tag: 'root', meaning: 'vital' }] },
          { token: 'bir öneme', frenchTranslation: 'à une importance', chips: [{ text: 'önem', tag: 'root', meaning: 'importance' }, { text: 'e', tag: 'case', meaning: 'datif' }] },
          { token: 'haizdir.', frenchTranslation: 'détient/revêt.', chips: [{ text: 'haiz', tag: 'root', meaning: 'détenteur' }, { text: 'dir', tag: 'modal', meaning: 'est' }] }
        ]
      },
      {
        id: 's-c1-d1-5',
        speaker: 'Büyükelçi',
        turkish: "Gelecek ay düzenlenecek karma ekonomik konsey toplantısında detaylı yol haritasını netleştireceğiz.",
        french: "Lors de la réunion du conseil économique mixte du mois prochain, nous clarifierons la feuille de route détaillée.",
        tokens: [
          { token: 'Gelecek ay', frenchTranslation: 'Le mois prochain', chips: [{ text: 'gelecek', tag: 'root', meaning: 'futur' }, { text: 'ay', tag: 'root', meaning: 'mois' }] },
          { token: 'düzenlenecek', frenchTranslation: 'qui sera organisé', chips: [{ text: 'düzenle', tag: 'root', meaning: 'organiser' }, { text: 'necek', tag: 'derivation', meaning: 'futur passif' }] },
          { token: 'karma', frenchTranslation: 'mixte', chips: [{ text: 'karma', tag: 'root', meaning: 'mixte' }] },
          { token: 'ekonomik', frenchTranslation: 'économique', chips: [{ text: 'ekonomik', tag: 'root', meaning: 'économique' }] },
          { token: 'konsey', frenchTranslation: 'conseil', chips: [{ text: 'konsey', tag: 'root', meaning: 'conseil' }] },
          { token: 'toplantısında', frenchTranslation: 'dans sa réunion', chips: [{ text: 'toplantı', tag: 'root', meaning: 'réunion' }, { text: 'sında', tag: 'case', meaning: 'locatif' }] },
          { token: 'detaylı', frenchTranslation: 'détaillée', chips: [{ text: 'detay', tag: 'root', meaning: 'détail' }, { text: 'lı', tag: 'derivation', meaning: 'avec' }] },
          { token: 'yol haritasını', frenchTranslation: 'sa feuille de route', chips: [{ text: 'yol', tag: 'root', meaning: 'chemin' }, { text: 'haritası', tag: 'root', meaning: 'carte' }, { text: 'nı', tag: 'case', meaning: 'accusatif' }] },
          { token: 'netleştireceğiz.', frenchTranslation: 'nous clarifierons.', chips: [{ text: 'net', tag: 'root', meaning: 'net' }, { text: 'leştireceğiz', tag: 'tense', meaning: 'futur causatif nous' }] }
        ]
      },
      {
        id: 's-c1-d1-6',
        speaker: 'Dışişleri Bakanı',
        turkish: "İki kadim ulusun dostluğu bu köklü diplomatik adımlarla daha da pekişecektir.",
        french: "L'amitié de deux anciennes nations sera encore renforcée par ces étapes diplomatiques profondes.",
        tokens: [
          { token: 'İki', frenchTranslation: 'Deux', chips: [{ text: 'iki', tag: 'root', meaning: '2' }] },
          { token: 'kadim', frenchTranslation: 'anciennes', chips: [{ text: 'kadim', tag: 'root', meaning: 'antique' }] },
          { token: 'ulusun', frenchTranslation: 'de la nation', chips: [{ text: 'ulus', tag: 'root', meaning: 'nation' }, { text: 'un', tag: 'case', meaning: 'génitif' }] },
          { token: 'dostluğu', frenchTranslation: 'son amitié', chips: [{ text: 'dostluk', tag: 'root', meaning: 'amitié' }, { text: 'u', tag: 'possessive', meaning: 'sa' }] },
          { token: 'bu köklü', frenchTranslation: 'ces profondes', chips: [{ text: 'bu', tag: 'root', meaning: 'ce' }, { text: 'kök', tag: 'root', meaning: 'racine' }, { text: 'lü', tag: 'derivation', meaning: 'ancré' }] },
          { token: 'diplomatik', frenchTranslation: 'diplomatiques', chips: [{ text: 'diplomatik', tag: 'root', meaning: 'diplomatique' }] },
          { token: 'adımlarla', frenchTranslation: 'avec étapes', chips: [{ text: 'adım', tag: 'root', meaning: 'pas' }, { text: 'larla', tag: 'case', meaning: 'instrumental pluriel' }] },
          { token: 'daha da', frenchTranslation: 'encore plus', chips: [{ text: 'daha da', tag: 'root', meaning: 'encore' }] },
          { token: 'pekişecektir.', frenchTranslation: 'se consolidera.', chips: [{ text: 'pekiş', tag: 'root', meaning: 'se renforcer' }, { text: 'ecektir', tag: 'tense', meaning: 'futur' }] }
        ]
      }
    ]
  },
  {
    id: 'immersion-c1-story-1',
    title: "Boğaziçi'nde Bir Sonbahar",
    level: 'C1',
    cefrLevel: 'C1',
    type: 'story',
    description: "Une évocation littéraire et nostalgique du Bosphore en automne dans la veine de Yahya Kemal.",
    topic: 'Poésie & Melancolie',
    sentences: [
      {
        id: 's-c1-s1-1',
        turkish: "Eylül sonlarında Boğaziçi'nin erguvan ağaçları yapraklarını hüzünle sulara döküyordu.",
        french: "À la fin septembre, les arbres d'amour du Bosphore versaient mélancoliquement leurs feuilles dans les eaux.",
        tokens: [
          { token: 'Eylül', frenchTranslation: 'Septembre', chips: [{ text: 'Eylül', tag: 'root', meaning: 'septembre' }] },
          { token: 'sonlarında', frenchTranslation: 'à ses fins', chips: [{ text: 'son', tag: 'root', meaning: 'fin' }, { text: 'larında', tag: 'case', meaning: 'locatif' }] },
          { token: "Boğaziçi'nin", frenchTranslation: 'du Bosphore', chips: [{ text: 'Boğaziçi', tag: 'root', meaning: 'Bosphore' }, { text: 'nin', tag: 'case', meaning: 'génitif' }] },
          { token: 'erguvan', frenchTranslation: "arbre d'amour", chips: [{ text: 'erguvan', tag: 'root', meaning: 'arbre de Judée' }] },
          { token: 'ağaçları', frenchTranslation: 'ses arbres', chips: [{ text: 'ağaç', tag: 'root', meaning: 'arbre' }, { text: 'ları', tag: 'plural', meaning: 'pluriel' }] },
          { token: 'yapraklarını', frenchTranslation: 'leurs feuilles', chips: [{ text: 'yaprak', tag: 'root', meaning: 'feuille' }, { text: 'larını', tag: 'case', meaning: 'accusatif' }] },
          { token: 'hüzünle', frenchTranslation: 'avec mélancolie', chips: [{ text: 'hüzün', tag: 'root', meaning: 'tristesse' }, { text: 'le', tag: 'case', meaning: 'instrumental' }] },
          { token: 'sulara', frenchTranslation: 'dans les eaux', chips: [{ text: 'su', tag: 'root', meaning: 'eau' }, { text: 'lara', tag: 'case', meaning: 'datif pluriel' }] },
          { token: 'döküyordu.', frenchTranslation: 'versait.', chips: [{ text: 'dök', tag: 'root', meaning: 'verser' }, { text: 'üyordu', tag: 'tense', meaning: 'imparfait' }] }
        ]
      },
      {
        id: 's-c1-s1-2',
        turkish: "Yalılardan yükselen udi nağmeleri, boğazın serin sis tabakası arasında yankılanmaktaydı.",
        french: "Les mélodies de oud s'élevant des yalı résonnaient à travers la fraîche couche de brume du détroit.",
        tokens: [
          { token: 'Yalılardan', frenchTranslation: 'Des yalı', chips: [{ text: 'yalı', tag: 'root', meaning: "villa au bord l'eau" }, { text: 'lardan', tag: 'case', meaning: 'ablatif' }] },
          { token: 'yükselen', frenchTranslation: "s'élevant", chips: [{ text: 'yüksel', tag: 'root', meaning: 'monter' }, { text: 'en', tag: 'derivation', meaning: 'participe' }] },
          { token: 'udi nağmeleri,', frenchTranslation: 'ses mélodies de oud,', chips: [{ text: 'ud', tag: 'root', meaning: 'oud' }, { text: 'nağme', tag: 'root', meaning: 'mélodie' }, { text: 'leri', tag: 'possessive', meaning: 'pluriel' }] },
          { token: 'boğazın', frenchTranslation: 'du détroit', chips: [{ text: 'boğaz', tag: 'root', meaning: 'détroit' }, { text: 'ın', tag: 'case', meaning: 'génitif' }] },
          { token: 'serin', frenchTranslation: 'fraîche', chips: [{ text: 'serin', tag: 'root', meaning: 'frais' }] },
          { token: 'sis tabakası', frenchTranslation: 'couche de brume', chips: [{ text: 'sis', tag: 'root', meaning: 'brume' }, { text: 'tabaka', tag: 'root', meaning: 'couche' }, { text: 'sı', tag: 'possessive', meaning: 'sa' }] },
          { token: 'arasında', frenchTranslation: 'entre/à travers', chips: [{ text: 'ara', tag: 'root', meaning: 'espace' }, { text: 'sında', tag: 'case', meaning: 'locatif' }] },
          { token: 'yankılanmaktaydı.', frenchTranslation: 'résonnait.', chips: [{ text: 'yankı', tag: 'root', meaning: 'écho' }, { text: 'lanmaktaydı', tag: 'tense', meaning: 'imparfait duratif' }] }
        ]
      },
      {
        id: 's-c1-s1-3',
        turkish: "Yahya Kemal'in şiirlerinde betimlediği o aziz İstanbul atmosferi zamana meydan okurcasına canlıydı.",
        french: "Cette sainte atmosphère d'Istanbul décrite dans les poèmes de Yahya Kemal était vive comme pour défier le temps.",
        tokens: [
          { token: "Yahya Kemal'in", frenchTranslation: 'De Yahya Kemal', chips: [{ text: 'Yahya Kemal', tag: 'root', meaning: 'poète' }, { text: 'in', tag: 'case', meaning: 'génitif' }] },
          { token: 'şiirlerinde', frenchTranslation: 'dans ses poèmes', chips: [{ text: 'şiir', tag: 'root', meaning: 'poème' }, { text: 'lerinde', tag: 'case', meaning: 'locatif' }] },
          { token: 'betimlediği', frenchTranslation: "qu'il dépeignait", chips: [{ text: 'betimle', tag: 'root', meaning: 'dépeindre' }, { text: 'diği', tag: 'derivation', meaning: 'participe' }] },
          { token: 'o aziz', frenchTranslation: 'ce saint', chips: [{ text: 'o', tag: 'root', meaning: 'ce' }, { text: 'aziz', tag: 'root', meaning: 'cher/saint' }] },
          { token: 'İstanbul', frenchTranslation: 'Istanbul', chips: [{ text: 'İstanbul', tag: 'root', meaning: 'Istanbul' }] },
          { token: 'atmosferi', frenchTranslation: 'son atmosphère', chips: [{ text: 'atmosfer', tag: 'root', meaning: 'atmosphère' }, { text: 'i', tag: 'possessive', meaning: 'sa' }] },
          { token: 'zamana', frenchTranslation: 'au temps', chips: [{ text: 'zaman', tag: 'root', meaning: 'temps' }, { text: 'a', tag: 'case', meaning: 'datif' }] },
          { token: 'meydan okurcasına', frenchTranslation: 'comme pour défier', chips: [{ text: 'meydan okurcasına', tag: 'derivation', meaning: 'en défiant' }] },
          { token: 'canlıydı.', frenchTranslation: 'était vivant.', chips: [{ text: 'canlı', tag: 'root', meaning: 'vivant' }, { text: 'ydı', tag: 'tense', meaning: 'imparfait' }] }
        ]
      },
      {
        id: 's-c1-s1-4',
        turkish: "Eski bir vapurun güvertesinden bakarken geçmiş medeniyetlerin izleri zihnimde canlandı.",
        french: "En regardant depuis le pont d'un vieux ferry, les traces des civilisations passées se sont animées dans mon esprit.",
        tokens: [
          { token: 'Eski', frenchTranslation: 'Vieux', chips: [{ text: 'eski', tag: 'root', meaning: 'vieux' }] },
          { token: 'bir vapurun', frenchTranslation: "d'un ferry", chips: [{ text: 'vapur', tag: 'root', meaning: 'ferry' }, { text: 'un', tag: 'case', meaning: 'génitif' }] },
          { token: 'güvertesinden', frenchTranslation: 'depuis son pont', chips: [{ text: 'güverte', tag: 'root', meaning: 'pont' }, { text: 'sinden', tag: 'case', meaning: 'ablatif' }] },
          { token: 'bakarken', frenchTranslation: 'en regardant', chips: [{ text: 'bak', tag: 'root', meaning: 'regarder' }, { text: 'arken', tag: 'derivation', meaning: 'gérondif' }] },
          { token: 'geçmiş', frenchTranslation: 'passées', chips: [{ text: 'geç', tag: 'root', meaning: 'passer' }, { text: 'miş', tag: 'derivation', meaning: 'passé' }] },
          { token: 'medeniyetlerin', frenchTranslation: 'des civilisations', chips: [{ text: 'medeniyet', tag: 'root', meaning: 'civilisation' }, { text: 'lerin', tag: 'case', meaning: 'génitif' }] },
          { token: 'izleri', frenchTranslation: 'leurs traces', chips: [{ text: 'iz', tag: 'root', meaning: 'trace' }, { text: 'leri', tag: 'possessive', meaning: 'leurs' }] },
          { token: 'zihnimde', frenchTranslation: 'dans mon esprit', chips: [{ text: 'zihin', tag: 'root', meaning: 'esprit' }, { text: 'mde', tag: 'case', meaning: 'locatif' }] },
          { token: 'canlandı.', frenchTranslation: "s'est animé.", chips: [{ text: 'can', tag: 'root', meaning: 'vie' }, { text: 'landı', tag: 'tense', meaning: 'passé' }] }
        ]
      },
      {
        id: 's-c1-s1-5',
        turkish: "İmparatorluklar yıkılmış, çağlar değişmiş ama Boğaz'ın büyüleyici güzelliği el değmeden kalmıştı.",
        french: "Les empires se sont effondrés, les ères ont changé, mais la beauté fascinante du Bosphore était restée intacte.",
        tokens: [
          { token: 'İmparatorluklar', frenchTranslation: 'Les empires', chips: [{ text: 'imparatorluk', tag: 'root', meaning: 'empire' }, { text: 'lar', tag: 'plural', meaning: 'pluriel' }] },
          { token: 'yıkılmış,', frenchTranslation: 'se sont effondrés,', chips: [{ text: 'yıkıl', tag: 'root', meaning: 'être détruit' }, { text: 'mış', tag: 'tense', meaning: "passé d'évidence" }] },
          { token: 'çağlar', frenchTranslation: 'les ères', chips: [{ text: 'çağ', tag: 'root', meaning: 'ère' }, { text: 'lar', tag: 'plural', meaning: 'pluriel' }] },
          { token: 'değişmiş', frenchTranslation: 'ont changé', chips: [{ text: 'değiş', tag: 'root', meaning: 'changer' }, { text: 'miş', tag: 'tense', meaning: 'passé' }] },
          { token: 'ama', frenchTranslation: 'mais', chips: [{ text: 'ama', tag: 'root', meaning: 'mais' }] },
          { token: "Boğaz'ın", frenchTranslation: 'du Bosphore', chips: [{ text: 'Boğaz', tag: 'root', meaning: 'Bosphore' }, { text: 'ın', tag: 'case', meaning: 'génitif' }] },
          { token: 'büyüleyici', frenchTranslation: 'fascinante', chips: [{ text: 'büyüle', tag: 'root', meaning: 'fasciner' }, { text: 'yici', tag: 'derivation', meaning: 'participe' }] },
          { token: 'güzelliği', frenchTranslation: 'sa beauté', chips: [{ text: 'güzel', tag: 'root', meaning: 'beau' }, { text: 'liği', tag: 'possessive', meaning: 'sa' }] },
          { token: 'el değmeden', frenchTranslation: 'sans être touché', chips: [{ text: 'el değmeden', tag: 'root', meaning: 'intact' }] },
          { token: 'kalmıştı.', frenchTranslation: 'était restée.', chips: [{ text: 'kal', tag: 'root', meaning: 'rester' }, { text: 'mıştı', tag: 'tense', meaning: 'plus-que-parfait' }] }
        ]
      },
      {
        id: 's-c1-s1-6',
        turkish: "Bu melankolik sonbahar akşamı insan ruhuna edebî bir derinlik kazandırmaktaydı.",
        french: "Ce soir d'automne mélancolique conférait une profondeur littéraire à l'âme humaine.",
        tokens: [
          { token: 'Bu', frenchTranslation: 'Ce', chips: [{ text: 'bu', tag: 'root', meaning: 'ce' }] },
          { token: 'melankolik', frenchTranslation: 'mélancolique', chips: [{ text: 'melankolik', tag: 'root', meaning: 'mélancolique' }] },
          { token: 'sonbahar', frenchTranslation: 'automne', chips: [{ text: 'sonbahar', tag: 'root', meaning: 'automne' }] },
          { token: 'akşamı', frenchTranslation: 'son soir', chips: [{ text: 'akşam', tag: 'root', meaning: 'soir' }, { text: 'ı', tag: 'possessive', meaning: 'son' }] },
          { token: 'insan ruhuna', frenchTranslation: "à l'âme humaine", chips: [{ text: 'insan', tag: 'root', meaning: 'humain' }, { text: 'ruh', tag: 'root', meaning: 'âme' }, { text: 'una', tag: 'case', meaning: 'datif' }] },
          { token: 'edebî', frenchTranslation: 'littéraire', chips: [{ text: 'edebî', tag: 'root', meaning: 'littéraire' }] },
          { token: 'bir derinlik', frenchTranslation: 'une profondeur', chips: [{ text: 'derinlik', tag: 'root', meaning: 'profondeur' }] },
          { token: 'kazandırmaktaydı.', frenchTranslation: 'apportait.', chips: [{ text: 'kazan', tag: 'root', meaning: 'gagner' }, { text: 'dırmaktaydı', tag: 'tense', meaning: 'imparfait causatif' }] }
        ]
      }
    ]
  },
  {
    id: 'immersion-c1-article-1',
    title: 'Osmanlı Mimarisinde Mimar Sinan',
    level: 'C1',
    cefrLevel: 'C1',
    type: 'article',
    description: "Une étude architecturale et historique sur l'héritage monumental du grand architecte Mimar Sinan.",
    topic: 'Architecture & Histoire',
    sentences: [
      {
        id: 's-c1-a1-1',
        turkish: "Mimar Sinan, dahi mühendisliği ve estetik anlayışıyla Osmanlı mimarisini altın çağına ulaştırmıştır.",
        french: "Mimar Sinan, grâce à son génie ingénierique et son sens esthétique, a porté l'architecture ottomane à son âge d'or.",
        tokens: [
          { token: 'Mimar Sinan,', frenchTranslation: 'Mimar Sinan,', chips: [{ text: 'Mimar Sinan', tag: 'root', meaning: "nom de l'architecte" }] },
          { token: 'dahi', frenchTranslation: 'génie', chips: [{ text: 'dahi', tag: 'root', meaning: 'génie' }] },
          { token: 'mühendisliği', frenchTranslation: 'son ingénierie', chips: [{ text: 'mühendis', tag: 'root', meaning: 'ingénieur' }, { text: 'liği', tag: 'possessive', meaning: 'son' }] },
          { token: 've', frenchTranslation: 'et', chips: [{ text: 've', tag: 'root', meaning: 'et' }] },
          { token: 'estetik', frenchTranslation: 'esthétique', chips: [{ text: 'estetik', tag: 'root', meaning: 'esthétique' }] },
          { token: 'anlayışıyla', frenchTranslation: 'avec sa compréhension', chips: [{ text: 'anlayış', tag: 'root', meaning: 'compréhension' }, { text: 'ıyla', tag: 'case', meaning: 'instrumental' }] },
          { token: 'Osmanlı', frenchTranslation: 'ottomane', chips: [{ text: 'Osmanlı', tag: 'root', meaning: 'ottoman' }] },
          { token: 'mimarisini', frenchTranslation: 'son architecture', chips: [{ text: 'mimari', tag: 'root', meaning: 'architecture' }, { text: 'sini', tag: 'case', meaning: 'accusatif' }] },
          { token: 'altın çağına', frenchTranslation: "à son âge d'or", chips: [{ text: 'altın', tag: 'root', meaning: 'or' }, { text: 'çağına', tag: 'case', meaning: 'datif' }] },
          { token: 'ulaştırmıştır.', frenchTranslation: 'a fait atteindre.', chips: [{ text: 'ulaş', tag: 'root', meaning: 'atteindre' }, { text: 'tırmıştır', tag: 'tense', meaning: "passé d'évidence causatif" }] }
        ]
      },
      {
        id: 's-c1-a1-2',
        turkish: "Süleymaniye ve Selimiye camileri, kubbe statiği ve akustik mükemmelliğin dünyadaki en müstesna örnekleridir.",
        french: "Les mosquées Süleymaniye et Selimiye sont les exemples les plus exceptionnels au monde de statique de dôme et de perfection acoustique.",
        tokens: [
          { token: 'Süleymaniye', frenchTranslation: 'Süleymaniye', chips: [{ text: 'Süleymaniye', tag: 'root', meaning: 'mosquée Süleymaniye' }] },
          { token: 've', frenchTranslation: 'et', chips: [{ text: 've', tag: 'root', meaning: 'et' }] },
          { token: 'Selimiye', frenchTranslation: 'Selimiye', chips: [{ text: 'Selimiye', tag: 'root', meaning: 'mosquée Selimiye' }] },
          { token: 'camileri,', frenchTranslation: 'leurs mosquées,', chips: [{ text: 'cami', tag: 'root', meaning: 'mosquée' }, { text: 'leri', tag: 'plural', meaning: 'pluriel' }] },
          { token: 'kubbe statiği', frenchTranslation: 'statique de dôme', chips: [{ text: 'kubbe', tag: 'root', meaning: 'dôme' }, { text: 'statiği', tag: 'root', meaning: 'statique' }] },
          { token: 've', frenchTranslation: 'et', chips: [{ text: 've', tag: 'root', meaning: 'et' }] },
          { token: 'akustik', frenchTranslation: 'acoustique', chips: [{ text: 'akustik', tag: 'root', meaning: 'acoustique' }] },
          { token: 'mükemmelliğin', frenchTranslation: 'de la perfection', chips: [{ text: 'mükemmel', tag: 'root', meaning: 'parfait' }, { text: 'liğin', tag: 'case', meaning: 'génitif' }] },
          { token: 'dünyadaki', frenchTranslation: 'qui est au monde', chips: [{ text: 'dünya', tag: 'root', meaning: 'monde' }, { text: 'daki', tag: 'derivation', meaning: 'locatif relatif' }] },
          { token: 'en müstesna', frenchTranslation: 'le plus exceptionnel', chips: [{ text: 'müstesna', tag: 'root', meaning: 'exceptionnel' }] },
          { token: 'örnekleridir.', frenchTranslation: 'sont ses exemples.', chips: [{ text: 'örnek', tag: 'root', meaning: 'exemple' }, { text: 'leridir', tag: 'modal', meaning: 'sont' }] }
        ]
      },
      {
        id: 's-c1-a1-3',
        turkish: "Eserlerinde kullandığı taşıyıcı kemer sistemleri depremlere karşı inanılmaz bir mukavemet sağlamıştır.",
        french: "Les systèmes d'arches portantes qu'il a utilisés dans ses œuvres ont offert une résistance incroyable contre les séismes.",
        tokens: [
          { token: 'Eserlerinde', frenchTranslation: 'Dans ses œuvres', chips: [{ text: 'eser', tag: 'root', meaning: 'œuvre' }, { text: 'lerinde', tag: 'case', meaning: 'locatif' }] },
          { token: 'kullandığı', frenchTranslation: "qu'il a utilisé", chips: [{ text: 'kullan', tag: 'root', meaning: 'utiliser' }, { text: 'dığı', tag: 'derivation', meaning: 'participe' }] },
          { token: 'taşıyıcı', frenchTranslation: 'portantes', chips: [{ text: 'taşı', tag: 'root', meaning: 'porter' }, { text: 'yıcı', tag: 'derivation', meaning: 'participe' }] },
          { token: 'kemer sistemleri', frenchTranslation: "systèmes d'arches", chips: [{ text: 'kemer', tag: 'root', meaning: 'arche' }, { text: 'sistem', tag: 'root', meaning: 'système' }, { text: 'leri', tag: 'plural', meaning: 'pluriel' }] },
          { token: 'depremlere karşı', frenchTranslation: 'contre séismes', chips: [{ text: 'deprem', tag: 'root', meaning: 'séisme' }, { text: 'lere karşı', tag: 'case', meaning: 'contre' }] },
          { token: 'inanılmaz', frenchTranslation: 'incroyable', chips: [{ text: 'inan', tag: 'root', meaning: 'croire' }, { text: 'ılmaz', tag: 'derivation', meaning: 'incroyable' }] },
          { token: 'bir mukavemet', frenchTranslation: 'une résistance', chips: [{ text: 'mukavemet', tag: 'root', meaning: 'résistance' }] },
          { token: 'sağlamıştır.', frenchTranslation: 'a assuré.', chips: [{ text: 'sağla', tag: 'root', meaning: 'assurer' }, { text: 'mıştır', tag: 'tense', meaning: "passé d'évidence causatif" }] }
        ]
      },
      {
        id: 's-c1-a1-4',
        turkish: "Çıraklık, kalfalık ve ustalık eseri olarak adlandırdığı yapılar mimarlık tarihinin başyapıtlarıdır.",
        french: "Les édifices qu'il a qualifiés d'œuvres d'apprentissage, de compagnonnage et de maîtrise sont les chefs-d'œuvre de l'histoire de l'architecture.",
        tokens: [
          { token: 'Çıraklık,', frenchTranslation: 'Apprentissage,', chips: [{ text: 'çırak', tag: 'root', meaning: 'apprenti' }, { text: 'lık', tag: 'derivation', meaning: 'état' }] },
          { token: 'kalfalık', frenchTranslation: 'compagnonnage', chips: [{ text: 'kalfa', tag: 'root', meaning: 'compagnon' }, { text: 'lık', tag: 'derivation', meaning: 'état' }] },
          { token: 've ustalık', frenchTranslation: 'et maîtrise', chips: [{ text: 'usta', tag: 'root', meaning: 'maître' }, { text: 'lık', tag: 'derivation', meaning: 'état' }] },
          { token: 'eseri olarak', frenchTranslation: "en tant qu'œuvre", chips: [{ text: 'eser', tag: 'root', meaning: 'œuvre' }, { text: 'i olarak', tag: 'derivation', meaning: 'en tant que' }] },
          { token: 'adlandırdığı', frenchTranslation: "qu'il a nommé", chips: [{ text: 'adlandır', tag: 'root', meaning: 'nommer' }, { text: 'dığı', tag: 'derivation', meaning: 'participe' }] },
          { token: 'yapılar', frenchTranslation: 'structures', chips: [{ text: 'yapı', tag: 'root', meaning: 'structure' }, { text: 'lar', tag: 'plural', meaning: 'pluriel' }] },
          { token: 'mimarlık tarihinin', frenchTranslation: "de l'histoire de l'architecture", chips: [{ text: 'mimar', tag: 'root', meaning: 'architecte' }, { text: 'lık', tag: 'derivation', meaning: 'architecture' }, { text: 'tarihinin', tag: 'case', meaning: 'génitif' }] },
          { token: 'başyapıtlarıdır.', frenchTranslation: "sont ses chefs-d'œuvre.", chips: [{ text: 'başyapıt', tag: 'root', meaning: "chef-d'œuvre" }, { text: 'larıdır', tag: 'modal', meaning: 'sont' }] }
        ]
      },
      {
        id: 's-c1-a1-5',
        turkish: "Yüzlerce yıl geçmesine rağmen Sinan'ın su kemerleri ve köprüleri hâlâ dimdik ayaktadır.",
        french: "Bien que des centaines d'années aient passé, les aqueducs et les ponts de Sinan restent toujours debout avec majesté.",
        tokens: [
          { token: 'Yüzlerce yıl', frenchTranslation: "Des centaines d'années", chips: [{ text: 'yüz', tag: 'root', meaning: '100' }, { text: 'lerce', tag: 'derivation', meaning: 'des centaines' }, { text: 'yıl', tag: 'root', meaning: 'an' }] },
          { token: 'geçmesine rağmen', frenchTranslation: 'malgré le passage', chips: [{ text: 'geç', tag: 'root', meaning: 'passer' }, { text: 'mesine rağmen', tag: 'case', meaning: 'malgré' }] },
          { token: "Sinan'ın", frenchTranslation: 'de Sinan', chips: [{ text: 'Sinan', tag: 'root', meaning: 'Sinan' }, { text: 'ın', tag: 'case', meaning: 'génitif' }] },
          { token: 'su kemerleri', frenchTranslation: 'aqueducs', chips: [{ text: 'su', tag: 'root', meaning: 'eau' }, { text: 'kemer', tag: 'root', meaning: 'arche' }, { text: 'leri', tag: 'plural', meaning: 'pluriel' }] },
          { token: 've', frenchTranslation: 'et', chips: [{ text: 've', tag: 'root', meaning: 'et' }] },
          { token: 'köprüleri', frenchTranslation: 'ses ponts', chips: [{ text: 'köprü', tag: 'root', meaning: 'pont' }, { text: 'leri', tag: 'plural', meaning: 'pluriel' }] },
          { token: 'hâlâ', frenchTranslation: 'toujours', chips: [{ text: 'hâlâ', tag: 'root', meaning: 'toujours' }] },
          { token: 'dimdik', frenchTranslation: 'majestueusement debout', chips: [{ text: 'dimdik', tag: 'root', meaning: 'droit' }] },
          { token: 'ayaktadır.', frenchTranslation: 'est debout.', chips: [{ text: 'ayak', tag: 'root', meaning: 'pied' }, { text: 'tadır', tag: 'modal', meaning: 'est debout' }] }
        ]
      },
      {
        id: 's-c1-a1-6',
        turkish: "Mimar Sinan'ın dehası, dünya mimarlık mirasının en parlak sayfalarından birini oluşturur.",
        french: "Le génie de Mimar Sinan constitue l'une des pages les plus brillantes du patrimoine architectural mondial.",
        tokens: [
          { token: "Mimar Sinan'ın", frenchTranslation: 'De Mimar Sinan', chips: [{ text: 'Mimar Sinan', tag: 'root', meaning: 'Mimar Sinan' }, { text: 'ın', tag: 'case', meaning: 'génitif' }] },
          { token: 'dehası,', frenchTranslation: 'son génie,', chips: [{ text: 'deha', tag: 'root', meaning: 'génie' }, { text: 'sı', tag: 'possessive', meaning: 'son' }] },
          { token: 'dünya', frenchTranslation: 'mondial', chips: [{ text: 'dünya', tag: 'root', meaning: 'monde' }] },
          { token: 'mimarlık', frenchTranslation: 'architectural', chips: [{ text: 'mimar', tag: 'root', meaning: 'architecte' }, { text: 'lık', tag: 'derivation', meaning: 'architecture' }] },
          { token: 'mirasının', frenchTranslation: 'de son patrimoine', chips: [{ text: 'miras', tag: 'root', meaning: 'héritage' }, { text: 'ının', tag: 'case', meaning: 'génitif' }] },
          { token: 'en parlak', frenchTranslation: 'le plus brillant', chips: [{ text: 'en parlak', tag: 'root', meaning: 'le plus brillant' }] },
          { token: 'sayfalarından', frenchTranslation: 'de ses pages', chips: [{ text: 'sayfa', tag: 'root', meaning: 'page' }, { text: 'larından', tag: 'case', meaning: 'ablatif pluriel' }] },
          { token: 'birini', frenchTranslation: "l'une", chips: [{ text: 'biri', tag: 'root', meaning: 'un' }, { text: 'ni', tag: 'case', meaning: 'accusatif' }] },
          { token: 'oluşturur.', frenchTranslation: 'constitue.', chips: [{ text: 'oluş', tag: 'root', meaning: 'se former' }, { text: 'turur', tag: 'derivation', meaning: 'former/constituer' }] }
        ]
      }
    ]
  },

  // -------------------------------------------------------------
  // LEVEL C2
  // -------------------------------------------------------------
  {
    id: 'immersion-c2-dialogue-1',
    title: 'Felsefi Tartışma',
    level: 'C2',
    cefrLevel: 'C2',
    type: 'dialogue',
    description: "Une joute philosophique de niveau universitaire sur l'ontologie, l'existentialisme et la conscience.",
    topic: 'Philosophie & Ontologie',
    sentences: [
      {
        id: 's-c2-d1-1',
        speaker: 'Prof. Yılmaz',
        turkish: "Varoluşun özden önce geldiği tezini benimseyen varoluşçu ontoloji, bireyin özgürlüğünü mutlak bir sorumlulukla özdeşleştirir.",
        french: "L'ontologie existentialiste qui adopte la thèse selon laquelle l'existence précède l'essence identifie la liberté de l'individu à une responsabilité absolue.",
        tokens: [
          { token: 'Varoluşun', frenchTranslation: "De l'existence", chips: [{ text: 'varoluş', tag: 'root', meaning: 'existence' }, { text: 'un', tag: 'case', meaning: 'génitif' }] },
          { token: 'özden önce', frenchTranslation: "avant l'essence", chips: [{ text: 'öz', tag: 'root', meaning: 'essence' }, { text: 'den önce', tag: 'case', meaning: 'avant' }] },
          { token: 'geldiği', frenchTranslation: "qu'elle vient", chips: [{ text: 'gel', tag: 'root', meaning: 'venir' }, { text: 'diği', tag: 'derivation', meaning: 'participe' }] },
          { token: 'tezini', frenchTranslation: 'sa thèse', chips: [{ text: 'tez', tag: 'root', meaning: 'thèse' }, { text: 'ini', tag: 'case', meaning: 'accusatif' }] },
          { token: 'benimseyen', frenchTranslation: 'qui adopte', chips: [{ text: 'benimse', tag: 'root', meaning: 'adopter' }, { text: 'yen', tag: 'derivation', meaning: 'participe' }] },
          { token: 'varoluşçu', frenchTranslation: 'existentialiste', chips: [{ text: 'varoluş', tag: 'root', meaning: 'existence' }, { text: 'çu', tag: 'derivation', meaning: 'adepte' }] },
          { token: 'ontoloji,', frenchTranslation: "l'ontologie,", chips: [{ text: 'ontoloji', tag: 'root', meaning: 'ontologie' }] },
          { token: 'bireyin', frenchTranslation: "de l'individu", chips: [{ text: 'birey', tag: 'root', meaning: 'individu' }, { text: 'in', tag: 'case', meaning: 'génitif' }] },
          { token: 'özgürlüğünü', frenchTranslation: 'sa liberté', chips: [{ text: 'özgür', tag: 'root', meaning: 'libre' }, { text: 'lüğünü', tag: 'case', meaning: 'accusatif' }] },
          { token: 'mutlak', frenchTranslation: 'absolue', chips: [{ text: 'mutlak', tag: 'root', meaning: 'absolu' }] },
          { token: 'bir sorumlulukla', frenchTranslation: 'avec responsabilité', chips: [{ text: 'sorumlu', tag: 'root', meaning: 'responsable' }, { text: 'lukla', tag: 'case', meaning: 'instrumental' }] },
          { token: 'özdeşleştirir.', frenchTranslation: 'identifie.', chips: [{ text: 'özdeş', tag: 'root', meaning: 'identique' }, { text: 'leştirir', tag: 'derivation', meaning: 'identifier' }] }
        ]
      },
      {
        id: 's-c2-d1-2',
        speaker: 'Doç. Dr. Demir',
        turkish: "Ancak toplumsal determinizm ve dilsel yapılanma göz önüne alındığında, öznelliğin özerkliği söylemsel sınırlar dahilinde tanımlanmalıdır.",
        french: "Cependant, compte tenu du déterminisme social et de la structuration linguistique, l'autonomie de la subjectivité doit être définie dans des limites discursives.",
        tokens: [
          { token: 'Ancak', frenchTranslation: 'Cependant', chips: [{ text: 'ancak', tag: 'root', meaning: 'cependant' }] },
          { token: 'toplumsal', frenchTranslation: 'social', chips: [{ text: 'toplum', tag: 'root', meaning: 'société' }, { text: 'sal', tag: 'derivation', meaning: 'relatif' }] },
          { token: 'determinizm', frenchTranslation: 'déterminisme', chips: [{ text: 'determinizm', tag: 'root', meaning: 'déterminisme' }] },
          { token: 've dilsel', frenchTranslation: 'et linguistique', chips: [{ text: 'dil', tag: 'root', meaning: 'langue' }, { text: 'sel', tag: 'derivation', meaning: 'relatif' }] },
          { token: 'yapılanma', frenchTranslation: 'structuration', chips: [{ text: 'yapı', tag: 'root', meaning: 'structure' }, { text: 'lanma', tag: 'derivation', meaning: 'processus' }] },
          { token: 'göz önüne alındığında,', frenchTranslation: 'compte tenu de,', chips: [{ text: 'göz önüne alındığında', tag: 'root', meaning: 'en prenant en considération' }] },
          { token: 'öznelliğin', frenchTranslation: 'de la subjectivité', chips: [{ text: 'öznel', tag: 'root', meaning: 'subjectif' }, { text: 'liğin', tag: 'case', meaning: 'génitif' }] },
          { token: 'özerkliği', frenchTranslation: 'son autonomie', chips: [{ text: 'özerk', tag: 'root', meaning: 'autonome' }, { text: 'liği', tag: 'possessive', meaning: 'sa' }] },
          { token: 'söylemsel', frenchTranslation: 'discursives', chips: [{ text: 'söylem', tag: 'root', meaning: 'discours' }, { text: 'sel', tag: 'derivation', meaning: 'relatif' }] },
          { token: 'sınırlar dahilinde', frenchTranslation: 'dans les limites', chips: [{ text: 'sınır', tag: 'root', meaning: 'limite' }, { text: 'dahilinde', tag: 'case', meaning: "à l'intérieur" }] },
          { token: 'tanımlanmalıdır.', frenchTranslation: 'doit être défini.', chips: [{ text: 'tanım', tag: 'root', meaning: 'définition' }, { text: 'lanmalıdır', tag: 'modal', meaning: 'doit être' }] }
        ]
      },
      {
        id: 's-c2-d1-3',
        speaker: 'Prof. Yılmaz',
        turkish: "Nitekim bilincin yönelimsel yapısı, dış dünyayı pasif bir kavrayıştan ziyade etken bir anlam inşası olarak kurgular.",
        french: "De fait, la structure intentionnelle de la conscience formule le monde extérieur comme une construction active de sens plutôt que comme una perception passive.",
        tokens: [
          { token: 'Nitekim', frenchTranslation: 'De fait', chips: [{ text: 'nitekim', tag: 'root', meaning: 'en effet' }] },
          { token: 'bilincin', frenchTranslation: 'de la conscience', chips: [{ text: 'bilinç', tag: 'root', meaning: 'conscience' }, { text: 'in', tag: 'case', meaning: 'génitif' }] },
          { token: 'yönelimsel', frenchTranslation: 'intentionnelle', chips: [{ text: 'yönelim', tag: 'root', meaning: 'orientation' }, { text: 'sel', tag: 'derivation', meaning: 'relatif' }] },
          { token: 'yapısı,', frenchTranslation: 'sa structure,', chips: [{ text: 'yapı', tag: 'root', meaning: 'structure' }, { text: 'sı', tag: 'possessive', meaning: 'sa' }] },
          { token: 'dış dünyayı', frenchTranslation: 'le monde extérieur', chips: [{ text: 'dış', tag: 'root', meaning: 'extérieur' }, { text: 'dünya', tag: 'root', meaning: 'monde' }, { text: 'yı', tag: 'case', meaning: 'accusatif' }] },
          { token: 'pasif', frenchTranslation: 'passive', chips: [{ text: 'pasif', tag: 'root', meaning: 'passif' }] },
          { token: 'bir kavrayıştan ziyade', frenchTranslation: "plutôt qu'une compréhension", chips: [{ text: 'kavrayış', tag: 'root', meaning: 'saisie' }, { text: 'tan ziyade', tag: 'case', meaning: 'plutôt que' }] },
          { token: 'etken', frenchTranslation: 'active', chips: [{ text: 'etken', tag: 'root', meaning: 'actif' }] },
          { token: 'bir anlam inşası', frenchTranslation: 'une construction de sens', chips: [{ text: 'anlam', tag: 'root', meaning: 'sens' }, { text: 'inşa', tag: 'root', meaning: 'construction' }] },
          { token: 'olarak kurgular.', frenchTranslation: 'formule comme.', chips: [{ text: 'olarak', tag: 'derivation', meaning: 'en tant que' }, { text: 'kurgular', tag: 'root', meaning: 'formuler' }] }
        ]
      },
      {
        id: 's-c2-d1-4',
        speaker: 'Doç. Dr. Demir',
        turkish: "Bu noktada fenomenolojik yöntemin sunduğu paranteze alma tekniği epistemolojik krizleri aşmamızda anahtar rol oynar.",
        french: "À ce stade, la technique d'épochè offerte par la méthode phénoménologique joue un rôle clé dans le dépassement des crises épistémologiques.",
        tokens: [
          { token: 'Bu noktada', frenchTranslation: 'À ce stade', chips: [{ text: 'bu', tag: 'root', meaning: 'ce' }, { text: 'nokta', tag: 'root', meaning: 'point' }, { text: 'da', tag: 'case', meaning: 'locatif' }] },
          { token: 'fenomenolojik', frenchTranslation: 'phénoménologique', chips: [{ text: 'fenomenolojik', tag: 'root', meaning: 'phénoménologique' }] },
          { token: 'yöntemin', frenchTranslation: 'de la méthode', chips: [{ text: 'yöntem', tag: 'root', meaning: 'méthode' }, { text: 'in', tag: 'case', meaning: 'génitif' }] },
          { token: 'sunduğu', frenchTranslation: "qu'elle offre", chips: [{ text: 'sun', tag: 'root', meaning: 'offrir' }, { text: 'duğu', tag: 'derivation', meaning: 'participe' }] },
          { token: 'paranteze alma', frenchTranslation: 'épochè/mise entre parenthèses', chips: [{ text: 'parantez', tag: 'root', meaning: 'parenthèse' }, { text: 'e alma', tag: 'derivation', meaning: 'action de mettre' }] },
          { token: 'tekniği', frenchTranslation: 'sa technique', chips: [{ text: 'teknik', tag: 'root', meaning: 'technique' }, { text: 'i', tag: 'possessive', meaning: 'sa' }] },
          { token: 'epistemolojik', frenchTranslation: 'épistémologiques', chips: [{ text: 'epistemolojik', tag: 'root', meaning: 'épistémologique' }] },
          { token: 'krizleri', frenchTranslation: 'les crises', chips: [{ text: 'kriz', tag: 'root', meaning: 'crise' }, { text: 'leri', tag: 'case', meaning: 'accusatif' }] },
          { token: 'aşmamızda', frenchTranslation: 'dans notre surpassement', chips: [{ text: 'aş', tag: 'root', meaning: 'surpasser' }, { text: 'mamızda', tag: 'case', meaning: 'locatif possessif' }] },
          { token: 'anahtar rol oynar.', frenchTranslation: 'joue rôle clé.', chips: [{ text: 'anahtar', tag: 'root', meaning: 'clé' }, { text: 'rol', tag: 'root', meaning: 'rôle' }, { text: 'oynar', tag: 'root', meaning: 'joue' }] }
        ]
      },
      {
        id: 's-c2-d1-5',
        speaker: 'Prof. Yılmaz',
        turkish: "Hermeneotik gelenek ise metnin tarihsel ufkunu okurun öznel ufkuyla birleştirerek anlamın dinamik doğasını vurgular.",
        french: "La tradition herméneutique souligne quant à elle la nature dynamique du sens en fusionnant l'horizon historique du texte avec l'horizon subjectif du lecteur.",
        tokens: [
          { token: 'Hermeneotik', frenchTranslation: 'Herméneutique', chips: [{ text: 'hermeneotik', tag: 'root', meaning: 'herméneutique' }] },
          { token: 'gelenek ise', frenchTranslation: 'quant à la tradition', chips: [{ text: 'gelenek', tag: 'root', meaning: 'tradition' }, { text: 'ise', tag: 'modal', meaning: 'quant à' }] },
          { token: 'metnin', frenchTranslation: 'du texte', chips: [{ text: 'metin', tag: 'root', meaning: 'texte' }, { text: 'in', tag: 'case', meaning: 'génitif' }] },
          { token: 'tarihsel', frenchTranslation: 'historique', chips: [{ text: 'tarih', tag: 'root', meaning: 'histoire' }, { text: 'sel', tag: 'derivation', meaning: 'relatif' }] },
          { token: 'ufkunu', frenchTranslation: 'son horizon', chips: [{ text: 'ufuk', tag: 'root', meaning: 'horizon' }, { text: 'unu', tag: 'case', meaning: 'accusatif' }] },
          { token: 'okurun', frenchTranslation: 'du lecteur', chips: [{ text: 'okur', tag: 'root', meaning: 'lecteur' }, { text: 'un', tag: 'case', meaning: 'génitif' }] },
          { token: 'öznel', frenchTranslation: 'subjectif', chips: [{ text: 'öznel', tag: 'root', meaning: 'subjectif' }] },
          { token: 'ufkuyla', frenchTranslation: 'avec son horizon', chips: [{ text: 'ufuk', tag: 'root', meaning: 'horizon' }, { text: 'uyla', tag: 'case', meaning: 'instrumental' }] },
          { token: 'birleştirerek', frenchTranslation: 'en unissant', chips: [{ text: 'birleş', tag: 'root', meaning: "s'unir" }, { text: 'tirerek', tag: 'derivation', meaning: 'gérondif causatif' }] },
          { token: 'anlamın', frenchTranslation: 'du sens', chips: [{ text: 'anlam', tag: 'root', meaning: 'sens' }, { text: 'ın', tag: 'case', meaning: 'génitif' }] },
          { token: 'dinamik', frenchTranslation: 'dynamique', chips: [{ text: 'dinamik', tag: 'root', meaning: 'dynamique' }] },
          { token: 'doğasını', frenchTranslation: 'sa nature', chips: [{ text: 'doğa', tag: 'root', meaning: 'nature' }, { text: 'sını', tag: 'case', meaning: 'accusatif' }] },
          { token: 'vurgular.', frenchTranslation: 'souligne.', chips: [{ text: 'vurgu', tag: 'root', meaning: 'accent' }, { text: 'lar', tag: 'derivation', meaning: 'souligner' }] }
        ]
      },
      {
        id: 's-c2-d1-6',
        speaker: 'Doç. Dr. Demir',
        turkish: "Nihayetinde dil, hakikatin tezahür ettiği yegâne ontolojik mecradır.",
        french: "En ultime analyse, le langage est le seul milieu ontologique où la vérité se manifeste.",
        tokens: [
          { token: 'Nihayetinde', frenchTranslation: 'En ultime analyse', chips: [{ text: 'nihayet', tag: 'root', meaning: 'fin' }, { text: 'inde', tag: 'case', meaning: 'locatif' }] },
          { token: 'dil,', frenchTranslation: 'le langage,', chips: [{ text: 'dil', tag: 'root', meaning: 'langue' }] },
          { token: 'hakikatin', frenchTranslation: 'de la vérité', chips: [{ text: 'hakikat', tag: 'root', meaning: 'vérité' }, { text: 'in', tag: 'case', meaning: 'génitif' }] },
          { token: 'tezahür ettiği', frenchTranslation: 'où elle se manifeste', chips: [{ text: 'tezahür', tag: 'root', meaning: 'manifestation' }, { text: 'ettiği', tag: 'derivation', meaning: 'participe' }] },
          { token: 'yegâne', frenchTranslation: "l'unique", chips: [{ text: 'yegâne', tag: 'root', meaning: 'unique' }] },
          { token: 'ontolojik', frenchTranslation: 'ontologique', chips: [{ text: 'ontolojik', tag: 'root', meaning: 'ontologique' }] },
          { token: 'mecradır.', frenchTranslation: 'est le milieu.', chips: [{ text: 'mecra', tag: 'root', meaning: 'lit de rivière/milieu' }, { text: 'dır', tag: 'modal', meaning: 'est' }] }
        ]
      }
    ]
  },
  {
    id: 'immersion-c2-story-1',
    title: 'Sait Faik Tarzı Hikaye',
    level: 'C2',
    cefrLevel: 'C2',
    type: 'story',
    description: "Une prose impressionniste et humaine inspirée des nouvelles de Burgazada de Sait Faik Abasıyanık.",
    topic: 'Littérature & Humanisme',
    sentences: [
      {
        id: 's-c2-s1-1',
        turkish: "Burgazada'nın kalabalık iskelesinden uzaklaşıp çam kokulu patikalara vurdum kendimi.",
        french: "M'éloignant de l'embarcadère bondé de Burgazada, je m'engagai sur les sentiers parfumés de pin.",
        tokens: [
          { token: "Burgazada'nın", frenchTranslation: 'De Burgazada', chips: [{ text: 'Burgazada', tag: 'root', meaning: 'île Burgazada' }, { text: 'nın', tag: 'case', meaning: 'génitif' }] },
          { token: 'kalabalık', frenchTranslation: 'bondé', chips: [{ text: 'kalabalık', tag: 'root', meaning: 'foule' }] },
          { token: 'iskelesinden', frenchTranslation: 'de son embarcadère', chips: [{ text: 'iskele', tag: 'root', meaning: 'quai/embarcadère' }, { text: 'sinden', tag: 'case', meaning: 'ablatif' }] },
          { token: 'uzaklaşıp', frenchTranslation: "en m'éloignant", chips: [{ text: 'uzak', tag: 'root', meaning: 'loin' }, { text: 'laşıp', tag: 'derivation', meaning: 'gérondif' }] },
          { token: 'çam kokulu', frenchTranslation: 'parfumé au pin', chips: [{ text: 'çam', tag: 'root', meaning: 'pin' }, { text: 'koku', tag: 'root', meaning: 'odeur' }, { text: 'lu', tag: 'derivation', meaning: 'avec' }] },
          { token: 'patikalara', frenchTranslation: 'vers les sentiers', chips: [{ text: 'patika', tag: 'root', meaning: 'sentier' }, { text: 'lara', tag: 'case', meaning: 'datif pluriel' }] },
          { token: 'vurdum kendimi.', frenchTranslation: 'je me suis lancé.', chips: [{ text: 'vur', tag: 'root', meaning: 'frapper/lancer' }, { text: 'dum', tag: 'tense', meaning: 'passé je' }] }
        ]
      },
      {
        id: 's-c2-s1-2',
        turkish: "Denizin tuzlu serpintisi rüzgarla yüzüme vururken eski balıkçı Rum amcanın ağları tamir edişini izledim.",
        french: "Alors que l'embrenne salée de la mer me frappait le visage avec le vent, je regardais le vieux pêcheur grec réparer ses filets.",
        tokens: [
          { token: 'Denizin', frenchTranslation: 'De la mer', chips: [{ text: 'deniz', tag: 'root', meaning: 'mer' }, { text: 'in', tag: 'case', meaning: 'génitif' }] },
          { token: 'tuzlu', frenchTranslation: 'salée', chips: [{ text: 'tuz', tag: 'root', meaning: 'sel' }, { text: 'lu', tag: 'derivation', meaning: 'avec' }] },
          { token: 'serpintisi', frenchTranslation: 'son embrenne', chips: [{ text: 'serpinti', tag: 'root', meaning: 'projection' }, { text: 'si', tag: 'possessive', meaning: 'sa' }] },
          { token: 'rüzgarla', frenchTranslation: 'avec le vent', chips: [{ text: 'rüzgar', tag: 'root', meaning: 'vent' }, { text: 'la', tag: 'case', meaning: 'instrumental' }] },
          { token: 'yüzüme', frenchTranslation: 'à mon visage', chips: [{ text: 'yüz', tag: 'root', meaning: 'visage' }, { text: 'üme', tag: 'case', meaning: 'datif' }] },
          { token: 'vururken', frenchTranslation: 'en frappant', chips: [{ text: 'vur', tag: 'root', meaning: 'frapper' }, { text: 'urken', tag: 'derivation', meaning: 'gérondif' }] },
          { token: 'eski', frenchTranslation: 'vieux', chips: [{ text: 'eski', tag: 'root', meaning: 'vieux' }] },
          { token: 'balıkçı', frenchTranslation: 'pêcheur', chips: [{ text: 'balık', tag: 'root', meaning: 'poisson' }, { text: 'çı', tag: 'derivation', meaning: 'profession' }] },
          { token: 'Rum amcanın', frenchTranslation: 'du tonton grec', chips: [{ text: 'Rum', tag: 'root', meaning: "Grec d'Istanbul" }, { text: 'amca', tag: 'root', meaning: 'oncle' }, { text: 'nın', tag: 'case', meaning: 'génitif' }] },
          { token: 'ağları', frenchTranslation: 'les filets', chips: [{ text: 'ağ', tag: 'root', meaning: 'filet' }, { text: 'ları', tag: 'case', meaning: 'accusatif' }] },
          { token: 'tamir edişini', frenchTranslation: 'sa réparation', chips: [{ text: 'tamir', tag: 'root', meaning: 'réparation' }, { text: 'edişini', tag: 'derivation', meaning: 'sa façon de faire' }] },
          { token: 'izledim.', frenchTranslation: "j'ai observé.", chips: [{ text: 'izle', tag: 'root', meaning: 'observer' }, { text: 'dim', tag: 'tense', meaning: 'passé je' }] }
        ]
      },
      {
        id: 's-c2-s1-3',
        turkish: "Yüzündeki kırışıklıklar, Ege ve Marmara'nın hırçın dalgalarıyla geçen bir ömrün sessiz haritasıydı.",
        french: "Les rides de son visage étaient la carte silencieuse d'une vie passée avec les vagues impétueuses de l'Égée et de Marmara.",
        tokens: [
          { token: 'Yüzündeki', frenchTranslation: 'Qui est sur son visage', chips: [{ text: 'yüz', tag: 'root', meaning: 'visage' }, { text: 'ündeki', tag: 'derivation', meaning: 'locatif relatif' }] },
          { token: 'kırışıklıklar,', frenchTranslation: 'des rides,', chips: [{ text: 'kırış', tag: 'root', meaning: 'se rider' }, { text: 'ık', tag: 'derivation', meaning: 'ride' }, { text: 'lar', tag: 'plural', meaning: 'pluriel' }] },
          { token: 'Ege', frenchTranslation: 'Égée', chips: [{ text: 'Ege', tag: 'root', meaning: 'Mer Égée' }] },
          { token: "ve Marmara'nın", frenchTranslation: 'et de Marmara', chips: [{ text: 'Marmara', tag: 'root', meaning: 'Mer de Marmara' }, { text: 'nın', tag: 'case', meaning: 'génitif' }] },
          { token: 'hırçın', frenchTranslation: 'impétueuses', chips: [{ text: 'hırçın', tag: 'root', meaning: 'impétueux' }] },
          { token: 'dalgalarıyla', frenchTranslation: 'avec ses vagues', chips: [{ text: 'dalga', tag: 'root', meaning: 'vague' }, { text: 'larıyla', tag: 'case', meaning: 'instrumental' }] },
          { token: 'geçen', frenchTranslation: 'passée', chips: [{ text: 'geç', tag: 'root', meaning: 'passer' }, { text: 'en', tag: 'derivation', meaning: 'participe' }] },
          { token: 'bir ömrün', frenchTranslation: "d'une vie", chips: [{ text: 'ömür', tag: 'root', meaning: 'vie' }, { text: 'ün', tag: 'case', meaning: 'génitif' }] },
          { token: 'sessiz', frenchTranslation: 'silencieuse', chips: [{ text: 'ses', tag: 'root', meaning: 'son' }, { text: 'siz', tag: 'derivation', meaning: 'sans' }] },
          { token: 'haritasıydı.', frenchTranslation: 'était sa carte.', chips: [{ text: 'harita', tag: 'root', meaning: 'carte' }, { text: 'sıydı', tag: 'tense', meaning: 'imparfait' }] }
        ]
      },
      {
        id: 's-c2-s1-4',
        turkish: "Göz göze geldiğimizde sözsüz bir ülfetle tebessüm etti ve nasırlı eliyle martıları gösterdi.",
        french: "Lorsque nos regards se croisèrent, il me sourit avec une sympathie tacite et me montra les mouettes de sa main calleuse.",
        tokens: [
          { token: 'Göz göze', frenchTranslation: 'Yeux dans les yeux', chips: [{ text: 'göz', tag: 'root', meaning: 'œil' }] },
          { token: 'geldiğimizde', frenchTranslation: 'quand nous sommes venus', chips: [{ text: 'gel', tag: 'root', meaning: 'venir' }, { text: 'diğimizde', tag: 'derivation', meaning: 'quand' }] },
          { token: 'sözsüz', frenchTranslation: 'sans paroles', chips: [{ text: 'söz', tag: 'root', meaning: 'parole' }, { text: 'süz', tag: 'derivation', meaning: 'sans' }] },
          { token: 'bir ülfetle', frenchTranslation: 'avec sympathie', chips: [{ text: 'ülfet', tag: 'root', meaning: 'affinité' }, { text: 'le', tag: 'case', meaning: 'instrumental' }] },
          { token: 'tebessüm etti', frenchTranslation: 'a souri', chips: [{ text: 'tebessüm', tag: 'root', meaning: 'sourire' }, { text: 'etti', tag: 'root', meaning: 'a fait' }] },
          { token: 've', frenchTranslation: 'et', chips: [{ text: 've', tag: 'root', meaning: 'et' }] },
          { token: 'nasırlı', frenchTranslation: 'calleuse', chips: [{ text: 'nasır', tag: 'root', meaning: 'cal' }, { text: 'lı', tag: 'derivation', meaning: 'avec' }] },
          { token: 'eliyle', frenchTranslation: 'avec sa main', chips: [{ text: 'el', tag: 'root', meaning: 'main' }, { text: 'iyle', tag: 'case', meaning: 'instrumental' }] },
          { token: 'martıları', frenchTranslation: 'les mouettes', chips: [{ text: 'martı', tag: 'root', meaning: 'mouette' }, { text: 'ları', tag: 'case', meaning: 'accusatif' }] },
          { token: 'gösterdi.', frenchTranslation: 'a montré.', chips: [{ text: 'göster', tag: 'root', meaning: 'montrer' }, { text: 'di', tag: 'tense', meaning: 'passé' }] }
        ]
      },
      {
        id: 's-c2-s1-5',
        turkish: "İnsan sevmekle başlardı her şey; dünyayı güzelleştiren yegâne kudret sıradan bir yüreğin sıcaklığıydı.",
        french: "Tout commençait par aimer l'humain ; le seul pouvoir qui embellissait le monde était la chaleur d'un cœur ordinaire.",
        tokens: [
          { token: 'İnsan', frenchTranslation: "L'humain", chips: [{ text: 'insan', tag: 'root', meaning: 'humain' }] },
          { token: 'sevmekle', frenchTranslation: 'par aimer', chips: [{ text: 'sev', tag: 'root', meaning: 'aimer' }, { text: 'mekle', tag: 'case', meaning: 'instrumental' }] },
          { token: 'başlardı', frenchTranslation: 'commençait', chips: [{ text: 'başla', tag: 'root', meaning: 'commencer' }, { text: 'rdı', tag: 'tense', meaning: 'imparfait aoriste' }] },
          { token: 'her şey;', frenchTranslation: 'toute chose;', chips: [{ text: 'her şey', tag: 'root', meaning: 'tout' }] },
          { token: 'dünyayı', frenchTranslation: 'le monde', chips: [{ text: 'dünya', tag: 'root', meaning: 'monde' }, { text: 'yı', tag: 'case', meaning: 'accusatif' }] },
          { token: 'güzelleştiren', frenchTranslation: 'qui embellit', chips: [{ text: 'güzel', tag: 'root', meaning: 'beau' }, { text: 'leştiren', tag: 'derivation', meaning: 'participe causatif' }] },
          { token: 'yegâne', frenchTranslation: 'unique', chips: [{ text: 'yegâne', tag: 'root', meaning: 'unique' }] },
          { token: 'kudret', frenchTranslation: 'pouvoir', chips: [{ text: 'kudret', tag: 'root', meaning: 'pouvoir' }] },
          { token: 'sıradan', frenchTranslation: 'ordinaire', chips: [{ text: 'sıra', tag: 'root', meaning: 'rang' }, { text: 'dan', tag: 'case', meaning: 'ablatif' }] },
          { token: 'bir yüreğin', frenchTranslation: "d'un cœur", chips: [{ text: 'yürek', tag: 'root', meaning: 'cœur' }, { text: 'in', tag: 'case', meaning: 'génitif' }] },
          { token: 'sıcaklığıydı.', frenchTranslation: 'était sa chaleur.', chips: [{ text: 'sıcak', tag: 'root', meaning: 'chaud' }, { text: 'lığıydı', tag: 'tense', meaning: 'imparfait' }] }
        ]
      },
      {
        id: 's-c2-s1-6',
        turkish: "Sait Faik'in hümanizması Ada sularında köpüren bir dalga gibi ruhuma işledi.",
        french: "L'humanisme de Sait Faik s'est imprimé dans mon âme comme une vague moussante dans les eaux de l'Île.",
        tokens: [
          { token: "Sait Faik'in", frenchTranslation: 'De Sait Faik', chips: [{ text: 'Sait Faik', tag: 'root', meaning: 'auteur' }, { text: 'in', tag: 'case', meaning: 'génitif' }] },
          { token: 'hümanizması', frenchTranslation: 'son humanisme', chips: [{ text: 'hümanizma', tag: 'root', meaning: 'humanisme' }, { text: 'sı', tag: 'possessive', meaning: 'son' }] },
          { token: 'Ada sularında', frenchTranslation: "dans les eaux de l'Île", chips: [{ text: 'Ada', tag: 'root', meaning: 'Île' }, { text: 'su', tag: 'root', meaning: 'eau' }, { text: 'larında', tag: 'case', meaning: 'locatif' }] },
          { token: 'köpüren', frenchTranslation: 'moussante', chips: [{ text: 'köpür', tag: 'root', meaning: 'mousser' }, { text: 'en', tag: 'derivation', meaning: 'participe' }] },
          { token: 'bir dalga gibi', frenchTranslation: 'comme une vague', chips: [{ text: 'dalga', tag: 'root', meaning: 'vague' }, { text: 'gibi', tag: 'root', meaning: 'comme' }] },
          { token: 'ruhuma', frenchTranslation: 'à mon âme', chips: [{ text: 'ruh', tag: 'root', meaning: 'âme' }, { text: 'uma', tag: 'case', meaning: 'datif' }] },
          { token: 'işledi.', frenchTranslation: "s'est imprimé.", chips: [{ text: 'işle', tag: 'root', meaning: "travailler/s'imprimer" }, { text: 'di', tag: 'tense', meaning: 'passé' }] }
        ]
      }
    ]
  },
  {
    id: 'immersion-c2-article-1',
    title: "Tanpınar'ın Saatleri Ayarlama Enstitüsü",
    level: 'C2',
    cefrLevel: 'C2',
    type: 'article',
    description: "Une analyse critique masterclass sur l'ironie, la modernité et le temps chez Ahmet Hamdi Tanpınar.",
    topic: 'Littérature & Philosophie',
    sentences: [
      {
        id: 's-c2-a1-1',
        turkish: "Ahmet Hamdi Tanpınar, « Saatleri Ayarlama Enstitüsü » adlı romanında Doğu ile Batı arasında sıkışmış Türk modernleşmesini hicveder.",
        french: "Ahmet Hamdi Tanpınar, dans son roman « L'Institut de Réglage des Horloges », satire la modernisation turque coincée entre Orient et Occident.",
        tokens: [
          { token: 'Ahmet Hamdi Tanpınar,', frenchTranslation: 'Ahmet Hamdi Tanpınar,', chips: [{ text: 'Tanpınar', tag: 'root', meaning: 'écrivain' }] },
          { token: 'Saatleri Ayarlama Enstitüsü', frenchTranslation: "L'Institut de Réglage des Horloges", chips: [{ text: 'saat', tag: 'root', meaning: 'horloge' }, { text: 'ayarlama', tag: 'root', meaning: 'réglage' }, { text: 'enstitü', tag: 'root', meaning: 'institut' }] },
          { token: 'adlı romanında', frenchTranslation: 'dans son roman intitulé', chips: [{ text: 'ad', tag: 'root', meaning: 'nom' }, { text: 'lı', tag: 'derivation', meaning: 'intitulé' }, { text: 'roman', tag: 'root', meaning: 'roman' }, { text: 'ında', tag: 'case', meaning: 'locatif' }] },
          { token: 'Doğu', frenchTranslation: 'Orient', chips: [{ text: 'Doğu', tag: 'root', meaning: 'Est/Orient' }] },
          { token: 'ile Batı', frenchTranslation: 'et Occident', chips: [{ text: 'Batı', tag: 'root', meaning: 'Ouest/Occident' }] },
          { token: 'arasında', frenchTranslation: 'entre', chips: [{ text: 'ara', tag: 'root', meaning: 'espace' }, { text: 'sında', tag: 'case', meaning: 'locatif' }] },
          { token: 'sıkışmış', frenchTranslation: 'coincé', chips: [{ text: 'sıkış', tag: 'root', meaning: 'se coincer' }, { text: 'mış', tag: 'derivation', meaning: 'participe' }] },
          { token: 'Türk modernleşmesini', frenchTranslation: 'la modernisation turque', chips: [{ text: 'Türk', tag: 'root', meaning: 'turc' }, { text: 'modern', tag: 'root', meaning: 'moderne' }, { text: 'leşmesini', tag: 'case', meaning: 'accusatif' }] },
          { token: 'hicveder.', frenchTranslation: 'satire.', chips: [{ text: 'hicv', tag: 'root', meaning: 'satire' }, { text: 'eder', tag: 'root', meaning: 'fait' }] }
        ]
      },
      {
        id: 's-c2-a1-2',
        turkish: "Zaman kavramı etrafında kurgulanan alegorik yapı, bürokrasinin absürtlüğünü mükemmel bir mizahla ifşa eder.",
        french: "La structure allégorique articulée autour de la notion du temps dévoile l'absurdité de la bureaucratie avec un humour parfait.",
        tokens: [
          { token: 'Zaman kavramı', frenchTranslation: 'Concept du temps', chips: [{ text: 'zaman', tag: 'root', meaning: 'temps' }, { text: 'kavram', tag: 'root', meaning: 'concept' }] },
          { token: 'etrafında', frenchTranslation: 'autour de', chips: [{ text: 'etraf', tag: 'root', meaning: 'entourage' }, { text: 'ında', tag: 'case', meaning: 'locatif' }] },
          { token: 'kurgulanan', frenchTranslation: 'articulé', chips: [{ text: 'kurgu', tag: 'root', meaning: 'fiction' }, { text: 'lanan', tag: 'derivation', meaning: 'participe' }] },
          { token: 'alegorik', frenchTranslation: 'allégorique', chips: [{ text: 'alegorik', tag: 'root', meaning: 'allégorique' }] },
          { token: 'yapı,', frenchTranslation: 'structure,', chips: [{ text: 'yapı', tag: 'root', meaning: 'structure' }] },
          { token: 'bürokrasinin', frenchTranslation: 'de la bureaucratie', chips: [{ text: 'bürokrasi', tag: 'root', meaning: 'bureaucratie' }, { text: 'nin', tag: 'case', meaning: 'génitif' }] },
          { token: 'absürtlüğünü', frenchTranslation: 'son absurdité', chips: [{ text: 'absürt', tag: 'root', meaning: 'absurde' }, { text: 'lüğünü', tag: 'case', meaning: 'accusatif' }] },
          { token: 'mükemmel', frenchTranslation: 'parfait', chips: [{ text: 'mükemmel', tag: 'root', meaning: 'parfait' }] },
          { token: 'bir mizahla', frenchTranslation: 'avec un humour', chips: [{ text: 'mizah', tag: 'root', meaning: 'humour' }, { text: 'la', tag: 'case', meaning: 'instrumental' }] },
          { token: 'ifşa eder.', frenchTranslation: 'dévoile.', chips: [{ text: 'ifşa', tag: 'root', meaning: 'révélation' }, { text: 'eder', tag: 'root', meaning: 'fait' }] }
        ]
      },
      {
        id: 's-c2-a1-3',
        turkish: "Hayri İrdal ve Halit Ayarcı karakterleri, geleneksel ile rasyonel dünya arasındaki derin yarılmayı temsil eder.",
        french: "Les personnages de Hayri İrdal et Halit Ayarcı représentent le profond clivage entre le monde traditionnel et le monde rationnel.",
        tokens: [
          { token: 'Hayri İrdal', frenchTranslation: 'Hayri İrdal', chips: [{ text: 'Hayri İrdal', tag: 'root', meaning: 'personnage' }] },
          { token: 've Halit Ayarcı', frenchTranslation: 'et Halit Ayarcı', chips: [{ text: 'Halit Ayarcı', tag: 'root', meaning: 'personnage' }] },
          { token: 'karakterleri,', frenchTranslation: 'leurs personnages,', chips: [{ text: 'karakter', tag: 'root', meaning: 'personnage' }, { text: 'leri', tag: 'plural', meaning: 'pluriel' }] },
          { token: 'geleneksel', frenchTranslation: 'traditionnel', chips: [{ text: 'gelenek', tag: 'root', meaning: 'tradition' }, { text: 'sel', tag: 'derivation', meaning: 'relatif' }] },
          { token: 'ile rasyonel', frenchTranslation: 'et rationnel', chips: [{ text: 'rasyonel', tag: 'root', meaning: 'rationnel' }] },
          { token: 'dünya', frenchTranslation: 'monde', chips: [{ text: 'dünya', tag: 'root', meaning: 'monde' }] },
          { token: 'arasındaki', frenchTranslation: 'qui est entre', chips: [{ text: 'ara', tag: 'root', meaning: 'espace' }, { text: 'sındaki', tag: 'derivation', meaning: 'relatif' }] },
          { token: 'derin', frenchTranslation: 'profond', chips: [{ text: 'derin', tag: 'root', meaning: 'profond' }] },
          { token: 'yarılmayı', frenchTranslation: 'le clivage', chips: [{ text: 'yar', tag: 'root', meaning: 'fendre' }, { text: 'ılmayı', tag: 'case', meaning: 'accusatif' }] },
          { token: 'temsil eder.', frenchTranslation: 'représente.', chips: [{ text: 'temsil', tag: 'root', meaning: 'représentation' }, { text: 'eder', tag: 'root', meaning: 'fait' }] }
        ]
      },
      {
        id: 's-c2-a1-4',
        turkish: "Tanpınar'ın şiirsel üslubu ve felsefi derinliği, Türk edebiyatını dünya romanının zirvesine taşımıştır.",
        french: "Le style poétique et la profondeur philosophique de Tanpınar ont porté la littérature turque au sommet du roman mondial.",
        tokens: [
          { token: "Tanpınar'ın", frenchTranslation: 'De Tanpınar', chips: [{ text: 'Tanpınar', tag: 'root', meaning: 'Tanpınar' }, { text: 'ın', tag: 'case', meaning: 'génitif' }] },
          { token: 'şiirsel', frenchTranslation: 'poétique', chips: [{ text: 'şiir', tag: 'root', meaning: 'poème' }, { text: 'sel', tag: 'derivation', meaning: 'relatif' }] },
          { token: 'üslubu', frenchTranslation: 'son style', chips: [{ text: 'üslup', tag: 'root', meaning: 'style' }, { text: 'u', tag: 'possessive', meaning: 'son' }] },
          { token: 've felsefi', frenchTranslation: 'et philosophique', chips: [{ text: 'felsefi', tag: 'root', meaning: 'philosophique' }] },
          { token: 'derinliği,', frenchTranslation: 'sa profondeur,', chips: [{ text: 'derin', tag: 'root', meaning: 'profond' }, { text: 'liği', tag: 'possessive', meaning: 'sa' }] },
          { token: 'Türk', frenchTranslation: 'turque', chips: [{ text: 'Türk', tag: 'root', meaning: 'turc' }] },
          { token: 'edebiyatını', frenchTranslation: 'sa littérature', chips: [{ text: 'edebiyat', tag: 'root', meaning: 'littérature' }, { text: 'ını', tag: 'case', meaning: 'accusatif' }] },
          { token: 'dünya romanının', frenchTranslation: 'du roman mondial', chips: [{ text: 'dünya', tag: 'root', meaning: 'monde' }, { text: 'romanı', tag: 'root', meaning: 'roman' }, { text: 'nın', tag: 'case', meaning: 'génitif' }] },
          { token: 'zirvesine', frenchTranslation: 'à son sommet', chips: [{ text: 'zirve', tag: 'root', meaning: 'sommet' }, { text: 'sine', tag: 'case', meaning: 'datif' }] },
          { token: 'taşımıştır.', frenchTranslation: 'a porté.', chips: [{ text: 'taşı', tag: 'root', meaning: 'porter' }, { text: 'mıştır', tag: 'tense', meaning: "passé d'évidence" }] }
        ]
      },
      {
        id: 's-c2-a1-5',
        turkish: "Roman, bireysel kimlik buhranını toplumsal hafıza kaybıyla harmanlayan estetik bir şaheserdir.",
        french: "Le roman est un chef-d'œuvre esthétique mêlant la crise d'identité individuelle à la perte de mémoire collective.",
        tokens: [
          { token: 'Roman,', frenchTranslation: 'Le roman,', chips: [{ text: 'roman', tag: 'root', meaning: 'roman' }] },
          { token: 'bireysel', frenchTranslation: 'individuelle', chips: [{ text: 'birey', tag: 'root', meaning: 'individu' }, { text: 'sel', tag: 'derivation', meaning: 'relatif' }] },
          { token: 'kimlik buhranını', frenchTranslation: "crise d'identité", chips: [{ text: 'kimlik', tag: 'root', meaning: 'identité' }, { text: 'buhran', tag: 'root', meaning: 'crise' }, { text: 'ını', tag: 'case', meaning: 'accusatif' }] },
          { token: 'toplumsal', frenchTranslation: 'collective/sociale', chips: [{ text: 'toplum', tag: 'root', meaning: 'société' }, { text: 'sal', tag: 'derivation', meaning: 'relatif' }] },
          { token: 'hafıza kaybıyla', frenchTranslation: 'avec perte de mémoire', chips: [{ text: 'hafıza', tag: 'root', meaning: 'mémoire' }, { text: 'kaybı', tag: 'root', meaning: 'perte' }, { text: 'yla', tag: 'case', meaning: 'instrumental' }] },
          { token: 'harmanlayan', frenchTranslation: 'mêlant', chips: [{ text: 'harman', tag: 'root', meaning: 'mélange' }, { text: 'layan', tag: 'derivation', meaning: 'participe' }] },
          { token: 'estetik', frenchTranslation: 'esthétique', chips: [{ text: 'estetik', tag: 'root', meaning: 'esthétique' }] },
          { token: 'bir şaheserdir.', frenchTranslation: "est un chef-d'œuvre.", chips: [{ text: 'şaheser', tag: 'root', meaning: "chef-d'œuvre" }, { text: 'dir', tag: 'modal', meaning: 'est' }] }
        ]
      },
      {
        id: 's-c2-a1-6',
        turkish: "Eser, günümüzde de tazeliğini koruyan felsefi sorunsallarıyla okura tükenmez bir tefekkür alanı sunmaktadır.",
        french: "L'œuvre offre au lecteur un espace inépuisable de méditation avec ses problématiques philosophiques qui conservent leur fraîcheur aujourd'hui encore.",
        tokens: [
          { token: 'Eser,', frenchTranslation: "L'œuvre,", chips: [{ text: 'eser', tag: 'root', meaning: 'œuvre' }] },
          { token: 'günümüzde de', frenchTranslation: "aujourd'hui encore", chips: [{ text: 'gün', tag: 'root', meaning: 'jour' }, { text: 'ümüzde', tag: 'case', meaning: 'locatif' }] },
          { token: 'tazeliğini', frenchTranslation: 'sa fraîcheur', chips: [{ text: 'taze', tag: 'root', meaning: 'frais' }, { text: 'liğini', tag: 'case', meaning: 'accusatif' }] },
          { token: 'koruyan', frenchTranslation: 'qui conserve', chips: [{ text: 'koru', tag: 'root', meaning: 'protéger' }, { text: 'yan', tag: 'derivation', meaning: 'participe' }] },
          { token: 'felsefi', frenchTranslation: 'philosophiques', chips: [{ text: 'felsefi', tag: 'root', meaning: 'philosophique' }] },
          { token: 'sorunsallarıyla', frenchTranslation: 'avec ses problématiques', chips: [{ text: 'sorunsal', tag: 'root', meaning: 'problématique' }, { text: 'larıyla', tag: 'case', meaning: 'instrumental pluriel' }] },
          { token: 'okura', frenchTranslation: 'au lecteur', chips: [{ text: 'okur', tag: 'root', meaning: 'lecteur' }, { text: 'a', tag: 'case', meaning: 'datif' }] },
          { token: 'tükenmez', frenchTranslation: 'inépuisable', chips: [{ text: 'tüken', tag: 'root', meaning: "s'épuiser" }, { text: 'mez', tag: 'derivation', meaning: 'inépuisable' }] },
          { token: 'bir tefekkür alanı', frenchTranslation: 'un domaine de méditation', chips: [{ text: 'tefekkür', tag: 'root', meaning: 'méditation' }, { text: 'alanı', tag: 'root', meaning: 'domaine' }] },
          { token: 'sunmaktadır.', frenchTranslation: 'offre.', chips: [{ text: 'sun', tag: 'root', meaning: 'offrir' }, { text: 'maktadır', tag: 'derivation', meaning: 'présent formel' }] }
        ]
      }
    ]
  },

  {
    id: 'immersion-c2-article-2',
    title: 'Osmanlı Tarihyazımında Aşıkpaşazade ve Metodoloji',
    level: 'C2',
    cefrLevel: 'C2',
    type: 'article',
    description: "Une dissertation académique sur l'historiographie ottomane primitive et la chronique d'Aşıkpaşazade.",
    topic: 'Historiographie & Empire',
    sentences: [
      {
        id: 's-c2-a2-1',
        turkish: "Aşıkpaşazade Tarihi, Erken Osmanlı döneminin zihniyet dünyasını ve gaza ideolojisini anlamada birincil kaynak niteliğindedir.",
        french: "La chronique d'Aşıkpaşazade est une source primaire essentielle pour comprendre l'univers mental et l'idéologie de gaza de la première période ottomane.",
        tokens: [
          { token: 'Aşıkpaşazade Tarihi,', frenchTranslation: "Tarih d'Aşıkpaşazade,", chips: [{ text: 'Aşıkpaşazade', tag: 'root', meaning: 'historien' }] },
          { token: 'Erken Osmanlı', frenchTranslation: 'Premier Ottoman', chips: [{ text: 'erken', tag: 'root', meaning: 'précoce' }] },
          { token: 'döneminin', frenchTranslation: 'de sa période', chips: [{ text: 'dönem', tag: 'root', meaning: 'période' }] },
          { token: 'zihniyet dünyasını', frenchTranslation: 'son univers mental', chips: [{ text: 'zihniyet', tag: 'root', meaning: 'mentalité' }] },
          { token: 've gaza ideolojisini', frenchTranslation: "et l'idéologie de gaza", chips: [{ text: 'gaza', tag: 'root', meaning: 'guerre sainte' }] },
          { token: 'anlamada', frenchTranslation: 'dans la compréhension', chips: [{ text: 'anla', tag: 'root', meaning: 'comprendre' }] },
          { token: 'birincil kaynak', frenchTranslation: 'source primaire', chips: [{ text: 'birincil', tag: 'root', meaning: 'primaire' }] },
          { token: 'niteliğindedir.', frenchTranslation: 'est de la qualité de.', chips: [{ text: 'nitelik', tag: 'root', meaning: 'qualité' }] }
        ]
      },
      {
        id: 's-c2-a2-2',
        turkish: "Metindeki şifahî anlatı unsurları ve mensur yapının manzum parçalarla harmanlanması anlatı zenginliğini artırır.",
        french: "Les éléments de narration orale dans le texte et l'entrelacement de la prose avec des passages versifiés enrichissent la narration.",
        tokens: [
          { token: 'Metindeki', frenchTranslation: 'Qui est dans le texte', chips: [{ text: 'metin', tag: 'root', meaning: 'texte' }] },
          { token: 'şifahî anlatı', frenchTranslation: 'narration orale', chips: [{ text: 'şifahî', tag: 'root', meaning: 'oral' }] },
          { token: 'unsurları', frenchTranslation: 'ses éléments', chips: [{ text: 'unsur', tag: 'root', meaning: 'élément' }] },
          { token: 've mensur yapının', frenchTranslation: 'et de la prose', chips: [{ text: 'mensur', tag: 'root', meaning: 'prose' }] },
          { token: 'manzum parçalarla', frenchTranslation: 'avec des vers', chips: [{ text: 'manzum', tag: 'root', meaning: 'poétique' }] },
          { token: 'harmanlanması', frenchTranslation: 'son entrelacement', chips: [{ text: 'harman', tag: 'root', meaning: 'mélange' }] },
          { token: 'anlatı zenginliğini', frenchTranslation: 'la richesse narrative', chips: [{ text: 'anlatı', tag: 'root', meaning: 'récit' }] },
          { token: 'artırır.', frenchTranslation: 'augmente.', chips: [{ text: 'artır', tag: 'root', meaning: 'augmenter' }] }
        ]
      }
    ]
  },
  {
    id: 'immersion-c2-article-3',
    title: 'Yahya Kemal Şiirinde Aruz Vezni ve Müzikallik',
    level: 'C2',
    cefrLevel: 'C2',
    type: 'article',
    description: "Une analyse métrique et esthétique approfondie sur la prosodie classique et le rythme chez Yahya Kemal.",
    topic: 'Poétique & Prosodie',
    sentences: [
      {
        id: 's-c2-a3-1',
        turkish: "Yahya Kemal, Divan şiirinin aruz kalıplarını Türkçe ses yapısıyla mükemmel bir uyum içinde harmanlamayı başarmıştır.",
        french: "Yahya Kemal a réussi à marier les mètres aruz de la poésie Divan en parfaite harmonie avec la structure phonétique du turc.",
        tokens: [
          { token: 'Yahya Kemal,', frenchTranslation: 'Yahya Kemal,', chips: [{ text: 'Yahya Kemal', tag: 'root', meaning: 'poète' }] },
          { token: 'Divan şiirinin', frenchTranslation: 'de la poésie Divan', chips: [{ text: 'Divan', tag: 'root', meaning: 'Divan' }] },
          { token: 'aruz kalıplarını', frenchTranslation: 'ses mètres aruz', chips: [{ text: 'aruz', tag: 'root', meaning: 'mètre classique' }] },
          { token: 'Türkçe ses yapısıyla', frenchTranslation: 'avec la phonétique turque', chips: [{ text: 'ses', tag: 'root', meaning: 'son' }] },
          { token: 'mükemmel bir uyum içinde', frenchTranslation: 'en parfaite harmonie', chips: [{ text: 'uyum', tag: 'root', meaning: 'harmonie' }] },
          { token: 'harmanlamayı', frenchTranslation: 'de combiner', chips: [{ text: 'harman', tag: 'root', meaning: 'mélange' }] },
          { token: 'başarmıştır.', frenchTranslation: 'a réussi.', chips: [{ text: 'başar', tag: 'root', meaning: 'réussir' }] }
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
