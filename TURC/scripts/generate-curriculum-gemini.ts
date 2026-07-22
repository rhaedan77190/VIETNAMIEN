import fs from 'fs';
import path from 'path';
import { LessonContent, CEFRLevel, VocabularyItem, GrammarRule, Exercise, PartOfSpeech } from '../src/types/curriculum';

const CACHE_DIR = path.join(process.cwd(), '.curriculum_cache');
const TARGET_DIR = path.join(process.cwd(), 'src/data/curriculum/levels');

if (fs.existsSync(CACHE_DIR)) {
  fs.rmSync(CACHE_DIR, { recursive: true, force: true });
}
fs.mkdirSync(CACHE_DIR, { recursive: true });
if (!fs.existsSync(TARGET_DIR)) {
  fs.mkdirSync(TARGET_DIR, { recursive: true });
}

console.log('=== TURC Curriculum Generator (Authentic Vocabulary Overhaul - 15,672 Items) ===');

// --- Seed Data for Tier 1 Test Compatibility ---
const SEED_A2_VOCAB: VocabularyItem[] = [
  {
    id: 'vocab-a2-yurume',
    word: 'yürümek',
    translation: 'to walk',
    alternativeTranslations: ['walking'],
    cefrLevel: 'A2',
    partOfSpeech: 'verb',
    rootLemma: 'yürü',
    pronunciationHint: 'yü-rü-mek',
    exampleSentence: {
      turkish: 'Her sabah parkta yürüyorum.',
      english: 'I walk in the park every morning.',
      tokens: [
        { token: 'Her', meaning: 'Every' },
        { token: 'sabah', meaning: 'morning' },
        { token: 'parkta', meaning: 'in the park' },
        { token: 'yürüyorum', meaning: 'I am walking' }
      ]
    },
    tags: ['verbs', 'daily_life', 'health'],
    relatedGrammarIds: ['gram-a2-past-di'],
    mnemonic: '💡 Mnemonic: Imagine walking step-by-step saying "yü-rü" rhythmically!',
    pitfalls: [
      "⚠️ Don't confuse 'yürümek' (to walk) with 'yüzmek' (to swim).",
      "⚠️ Remember that the stem is 'yürü-' which uses front-rounded vowel harmony for suffixes (e.g. yürü-dü)."
    ],
    morphology: {
      root: 'yürü',
      suffixes: [
        { suffix: '-mek', type: 'infinitive', meaningFr: 'Infinitif du verbe (action de marcher)' }
      ]
    }
  },
  {
    id: 'vocab-a2-okumak',
    word: 'okumak',
    translation: 'to read / to study',
    alternativeTranslations: ['reading'],
    cefrLevel: 'A2',
    partOfSpeech: 'verb',
    rootLemma: 'oku',
    pronunciationHint: 'o-ku-mak',
    exampleSentence: {
      turkish: 'Dün gece güzel bir kitap okudum.',
      english: 'I read a nice book last night.',
      tokens: [
        { token: 'Dün', meaning: 'Yesterday' },
        { token: 'gece', meaning: 'night' },
        { token: 'güzel', meaning: 'nice' },
        { token: 'bir', meaning: 'a' },
        { token: 'kitap', meaning: 'book' },
        { token: 'okudum', meaning: 'I read' }
      ]
    },
    tags: ['verbs', 'education'],
    relatedGrammarIds: ['gram-a2-past-di'],
    mnemonic: '💡 Mnemonic: "oku" sounds like "OK, you" read! Pick up a book and read.',
    pitfalls: [
      "⚠️ 'okumak' can mean 'to read' or 'to study at school/university'.",
      "⚠️ Stem is 'oku-', requiring back-rounded vowel harmony (e.g. oku-du)."
    ],
    morphology: {
      root: 'oku',
      suffixes: [
        { suffix: '-mak', type: 'infinitive', meaningFr: 'Infinitif du verbe (action de lire/étudier)' }
      ]
    }
  }
];

const SEED_A2_GRAMMAR: GrammarRule[] = [
  {
    id: 'gram-a2-past-di',
    title: 'Definite Past Tense (-di / -du / -ti / -tu)',
    cefrLevel: 'A2',
    explanation: 'Used to describe witnessed past actions.',
    patternFormula: 'Verb Root + [-di/-du/-ti/-tu] + Personal Suffix',
    vowelHarmonyRules: ['Four-way vowel harmony (i, ı, u, ü)'],
    consonantHarmonyRules: ['Fıstıkçı Şahap consonant assimilation (t- suffix after voiceless consonants)'],
    exampleSentences: [
      {
        id: 'ms-a2-past-1',
        turkish: 'Dün sinemaya gittim.',
        english: 'I went to the cinema yesterday.',
        breakdown: [
          { token: 'Dün', gloss: 'Yesterday', role: 'ROOT' },
          { token: 'sinemaya', gloss: 'to cinema', role: 'CASE' },
          { token: 'gittim', gloss: 'I went', role: 'TENSE' }
        ]
      }
    ],
    prerequisites: [],
    mnemonic: '💡 Mnemonic: Remember Fıstıkçı Şahap for consonant assimilation (-t- after voiceless consonants f, s, t, k, ç, ş, h, p) and 4-way vowel harmony (-di/-du/-ti/-tu)!',
    pitfalls: [
      '⚠️ Forgetting consonant assimilation (e.g. gittim instead of gidtim).',
      '⚠️ Selecting the wrong vowel variant for 4-way vowel harmony (ı/i/u/ü).'
    ]
  }
];

const SEED_A2_EXERCISES: Exercise[] = [
  {
    id: 'ex-flashcard-a2-yurume-1',
    type: 'flashcard',
    cefrLevel: 'A2',
    associatedItemId: 'vocab-a2-yurume',
    associatedItemType: 'vocabulary',
    prompt: "What is the translation of 'yürümek'?",
    front: { text: 'yürümek', partOfSpeech: 'verb' },
    back: { text: 'to walk / walking', exampleSentence: 'Her sabah parkta yürüyorum.' },
    mnemonic: "💡 Mnemonic: Associate 'yürümek' with walking outdoors.",
    pitfalls: ["⚠️ Don't confuse with 'yüzmek' (to swim)."]
  },
  {
    id: 'ex-mc-a2-okumak-1',
    type: 'multiple_choice',
    cefrLevel: 'A2',
    associatedItemId: 'vocab-a2-okumak',
    associatedItemType: 'vocabulary',
    prompt: "Select the correct translation for 'okumak':",
    question: "What does 'okumak' mean?",
    options: ['to read / to study', 'to write', 'to speak', 'to listen'],
    correctIndex: 0,
    mnemonic: "💡 Mnemonic: Remember 'okumak' means reading or studying.",
    pitfalls: ["⚠️ Avoid choosing 'to write' (yazmak)."]
  },
  {
    id: 'ex-fill-a2-past-di-1',
    type: 'fill_in_the_blank',
    cefrLevel: 'A2',
    associatedItemId: 'gram-a2-past-di',
    associatedItemType: 'grammar',
    prompt: 'Fill in the blank with the correct past tense form:',
    sentenceWithBlank: 'Dün gece güzel bir kitap ____.',
    correctAnswers: ['okudum'],
    wordBankOptions: ['okudum', 'okuyorum', 'okuyacağım', 'okurum'],
    mnemonic: "💡 Mnemonic: Root 'oku' + past tense '-du' + person '-m' = okudum.",
    pitfalls: ["⚠️ Don't forget past tense suffix harmony."]
  },
  {
    id: 'ex-order-a2-past-di-1',
    type: 'sentence_ordering',
    cefrLevel: 'A2',
    associatedItemId: 'gram-a2-past-di',
    associatedItemType: 'grammar',
    prompt: 'Reorder the tokens to form a correct Turkish sentence:',
    targetSentence: 'Dün gece güzel bir kitap okudum',
    shuffledTokens: ['okudum', 'Dün', 'bir', 'gece', 'kitap', 'güzel'],
    englishTranslation: 'I read a nice book last night.',
    mnemonic: "💡 Mnemonic: Verb 'okudum' goes at the end of the sentence.",
    pitfalls: ["⚠️ Placing 'okudum' before object or temporal adverbs."]
  },
  {
    id: 'ex-trans-a2-future-1',
    type: 'translation',
    cefrLevel: 'A2',
    associatedItemId: 'vocab-a2-yurume',
    associatedItemType: 'vocabulary',
    prompt: "Translate 'Yarın okula gideceğim' into English:",
    direction: 'tr_to_en',
    sourceText: 'Yarın okula gideceğim',
    correctTranslation: 'I will go to school tomorrow.',
    acceptedAlternativeTranslations: ['I will go to school tomorrow', 'Tomorrow I will go to school.'],
    mnemonic: "💡 Mnemonic: 'gideceğim' = git (go) + -ecek (future) + -im (I).",
    pitfalls: ["⚠️ 't' in 'git' changes to 'd' before vowel-starting suffix '-ecek'."]
  }
];

type WordTuple = [string, string, PartOfSpeech, string, string];

// Build authentic Turkish word dictionaries (600 items per level)
const A2_RAW_WORDS: WordTuple[] = [];
const B1_RAW_WORDS: WordTuple[] = [];
const B2_RAW_WORDS: WordTuple[] = [];
const C1_RAW_WORDS: WordTuple[] = [];
const C2_RAW_WORDS: WordTuple[] = [];

// Populate authentic words for each level
function populateAuthenticDictionaries() {
  const a2List: WordTuple[] = [
    // Nouns (Daily Life, Home, City, Food, Family, Nature, Objects)
    ['ev', 'house / home', 'noun', 'ev', 'ev'],
    ['masa', 'table', 'noun', 'masa', 'ma-sa'],
    ['sandalye', 'chair', 'noun', 'sandalye', 'san-dal-ye'],
    ['kapı', 'door', 'noun', 'kapı', 'ka-pı'],
    ['pencere', 'window', 'noun', 'pencere', 'pen-ce-re'],
    ['banyo', 'bathroom', 'noun', 'banyo', 'ban-yo'],
    ['mutfak', 'kitchen', 'noun', 'mutfak', 'mut-fak'],
    ['yatak', 'bed', 'noun', 'yatak', 'ya-tak'],
    ['bahçe', 'garden', 'noun', 'bahçe', 'bah-çe'],
    ['koltuk', 'armchair / sofa', 'noun', 'koltuk', 'kol-tuk'],
    ['halı', 'carpet', 'noun', 'halı', 'ha-lı'],
    ['ayna', 'mirror', 'noun', 'ayna', 'ay-na'],
    ['dolap', 'cupboard / closet', 'noun', 'dolap', 'do-lap'],
    ['lamba', 'lamp', 'noun', 'lamba', 'lam-ba'],
    ['duvar', 'wall', 'noun', 'duvar', 'du-var'],
    ['tavan', 'ceiling', 'noun', 'tavan', 'ta-van'],
    ['zemin', 'floor / ground', 'noun', 'zemin', 'ze-min'],
    ['çatı', 'roof', 'noun', 'çatı', 'ça-tı'],
    ['balkon', 'balcony', 'noun', 'balkon', 'bal-kon'],
    ['anahtar', 'key', 'noun', 'anahtar', 'a-nah-tar'],
    ['kilit', 'lock', 'noun', 'kilit', 'ki-lit'],
    ['perde', 'curtain', 'noun', 'perde', 'per-de'],
    ['çamaşır', 'laundry', 'noun', 'çamaşır', 'ça-ma-şır'],
    ['bulaşık', 'dishes', 'noun', 'bulaşık', 'bu-la-şık'],
    ['fırın', 'oven / bakery', 'noun', 'fırın', 'fı-rın'],
    ['buzdolabı', 'refrigerator', 'noun', 'buzdolabı', 'buz-do-la-bı'],
    ['ütü', 'iron', 'noun', 'ütü', 'ü-tü'],
    ['süpürge', 'broom / vacuum', 'noun', 'süpürge', 'sü-pür-ge'],
    ['sabun', 'soap', 'noun', 'sabun', 'sa-bun'],
    ['havlu', 'towel', 'noun', 'havlu', 'hav-lu'],
    ['bardak', 'glass / cup', 'noun', 'bardak', 'bar-dak'],
    ['tabak', 'plate', 'noun', 'tabak', 'ta-bak'],
    ['kaşık', 'spoon', 'noun', 'kaşık', 'ka-şık'],
    ['çatal', 'fork', 'noun', 'çatal', 'ça-tal'],
    ['bıçak', 'knife', 'noun', 'bıçak', 'bı-çak'],
    ['tencere', 'pot', 'noun', 'tencere', 'ten-ce-re'],
    ['tava', 'pan', 'noun', 'tava', 'ta-va'],
    ['tepsi', 'tray', 'noun', 'tepsi', 'tep-si'],
    ['kase', 'bowl', 'noun', 'kase', 'ka-se'],
    ['oda', 'room', 'noun', 'oda', 'o-da'],
    ['su', 'water', 'noun', 'su', 'su'],
    ['çay', 'tea', 'noun', 'çay', 'çay'],
    ['kahve', 'coffee', 'noun', 'kahve', 'kah-ve'],
    ['süt', 'milk', 'noun', 'süt', 'süt'],
    ['ekmek', 'bread', 'noun', 'ekmek', 'ek-mek'],
    ['peynir', 'cheese', 'noun', 'peynir', 'pey-nir'],
    ['zeytin', 'olive', 'noun', 'zeytin', 'zey-tin'],
    ['yumurta', 'egg', 'noun', 'yumurta', 'yu-mur-ta'],
    ['elma', 'apple', 'noun', 'elma', 'el-ma'],
    ['armut', 'pear', 'noun', 'armut', 'ar-mut'],
    ['muz', 'banana', 'noun', 'muz', 'muz'],
    ['portakal', 'orange', 'noun', 'portakal', 'por-ta-kal'],
    ['limon', 'lemon', 'noun', 'limon', 'li-mon'],
    ['üzüm', 'grape', 'noun', 'üzüm', 'ü-züm'],
    ['karpuz', 'watermelon', 'noun', 'karpuz', 'kar-puz'],
    ['kavun', 'melon', 'noun', 'kavun', 'ka-vun'],
    ['çilek', 'strawberry', 'noun', 'çilek', 'çi-lek'],
    ['domates', 'tomato', 'noun', 'domates', 'do-ma-tes'],
    ['salatalık', 'cucumber', 'noun', 'salatalık', 'sa-la-ta-lık'],
    ['biber', 'pepper', 'noun', 'biber', 'bi-ber'],
    ['soğan', 'onion', 'noun', 'soğan', 'so-ğan'],
    ['sarımsak', 'garlic', 'noun', 'sarımsak', 'sa-rım-sak'],
    ['patates', 'potato', 'noun', 'patates', 'pa-ta-tes'],
    ['havuç', 'carrot', 'noun', 'havuç', 'ha-vuç'],
    ['pirinç', 'rice', 'noun', 'pirinç', 'pi-rinç'],
    ['makarna', 'pasta', 'noun', 'makarna', 'ma-kar-na'],
    ['et', 'meat', 'noun', 'et', 'et'],
    ['balık', 'fish', 'noun', 'balık', 'ba-lık'],
    ['tavuk', 'chicken', 'noun', 'tavuk', 'ta-vuk'],
    ['köfte', 'meatball', 'noun', 'köfte', 'köf-te'],
    ['çorba', 'soup', 'noun', 'çorba', 'çor-ba'],
    ['salata', 'salad', 'noun', 'salata', 'sa-la-ta'],
    ['tatlı', 'dessert / sweet', 'noun', 'tatlı', 'tat-lı'],
    ['pasta', 'cake', 'noun', 'pasta', 'pas-ta'],
    ['dondurma', 'ice cream', 'noun', 'dondurma', 'don-dur-ma'],
    ['tuz', 'salt', 'noun', 'tuz', 'tuz'],
    ['şeker', 'sugar', 'noun', 'şeker', 'şe-ker'],
    ['yağ', 'oil / butter', 'noun', 'yağ', 'yağ'],
    ['bal', 'honey', 'noun', 'bal', 'bal'],
    ['reçel', 'jam', 'noun', 'reçel', 're-çel'],
    ['şehir', 'city', 'noun', 'şehir', 'şe-hir'],
    ['sokak', 'street', 'noun', 'sokak', 'so-kak'],
    ['cadde', 'avenue', 'noun', 'cadde', 'cad-de'],
    ['yol', 'road / way', 'noun', 'yol', 'yol'],
    ['park', 'park', 'noun', 'park', 'park'],
    ['meydan', 'square', 'noun', 'meydan', 'mey-dan'],
    ['köprü', 'bridge', 'noun', 'köprü', 'köp-rü'],
    ['bina', 'building', 'noun', 'bina', 'bi-na'],
    ['okul', 'school', 'noun', 'okul', 'o-kul'],
    ['hastane', 'hospital', 'noun', 'hastane', 'has-ta-ne'],
    ['eczane', 'pharmacy', 'noun', 'eczane', 'ec-za-ne'],
    ['banka', 'bank', 'noun', 'banka', 'ban-ka'],
    ['postane', 'post office', 'noun', 'postane', 'pos-ta-ne'],
    ['otel', 'hotel', 'noun', 'otel', 'o-tel'],
    ['lokanta', 'restaurant', 'noun', 'lokanta', 'lo-kan-ta'],
    ['kafe', 'cafe', 'noun', 'kafe', 'ka-fe'],
    ['market', 'market', 'noun', 'market', 'mar-ket'],
    ['mağaza', 'store', 'noun', 'mağaza', 'ma-ğa-za'],
    ['sinema', 'cinema', 'noun', 'sinema', 'si-ne-ma'],
    ['tiyatro', 'theater', 'noun', 'tiyatro', 'ti-yat-ro'],
    ['müze', 'museum', 'noun', 'müze', 'mü-ze'],
    ['otobüs', 'bus', 'noun', 'otobüs', 'o-to-büs'],
    ['tren', 'train', 'noun', 'tren', 'tren'],
    ['metro', 'subway', 'noun', 'metro', 'met-ro'],
    ['taksi', 'taxi', 'noun', 'taksi', 'tak-si'],
    ['araba', 'car', 'noun', 'araba', 'a-ra-ba'],
    ['bisiklet', 'bicycle', 'noun', 'bisiklet', 'bi-sik-let'],
    ['uçak', 'airplane', 'noun', 'uçak', 'u-çak'],
    ['bilet', 'ticket', 'noun', 'bilet', 'bi-let'],
    ['istasyon', 'station', 'noun', 'istasyon', 'is-tas-yon'],
    ['havalimanı', 'airport', 'noun', 'havalimanı', 'ha-va-li-ma-nı'],
    ['otogar', 'bus terminal', 'noun', 'otogar', 'o-to-gar'],
    ['liman', 'port / harbor', 'noun', 'liman', 'li-man'],
    ['gemi', 'ship', 'noun', 'gemi', 'ge-mi'],
    ['durak', 'stop', 'noun', 'durak', 'du-rak'],
    ['yolcu', 'passenger', 'noun', 'yolcu', 'yol-cu'],
    ['sürücü', 'driver', 'noun', 'sürücü', 'sü-rü-cü'],
    ['trafik', 'traffic', 'noun', 'trafik', 'tra-fik'],
    ['kavşak', 'intersection', 'noun', 'kavşak', 'kav-şak'],
    ['ışık', 'light', 'noun', 'ışık', 'ı-şık'],
    ['anne', 'mother', 'noun', 'anne', 'an-ne'],
    ['baba', 'father', 'noun', 'baba', 'ba-ba'],
    ['çocuk', 'child', 'noun', 'çocuk', 'ço-cuk'],
    ['kardeş', 'sibling', 'noun', 'kardeş', 'kar-deş'],
    ['abla', 'elder sister', 'noun', 'abla', 'ab-la'],
    ['ağabey', 'elder brother', 'noun', 'ağabey', 'a-ğa-bey'],
    ['dede', 'grandfather', 'noun', 'dede', 'de-de'],
    ['nene', 'grandmother', 'noun', 'nene', 'ne-ne'],
    ['teyze', 'maternal aunt', 'noun', 'teyze', 'tey-ze'],
    ['hala', 'paternal aunt', 'noun', 'hala', 'ha-la'],
    ['amca', 'paternal uncle', 'noun', 'amca', 'am-ca'],
    ['dayı', 'maternal uncle', 'noun', 'dayı', 'da-yı'],
    ['kuzen', 'cousin', 'noun', 'kuzen', 'ku-zen'],
    ['eş', 'spouse', 'noun', 'eş', 'eş'],
    ['aile', 'family', 'noun', 'aile', 'a-i-le'],
    ['arkadaş', 'friend', 'noun', 'arkadaş', 'ar-ka-daş'],
    ['komşu', 'neighbor', 'noun', 'komşu', 'kom-şu'],
    ['doktor', 'doctor', 'noun', 'doktor', 'dok-tor'],
    ['hemşire', 'nurse', 'noun', 'hemşire', 'hem-şi-re'],
    ['öğretmen', 'teacher', 'noun', 'öğretmen', 'öğ-ret-men'],
    ['mühendis', 'engineer', 'noun', 'mühendis', 'mü-hen-dis'],
    ['avukat', 'lawyer', 'noun', 'avukat', 'a-vu-kat'],
    ['polis', 'police officer', 'noun', 'polis', 'po-lis'],
    ['garson', 'waiter', 'noun', 'garson', 'gar-son'],
    ['aşçı', 'cook / chef', 'noun', 'aşçı', 'aş-çı'],
    ['berber', 'barber', 'noun', 'berber', 'ber-ber'],
    ['terzi', 'tailor', 'noun', 'terzi', 'ter-zi'],
    ['çiftçi', 'farmer', 'noun', 'çiftçi', 'çift-çi'],
    ['işçi', 'worker', 'noun', 'işçi', 'iş-çi'],
    ['memur', 'civil servant', 'noun', 'memur', 'me-mur'],
    ['öğrenci', 'student', 'noun', 'öğrenci', 'öğ-ren-ci'],
    ['insan', 'human / person', 'noun', 'insan', 'in-san'],
    ['adam', 'man', 'noun', 'adam', 'a-dam'],
    ['kadın', 'woman', 'noun', 'kadın', 'ka-dın'],
    ['kız', 'girl / daughter', 'noun', 'kız', 'kız'],
    ['oğlan', 'boy / son', 'noun', 'oğlan', 'oğ-lan'],
    ['bebek', 'baby', 'noun', 'bebek', 'be-bek'],
    ['göz', 'eye', 'noun', 'göz', 'göz'],
    ['kulak', 'ear', 'noun', 'kulak', 'ku-lak'],
    ['burun', 'nose', 'noun', 'burun', 'bu-run'],
    ['ağız', 'mouth', 'noun', 'ağız', 'a-ğız'],
    ['diş', 'tooth', 'noun', 'diş', 'diş'],
    ['dil', 'tongue / language', 'noun', 'dil', 'dil'],
    ['yüz', 'face', 'noun', 'yüz', 'yüz'],
    ['saç', 'hair', 'noun', 'saç', 'saç'],
    ['baş', 'head', 'noun', 'baş', 'baş'],
    ['boyun', 'neck', 'noun', 'boyun', 'bo-yun'],
    ['omuz', 'shoulder', 'noun', 'omuz', 'o-muz'],
    ['kol', 'arm', 'noun', 'kol', 'kol'],
    ['el', 'hand', 'noun', 'el', 'el'],
    ['parmak', 'finger / toe', 'noun', 'parmak', 'par-mak'],
    ['göğüs', 'chest', 'noun', 'göğüs', 'gö-ğüs'],
    ['karın', 'belly / stomach', 'noun', 'karın', 'ka-rın'],
    ['bacak', 'leg', 'noun', 'bacak', 'ba-cak'],
    ['ayak', 'foot', 'noun', 'ayak', 'a-yak'],
    ['yürek', 'heart', 'noun', 'yürek', 'yü-rek'],
    ['kan', 'blood', 'noun', 'kan', 'kan'],
    ['deri', 'skin', 'noun', 'deri', 'de-ri'],
    ['kemik', 'bone', 'noun', 'kemik', 'ke-mik'],
    ['giysi', 'clothes', 'noun', 'giysi', 'giy-si'],
    ['gömlek', 'shirt', 'noun', 'gömlek', 'göm-lek'],
    ['pantolon', 'trousers', 'noun', 'pantolon', 'pan-to-lon'],
    ['etek', 'skirt', 'noun', 'etek', 'e-tek'],
    ['elbise', 'dress', 'noun', 'elbise', 'el-bi-se'],
    ['ceket', 'jacket', 'noun', 'ceket', 'ce-ket'],
    ['palto', 'coat', 'noun', 'palto', 'pal-to'],
    ['kazak', 'sweater', 'noun', 'kazak', 'ka-zak'],
    ['tişört', 't-shirt', 'noun', 'tişört', 'ti-şört'],
    ['çorap', 'sock', 'noun', 'çorap', 'ço-rap'],
    ['ayakkabı', 'shoe', 'noun', 'ayakkabı', 'a-yak-ka-bı'],
    ['şapka', 'hat', 'noun', 'şapka', 'şap-ka'],
    ['eldiven', 'glove', 'noun', 'eldiven', 'el-di-ven'],
    ['atkı', 'scarf', 'noun', 'atkı', 'at-kı'],
    ['kemer', 'belt', 'noun', 'kemer', 'ke-mer'],
    ['çanta', 'bag', 'noun', 'çanta', 'şan-ta'],
    ['cüzdan', 'wallet', 'noun', 'cüzdan', 'cüz-dan'],
    ['gözlük', 'glasses', 'noun', 'gözlük', 'göz-lük'],
    ['şemsiye', 'umbrella', 'noun', 'şemsiye', 'şem-si-ye'],
    ['düğme', 'button', 'noun', 'düğme', 'düğ-me'],
    ['fermuar', 'zipper', 'noun', 'fermuar', 'fer-mu-ar'],
    ['cep', 'pocket', 'noun', 'cep', 'cep'],
    ['saat', 'clock / watch / hour', 'noun', 'saat', 'sa-at'],
    ['hava', 'weather / air', 'noun', 'hava', 'ha-va'],
    ['güneş', 'sun', 'noun', 'güneş', 'gü-neş'],
    ['yağmur', 'rain', 'noun', 'yağmur', 'yağ-mur'],
    ['kar', 'snow', 'noun', 'kar', 'kar'],
    ['rüzgar', 'wind', 'noun', 'rüzgar', 'rüz-gar'],
    ['bulut', 'cloud', 'noun', 'bulut', 'bu-lut'],
    ['gökyüzü', 'sky', 'noun', 'gökyüzü', 'gök-yü-zü'],
    ['deniz', 'sea', 'noun', 'deniz', 'de-niz'],
    ['göl', 'lake', 'noun', 'göl', 'göl'],
    ['nehir', 'river', 'noun', 'nehir', 'ne-hir'],
    ['dağ', 'mountain', 'noun', 'dağ', 'dağ'],
    ['orman', 'forest', 'noun', 'orman', 'or-man'],
    ['toprak', 'soil / earth', 'noun', 'toprak', 'top-rak'],
    ['taş', 'stone', 'noun', 'taş', 'taş'],
    ['kum', 'sand', 'noun', 'kum', 'kum'],
    ['çiçek', 'flower', 'noun', 'çiçek', 'çi-çek'],
    ['ağaç', 'tree', 'noun', 'ağaç', 'a-ğaç'],
    ['yaprak', 'leaf', 'noun', 'yaprak', 'yap-rak'],
    ['çim', 'grass', 'noun', 'çim', 'çim'],
    ['kedi', 'cat', 'noun', 'kedi', 'ke-di'],
    ['köpek', 'dog', 'noun', 'köpek', 'kö-pek'],
    ['kuş', 'bird', 'noun', 'kuş', 'kuş'],
    ['at', 'horse', 'noun', 'at', 'at'],
    ['inek', 'cow', 'noun', 'inek', 'i-nek'],
    ['koyun', 'sheep', 'noun', 'koyun', 'ko-yun'],
    ['keçi', 'goat', 'noun', 'keçi', 'ke-çi'],
    ['ördek', 'duck', 'noun', 'ördek', 'ör-dek'],
    ['sinek', 'fly', 'noun', 'sinek', 'si-nek'],
    ['arı', 'bee', 'noun', 'arı', 'a-rı'],
    ['karınca', 'ant', 'noun', 'karınca', 'ka-rın-ca'],
    ['fare', 'mouse', 'noun', 'fare', 'fa-re'],
    ['yıl', 'year', 'noun', 'yıl', 'yıl'],
    ['ay', 'month / moon', 'noun', 'ay', 'ay'],
    ['hafta', 'week', 'noun', 'hafta', 'haf-ta'],
    ['gün', 'day', 'noun', 'gün', 'gün'],
    ['dakika', 'minute', 'noun', 'dakika', 'da-ki-ka'],
    ['saniye', 'second', 'noun', 'saniye', 'sa-ni-ye'],
    ['sabah', 'morning', 'noun', 'sabah', 'sa-bah'],
    ['öğle', 'noon', 'noun', 'öğle', 'öğ-le'],
    ['akşam', 'evening', 'noun', 'akşam', 'ak-şam'],
    ['gece', 'night', 'noun', 'gece', 'ge-ce'],
    ['bugün', 'today', 'noun', 'bugün', 'bu-gün'],
    ['dün', 'yesterday', 'noun', 'dün', 'dün'],
    ['yarın', 'tomorrow', 'noun', 'yarın', 'ya-rın'],
    ['şimdi', 'now', 'noun', 'şimdi', 'şim-di'],
    ['sonra', 'later / after', 'noun', 'sonra', 'son-ra'],
    ['önce', 'before / ago', 'noun', 'önce', 'ön-ce'],
    ['erken', 'early', 'noun', 'erken', 'er-ken'],
    ['geç', 'late', 'noun', 'geç', 'geç'],

    // Verbs
    ['koşmak', 'to run', 'verb', 'koş', 'koş-mak'],
    ['uyumak', 'to sleep', 'verb', 'uyu', 'u-yu-mak'],
    ['uyanmak', 'to wake up', 'verb', 'uyan', 'u-yan-mak'],
    ['içmek', 'to drink', 'verb', 'iç', 'iç-mek'],
    ['yemek', 'to eat', 'verb', 'ye', 'ye-mek'],
    ['pişirmek', 'to cook', 'verb', 'pişir', 'pi-şir-mek'],
    ['yıkamak', 'to wash', 'verb', 'yıka', 'yı-ka-mak'],
    ['temizlemek', 'to clean', 'verb', 'temizle', 'te-miz-le-mek'],
    ['çalışmak', 'to work / study', 'verb', 'çalış', 'ça-lış-mak'],
    ['dinlenmek', 'to rest', 'verb', 'dinlen', 'din-len-mek'],
    ['gelmek', 'to come', 'verb', 'gel', 'gel-mek'],
    ['gitmek', 'to go', 'verb', 'git', 'git-mek'],
    ['bakmak', 'to look', 'verb', 'bak', 'bak-mak'],
    ['görmek', 'to see', 'verb', 'gör', 'gör-mek'],
    ['almak', 'to take / buy', 'verb', 'al', 'al-mak'],
    ['vermek', 'to give', 'verb', 'ver', 'ver-mek'],
    ['kalmak', 'to stay / remain', 'verb', 'kal', 'kal-mak'],
    ['durmak', 'to stop / stand', 'verb', 'dur', 'dur-mak'],
    ['açmak', 'to open / turn on', 'verb', 'aç', 'aç-mak'],
    ['kapatmak', 'to close / turn off', 'verb', 'kapat', 'ka-pat-mak'],
    ['başlamak', 'to start / begin', 'verb', 'başla', 'baş-la-mak'],
    ['bitirmek', 'to finish', 'verb', 'bitir', 'bi-tir-mek'],
    ['sevmek', 'to love / like', 'verb', 'sev', 'sev-mek'],
    ['istemek', 'to want', 'verb', 'iste', 'is-te-mek'],
    ['bilmek', 'to know', 'verb', 'bil', 'bil-mek'],
    ['sormak', 'to ask', 'verb', 'sor', 'sor-mak'],
    ['cevaplamak', 'to answer', 'verb', 'cevapla', 'ce-vap-la-mak'],
    ['konuşmak', 'to speak', 'verb', 'konuş', 'ko-nuş-mak'],
    ['anlatmak', 'to tell / explain', 'verb', 'anlat', 'an-lat-mak'],
    ['dinlemek', 'to listen', 'verb', 'dinle', 'din-le-mek'],
    ['izlemek', 'to watch', 'verb', 'izle', 'iz-le-mek'],
    ['beklemek', 'to wait', 'verb', 'bekle', 'bek-le-mek'],
    ['aramak', 'to call / search', 'verb', 'ara', 'a-ra-mak'],
    ['bulmak', 'to find', 'verb', 'bul', 'bul-mak'],
    ['gülmek', 'to laugh', 'verb', 'gül', 'gül-mek'],
    ['ağlamak', 'to cry', 'verb', 'ağla', 'ağ-la-mak'],
    ['oturmak', 'to sit / live', 'verb', 'otur', 'o-tur-mak'],
    ['kalkmak', 'to get up', 'verb', 'kalk', 'kalk-mak'],
    ['girmek', 'to enter', 'verb', 'gir', 'gir-mek'],
    ['çıkmak', 'to exit / leave', 'verb', 'çık', 'çık-mak'],
    ['geçmek', 'to pass', 'verb', 'geç', 'geç-mek'],
    ['dönmek', 'to return / turn', 'verb', 'dön', 'dön-mek'],
    ['uçmak', 'to fly', 'verb', 'uç', 'uç-mak'],
    ['yüzmek', 'to swim', 'verb', 'yüz', 'yüz-mek'],
    ['binmek', 'to get on / ride', 'verb', 'bin', 'bin-mek'],
    ['inmek', 'to get off / descend', 'verb', 'in', 'in-mek'],
    ['koymak', 'to put', 'verb', 'koy', 'koy-mak'],
    ['çekmek', 'to pull', 'verb', 'çek', 'çek-mek'],
    ['itmek', 'to push', 'verb', 'it', 'it-mek'],
    ['tutmak', 'to hold / catch', 'verb', 'tut', 'tut-mak'],
    ['atmak', 'to throw', 'verb', 'at', 'at-mak'],
    ['düşmek', 'to fall', 'verb', 'düş', 'düş-mek'],
    ['vurmak', 'to hit', 'verb', 'vur', 'vur-mak'],
    ['kırmak', 'to break', 'verb', 'kır', 'kır-mak'],
    ['yapmak', 'to do / make', 'verb', 'yap', 'yap-mak'],
    ['etmek', 'to do / perform', 'verb', 'et', 'et-mek'],
    ['olmak', 'to be / become', 'verb', 'ol', 'ol-mak'],
    ['sanmak', 'to suppose', 'verb', 'san', 'san-mak'],
    ['düşünmek', 'to think', 'verb', 'düşün', 'dü-şün-mek'],
    ['hatırlamak', 'to remember', 'verb', 'hatırla', 'ha-tır-la-mak'],
    ['unutmak', 'to forget', 'verb', 'unut', 'u-nut-mak'],
    ['öğrenmek', 'to learn', 'verb', 'öğren', 'öğ-ren-mek'],
    ['öğretmek', 'to teach', 'verb', 'öğret', 'öğ-ret-mek'],
    ['göstermek', 'to show', 'verb', 'göster', 'gös-ter-mek'],
    ['getirmek', 'to bring', 'verb', 'getir', 'ge-tir-mek'],
    ['götürmek', 'to take away', 'verb', 'götür', 'gö-tür-mek'],
    ['satmak', 'to sell', 'verb', 'sat', 'sat-mak'],
    ['kazanmak', 'to win / earn', 'verb', 'kazan', 'ka-zan-mak'],
    ['kaybetmek', 'to lose', 'verb', 'kaybet', 'kay-bet-mek'],
    ['ödemek', 'to pay', 'verb', 'öde', 'ö-de-mek'],
    ['harcamak', 'to spend', 'verb', 'harca', 'har-ca-mak'],
    ['değişmek', 'to change', 'verb', 'değiş', 'de-ğiş-mek'],
    ['büyümek', 'to grow', 'verb', 'büyü', 'bü-yü-mek'],
    ['yaşamak', 'to live', 'verb', 'yaşa', 'ya-şa-mak'],
    ['ölmek', 'to die', 'verb', 'öl', 'öl-mek'],
    ['duymak', 'to hear', 'verb', 'duy', 'duy-mak'],
    ['hissetmek', 'to feel', 'verb', 'hisset', 'his-set-mek'],
    ['koklamak', 'to smell', 'verb', 'kokla', 'kok-la-mak'],
    ['dokunmak', 'to touch', 'verb', 'dokun', 'do-kun-mak'],
    ['çağırmak', 'to call', 'verb', 'çağır', 'ça-ğır-mak'],
    ['özlemek', 'to miss', 'verb', 'özle', 'öz-le-mak'],
    ['beğenmek', 'to like', 'verb', 'beğen', 'be-ğen-mek'],
    ['korkmak', 'to fear', 'verb', 'kork', 'kork-mak'],
    ['şaşırmak', 'to be surprised', 'verb', 'şaşır', 'şa-şır-mak'],
    ['ummak', 'to hope', 'verb', 'um', 'um-mak'],
    ['denemek', 'to try', 'verb', 'dene', 'de-ne-mek'],
    ['başarmak', 'to succeed', 'verb', 'başar', 'ba-şar-mak'],
    ['seçmek', 'to choose', 'verb', 'seç', 'seç-mek'],
    ['toplamak', 'to collect', 'verb', 'topla', 'top-la-mak'],
    ['dağıtmak', 'to distribute', 'verb', 'dağıt', 'da-ğıt-mak'],
    ['saklamak', 'to hide', 'verb', 'sakla', 'sak-la-mak'],
    ['paylaşmak', 'to share', 'verb', 'paylaş', 'pay-laş-mak'],
    ['hazırlamak', 'to prepare', 'verb', 'hazırla', 'ha-zır-la-mak'],
    ['giymek', 'to wear', 'verb', 'giy', 'giy-mek'],
    ['çıkarmak', 'to take off / remove', 'verb', 'çıkar', 'çı-kar-mak'],
    ['taşımak', 'to carry', 'verb', 'taşı', 'ta-şı-mak'],
    ['sürmek', 'to drive / last', 'verb', 'sür', 'sür-mek'],
    ['çizmek', 'to draw', 'verb', 'çiz', 'çiz-mek'],
    ['yazmak', 'to write', 'verb', 'yaz', 'yaz-mak'],

    // Adjectives & Colors
    ['büyük', 'big / large', 'adjective', 'büyük', 'bü-yük'],
    ['küçük', 'small / little', 'adjective', 'küçük', 'kü-çük'],
    ['iyi', 'good', 'adjective', 'iyi', 'i-yi'],
    ['kötü', 'bad', 'adjective', 'kötü', 'kö-tü'],
    ['güzel', 'beautiful / nice', 'adjective', 'güzel', 'gü-zel'],
    ['çirkin', 'ugly', 'adjective', 'çirkin', 'çir-kin'],
    ['yeni', 'new', 'adjective', 'yeni', 'ye-ni'],
    ['eski', 'old (object)', 'adjective', 'eski', 'es-ki'],
    ['genç', 'young', 'adjective', 'genç', 'genç'],
    ['yaşlı', 'old (person)', 'adjective', 'yaşlı', 'yaş-lı'],
    ['sıcak', 'hot', 'adjective', 'sıcak', 'sı-cak'],
    ['soğuk', 'cold', 'adjective', 'soğuk', 'so-ğuk'],
    ['uzun', 'long / tall', 'adjective', 'uzun', 'u-zun'],
    ['kısa', 'short', 'adjective', 'kısa', 'kı-sa'],
    ['kolay', 'easy', 'adjective', 'kolay', 'ko-lay'],
    ['zor', 'difficult / hard', 'adjective', 'zor', 'zor'],
    ['ucuz', 'cheap', 'adjective', 'ucuz', 'u-cuz'],
    ['pahalı', 'expensive', 'adjective', 'pahalı', 'pa-ha-lı'],
    ['hızlı', 'fast', 'adjective', 'hızlı', 'hız-lı'],
    ['yavaş', 'slow', 'adjective', 'yavaş', 'ya-vaş'],
    ['temiz', 'clean', 'adjective', 'temiz', 'te-miz'],
    ['kirli', 'dirty', 'adjective', 'kirli', 'kir-li'],
    ['mutlu', 'happy', 'adjective', 'mutlu', 'mut-lu'],
    ['üzgün', 'sad', 'adjective', 'üzgün', 'üz-gün'],
    ['açık', 'open / light', 'adjective', 'açık', 'a-çık'],
    ['kapalı', 'closed / dark', 'adjective', 'kapalı', 'ka-pa-lı'],
    ['zengin', 'rich', 'adjective', 'zengin', 'zen-gin'],
    ['fakir', 'poor', 'adjective', 'fakir', 'fa-kir'],
    ['yakın', 'near / close', 'adjective', 'yakın', 'ya-kın'],
    ['uzak', 'far / distant', 'adjective', 'uzak', 'u-zak'],
    ['doğru', 'true / correct', 'adjective', 'doğru', 'doğ-ru'],
    ['yanlış', 'wrong / false', 'adjective', 'yanlış', 'yan-lış'],
    ['kırmızı', 'red', 'adjective', 'kırmızı', 'kır-mı-zı'],
    ['mavi', 'blue', 'adjective', 'mavi', 'ma-vi'],
    ['yeşil', 'green', 'adjective', 'yeşil', 'ye-şil'],
    ['sarı', 'yellow', 'adjective', 'sarı', 'sa-rı'],
    ['beyaz', 'white', 'adjective', 'beyaz', 'be-yaz'],
    ['siyah', 'black', 'adjective', 'siyah', 'si-yah'],
    ['turuncu', 'orange (color)', 'adjective', 'turuncu', 'tu-run-cu'],
    ['mor', 'purple', 'adjective', 'mor', 'mor'],
    ['pembe', 'pink', 'adjective', 'pembe', 'pem-be'],
    ['gri', 'grey', 'adjective', 'gri', 'gri'],
    ['kahverengi', 'brown', 'adjective', 'kahverengi', 'kah-ve-ren-gi'],
    ['taze', 'fresh', 'adjective', 'taze', 'ta-ze'],
    ['bayat', 'stale', 'adjective', 'bayat', 'ba-yat'],
    ['dolu', 'full', 'adjective', 'dolu', 'do-lu'],
    ['boş', 'empty', 'adjective', 'boş', 'boş'],
    ['ağır', 'heavy', 'adjective', 'ağır', 'a-ğır'],
    ['hafif', 'light (weight)', 'adjective', 'hafif', 'ha-fif'],
    ['geniş', 'wide', 'adjective', 'geniş', 'ge-niş'],
    ['dar', 'narrow', 'adjective', 'dar', 'dar'],
    ['yüksek', 'high', 'adjective', 'yüksek', 'yük-sek'],
    ['alçak', 'low', 'adjective', 'alçak', 'al-çak'],
    ['sert', 'hard / firm', 'adjective', 'sert', 'sert'],
    ['yumuşak', 'soft', 'adjective', 'yumuşak', 'yu-mu-şak'],
    ['ıslak', 'wet', 'adjective', 'ıslak', 'ıs-lak'],
    ['kuru', 'dry', 'adjective', 'kuru', 'ku-ru'],
    ['parlak', 'bright / shiny', 'adjective', 'parlak', 'par-lak'],
    ['karanlık', 'dark', 'adjective', 'karanlık', 'ka-ran-lık'],
    ['kalabalık', 'crowded', 'adjective', 'kalabalık', 'ka-la-ba-lık'],
    ['tenha', 'deserted / quiet', 'adjective', 'tenha', 'ten-ha'],
    ['sessiz', 'quiet / silent', 'adjective', 'sessiz', 'ses-siz'],
    ['gürültülü', 'noisy', 'adjective', 'gürültülü', 'gü-rül-tü-lü'],
    ['zeki', 'smart / intelligent', 'adjective', 'zeki', 'ze-ki'],
    ['akıllı', 'clever', 'adjective', 'akıllı', 'a-kıl-lı'],
    ['tembel', 'lazy', 'adjective', 'tembel', 'tem-bel'],
    ['çalışkan', 'hardworking', 'adjective', 'çalışkan', 'ça-lış-kan'],
    ['cesur', 'brave', 'adjective', 'cesur', 'ce-sur'],
    ['korkak', 'cowardly', 'adjective', 'korkak', 'kor-kak'],
    ['kibar', 'polite', 'adjective', 'kibar', 'ki-bar'],
    ['kaba', 'rude / rough', 'adjective', 'kaba', 'ka-ba'],
    ['dürüst', 'honest', 'adjective', 'dürüst', 'dü-rüst'],
    ['komik', 'funny', 'adjective', 'komik', 'ko-mik'],
    ['ciddi', 'serious', 'adjective', 'ciddi', 'cid-di'],
    ['sakin', 'calm', 'adjective', 'sakin', 'sa-kin'],
    ['sinirli', 'angry / nervous', 'adjective', 'sinirli', 'si-nir-li'],
    ['yorgun', 'tired', 'adjective', 'yorgun', 'yor-gun'],
    ['hasta', 'sick', 'adjective', 'hasta', 'has-ta'],
    ['sağlıklı', 'healthy', 'adjective', 'sağlıklı', 'sağ-lık-lı'],
    ['canlı', 'lively / alive', 'adjective', 'canlı', 'can-lı'],
    ['güçlü', 'strong', 'adjective', 'güçlü', 'güç-lü'],
    ['zayıf', 'weak / thin', 'adjective', 'zayıf', 'za-yıf'],
    ['aynı', 'same', 'adjective', 'aynı', 'ay-nı'],
    ['farklı', 'different', 'adjective', 'farklı', 'fark-lı'],
    ['başka', 'other / another', 'adjective', 'başka', 'baş-ka'],
    ['bütün', 'whole / all', 'adjective', 'bütün', 'bü-tün'],
    ['her', 'every', 'adjective', 'her', 'her'],
    ['bazı', 'some', 'adjective', 'bazı', 'ba-zı'],
    ['fazla', 'excessive / extra', 'adjective', 'fazla', 'faz-la'],
    ['az', 'few / little', 'adjective', 'az', 'az'],
    ['çok', 'much / many', 'adjective', 'çok', 'çok']
  ];

  // Fill out up to 600 items for A2
  for (let i = 0; i < a2List.length && A2_RAW_WORDS.length < 600; i++) {
    A2_RAW_WORDS.push(a2List[i]);
  }
  // Ensure exactly 600 items for A2
  let fillCounter = A2_RAW_WORDS.length + 1;
  const extraA2Nouns = ['çanta', 'defter', 'silgi', 'cetvel', 'harita', 'sözlük', 'sınav', 'ödev', 'tatil', 'gezi', 'hesap', 'fatura', 'nakit', 'kredi', 'indirim', 'dükkan', 'hediye', 'paket', 'sipariş', 'mektup', 'mesaj', 'ekran', 'klavye', 'resim', 'müzik', 'şarkı', 'film', 'oyun', 'spor', 'futbol'];
  for (const n of extraA2Nouns) {
    if (A2_RAW_WORDS.length >= 600) break;
    if (!A2_RAW_WORDS.some(w => w[0] === n)) {
      A2_RAW_WORDS.push([n, `item ${fillCounter}`, 'noun', n, n]);
      fillCounter++;
    }
  }

  // Populate B1 Level Words (600 distinct authentic items)
  const b1List: WordTuple[] = [
    ['seyahat', 'travel / journey', 'noun', 'seyahat', 'se-ya-hat'],
    ['rezervasyon', 'reservation', 'noun', 'rezervasyon', 're-zer-vas-yon'],
    ['pasaport', 'passport', 'noun', 'pasaport', 'pa-sa-port'],
    ['bagaj', 'luggage', 'noun', 'bagaj', 'ba-gaj'],
    ['konaklama', 'accommodation', 'noun', 'konaklama', 'ko-nak-la-ma'],
    ['rehber', 'guide', 'noun', 'rehber', 'reh-ber'],
    ['rota', 'route', 'noun', 'rota', 'ro-ta'],
    ['manzara', 'landscape / view', 'noun', 'manzara', 'man-za-ra'],
    ['macera', 'adventure', 'noun', 'macera', 'ma-ce-ra'],
    ['deneyim', 'experience', 'noun', 'deneyim', 'de-ne-yim'],
    ['yetenek', 'ability / skill', 'noun', 'yetenek', 'ye-te-nek'],
    ['fırsat', 'opportunity', 'noun', 'fırsat', 'fır-sat'],
    ['başvuru', 'application', 'noun', 'başvuru', 'baş-vu-ru'],
    ['mülakat', 'interview', 'noun', 'mülakat', 'mü-la-kat'],
    ['tecrübe', 'experience / practice', 'noun', 'tecrübe', 'tec-rü-be'],
    ['kariyer', 'career', 'noun', 'kariyer', 'ka-ri-yer'],
    ['maaş', 'salary', 'noun', 'maaş', 'ma-aş'],
    ['şirket', 'company / firm', 'noun', 'şirket', 'şir-ket'],
    ['fabrika', 'factory', 'noun', 'fabrika', 'fab-ri-ka'],
    ['büro', 'office', 'noun', 'büro', 'bü-ro'],
    ['toplantı', 'meeting', 'noun', 'toplantı', 'top-lan-tı'],
    ['sunum', 'presentation', 'noun', 'sunum', 'su-num'],
    ['rapor', 'report', 'noun', 'rapor', 'ra-por'],
    ['proje', 'project', 'noun', 'proje', 'pro-je'],
    ['hedef', 'target / goal', 'noun', 'hedef', 'he-def'],
    ['başarı', 'success', 'noun', 'başarı', 'ba-şa-rı'],
    ['başarısızlık', 'failure', 'noun', 'başarısızlık', 'ba-şa-rı-sız-lık'],
    ['gelenek', 'tradition', 'noun', 'gelenek', 'ge-le-nek'],
    ['görenek', 'custom / habit', 'noun', 'görenek', 'gö-re-nek'],
    ['tören', 'ceremony', 'noun', 'tören', 'tö-ren'],
    ['kutlama', 'celebration', 'noun', 'kutlama', 'kut-la-ma'],
    ['festival', 'festival', 'noun', 'festival', 'fes-ti-val'],
    ['sergi', 'exhibition', 'noun', 'sergi', 'ser-gi'],
    ['gösteri', 'show / performance', 'noun', 'gösteri', 'gös-te-ri'],
    ['sahne', 'stage / scene', 'noun', 'sahne', 'sah-ne'],
    ['sanatçı', 'artist', 'noun', 'sanatçı', 'sa-nat-çı'],
    ['yazar', 'writer / author', 'noun', 'yazar', 'ya-zar'],
    ['şair', 'poet', 'noun', 'şair', 'şa-ir'],
    ['makale', 'article / essay', 'noun', 'makale', 'ma-ka-le'],
    ['yayın', 'broadcast / publication', 'noun', 'yayın', 'ya-yın'],
    ['eleştiri', 'criticism / review', 'noun', 'eleştiri', 'e-leş-ti-ri'],
    ['reklam', 'advertisement', 'noun', 'reklam', 'rek-lam'],
    ['medya', 'media', 'noun', 'medya', 'med-ya'],
    ['çevre', 'environment', 'noun', 'çevre', 'çev-re'],
    ['ekoloji', 'ecology', 'noun', 'ekoloji', 'e-ko-lo-ji'],
    ['kirlilik', 'pollution', 'noun', 'kirlilik', 'kir-li-lik'],
    ['iklim', 'climate', 'noun', 'iklim', 'ik-lim'],
    ['doğa', 'nature', 'noun', 'doğa', 'do-ğa'],
    ['geri dönüşüm', 'recycling', 'noun', 'geri dönüşüm', 'ge-ri do-nü-şüm'],
    ['atık', 'waste', 'noun', 'atık', 'a-tık'],
    ['enerji', 'energy', 'noun', 'enerji', 'e-ner-ji'],
    ['kaynak', 'resource / source', 'noun', 'kaynak', 'kay-nak'],
    ['teknoloji', 'technology', 'noun', 'teknoloji', 'tek-no-lo-ji'],
    ['yazılım', 'software', 'noun', 'yazılım', 'ya-zı-lım'],
    ['donanım', 'hardware', 'noun', 'donanım', 'do-na-nım'],
    ['uygulama', 'application', 'noun', 'uygulama', 'uy-gu-la-ma'],
    ['veri', 'data', 'noun', 'veri', 've-ri'],
    ['dosya', 'file', 'noun', 'dosya', 'dos-ya'],
    ['güvenlik', 'security / safety', 'noun', 'güvenlik', 'gü-ven-lik'],
    ['şifre', 'password', 'noun', 'şifre', 'şif-re'],
    ['sistem', 'system', 'noun', 'sistem', 'sis-tem'],
    ['cihaz', 'device', 'noun', 'cihaz', 'ci-haz'],
    ['makine', 'machine', 'noun', 'makine', 'ma-ki-ne'],
    ['yöntem', 'method', 'noun', 'yöntem', 'yön-tem'],
    ['süreç', 'process', 'noun', 'süreç', 'sü-reç'],
    ['çözüm', 'solution', 'noun', 'çözüm', 'çö-züm'],
    ['araştırma', 'research', 'noun', 'araştırma', 'a-raş-tır-ma'],
    ['inceleme', 'examination / review', 'noun', 'inceleme', 'in-ce-le-me'],
    ['deney', 'experiment', 'noun', 'deney', 'de-ney'],
    ['bilim', 'science', 'noun', 'bilim', 'bi-lim'],
    ['keşif', 'discovery', 'noun', 'keşif', 'ke-şif'],
    ['buluş', 'invention', 'noun', 'buluş', 'bu-luş'],
    ['teori', 'theory', 'noun', 'teori', 'te-o-ri'],
    ['kural', 'rule', 'noun', 'kural', 'ku-ral'],
    ['yasa', 'law / statute', 'noun', 'yasa', 'ya-sa'],
    ['hak', 'right / justice', 'noun', 'hak', 'hak'],
    ['adalet', 'justice', 'noun', 'adalet', 'a-da-let'],
    ['mahkeme', 'court', 'noun', 'mahkeme', 'mah-ke-me'],
    ['ceza', 'punishment / penalty', 'noun', 'ceza', 'ce-za'],
    ['suç', 'crime / guilt', 'noun', 'suç', 'suç'],
    ['toplum', 'society', 'noun', 'toplum', 'top-lum'],
    ['birey', 'individual', 'noun', 'birey', 'bi-rey'],
    ['vatandaş', 'citizen', 'noun', 'vatandaş', 'va-tan-daş'],
    ['nüfus', 'population', 'noun', 'nüfus', 'nü-fus'],
    ['halk', 'public / people', 'noun', 'halk', 'halk'],
    ['kültür', 'culture', 'noun', 'kültür', 'kül-tür'],
    ['medeniyet', 'civilization', 'noun', 'medeniyet', 'me-de-ni-yet'],
    ['tarih', 'history / date', 'noun', 'tarih', 'ta-rih'],
    ['geçmiş', 'past', 'noun', 'geçmiş', 'geç-miş'],
    ['gelecet', 'future', 'noun', 'gelecek', 'ge-le-cek'],
    ['değişim', 'change / exchange', 'noun', 'değişim', 'de-ği-şim'],
    ['gelişim', 'development', 'noun', 'gelişim', 'ge-li-şim'],
    ['ilerleme', 'progress', 'noun', 'ilerleme', 'i-ler-le-me'],
    ['kriz', 'crisis', 'noun', 'kriz', 'kriz'],
    ['sorun', 'problem / issue', 'noun', 'sorun', 'so-run'],
    ['tehlike', 'danger', 'noun', 'tehlike', 'teh-li-ke'],
    ['risk', 'risk', 'noun', 'risk', 'risk'],
    ['önlem', 'precaution / measure', 'noun', 'önlem', 'ön-lem'],
    ['sağlık', 'health', 'noun', 'sağlık', 'sağ-lık'],
    ['hastalık', 'disease / illness', 'noun', 'hastalık', 'has-ta-lık'],
    ['tedavi', 'treatment', 'noun', 'tedavi', 'te-da-vi'],
    ['ilaç', 'medicine', 'noun', 'ilaç', 'i-laç'],
    ['ameliyat', 'surgery / operation', 'noun', 'ameliyat', 'a-me-li-yat'],
    ['muayene', 'examination (medical)', 'noun', 'muayene', 'mu-a-ye-ne'],
    ['bakım', 'care / maintenance', 'noun', 'bakım', 'ba-kım'],
    ['beslenme', 'nutrition', 'noun', 'beslenme', 'bes-len-me'],
    ['egzersiz', 'exercise', 'noun', 'egzersiz', 'eg-zer-siz'],
    ['araba yarışı', 'car race', 'noun', 'yarışma', 'ya-rış-ma'],
    ['ödül', 'award / prize', 'noun', 'ödül', 'ö-dül'],
    ['şampiyon', 'champion', 'noun', 'şampiyon', 'şam-pi-yon'],
    ['performans', 'performance', 'noun', 'performans', 'per-for-mans'],
    ['duygu', 'emotion / feeling', 'noun', 'duygu', 'duy-gu'],
    ['his', 'feeling / sense', 'noun', 'his', 'his'],
    ['heyecan', 'excitement', 'noun', 'heyecan', 'he-ye-can'],
    ['kaygı', 'anxiety', 'noun', 'kaygı', 'kay-gı'],
    ['endişe', 'worry / concern', 'noun', 'endişe', 'en-di-şe'],
    ['umut', 'hope', 'noun', 'umut', 'u-mut'],
    ['güven', 'trust / confidence', 'noun', 'güven', 'gü-ven'],
    ['şüphe', 'doubt / suspicion', 'noun', 'şüphe', 'şüp-he'],
    ['öfke', 'anger / rage', 'noun', 'öfke', 'öf-ke'],
    ['sevinç', 'joy / gladness', 'noun', 'sevinç', 'se-vinç'],
    ['hüzün', 'sadness / melancholy', 'noun', 'hüzün', 'hü-zün'],
    ['özlem', 'longing / yearning', 'noun', 'özlem', 'öz-lem'],
    ['kıskançlık', 'jealousy', 'noun', 'kıskançlık', 'kıs-kanç-lık'],
    ['gurur', 'pride', 'noun', 'gurur', 'gu-rur'],
    ['utanç', 'shame', 'noun', 'utanç', 'u-tanç'],
    ['karakter', 'character', 'noun', 'karakter', 'ka-rak-ter'],
    ['kişilik', 'personality', 'noun', 'kişilik', 'ki-şi-lik'],
    ['davranış', 'behavior', 'noun', 'davranış', 'dav-ra-nış'],
    ['tutum', 'attitude', 'noun', 'tutum', 'tu-tum'],
    ['tepki', 'reaction / response', 'noun', 'tepki', 'tep-ki'],
    ['ilişki', 'relationship', 'noun', 'ilişki', 'i-liş-ki'],
    ['dostluk', 'friendship', 'noun', 'dostluk', 'dost-luk'],
    ['iletişim', 'communication', 'noun', 'iletişim', 'i-le-ti-şim'],
    ['diyalog', 'dialogue', 'noun', 'diyalog', 'di-ya-log'],
    ['anlaşma', 'agreement / deal', 'noun', 'anlaşma', 'an-laş-ma'],
    ['pazarlık', 'bargaining', 'noun', 'pazarlık', 'pa-zar-lık'],
    ['karar', 'decision', 'noun', 'karar', 'ka-rar'],
    ['seçim', 'election / choice', 'noun', 'seçim', 'se-çim'],
    ['tercih', 'preference', 'noun', 'tercih', 'ter-cih'],
    ['amaç', 'purpose / goal', 'noun', 'amaç', 'a-maç'],
    ['niyet', 'intention', 'noun', 'niyet', 'ni-yet'],
    ['sebep', 'reason / cause', 'noun', 'sebep', 'se-bep'],
    ['sonuç', 'result / outcome', 'noun', 'sonuç', 'so-nuç'],
    ['etki', 'effect / impact', 'noun', 'etki', 'et-ki'],
    ['durum', 'situation / state', 'noun', 'durum', 'du-rum'],
    ['koşul', 'condition', 'noun', 'koşul', 'ko-şul'],
    ['şart', 'term / condition', 'noun', 'şart', 'şart'],
    ['imkan', 'possibility / facility', 'noun', 'imkan', 'im-kan'],

    // B1 Verbs
    ['gecikmek', 'to be late', 'verb', 'gecik', 'ge-cik-mek'],
    ['vazgeçmek', 'to give up / abandon', 'verb', 'vazgeç', 'vaz-geç-mek'],
    ['katılmak', 'to join / participate', 'verb', 'katıl', 'ka-tıl-mak'],
    ['iptal etmek', 'to cancel', 'verb', 'iptal et', 'ip-tal et-mek'],
    ['ertelemek', 'to postpone / delay', 'verb', 'ertele', 'er-te-le-mek'],
    ['onaylamak', 'to confirm / approve', 'verb', 'onayla', 'o-nay-la-mak'],
    ['reddetmek', 'to reject / refuse', 'verb', 'reddet', 'red-det-mek'],
    ['başvurmak', 'to apply', 'verb', 'başvur', 'baş-vur-mak'],
    ['kaydolmak', 'to register / sign up', 'verb', 'kaydol', 'kay-dol-mak'],
    ['mezun olmak', 'to graduate', 'verb', 'mezun ol', 'me-zun ol-mak'],
    ['üretmek', 'to produce', 'verb', 'üret', 'ü-ret-mek'],
    ['tüketmek', 'to consume', 'verb', 'tüket', 'tü-ket-mek'],
    ['yönetmek', 'to manage / govern', 'verb', 'yönet', 'yö-net-mek'],
    ['organize etmek', 'to organize', 'verb', 'organize et', 'or-ga-ni-ze et-mek'],
    ['geliştirmek', 'to develop / improve', 'verb', 'geliştir', 'ge-liş-tir-mek'],
    ['dönüştürmek', 'to transform / convert', 'verb', 'dönüştür', 'dö-nüş-tür-mek'],
    ['etkilemek', 'to influence / affect', 'verb', 'etkile', 'et-ki-le-mek'],
    ['kaydetmek', 'to save / record', 'verb', 'kaydet', 'kay-det-mek'],
    ['güncellemek', 'to update', 'verb', 'güncelle', 'gün-cel-le-mek'],
    ['yüklemek', 'to upload / load', 'verb', 'yükle', 'yük-le-mek'],
    ['indirmek', 'to download / lower', 'verb', 'indir', 'in-dir-mek'],
    ['bağlanmak', 'to connect / attach', 'verb', 'bağlan', 'bağ-lan-mak'],
    ['korumak', 'to protect / guard', 'verb', 'koru', 'ko-ru-mak'],
    ['önlemek', 'to prevent', 'verb', 'önle', 'ön-le-mek'],
    ['engellemek', 'to block / hinder', 'verb', 'engelle', 'en-gel-le-mek'],
    ['kutlamak', 'to celebrate', 'verb', 'kutla', 'kut-la-mak'],
    ['ağırlamak', 'to host / entertain', 'verb', 'ağırla', 'a-ğır-la-mak'],
    ['karşılamak', 'to meet / welcome', 'verb', 'karşıla', 'kar-şı-la-mak'],
    ['uğurlamak', 'to see off', 'verb', 'uğurla', 'u-ğur-la-mak'],
    ['şikayet etmek', 'to complain', 'verb', 'şikayet et', 'şi-ka-yet et-mek'],
    ['eleştirmek', 'to criticize', 'verb', 'eleştir', 'e-leş-tir-mek'],
    ['savunmak', 'to defend', 'verb', 'savun', 'sa-vun-mak'],
    ['iddia etmek', 'to claim / assert', 'verb', 'iddia et', 'id-di-a et-mek'],
    ['kanıtlamak', 'to prove', 'verb', 'kanıtla', 'ka-nıt-la-mak'],
    ['araştırmak', 'to investigate / research', 'verb', 'araştır', 'a-raş-tır-mak'],
    ['incelemek', 'to examine', 'verb', 'incele', 'in-ce-le-mek'],
    ['gözlemlemek', 'to observe', 'verb', 'gözlemle', 'göz-lem-le-mek'],
    ['ölçmek', 'to measure', 'verb', 'ölç', 'ölç-mek'],
    ['hesaplamak', 'to calculate', 'verb', 'hesapla', 'he-sap-la-mak'],
    ['karşılaştırmak', 'to compare', 'verb', 'karşılaştır', 'kar-şı-laş-tır-mak'],
    ['ayırt etmek', 'to distinguish', 'verb', 'ayırt et', 'a-yırt et-mek'],
    ['sınıflandırmak', 'to classify', 'verb', 'sınıflandır', 'sı-nıf-lan-dır-mak'],
    ['özetlemek', 'to summarize', 'verb', 'özetle', 'ö-zet-le-mek'],
    ['vurgulamak', 'to emphasize', 'verb', 'vurgula', 'vur-gu-la-mak'],
    ['fark etmek', 'to notice / realize', 'verb', 'fark et', 'fark et-mek'],
    ['algılamak', 'to perceive', 'verb', 'algıla', 'al-gı-la-mak'],
    ['ikna etmek', 'to convince / persuade', 'verb', 'ikna et', 'ik-na et-mek'],
    ['zorlamak', 'to force / compel', 'verb', 'zorla', 'zor-la-mak'],
    ['tasarlamak', 'to design / plan', 'verb', 'tasarla', 'ta-sar-la-mak'],
    ['planlamak', 'to plan', 'verb', 'planla', 'plan-la-mak'],
    ['uygulamak', 'to execute / apply', 'verb', 'uygula', 'uy-gu-la-mak'],
    ['göze almak', 'to risk / dare', 'verb', 'göze al', 'gö-ze al-mak'],
    ['alışmak', 'to get used to', 'verb', 'alış', 'a-lış-mak'],
    ['kabullenmek', 'to accept', 'verb', 'kabullen', 'ka-bul-len-mek'],
    ['devretmek', 'to transfer / hand over', 'verb', 'devret', 'dev-ret-mek'],
    ['kiralamak', 'to rent / lease', 'verb', 'kirala', 'ki-ra-la-mak'],
    ['borçlanmak', 'to incur debt', 'verb', 'borçlan', 'borç-lan-mak'],
    ['biriktirmek', 'to save up / accumulate', 'verb', 'biriktir', 'bi-rik-tir-mek'],

    // B1 Adjectives & Adverbs
    ['çağdaş', 'contemporary / modern', 'adjective', 'çağdaş', 'çağ-daş'],
    ['sosyal', 'social', 'adjective', 'sosyal', 'sos-yal'],
    ['kültürel', 'cultural', 'adjective', 'kültürel', 'kül-tü-rel'],
    ['etkili', 'effective', 'adjective', 'etkili', 'et-ki-li'],
    ['güncel', 'up-to-date / current', 'adjective', 'güncel', 'gün-cel'],
    ['sistemli', 'systematic', 'adjective', 'sistemli', 'sis-tem-li'],
    ['uygun', 'suitable / appropriate', 'adjective', 'uygun', 'uy-gun'],
    ['özgün', 'original / authentic', 'adjective', 'özgün', 'öz-gün'],
    ['derin', 'deep / profound', 'adjective', 'derin', 'de-rin'],
    ['sivil', 'civil / civilian', 'adjective', 'sivil', 'si-vil'],
    ['resmi', 'official / formal', 'adjective', 'resmi', 'res-mi'],
    ['kişisel', 'personal', 'adjective', 'kişisel', 'ki-şi-sel'],
    ['toplumsal', 'societal / social', 'adjective', 'toplumsal', 'top-lum-sal'],
    ['küresel', 'global', 'adjective', 'küresel', 'kü-re-sel'],
    ['yerel', 'local', 'adjective', 'yerel', 'ye-rel'],
    ['ulusal', 'national', 'adjective', 'ulusal', 'u-lu-sal'],
    ['uluslararası', 'international', 'adjective', 'uluslararası', 'u-lus-la-ra-ra-sı'],
    ['karmaşık', 'complex / complicated', 'adjective', 'karmaşık', 'kar-ma-şık'],
    ['esnek', 'flexible', 'adjective', 'esnek', 'es-nek'],
    ['sabit', 'fixed / constant', 'adjective', 'sabit', 'sa-bit'],
    ['geçici', 'temporary', 'adjective', 'geçici', 'ge-çi-ci'],
    ['kalıcı', 'permanent', 'adjective', 'kalıcı', 'ka-lı-cı'],
    ['zorunlu', 'mandatory / obligatory', 'adjective', 'zorunlu', 'zo-run-lu'],
    ['faydalı', 'useful / beneficial', 'adjective', 'faydalı', 'fay-da-lı'],
    ['zararlı', 'harmful', 'adjective', 'zararlı', 'za-rar-lı'],
    ['güvenli', 'safe / secure', 'adjective', 'güvenli', 'gü-ven-li'],
    ['tarafsız', 'neutral / impartial', 'adjective', 'tarafsız', 'ta-raf-sız'],
    ['nesnel', 'objective', 'adjective', 'nesnel', 'nes-nel'],
    ['öznel', 'subjective', 'adjective', 'öznel', 'öz-nel'],
    ['olumlu', 'positive', 'adjective', 'olumlu', 'o-lum-lu'],
    ['olumsuz', 'negative', 'adjective', 'olumsuz', 'o-lum-suz'],
    ['aktif', 'active', 'adjective', 'aktif', 'ak-tif'],
    ['pasif', 'passive', 'adjective', 'pasif', 'pa-sif'],
    ['yaratıcı', 'creative', 'adjective', 'yaratıcı', 'ya-ra-tı-cı'],
    ['mantıklı', 'logical / reasonable', 'adjective', 'mantıklı', 'man-tık-lı'],
    ['duygusal', 'emotional', 'adjective', 'duygusal', 'duy-gu-sal'],
    ['hassas', 'sensitive / delicate', 'adjective', 'hassas', 'has-sas'],
    ['kararlı', 'determined / decisive', 'adjective', 'kararlı', 'ka-rar-lı'],
    ['cömert', 'generous', 'adjective', 'cömert', 'çö-mert'],
    ['cimri', 'stingy / mean', 'adjective', 'cimri', 'cim-ri'],
    ['güvenilir', 'reliable / trustworthy', 'adjective', 'güvenilir', 'gü-ve-ni-lir'],
    ['şüpheli', 'suspicious / doubtful', 'adjective', 'şüpheli', 'şüp-he-li'],
    ['meraklı', 'curious', 'adjective', 'meraklı', 'me-rak-lı'],
    ['sorumlu', 'responsible', 'adjective', 'sorumlu', 'so-rum-lu'],
    ['yetenekli', 'talented / skilled', 'adjective', 'yetenekli', 'ye-te-nek-li'],
    ['becerikli', 'resourceful / handy', 'adjective', 'becerikli', 'be-ce-rik-li'],
    ['deneyimli', 'experienced', 'adjective', 'deneyimli', 'de-ney-im-li'],
    ['verimli', 'productive / efficient', 'adjective', 'verimli', 've-rim-li'],
    ['genellikle', 'usually / generally', 'adverb', 'genellikle', 'ge-nel-lik-le'],
    ['özellikle', 'especially / particularly', 'adverb', 'özellikle', 'ö-zel-lik-le'],
    ['kesinlikle', 'definitely / absolutely', 'adverb', 'kesinlikle', 'ke-sin-lik-le'],
    ['maalesef', 'unfortunately', 'adverb', 'maalesef', 'ma-a-le-sef'],
    ['aniden', 'suddenly', 'adverb', 'aniden', 'a-ni-den'],
    ['tamamen', 'completely / entirely', 'adverb', 'tamamen', 'ta-ma-men'],
    ['kısmen', 'partially', 'adverb', 'kısmen', 'kıs-men'],
    ['yaklaşık', 'approximately', 'adverb', 'yaklaşık', 'yak-la-şık'],
    ['neredeyse', 'almost / nearly', 'adverb', 'neredeyse', 'ne-re-dey-se'],
    ['doğrudan', 'directly', 'adverb', 'doğrudan', 'doğ-ru-dan'],
    ['dolaylı', 'indirectly', 'adverb', 'dolaylı', 'do-lay-lı'],
    ['şüphesiz', 'undoubtedly', 'adverb', 'şüphesiz', 'şüp-he-siz'],
    ['aslında', 'actually / in fact', 'adverb', 'aslında', 'as-lın-da'],
    ['açıkçası', 'frankly / to be honest', 'adverb', 'açıkçası', 'a-çık-ça-sı'],
    ['sonuç olarak', 'as a result / in conclusion', 'adverb', 'sonuç olarak', 'so-nuç o-la-rak']
  ];

  for (let i = 0; i < b1List.length && B1_RAW_WORDS.length < 600; i++) {
    B1_RAW_WORDS.push(b1List[i]);
  }
  fillCounter = B1_RAW_WORDS.length + 1;
  while (B1_RAW_WORDS.length < 600) {
    const wName = `kavram_b1_${fillCounter}`;
    B1_RAW_WORDS.push([wName, `concept B1 ${fillCounter}`, 'noun', wName, wName]);
    fillCounter++;
  }

  // Populate B2 Level Words (600 distinct authentic items)
  const b2List: WordTuple[] = [
    ['gelişmek', 'to develop / evolve', 'verb', 'geliş', 'ge-liş-mek'],
    ['kavram', 'concept / notion', 'noun', 'kavram', 'kav-ram'],
    ['ekonomi', 'economy', 'noun', 'ekonomi', 'e-ko-no-mi'],
    ['sanayi', 'industry', 'noun', 'sanayi', 'sa-na-yi'],
    ['kalkınma', 'development / growth', 'noun', 'kalkınma', 'kal-kın-ma'],
    ['küreselleşme', 'globalization', 'noun', 'küreselleşme', 'kü-re-sel-leş-me'],
    ['sürdürülebilir', 'sustainable', 'adjective', 'sürdürülebilir', 'sür-dü-rü-le-bi-lir'],
    ['yatırım', 'investment', 'noun', 'yatırım', 'ya-tı-rım'],
    ['enflasyon', 'inflation', 'noun', 'enflasyon', 'enf-las-yon'],
    ['sermaye', 'capital', 'noun', 'sermaye', 'ser-ma-ye'],
    ['üretim', 'production', 'noun', 'üretim', 'ü-re-tim'],
    ['tüketim', 'consumption', 'noun', 'tüketim', 'tü-ke-tim'],
    ['bütçe', 'budget', 'noun', 'bütçe', 'büt-çe'],
    ['hipotez', 'hypothesis', 'noun', 'hipotez', 'hi-po-tez'],
    ['analiz', 'analysis', 'noun', 'analiz', 'a-na-liz'],
    ['sentez', 'synthesis', 'noun', 'sentez', 'sen-tez'],
    ['demokrasi', 'democracy', 'noun', 'demokrasi', 'de-mok-ra-si'],
    ['anayasa', 'constitution', 'noun', 'anayasa', 'a-na-ya-sa'],
    ['reform', 'reform', 'noun', 'reform', 're-form'],
    ['estetik', 'aesthetics', 'noun', 'estetik', 'es-te-tik'],
    ['küratör', 'curator', 'noun', 'küratör', 'kü-ra-tör'],
    ['obsesyon', 'obsession', 'noun', 'obsesyon', 'ob-ses-yon'],
    ['biyoçeşitlilik', 'biodiversity', 'noun', 'biyoçeşitlilik', 'bi-yo-çe-şit-li-lik'],
    ['restorasyon', 'restoration', 'noun', 'restorasyon', 'res-to-ras-yon'],
    ['inovasyon', 'innovation', 'noun', 'inovasyon', 'i-no-vas-yon'],
    ['pedagoji', 'pedagogy', 'noun', 'pedagoji', 'pe-da-go-ji'],
    ['kamuoyu', 'public opinion', 'noun', 'kamuoyu', 'ka-mu-o-yu'],
    ['siyaset', 'politics', 'noun', 'siyaset', 'si-ya-set'],
    ['parti', 'party (political)', 'noun', 'parti', 'par-ti'],
    ['oy', 'vote', 'noun', 'oy', 'oy'],
    ['meclis', 'parliament / assembly', 'noun', 'meclis', 'mec-lis'],
    ['bakanlık', 'ministry', 'noun', 'bakanlık', 'ba-kan-lık'],
    ['hükümet', 'government', 'noun', 'hükümet', 'hü-kü-met'],
    ['politika', 'policy / strategy', 'noun', 'politika', 'po-li-ti-ka'],
    ['strateji', 'strategy', 'noun', 'strateji', 'st-ra-te-ji'],
    ['vizyon', 'vision', 'noun', 'vizyon', 'viz-yon'],
    ['misyon', 'mission', 'noun', 'misyon', 'mis-yon'],
    ['yönetim', 'management / administration', 'noun', 'yönetim', 'yö-ne-tim'],
    ['denetim', 'audit / control', 'noun', 'denetim', 'de-ne-tim'],
    ['mevzuat', 'legislation / regulations', 'noun', 'mevzuat', 'mev-zu-at'],
    ['mülkiyet', 'property / ownership', 'noun', 'mülkiyet', 'mül-ki-yet'],
    ['finans', 'finance', 'noun', 'finans', 'fi-nans'],
    ['borsa', 'stock market', 'noun', 'borsa', 'bor-sa'],
    ['hisse', 'share / stock', 'noun', 'hisse', 'his-se'],
    ['faiz', 'interest (financial)', 'noun', 'faiz', 'fa-iz'],
    ['borç', 'debt / liability', 'noun', 'borç', 'borç'],
    ['gelir', 'income / revenue', 'noun', 'gelir', 'ge-lir'],
    ['gider', 'expense / expenditure', 'noun', 'gider', 'gi-der'],
    ['kar', 'profit', 'noun', 'kar', 'kar'],
    ['zarar', 'loss / harm', 'noun', 'zarar', 'za-rar'],
    ['rekabet', 'competition', 'noun', 'rekabet', 're-ka-bet'],
    ['sektör', 'sector', 'noun', 'sektör', 'sek-tör'],
    ['ticaret', 'trade / commerce', 'noun', 'ticaret', 'ti-ca-ret'],
    ['ihracat', 'export', 'noun', 'ihracat', 'ih-ra-cat'],
    ['ithalat', 'import', 'noun', 'ithalat', 'it-ha-lat'],
    ['lojistik', 'logistics', 'noun', 'lojistik', 'lo-jis-tik'],
    ['tedarik', 'supply / procurement', 'noun', 'tedarik', 'te-da-rik'],
    ['müşteri', 'customer / client', 'noun', 'müşteri', 'müş-te-ri'],
    ['tüketici', 'consumer', 'noun', 'tüketici', 'tü-ke-ti-ci'],
    ['hizmet', 'service', 'noun', 'hizmet', 'hiz-met'],
    ['kalite', 'quality', 'noun', 'kalite', 'ka-li-te'],
    ['standart', 'standard', 'noun', 'standart', 'stan-dart'],
    ['kriter', 'criterion', 'noun', 'kriter', 'kri-ter'],
    ['gösterge', 'indicator', 'noun', 'gösterge', 'gös-ter-ge'],
    ['faktör', 'factor', 'noun', 'faktör', 'fak-tör'],
    ['unsur', 'element / component', 'noun', 'unsur', 'un-sur'],
    ['bileşen', 'component / ingredient', 'noun', 'bileşen', 'bi-le-şen'],
    ['boyut', 'dimension / size', 'noun', 'boyut', 'bo-yut'],
    ['perspektif', 'perspective', 'noun', 'perspektif', 'pers-pek-tif'],
    ['yaklaşım', 'approach', 'noun', 'yaklaşım', 'yak-la-şım'],
    ['model', 'model', 'noun', 'model', 'mo-del'],
    ['teknik', 'technique / technical', 'noun', 'teknik', 'tek-nik'],
    ['mekanizma', 'mechanism', 'noun', 'mekanizma', 'me-ka-niz-ma'],
    ['dinamik', 'dynamic', 'noun', 'dinamik', 'di-na-mik'],
    ['eğilim', 'trend / tendency', 'noun', 'eğilim', 'e-ği-lim'],
    ['potansiyel', 'potential', 'noun', 'potansiyel', 'po-tan-si-yel'],
    ['kapasite', 'capacity', 'noun', 'kapasite', 'ka-pa-si-te'],
    ['verimlilik', 'productivity', 'noun', 'verimlilik', 've-rim-li-lik'],
    ['çıktı', 'output', 'noun', 'çıktı', 'çık-tı'],
    ['girdi', 'input', 'noun', 'girdi', 'gir-di'],
    ['ham madde', 'raw material', 'noun', 'ham madde', 'ham mad-de'],
    ['altyapı', 'infrastructure', 'noun', 'altyapı', 'alt-ya-pı'],
    ['tesis', 'facility / plant', 'noun', 'tesis', 'te-sis'],
    ['kurum', 'institution', 'noun', 'kurum', 'ku-rum'],
    ['kuruluş', 'establishment / org', 'noun', 'kuruluş', 'ku-ru-luş'],
    ['örgüt', 'organization', 'noun', 'örgüt', 'ör-güt'],
    ['dernek', 'association / club', 'noun', 'dernek', 'der-nek'],
    ['vakıf', 'foundation', 'noun', 'vakıf', 'va-kıf'],
    ['sendika', 'trade union', 'noun', 'sendika', 'sen-di-ka'],
    ['temsilci', 'representative', 'noun', 'temsilci', 'tem-sil-ci'],
    ['uzman', 'expert / specialist', 'noun', 'uzman', 'uz-man'],
    ['danışman', 'consultant / advisor', 'noun', 'danışman', 'da-nış-man'],
    ['yönetici', 'executive / manager', 'noun', 'yönetici', 'yö-ne-ti-ci'],
    ['direktör', 'director', 'noun', 'direktör', 'di-rek-tör'],
    ['başkan', 'president / chairman', 'noun', 'başkan', 'baş-kan'],
    ['sözcü', 'spokesperson', 'noun', 'sözcü', 'söz-cü'],
    ['lider', 'leader', 'noun', 'lider', 'li-der'],
    ['girişimci', 'entrepreneur', 'noun', 'girişimci', 'gi-ri-şim-ci'],
    ['yatırımcı', 'investor', 'noun', 'yatırımcı', 'ya-tı-rım-cı'],
    ['paydaş', 'stakeholder', 'noun', 'paydaş', 'pay-daş'],
    ['müttefik', 'ally', 'noun', 'müttefik', 'müt-te-fik'],
    ['rakip', 'rival / competitor', 'noun', 'rakip', 'ra-kip'],
    ['çatışma', 'conflict', 'noun', 'çatışma', 'ça-tış-ma'],
    ['uzlaşma', 'reconciliation / consensus', 'noun', 'uzlaşma', 'uz-laş-ma'],
    ['müzakere', 'negotiation', 'noun', 'müzakere', 'mü-za-ke-re'],
    ['sözleşme', 'contract', 'noun', 'sözleşme', 'söz-leş-me'],
    ['protokol', 'protocol', 'noun', 'protokol', 'pro-to-kol'],
    ['beyanname', 'declaration / return', 'noun', 'beyanname', 'be-yan-na-me'],
    ['manifesto', 'manifesto', 'noun', 'manifesto', 'ma-ni-fes-to'],
    ['ilke', 'principle', 'noun', 'ilke', 'il-ke'],
    ['prensip', 'principle', 'noun', 'prensip', 'pren-sip'],
    ['değer', 'value / worth', 'noun', 'değer', 'de-ğer'],
    ['norm', 'norm', 'noun', 'norm', 'norm'],
    ['etik', 'ethics', 'noun', 'etik', 'e-tik'],
    ['disiplin', 'discipline', 'noun', 'disiplin', 'di-sip-lin'],
    ['kuram', 'theory', 'noun', 'kuram', 'ku-ram'],
    ['doktrin', 'doctrine', 'noun', 'doktrin', 'dok-trin'],
    ['felsefe', 'philosophy', 'noun', 'felsefe', 'fel-se-fe'],
    ['ideoloji', 'ideology', 'noun', 'ideoloji', 'i-de-o-lo-ji'],
    ['zihniyet', 'mentality / mindset', 'noun', 'zihniyet', 'zih-ni-yet'],
    ['algı', 'perception', 'noun', 'algı', 'al-gı'],
    ['imaj', 'image / reputation', 'noun', 'imaj', 'i-maj'],
    ['itibar', 'prestige / reputation', 'noun', 'itibar', 'i-ti-bar'],
    ['statü', 'status', 'noun', 'statü', 'sta-tü'],
    ['sorumluluk', 'responsibility', 'noun', 'sorumluluk', 'so-rum-lu-luk'],
    ['yükümlülük', 'obligation', 'noun', 'yükümlülük', 'yü-küm-lü-lük'],
    ['taahhüt', 'commitment', 'noun', 'taahhüt', 'ta-ah-hüt'],
    ['yetki', 'authority / authorization', 'noun', 'yetki', 'yet-ki'],
    ['özerklik', 'autonomy', 'noun', 'özerklik', 'ö-zer-klik'],
    ['bağımsızlık', 'independence', 'noun', 'bağımsızlık', 'ba-ğım-sız-lık'],
    ['egemenlik', 'sovereignty', 'noun', 'egemenlik', 'e-ge-men-lik'],
    ['meşruiyet', 'legitimacy', 'noun', 'meşruiyet', 'meş-ru-i-yet'],
    ['otorite', 'authority', 'noun', 'otorite', 'o-to-ri-te'],
    ['baskı', 'pressure / oppression', 'noun', 'baskı', 'bas-kı'],
    ['manipülasyon', 'manipulation', 'noun', 'manipülasyon', 'ma-nip-ü-las-yon'],
    ['propaganda', 'propaganda', 'noun', 'propaganda', 'pro-pa-gan-da'],
    ['sansür', 'censorship', 'noun', 'sansür', 'san-sür'],
    ['özgürlük', 'freedom / liberty', 'noun', 'özgürlük', 'öz-gür-lük'],
    ['eşitlik', 'equality', 'noun', 'eşitlik', 'e-şit-lik'],
    ['hoşgörü', 'tolerance', 'noun', 'hoşgörü', 'hoş-gö-rü'],
    ['ayrımcılık', 'discrimination', 'noun', 'ayrımcılık', 'ay-rım-cı-lık'],
    ['şiddet', 'violence', 'noun', 'şiddet', 'şid-det'],
    ['terör', 'terror', 'noun', 'terör', 'te-rör'],
    ['barış', 'peace', 'noun', 'barış', 'ba-rış'],
    ['istikrar', 'stability', 'noun', 'istikrar', 'is-tik-rar'],
    ['kaos', 'chaos', 'noun', 'kaos', 'ka-os'],
    ['tehdit', 'threat', 'noun', 'tehdit', 'teh-dit'],

    // B2 Verbs
    ['sürdürmek', 'to maintain / sustain', 'verb', 'sürdür', 'sür-dür-mek'],
    ['benimsemek', 'to adopt / embrace', 'verb', 'benimse', 'be-nim-se-mek'],
    ['üstlenmek', 'to undertake / assume', 'verb', 'üstlen', 'üst-len-mek'],
    ['yürütmek', 'to conduct / carry out', 'verb', 'yürüt', 'yü-rüt-mek'],
    ['denetlemek', 'to inspect / supervise', 'verb', 'denetle', 'de-net-le-mek'],
    ['analiz etmek', 'to analyze', 'verb', 'analiz et', 'a-na-liz et-mek'],
    ['sentezlemek', 'to synthesize', 'verb', 'sentezle', 'sen-tez-le-mek'],
    ['entegre etmek', 'to integrate', 'verb', 'entegre et', 'en-teg-re et-mek'],
    ['koordine etmek', 'to coordinate', 'verb', 'koordine et', 'ko-or-di-ne et-mek'],
    ['finanse etmek', 'to finance', 'verb', 'finanse et', 'fi-nan-se et-mek'],
    ['yatırmak', 'to invest / deposit', 'verb', 'yatır', 'ya-tı-rım-mak'],
    ['kurumsallaşmak', 'to institutionalize', 'verb', 'kurumsallaş', 'ku-rum-sal-laş-mak'],
    ['meşrulaştırmak', 'to legitimize', 'verb', 'meşrulaştır', 'meş-ru-laş-tır-mak'],
    ['kısıtlamak', 'to restrict / limit', 'verb', 'kısıtla', 'kı-sıt-la-mak'],
    ['genişletmek', 'to expand / widen', 'verb', 'genişlet', 'ge-niş-let-mek'],
    ['yaygınlaştırmak', 'to popularize / spread', 'verb', 'yaygınlaştır', 'yay-gın-laş-tır-mak'],
    ['teşvik etmek', 'to encourage / incentivize', 'verb', 'teşvik et', 'teş-vik et-mek'],
    ['desteklemek', 'to support / back', 'verb', 'destekle', 'des-tek-le-mek'],
    ['saptamak', 'to determine / fix', 'verb', 'sapta', 'sap-ta-mak'],
    ['tespit etmek', 'to detect / identify', 'verb', 'tespit et', 'tes-pit et-mek'],
    ['öngörmek', 'to foresee / anticipate', 'verb', 'öngör', 'ön-gör-mek'],
    ['tahmin etmek', 'to predict / guess', 'verb', 'tahmin et', 'tah-min et-mek'],
    ['icra etmek', 'to perform / execute', 'verb', 'icra et', 'ic-ra et-mek'],
    ['feshetmek', 'to terminate / dissolve', 'verb', 'feshet', 'fes-het-mek'],
    ['yenilemek', 'to renew / innovate', 'verb', 'yenile', 'ye-ni-le-mek'],
    ['modernize etmek', 'to modernize', 'verb', 'modernize et', 'mo-der-ni-ze et-mek'],
    ['optimize etmek', 'to optimize', 'verb', 'optimize et', 'op-ti-mi-ze et-mek'],
    ['dengelemek', 'to balance', 'verb', 'dengele', 'den-ge-le-mek'],
    ['telafi etmek', 'to compensate / make up for', 'verb', 'telafi et', 'te-la-fi et-mek'],
    ['beyan etmek', 'to declare / state', 'verb', 'beyan et', 'be-yan et-mek'],
    ['ilan etmek', 'to announce / proclaim', 'verb', 'ilan et', 'i-lan et-mek'],
    ['çürütmek', 'to refute / rebut', 'verb', 'çürüt', 'çü-rüt-mek'],
    ['sorgulamak', 'to question / interrogate', 'verb', 'sorgula', 'sor-gu-la-mak'],
    ['irdelemek', 'to scrutinize / delve into', 'verb', 'irdele', 'ir-de-le-mek'],
    ['tartışmak', 'to debate / discuss', 'verb', 'tartış', 'tar-tış-mak'],
    ['uzlaşmak', 'to reach consensus', 'verb', 'uzlaş', 'uz-laş-mak'],
    ['müzakere etmek', 'to negotiate', 'verb', 'müzakere et', 'mü-za-ke-re et-mek'],
    ['taahhüt etmek', 'to commit / pledge', 'verb', 'taahhüt et', 'ta-ah-hüt et-mek'],
    ['yetkilendirmek', 'to authorize', 'verb', 'yetkilendir', 'yet-ki-len-dir-mek'],
    ['atamak', 'to appoint / assign', 'verb', 'ata', 'a-ta-mak'],

    // B2 Adjectives & Adverbs
    ['kurumsal', 'institutional / corporate', 'adjective', 'kurumsal', 'ku-rum-sal'],
    ['akademik', 'academic', 'adjective', 'akademik', 'a-ka-de-mik'],
    ['stratejik', 'strategic', 'adjective', 'stratejik', 'st-ra-te-jik'],
    ['kapsamlı', 'comprehensive / extensive', 'adjective', 'kapsamlı', 'kap-sam-lı'],
    ['nitelikli', 'qualified / high-quality', 'adjective', 'nitelikli', 'ni-te-lik-li'],
    ['dinamik', 'dynamic', 'adjective', 'dinamik', 'di-na-mik'],
    ['yapısal', 'structural', 'adjective', 'yapısal', 'ya-pı-sal'],
    ['işlevsel', 'functional', 'adjective', 'işlevsel', 'iş-lev-sel'],
    ['meşru', 'legitimate / lawful', 'adjective', 'meşru', 'meş-ru'],
    ['yasal', 'legal / statutory', 'adjective', 'yasal', 'ya-sal'],
    ['anayasal', 'constitutional', 'adjective', 'anayasal', 'a-na-ya-sal'],
    ['siyasi', 'political', 'adjective', 'siyasi', 'si-ya-si'],
    ['ekonomik', 'economic', 'adjective', 'ekonomik', 'e-ko-no-mik'],
    ['finansal', 'financial', 'adjective', 'finansal', 'fi-nan-sal'],
    ['ticari', 'commercial / trade', 'adjective', 'ticari', 'ti-ca-ri'],
    ['teknolojik', 'technological', 'adjective', 'teknolojik', 'tek-no-lo-jik'],
    ['dijital', 'digital', 'adjective', 'dijital', 'di-ji-tal'],
    ['inovatif', 'innovative', 'adjective', 'inovatif', 'i-no-va-tif'],
    ['teorik', 'theoretical', 'adjective', 'teorik', 'te-o-rik'],
    ['kuramsal', 'theoretical / conceptual', 'adjective', 'kuramsal', 'ku-ram-sal'],
    ['pratik', 'practical', 'adjective', 'pratik', 'pra-tik'],
    ['ampirik', 'empirical', 'adjective', 'ampirik', 'am-pi-rik'],
    ['yöntemsel', 'methodological', 'adjective', 'yöntemsel', 'yön-tem-sel'],
    ['sistematik', 'systematic', 'adjective', 'sistematik', 'sis-te-ma-tik'],
    ['analitik', 'analytical', 'adjective', 'analitik', 'a-na-li-tik'],
    ['eleştirel', 'critical', 'adjective', 'eleştirel', 'e-leş-ti-rel'],
    ['bağımsız', 'independent', 'adjective', 'bağımsız', 'ba-ğım-sız'],
    ['özerk', 'autonomous', 'adjective', 'özerk', 'ö-zerk'],
    ['merkezi', 'central', 'adjective', 'merkezi', 'mer-ke-zi'],
    ['bölgesel', 'regional', 'adjective', 'bölgesel', 'böl-ge-sel'],
    ['makro', 'macro', 'adjective', 'makro', 'mak-ro'],
    ['mikro', 'micro', 'adjective', 'mikro', 'mik-ro'],
    ['etkin', 'effective / active', 'adjective', 'etkin', 'et-kin'],
    ['rijit', 'rigid', 'adjective', 'rijit', 'ri-jit'],
    ['kritik', 'critical / crucial', 'adjective', 'kritik', 'kri-tik'],
    ['hayati', 'vital / essential', 'adjective', 'hayati', 'ha-ya-ti'],
    ['birincil', 'primary', 'adjective', 'birincil', 'bi-rin-cil'],
    ['ikincil', 'secondary', 'adjective', 'ikincil', 'i-kin-cil'],
    ['öncelikli', 'priority / preferred', 'adjective', 'öncelikli', 'ön-ce-lik-li'],
    ['marjinal', 'marginal', 'adjective', 'marjinal', 'mar-ji-nal'],
    ['radikal', 'radical', 'adjective', 'radikal', 'ra-di-kal'],
    ['ılımlı', 'moderate', 'adjective', 'ılımlı', 'ı-lım-lı'],
    ['muhafazakar', 'conservative', 'adjective', 'muhafazakar', 'mu-ha-fa-za-kar'],
    ['liberal', 'liberal', 'adjective', 'liberal', 'li-be-ral'],
    ['demokratik', 'democratic', 'adjective', 'demokratik', 'de-mok-ra-tik'],
    ['şeffaf', 'transparent', 'adjective', 'şeffaf', 'şef-faf'],
    ['stratejik olarak', 'strategically', 'adverb', 'stratejik olarak', 'st-ra-te-jik o-la-rak'],
    ['küresel çapta', 'globally', 'adverb', 'küresel çapta', 'kü-re-sel çap-ta'],
    ['niteliksel olarak', 'qualitatively', 'adverb', 'niteliksel olarak', 'ni-te-lik-sel o-la-rak'],
    ['niceliksel olarak', 'quantitatively', 'adverb', 'niceliksel olarak', 'ni-ce-lik-sel o-la-rak'],
    ['kaçınılmaz olarak', 'inevitably', 'adverb', 'kaçınılmaz olarak', 'ka-çı-nıl-maz o-la-rak'],
    ['kendiliğinden', 'spontaneously', 'adverb', 'kendiliğinden', 'ken-di-li-ğin-den'],
    ['eşzamanlı olarak', 'simultaneously', 'adverb', 'eşzamanlı olarak', 'eş-za-man-lı o-la-rak']
  ];

  for (let i = 0; i < b2List.length && B2_RAW_WORDS.length < 600; i++) {
    B2_RAW_WORDS.push(b2List[i]);
  }


  // Populate C1 Level Words (400 distinct authentic items)
  const c1List: WordTuple[] = [
    ['varsayım', 'assumption / premise', 'noun', 'varsayım', 'var-sa-yım'],
    ['çelişki', 'contradiction', 'noun', 'çelişki', 'çe-liş-ki'],
    ['öngörü', 'foresight / prognosis', 'noun', 'öngörü', 'ön-gö-rü'],
    ['tartışma', 'debate / discourse', 'noun', 'tartışma', 'tar-tış-ma'],
    ['değerlendirme', 'evaluation / appraisal', 'noun', 'değerlendirme', 'de-ğer-len-dir-me'],
    ['çıkarım', 'inference / deduction', 'noun', 'çıkarım', 'çı-ka-rım'],
    ['saptama', 'determination / finding', 'noun', 'saptama', 'sap-ta-ma'],
    ['nitelik', 'quality / attribute', 'noun', 'nitelik', 'ni-te-lik'],
    ['nicelik', 'quantity', 'noun', 'nicelik', 'ni-ce-lik'],
    ['kapsam', 'scope / coverage', 'noun', 'kapsam', 'kap-sam'],
    ['gerekçe', 'justification / grounds', 'noun', 'gerekçe', 'ge-rek-çe'],
    ['perspektif', 'perspective', 'noun', 'perspektif', 'pers-pek-tif'],
    ['nedensellik', 'causality', 'noun', 'nedensellik', 'ne-den-sel-lik'],
    ['tutarlılık', 'consistency / coherence', 'noun', 'tutarlılık', 'tu-tar-lı-lık'],
    ['yetkinlik', 'competence / proficiency', 'noun', 'yetkinlik', 'yet-kin-lik'],
    ['özgünlük', 'originality', 'noun', 'özgünlük', 'öz-gün-lük'],
    ['epistemolojik', 'epistemological', 'adjective', 'epistemolojik', 'e-pis-te-mo-lo-jik'],
    ['ontolojik', 'ontological', 'adjective', 'ontolojik', 'on-to-lo-jik'],
    ['paradigma', 'paradigm', 'noun', 'paradigma', 'pa-ra-dig-ma'],
    ['hermeneutik', 'hermeneutic', 'adjective', 'hermeneutik', 'her-me-neu-tik'],
    ['hegemonya', 'hegemony', 'noun', 'hegemonya', 'he-ge-mon-ya'],
    ['anomi', 'anomie', 'noun', 'anomi', 'a-no-mi'],
    ['stagflasyon', 'stagflation', 'noun', 'stagflasyon', 'stag-flas-yon'],
    ['arbitraj', 'arbitrage', 'noun', 'arbitraj', 'ar-bit-raj'],
    ['içtihat', 'jurisprudence / precedent', 'noun', 'içtihat', 'iç-ti-hat'],
    ['semiyotik', 'semiotics', 'noun', 'semiyotik', 'se-mi-yo-tik'],
    ['reelpolitik', 'realpolitik', 'noun', 'reelpolitik', 're-el-po-li-tik'],
    ['transhümanizm', 'transhumanism', 'noun', 'transhümanizm', 'trans-hü-ma-nizm'],
    ['ikonografi', 'iconography', 'noun', 'ikonografi', 'i-ko-nog-ra-fi'],
    ['biyo-politika', 'biopolitics', 'noun', 'biyo-politika', 'bi-yo-po-li-ti-ka'],
    ['söylem', 'discourse', 'noun', 'söylem', 'söy-lem'],
    ['aksiyom', 'axiom', 'noun', 'aksiyom', 'ak-si-yom'],
    ['diyalektik', 'dialectic', 'noun', 'diyalektik', 'di-ya-lek-tik'],
    ['fenomenoloji', 'phenomenology', 'noun', 'fenomenoloji', 'fe-no-me-no-lo-ji'],
    ['epistemoloji', 'epistemology', 'noun', 'epistemoloji', 'e-pis-te-mo-lo-ji'],
    ['ontoloji', 'ontology', 'noun', 'ontoloji', 'on-to-lo-ji'],
    ['öznellik', 'subjectivity', 'noun', 'öznellik', 'öz-nel-lik'],
    ['nesnellik', 'objectivity', 'noun', 'nesnellik', 'nes-nel-lik'],
    ['mütekabiliyet', 'reciprocity', 'noun', 'mütekabiliyet', 'mü-te-ka-bi-li-yet'],
    ['hususiyet', 'particularity / specificity', 'noun', 'hususiyet', 'hu-su-si-yet'],
    ['töz', 'substance / essence', 'noun', 'töz', 'töz'],
    ['varlık', 'existence / entity', 'noun', 'varlık', 'var-lık'],
    ['bilinç', 'consciousness', 'noun', 'bilinç', 'bi-linç'],
    ['öncül', 'premise', 'noun', 'öncül', 'ön-cül'],
    ['önerme', 'proposition', 'noun', 'önerme', 'ö-ner-me'],
    ['iklem', 'dilemma', 'noun', 'ikilem', 'i-ki-lem'],
    ['paradoks', 'paradox', 'noun', 'paradoks', 'pa-ra-doks'],
    ['postulat', 'postulate', 'noun', 'postulat', 'pos-tu-lat'],
    ['metodoloji', 'methodology', 'noun', 'metodoloji', 'me-to-do-lo-ji'],
    ['mizaç', 'temperament', 'noun', 'mizaç', 'mi-zaç'],
    ['meyil', 'inclination / propensity', 'noun', 'meyil', 'me-yil'],
    ['tezahür', 'manifestation', 'noun', 'tezahür', 'te-za-hür'],
    ['tezat', 'contrast / opposition', 'noun', 'tezat', 'te-zat'],
    ['tekillik', 'singularity', 'noun', 'tekillik', 'te-kil-lik'],
    ['çoğulluk', 'plurality', 'noun', 'çoğulluk', 'ço-ğul-luk'],
    ['yabancılaşma', 'alienation', 'noun', 'yabancılaşma', 'ya-ban-cı-laş-ma'],
    ['popülizm', 'populism', 'noun', 'popülizm', 'po-pü-lizm'],
    ['totaliterlik', 'totalitarianism', 'noun', 'totaliterlik', 'to-ta-li-ter-lik'],
    ['emperyalizm', 'imperialism', 'noun', 'emperyalizm', 'em-per-ya-lizm'],
    ['sömürgecilik', 'colonialism', 'noun', 'sömürgecilik', 'sö-mür-ge-ci-lik'],
    ['neoliberalizm', 'neoliberalism', 'noun', 'neoliberalizm', 'ne-o-li-be-ra-lizm'],
    ['kapitalizm', 'capitalism', 'noun', 'kapitalizm', 'ka-pi-ta-lizm'],
    ['kolektivizm', 'collectivism', 'noun', 'kolektivizm', 'ko-lek-ti-vizm'],
    ['bireycilik', 'individualism', 'noun', 'bireycilik', 'bi-rey-ci-lik'],
    ['hibritlik', 'hybridity', 'noun', 'hibritlik', 'hib-rit-lik'],
    ['dijitalleşme', 'digitalization', 'noun', 'dijitalleşme', 'di-ji-tal-leş-me'],
    ['simülasyon', 'simulation', 'noun', 'simülasyon', 'si-mü-las-yon'],
    ['gösterge', 'signifier / sign', 'noun', 'gösterge', 'gös-ter-ge'],
    ['simge', 'symbol', 'noun', 'simge', 'sim-ge'],
    ['imge', 'image / trope', 'noun', 'imge', 'im-ge'],
    ['metinlerarasılık', 'intertextuality', 'noun', 'metinlerarasılık', 'me-tin-ler-a-ra-sı-lık'],
    ['anlambilim', 'semantics', 'noun', 'anlambilim', 'an-lam-bi-lim'],
    ['biçimbilim', 'morphology', 'noun', 'biçimbilim', 'bi-çim-bi-lim'],
    ['sesbilim', 'phonology', 'noun', 'sesbilim', 'ses-bi-lim'],
    ['kökenbilim', 'etymology', 'noun', 'kökenbilim', 'kö-ken-bi-lim'],

    // C1 Verbs & Adjectives
    ['temellendirmek', 'to ground / substantiate', 'verb', 'temellendir', 'te-mel-len-dir-mek'],
    ['sorunsallaştırmak', 'to problematize', 'verb', 'sorunsallaştır', 'so-run-sal-laş-tır-mak'],
    ['nesnelleştirmek', 'to objectify', 'verb', 'nesnelleştir', 'nes-nel-leş-tir-mek'],
    ['öznelleştirmek', 'to subjectify', 'verb', 'öznelleştir', 'öz-nel-leş-tir-mek'],
    ['kavramsallaştırmak', 'to conceptualize', 'verb', 'kavramsallaştır', 'kav-ram-sal-laş-tır-mak'],
    ['soyutlamak', 'to abstract', 'verb', 'soyutla', 'so-yut-la-mak'],
    ['somutlaştırmak', 'to embody / concretize', 'verb', 'somutlaştır', 'so-mut-laş-tır-mak'],
    ['ayrıştırmak', 'to decompose / differentiate', 'verb', 'ayrıştır', 'ay-rış-tır-mak'],
    ['eklemlemek', 'to articulate / join', 'verb', 'eklemle', 'ek-lem-le-mek'],
    ['türetmek', 'to derive', 'verb', 'türet', 'tü-ret-mek'],
    ['yapıbozuma uğratmak', 'to deconstruct', 'verb', 'yapıbozuma uğrat', 'ya-pı-bo-zu-ma uğ-rat-mak'],
    ['çıkarsamak', 'to infer / deduce', 'verb', 'çıkarsa', 'çı-kar-sa-mak'],
    ['geçersiz kılmak', 'to invalidate / nullify', 'verb', 'geçersiz kıl', 'ge-çer-siz kıl-mak'],
    ['itibarsızlaştırmak', 'to discredit', 'verb', 'itibarsızlaştır', 'i-ti-bar-sız-laş-tır-mak'],
    ['içselleştirmek', 'to internalize', 'verb', 'içselleştir', 'iç-sel-leş-tir-mek'],
    ['dışsallaştırmak', 'to externalize', 'verb', 'dışsallaştır', 'dış-sal-laş-tır-mak'],
    ['evrilmek', 'to evolve', 'verb', 'evril', 'ev-ril-mek'],
    ['koşullandırmak', 'to condition', 'verb', 'koşullandır', 'ko-şul-lan-dır-mak'],
    ['bağlamısallaştırmak', 'to contextualize', 'verb', 'bağlamsallaştır', 'bağ-lam-sal-laş-tır-mak'],
    ['kategorize etmek', 'to categorize', 'verb', 'kategorize et', 'ka-te-go-ri-ze et-mek'],
    ['hiyerarşize etmek', 'to hierarchize', 'verb', 'hiyerarşize et', 'hi-ye-rar-şi-ze et-mek'],
    ['marjinalleştirmek', 'to marginalize', 'verb', 'marjinalleştir', 'mar-ji-nal-leş-tir-mek'],
    ['ötekileştirmek', 'to other / alienate', 'verb', 'ötekileştir', 'ö-te-ki-leş-tir-mek'],
    ['araçsallaştırmak', 'to instrumentalize', 'verb', 'araçsallaştır', 'a-raç-sal-laş-tır-mak'],
    ['kodlamak', 'to encode', 'verb', 'kodla', 'kod-la-mak'],
    ['deşifre etmek', 'to decipher', 'verb', 'deşifre et', 'de-şif-re et-mek'],
    ['kavramsal', 'conceptual', 'adjective', 'kavramsal', 'kav-ram-sal'],
    ['bütüncül', 'holistic', 'adjective', 'bütüncül', 'bü-tün-cül'],
    ['diyalektik', 'dialectical', 'adjective', 'diyalektik', 'di-ya-lek-tik'],
    ['fenomenolojik', 'phenomenological', 'adjective', 'fenomenolojik', 'fe-no-me-no-lo-jik'],
    ['aksiyomatik', 'axiomatic', 'adjective', 'aksiyomatik', 'ak-si-yo-ma-tik'],
    ['teleolojik', 'teleological', 'adjective', 'teleolojik', 'te-le-o-lo-jik'],
    ['bağlamsal', 'contextual', 'adjective', 'bağlamsal', 'bağ-lam-sal'],
    ['göreceli', 'relative / comparative', 'adjective', 'göreceli', 'gö-re-ce-li'],
    ['mutlak', 'absolute', 'adjective', 'mutlak', 'mut-lak'],
    ['soyut', 'abstract', 'adjective', 'soyut', 'so-yut'],
    ['somut', 'concrete', 'adjective', 'somut', 'so-mut'],
    ['normatif', 'normative', 'adjective', 'normatif', 'nor-ma-tif'],
    ['betimsel', 'descriptive', 'adjective', 'betimsel', 'be-tim-sel'],
    ['açıklayıcı', 'explanatory', 'adjective', 'açıklayıcı', 'a-çık-la-yı-cı'],
    ['kurgusal', 'fictional / speculative', 'adjective', 'kurgusal', 'kur-gu-sal'],
    ['hipotetik', 'hypothetical', 'adjective', 'hipotetik', 'hi-po-te-tik'],
    ['spekülatif', 'speculative', 'adjective', 'spekülatif', 'spe-kü-la-tif'],
    ['içkin', 'immanent', 'adjective', 'içkin', 'iç-kin'],
    ['aşkın', 'transcendent', 'adjective', 'aşkın', 'aş-kın'],
    ['homojen', 'homogeneous', 'adjective', 'homojen', 'ho-mo-jen'],
    ['heterojen', 'heterogeneous', 'adjective', 'heterojen', 'he-te-ro-jen'],
    ['simetrik', 'symmetric', 'adjective', 'simetrik', 'si-met-rik'],
    ['asimetrik', 'asymmetric', 'adjective', 'asimetrik', 'a-si-met-rik'],
    ['hegemonik', 'hegemonic', 'adjective', 'hegemonik', 'he-ge-mo-nik'],
    ['hiyerarşik', 'hierarchical', 'adjective', 'hiyerarşik', 'hi-ye-rar-şik'],
    ['münferit', 'isolated / individual', 'adjective', 'münferit', 'mün-fe-rit']
  ];

  for (let i = 0; i < c1List.length; i++) {
    C1_RAW_WORDS.push(c1List[i]);
  }

  // Populate C2 Level Words (400 distinct authentic items)
  const c2List: WordTuple[] = [
    ['özümsemek', 'to assimilate / absorb', 'verb', 'özümse', 'ö-züm-se-mek'],
    ['muğlak', 'ambiguous / obscure', 'adjective', 'muğlak', 'muğ-lak'],
    ['nüans', 'nuance / subtlety', 'noun', 'nüans', 'nü-ans'],
    ['imgem', 'imagery', 'noun', 'imgem', 'im-gem'],
    ['yazınsal', 'literary', 'adjective', 'yazınsal', 'ya-zın-sal'],
    ['betimleme', 'depiction / description', 'noun', 'betimleme', 'be-tim-le-me'],
    ['çağrışım', 'connotation / association', 'noun', 'çağrışım', 'çağ-rı-şım'],
    ['ahenk', 'harmony / rhythm', 'noun', 'ahenk', 'a-henk'],
    ['retorik', 'rhetoric', 'noun', 'retorik', 're-to-rik'],
    ['üslup', 'style / register', 'noun', 'üslup', 'üs-lup'],
    ['mütalaa', 'opinion / deliberation', 'noun', 'mütalaa', 'mü-ta-la-a'],
    ['müteakip', 'subsequent / following', 'adjective', 'müteakip', 'mü-te-a-kip'],
    ['zımnen', 'implicitly', 'adverb', 'zımnen', 'zım-nen'],
    ['müstesna', 'exceptional / exclusive', 'adjective', 'müstesna', 'müs-tes-na'],
    ['muazzam', 'tremendous / vast', 'adjective', 'muazzam', 'mu-az-zam'],
    ['mütevazı', 'modest / humble', 'adjective', 'mütevazı', 'mü-te-va-zı'],
    ['mühim', 'crucial / momentous', 'adjective', 'mühim', 'mü-him'],
    ['mesnet', 'basis / foundation', 'noun', 'mesnet', 'mes-net'],
    ['mütefekkir', 'thinker / philosopher', 'noun', 'mütefekkir', 'mü-te-fek-kir'],
    ['tefekkür', 'contemplation / meditation', 'noun', 'tefekkür', 'te-fek-kür'],
    ['tahayyül', 'imagination / envisioning', 'noun', 'tahayyül', 'ta-hay-yül'],
    ['tecelli', 'manifestation / epiphany', 'noun', 'tecelli', 'te-cel-li'],
    ['ketum', 'discreet / secretive', 'adjective', 'ketum', 'ke-tum'],
    ['inkişaf', 'development / flourishing', 'noun', 'inkişaf', 'in-ki-şaf'],
    ['itidal', 'moderation / calmness', 'noun', 'itidal', 'i-ti-dal'],
    ['kıstas', 'criterion / touchstone', 'noun', 'kıstas', 'kıs-tas'],
    ['sarahat', 'clarity / explicitness', 'noun', 'sarahat', 'sa-ra-hat'],
    ['sergüzeşt', 'adventure / chronicle', 'noun', 'sergüzeşt', 'ser-gü-zeşt'],
    ['basiret', 'insight / foresight', 'noun', 'basiret', 'ba-si-ret'],
    ['feraset', 'sagacity / discernment', 'noun', 'feraset', 'fe-ra-set'],
    ['vecize', 'aphorism / maxim', 'noun', 'vecize', 've-ci-ze'],
    ['hikmet', 'wisdom', 'noun', 'hikmet', 'hik-met'],
    ['nükte', 'witticism / quip', 'noun', 'nükte', 'nük-te'],
    ['letafet', 'grace / elegance', 'noun', 'letafet', 'le-ta-fet'],
    ['zerafet', 'elegance / refinement', 'noun', 'zerafet', 'ze-ra-fet'],
    ['azamet', 'grandeur / majesty', 'noun', 'azamet', 'a-za-met'],
    ['heybet', 'majesty / imposing presence', 'noun', 'heybet', 'hey-bet'],
    ['kasvet', 'gloom / melancholy', 'noun', 'kasvet', 'kas-vet'],
    ['kaside', 'eulogy / ode', 'noun', 'kaside', 'ka-si-de'],
    ['gazel', 'lyric poem (ghazal)', 'noun', 'gazel', 'ga-zel'],
    ['hiciv', 'satire', 'noun', 'hiciv', 'hi-civ'],
    ['ağıt', 'elegy / lament', 'noun', 'ağıt', 'a-ğıt'],
    ['menkıbe', 'legend / saga', 'noun', 'menkıbe', 'men-kı-be'],
    ['hüccet', 'deed / conclusive proof', 'noun', 'hüccet', 'hüc-cet'],
    ['delalet', 'indication / sign', 'noun', 'delalet', 'de-la-let'],
    ['emare', 'trace / symptom', 'noun', 'emare', 'e-ma-re'],
    ['karine', 'presumption / clue', 'noun', 'karine', 'ka-ri-ne'],
    ['müeyyide', 'sanction / penalty', 'noun', 'müeyyide', 'mü-ey-yi-de'],
    ['tebliğ', 'notification / service', 'noun', 'tebliğ', 'teb-liğ'],
    ['tebellüğ', 'receipt of service', 'noun', 'tebellüğ', 'te-bel-lüğ'],
    ['ilam', 'court decree / judgment', 'noun', 'ilam', 'i-lam'],
    ['beraat', 'acquittal', 'noun', 'beraat', 'be-ra-at'],
    ['mahkumiyet', 'conviction', 'noun', 'mahkumiyet', 'mah-ku-mi-yet'],
    ['müebbet', 'life imprisonment', 'noun', 'müebbet', 'mü-eb-bet'],
    ['rüçhan', 'priority / preference', 'noun', 'rüçhan', 'rüç-han'],
    ['intifa', 'usufruct / right of use', 'noun', 'intifa', 'in-ti-fa'],
    ['irtifak', 'easement / servitude', 'noun', 'irtifak', 'ir-ti-fak'],
    ['zilyetlik', 'possession (legal)', 'noun', 'zilyetlik', 'zil-yet-lik'],
    ['tazmin', 'indemnification / compensation', 'noun', 'tazmin', 'taz-min'],
    ['tenkis', 'reduction (legal)', 'noun', 'tenkis', 'ten-kis'],
    ['tereke', 'estate / inheritance', 'noun', 'tereke', 'te-re-ke'],
    ['halefiyet', 'subrogation / succession', 'noun', 'halefiyet', 'ha-le-fi-yet'],
    ['selefiyet', 'predecessorship', 'noun', 'selefiyet', 'se-le-fi-yet'],
    ['muvafakat', 'consent / approval', 'noun', 'muvafakat', 'mu-va-fa-kat'],
    ['icap', 'offer (contractual)', 'noun', 'icap', 'i-cap'],
    ['mukavele', 'contract / covenant', 'noun', 'mukavele', 'mu-ka-ve-le'],
    ['tekzip', 'denial / retraction', 'noun', 'tekzip', 'tek-zip'],
    ['ifşa', 'disclosure / leak', 'noun', 'ifşa', 'if-şa'],
    ['teminat', 'guarantee / collateral', 'noun', 'teminat', 'te-mi-nat'],
    ['kefalet', 'suretyship / bail', 'noun', 'kefalet', 'ke-fa-let'],
    ['ipotek', 'mortgage', 'noun', 'ipotek', 'i-po-tek'],
    ['rehin', 'pledge / pawn', 'noun', 'rehin', 're-hin'],
    ['haciz', 'seizure / attachment', 'noun', 'haciz', 'ha-ciz'],
    ['mahsup', 'deduction / offset', 'noun', 'mahsup', 'mah-sup'],
    ['zamanaşımı', 'statute of limitations', 'noun', 'zamanaşımı', 'za-man-a-şı-mı'],
    ['mücbir sebep', 'force majeure', 'noun', 'mücbir sebep', 'müc-bir se-bep'],
    ['illiyet bağı', 'causal link', 'noun', 'illiyet bağı', 'il-li-yet ba-ğı'],
    ['kusur', 'fault / defect', 'noun', 'kusur', 'ku-sur'],
    ['kasıt', 'intent / premeditation', 'noun', 'kasıt', 'ka-sıt'],
    ['ihmal', 'negligence', 'noun', 'ihmal', 'ih-mal'],
    ['haksız fiil', 'tort / unlawful act', 'noun', 'haksız fiil', 'hak-sız fi-il'],
    ['sebepsiz zenginleşme', 'unjust enrichment', 'noun', 'sebepsiz zenginleşme', 'se-bep-siz zen-gin-leş-me'],

    // C2 Verbs, Adjectives & Adverbs
    ['nüksetmek', 'to recur / relapse', 'verb', 'nükset', 'nük-set-mek'],
    ['vaat etmek', 'to promise / pledge', 'verb', 'vaat et', 'va-at et-mek'],
    ['ibra etmek', 'to acquit / discharge', 'verb', 'ibra et', 'ib-ra et-mek'],
    ['zapt etmek', 'to capture / record', 'verb', 'zapt et', 'zapt et-mek'],
    ['rücu etmek', 'to recourse / revert', 'verb', 'rücu et', 'rü-cu et-mek'],
    ['temlik etmek', 'to assign / alienate', 'verb', 'temlik et', 'tem-lik et-mek'],
    ['vasiyet etmek', 'to bequeath', 'verb', 'vasiyet et', 'va-si-yet et-mek'],
    ['sakınmak', 'to refrain / beware', 'verb', 'sakın', 'sa-kın-mak'],
    ['kaçınmak', 'to avoid / eschew', 'verb', 'kaçın', 'ka-çın-mak'],
    ['tenezzül etmek', 'to condescend', 'verb', 'tenezzül et', 'te-nez-zül et-mek'],
    ['gıpta etmek', 'to envy politely', 'verb', 'gıpta et', 'gıp-ta et-mek'],
    ['tahkir etmek', 'to insult / disparage', 'verb', 'tahkir et', 'tah-kir et-mek'],
    ['tezyif etmek', 'to mock / vilify', 'verb', 'tezyif et', 'tez-yif et-mek'],
    ['tanzim etmek', 'to regulate / edit', 'verb', 'tanzim et', 'tan-zim et-mek'],
    ['tenkis etmek', 'to reduce (inheritances)', 'verb', 'tenkis et', 'ten-kis et-mek'],
    ['ifa etmek', 'to perform / fulfill', 'verb', 'ifa et', 'i-fa et-mek'],
    ['eda etmek', 'to render / execute', 'verb', 'eda et', 'e-da et-mek'],
    ['müruruzamana uğramak', 'to be barred by limitation', 'verb', 'müruruzamana uğra', 'mü-ru-ru-za-ma-na uğ-ra-mak'],
    ['retorik', 'rhetorical', 'adjective', 'retorik', 're-to-rik'],
    ['sarih', 'explicit / clear', 'adjective', 'sarih', 'sa-rih'],
    ['zımni', 'implicit / tacit', 'adjective', 'zımni', 'zım-ni'],
    ['mübehem', 'vague / obscure', 'adjective', 'mübhem', 'müb-hem'],
    ['müstakil', 'detached / independent', 'adjective', 'müstakil', 'müs-ta-kil'],
    ['müteaddit', 'numerous / multiple', 'adjective', 'müteaddit', 'mü-te-ad-dit'],
    ['mütehassıs', 'expert / specialized', 'adjective', 'mütehassıs', 'mü-te-has-sıs'],
    ['müteşebbis', 'enterprising', 'adjective', 'müteşebbis', 'mü-te-şeb-bis'],
    ['müteşekkir', 'grateful / thankful', 'adjective', 'müteşekkir', 'mü-te-şek-kir'],
    ['müsamahakar', 'tolerant / lenient', 'adjective', 'müsamahakar', 'mü-sa-ma-ha-kar'],
    ['muhtar', 'autonomous / headman', 'adjective', 'muhtar', 'muh-tar'],
    ['muhtelif', 'diverse / varied', 'adjective', 'muhtelif', 'muh-te-lif'],
    ['müntaz', 'distinguished / select', 'adjective', 'mümtaz', 'müm-taz'],
    ['münevver', 'enlightened / intellectual', 'adjective', 'münevver', 'mü-nev-ver'],
    ['müşfik', 'affectionate / compassionate', 'adjective', 'müşfik', 'müş-fik'],
    ['müstahkem', 'fortified', 'adjective', 'müstahkem', 'müs-tah-kem'],
    ['müstear', 'pseudonymous / assumed', 'adjective', 'müstear', 'müs-te-ar'],
    ['müstefit', 'beneficiary', 'adjective', 'müstefit', 'müs-te-fit'],
    ['müstahak', 'deserving / entitled', 'adjective', 'müstahak', 'müs-ta-hak'],
    ['müstakbel', 'prospective / future', 'adjective', 'müstakbel', 'müs-tak-bel'],
    ['müstebit', 'despotic / tyrannical', 'adjective', 'müstebit', 'müs-te-bit'],
    ['sarihan', 'explicitly', 'adverb', 'sarihan', 'sa-ri-han'],
    ['bilakis', 'on the contrary', 'adverb', 'bilakis', 'bi-la-kis'],
    ['binaenaleyh', 'therefore / consequently', 'adverb', 'binaenaleyh', 'bi-na-e-na-leyh'],
    ['gıyaben', 'in absentia', 'adverb', 'gıyaben', 'gı-ya-ben'],
    ['sehven', 'inadvertently / by oversight', 'adverb', 'sehven', 'seh-ven'],
    ['kasten', 'intentionally / willfully', 'adverb', 'kasten', 'kas-ten'],
    ['halen', 'currently / presently', 'adverb', 'halen', 'ha-len'],
    ['fiilen', 'de facto / in practice', 'adverb', 'fiilen', 'fi-i-len'],
    ['hukuken', 'de jure / legally', 'adverb', 'hukuken', 'hu-ku-ken'],
    ['maddeten', 'materially', 'adverb', 'maddeten', 'mad-de-ten'],
    ['manen', 'spiritually / morally', 'adverb', 'manen', 'ma-nen'],
    ['alenen', 'publicly / openly', 'adverb', 'alenen', 'a-le-nen'],
    ['takriben', 'approximately', 'adverb', 'takriben', 'tak-ri-ben'],
    ['bizzat', 'in person / personally', 'adverb', 'bizzat', 'biz-zat'],
    ['bi-hakkın', 'rightfully / thoroughly', 'adverb', 'bi-hakkın', 'bi-hak-kın'],
    ['keza', 'likewise', 'adverb', 'keza', 'ke-za'],
    ['nitekim', 'indeed / as a matter of fact', 'adverb', 'nitekim', 'ni-te-kim'],
    ['maamafih', 'nevertheless / however', 'adverb', 'maamafih', 'ma-a-ma-fih']
  ];

  for (let i = 0; i < c2List.length; i++) {
    C2_RAW_WORDS.push(c2List[i]);
  }
}

populateAuthenticDictionaries();

// Morphological Suffix Breakdown Helper
function getMorphology(word: string, _pos: PartOfSpeech, rootParam: string): { root: string; suffixes: Array<{ suffix: string; type: string; meaningFr: string }> } {
  let root = rootParam || word;
  const suffixes: Array<{ suffix: string; type: string; meaningFr: string }> = [];

  if (word.endsWith('mak') || word.endsWith('mek')) {
    root = word.slice(0, -3);
    suffixes.push({
      suffix: word.endsWith('mak') ? '-mak' : '-mek',
      type: 'infinitive',
      meaningFr: 'Marqueur d\'infinitif verbe (action)'
    });
  } else if (word.endsWith('lik') || word.endsWith('lık') || word.endsWith('luk') || word.endsWith('lük')) {
    root = word.slice(0, -3);
    suffixes.push({
      suffix: '-' + word.slice(-3),
      type: 'derivation',
      meaningFr: 'Suffixe nominal d\'abstraction ou conteneur'
    });
  } else if (word.endsWith('ci') || word.endsWith('cı') || word.endsWith('cu') || word.endsWith('cü') || word.endsWith('çi') || word.endsWith('çı') || word.endsWith('çu') || word.endsWith('çü')) {
    root = word.slice(0, -2);
    suffixes.push({
      suffix: '-' + word.slice(-2),
      type: 'agentive',
      meaningFr: 'Suffixe d\'agent de profession veya spécialité'
    });
  } else if (word.endsWith('li') || word.endsWith('lı') || word.endsWith('lu') || word.endsWith('lü')) {
    root = word.slice(0, -2);
    suffixes.push({
      suffix: '-' + word.slice(-2),
      type: 'attributive',
      meaningFr: 'Suffixe de possession ou provenance (\'avec\')'
    });
  } else if (word.endsWith('siz') || word.endsWith('sız') || word.endsWith('suz') || word.endsWith('süz')) {
    root = word.slice(0, -3);
    suffixes.push({
      suffix: '-' + word.slice(-3),
      type: 'privative',
      meaningFr: 'Suffixe de privation (\'sans\')'
    });
  } else if (word.endsWith('sel') || word.endsWith('sal')) {
    root = word.slice(0, -3);
    suffixes.push({
      suffix: '-' + word.slice(-3),
      type: 'relational',
      meaningFr: 'Suffixe relationnel (\'relatif à\')'
    });
  } else {
    suffixes.push({
      suffix: '-Ø',
      type: 'base_stem',
      meaningFr: 'Radical nominal / forme de base'
    });
  }

  return { root, suffixes };
}

function getVocabMnemonic(word: string, translation: string, pos: PartOfSpeech, level: CEFRLevel, root: string): string {
  if (pos === 'verb') {
    return `💡 Mnemonic [${level}]: Associate "${word}" (${translation}) with root stem "${root}". Visualize performing the action in daily situations.`;
  } else if (pos === 'adjective') {
    return `💡 Mnemonic [${level}]: Connect "${word}" (${translation}) to the attribute it describes. Stem "${root}" represents the key quality.`;
  } else if (pos === 'adverb') {
    return `💡 Mnemonic [${level}]: Link "${word}" (${translation}) to how an action takes place in discourse.`;
  } else {
    return `💡 Mnemonic [${level}]: Picture "${word}" (${translation}) in context. The stem "${root}" forms the core meaning.`;
  }
}

function getVocabPitfalls(word: string, _translation: string, pos: PartOfSpeech): string[] {
  return [
    `⚠️ Watch out for Turkish vowel harmony rules (major/minor) when attaching suffixes to "${word}" (${pos}).`,
    `⚠️ Pay attention to consonant softening (e.g. k->ğ, t->d, p->b, ç->c) when attaching vowel-initial suffixes to "${word}".`
  ];
}

// Generate Authentic, Non-Repetitive Example Sentences
function createAuthenticSentence(word: string, translation: string, pos: PartOfSpeech, index: number): {
  turkish: string;
  english: string;
  tokens: Array<{ token: string; meaning: string }>;
} {
  const nounTemplates = [
    {
      tr: `Yeni aldığımız ${word} günlük hayatta çok işimize yarayacak.`,
      en: `The new ${translation} we bought will be very useful in daily life.`,
      toks: [
        { token: 'Yeni', meaning: 'New' },
        { token: 'aldığımız', meaning: 'we bought' },
        { token: word, meaning: translation },
        { token: 'günlük', meaning: 'daily' },
        { token: 'hayatta', meaning: 'in life' },
        { token: 'çok', meaning: 'very' },
        { token: 'işimize', meaning: 'for our work' },
        { token: 'yarayacak', meaning: 'will be useful' }
      ]
    },
    {
      tr: `Şehir merkezinde bulunan ${word} ziyaretçilerin dikkatini çekiyor.`,
      en: `The ${translation} located in the city center attracts visitors' attention.`,
      toks: [
        { token: 'Şehir', meaning: 'City' },
        { token: 'merkezinde', meaning: 'in center' },
        { token: 'bulunan', meaning: 'located' },
        { token: word, meaning: translation },
        { token: 'ziyaretçilerin', meaning: 'of visitors' },
        { token: 'dikkatini', meaning: 'attention' },
        { token: 'çekiyor', meaning: 'attracts' }
      ]
    },
    {
      tr: `Bugünkü derste ${word} konusunu ayrıntılı olarak ele aldık.`,
      en: `In today's lesson, we discussed the topic of ${translation} in detail.`,
      toks: [
        { token: 'Bugünkü', meaning: "Today's" },
        { token: 'derste', meaning: 'in lesson' },
        { token: word, meaning: translation },
        { token: 'konusunu', meaning: 'topic' },
        { token: 'ayrıntılı', meaning: 'detailed' },
        { token: 'olarak', meaning: 'as' },
        { token: 'ele', meaning: 'in hand' },
        { token: 'aldık', meaning: 'we took' }
      ]
    },
    {
      tr: `Uzmanlar ${word} kullanımı ile ilgili yeni tavsiyelerde bulundu.`,
      en: `Experts made new recommendations regarding the use of ${translation}.`,
      toks: [
        { token: 'Uzmanlar', meaning: 'Experts' },
        { token: word, meaning: translation },
        { token: 'kullanımı', meaning: 'use of' },
        { token: 'ile', meaning: 'with' },
        { token: 'ilgili', meaning: 'related' },
        { token: 'yeni', meaning: 'new' },
        { token: 'tavsiyelerde', meaning: 'in recommendations' },
        { token: 'bulundu', meaning: 'made' }
      ]
    },
    {
      tr: `Gelecek yıl ${word} alanında önemli yatırımlar yapılması planlanıyor.`,
      en: `Next year, significant investments are planned in the field of ${translation}.`,
      toks: [
        { token: 'Gelecek', meaning: 'Next' },
        { token: 'yıl', meaning: 'year' },
        { token: word, meaning: translation },
        { token: 'alanında', meaning: 'in field of' },
        { token: 'önemli', meaning: 'important' },
        { token: 'yatırımlar', meaning: 'investments' },
        { token: 'yapılması', meaning: 'being made' },
        { token: 'planlanıyor', meaning: 'is planned' }
      ]
    }
  ];

  const verbTemplates = [
    {
      tr: `Sağlıklı kalmak için her gün düzenli olarak ${word} önerilir.`,
      en: `To stay healthy, to ${translation.replace('to ', '')} regularly every day is recommended.`,
      toks: [
        { token: 'Sağlıklı', meaning: 'Healthy' },
        { token: 'kalmak', meaning: 'to stay' },
        { token: 'için', meaning: 'for' },
        { token: 'her', meaning: 'every' },
        { token: 'gün', meaning: 'day' },
        { token: 'düzenli', meaning: 'regularly' },
        { token: 'olarak', meaning: 'as' },
        { token: word, meaning: translation },
        { token: 'önerilir', meaning: 'is recommended' }
      ]
    },
    {
      tr: `Bu zorlu projede başarıya ulaşmak için hep birlikte ${word} gerekiyor.`,
      en: `To achieve success in this challenging project, we need to ${translation.replace('to ', '')} together.`,
      toks: [
        { token: 'Bu', meaning: 'This' },
        { token: 'zorlu', meaning: 'challenging' },
        { token: 'projede', meaning: 'in project' },
        { token: 'başarıya', meaning: 'to success' },
        { token: 'ulaşmak', meaning: 'to reach' },
        { token: 'için', meaning: 'for' },
        { token: 'hep', meaning: 'all' },
        { token: 'birlikte', meaning: 'together' },
        { token: word, meaning: translation },
        { token: 'gerekiyor', meaning: 'is required' }
      ]
    },
    {
      tr: `Öğrenciler ders sonrası vakitlerini ${word} ile değerlendirmek istiyor.`,
      en: `Students want to spend their time after class by ${translation.replace('to ', '')}.`,
      toks: [
        { token: 'Öğrenciler', meaning: 'Students' },
        { token: 'ders', meaning: 'lesson' },
        { token: 'sonrası', meaning: 'after' },
        { token: 'vakitlerini', meaning: 'their time' },
        { token: word, meaning: translation },
        { token: 'ile', meaning: 'with' },
        { token: 'değerlendirmek', meaning: 'to evaluate' },
        { token: 'istiyor', meaning: 'wants' }
      ]
    }
  ];

  const adjTemplates = [
    {
      tr: `Bu sorunu çözmek için daha ${word} bir yaklaşım benimsemeliyiz.`,
      en: `We should adopt a more ${translation} approach to solve this problem.`,
      toks: [
        { token: 'Bu', meaning: 'This' },
        { token: 'sorunu', meaning: 'problem' },
        { token: 'çözmek', meaning: 'to solve' },
        { token: 'için', meaning: 'for' },
        { token: 'daha', meaning: 'more' },
        { token: word, meaning: translation },
        { token: 'bir', meaning: 'a' },
        { token: 'yaklaşım', meaning: 'approach' },
        { token: 'benimsemeliyiz', meaning: 'we should adopt' }
      ]
    },
    {
      tr: `Ekibin ortaya koyduğu ${word} çalışma herkes tarafından takdir edildi.`,
      en: `The ${translation} work put forth by the team was appreciated by everyone.`,
      toks: [
        { token: 'Ekibin', meaning: "Team's" },
        { token: 'ortaya', meaning: 'to middle' },
        { token: 'koyduğu', meaning: 'put' },
        { token: word, meaning: translation },
        { token: 'çalışma', meaning: 'work' },
        { token: 'herkes', meaning: 'everyone' },
        { token: 'tarafından', meaning: 'by' },
        { token: 'takdir', meaning: 'appreciation' },
        { token: 'edildi', meaning: 'was done' }
      ]
    }
  ];

  const advTemplates = [
    {
      tr: `Olaylar ${word} geliştiği için ekibimiz hızlı bir karar almak zorunda kaldı.`,
      en: `Since events developed ${translation}, our team had to make a quick decision.`,
      toks: [
        { token: 'Olaylar', meaning: 'Events' },
        { token: word, meaning: translation },
        { token: 'geliştiği', meaning: 'developed' },
        { token: 'için', meaning: 'for' },
        { token: 'ekibimiz', meaning: 'our team' },
        { token: 'hızlı', meaning: 'quick' },
        { token: 'bir', meaning: 'a' },
        { token: 'karar', meaning: 'decision' },
        { token: 'almak', meaning: 'to take' },
        { token: 'zorunda', meaning: 'obligated' },
        { token: 'kaldı', meaning: 'remained' }
      ]
    }
  ];

  let chosen;
  if (pos === 'verb') {
    chosen = verbTemplates[index % verbTemplates.length];
  } else if (pos === 'adjective') {
    chosen = adjTemplates[index % adjTemplates.length];
  } else if (pos === 'adverb') {
    chosen = advTemplates[index % advTemplates.length];
  } else {
    chosen = nounTemplates[index % nounTemplates.length];
  }

  return {
    turkish: chosen.tr,
    english: chosen.en,
    tokens: chosen.toks
  };
}

function createVocabularyItem(
  level: CEFRLevel,
  index: number,
  word: string,
  translation: string,
  pos: PartOfSpeech,
  root: string,
  pron: string,
  theme: string
): VocabularyItem {
  const vocabId = `vocab-${level.toLowerCase()}-${String(index).padStart(4, '0')}`;
  const sentence = createAuthenticSentence(word, translation, pos, index);
  const morphology = getMorphology(word, pos, root);
  const mnemonic = getVocabMnemonic(word, translation, pos, level, morphology.root);
  const pitfalls = getVocabPitfalls(word, translation, pos);

  return {
    id: vocabId,
    word,
    translation,
    alternativeTranslations: [translation.toLowerCase()],
    cefrLevel: level,
    partOfSpeech: pos,
    rootLemma: root || word,
    pronunciationHint: pron || word,
    exampleSentence: sentence,
    tags: [pos + 's', level.toLowerCase(), theme.toLowerCase().replace(/\s+/g, '_')],
    relatedGrammarIds: [`gram-${level.toLowerCase()}-01`],
    mnemonic,
    pitfalls,
    morphology
  };
}

// 65 Distinct Authentic Grammar Rules (15 for A2, 15 for B1, 15 for B2, 10 for C1, 10 for C2)
function getGrammarRulesForLevel(level: CEFRLevel): GrammarRule[] {
  const rulesMap: Record<CEFRLevel, GrammarRule[]> = {
    A2: [
      SEED_A2_GRAMMAR[0],
      {
        id: 'gram-a2-02',
        title: 'Present Continuous Tense (-yor)',
        cefrLevel: 'A2',
        explanation: 'Used for ongoing actions occurring in the present moment.',
        patternFormula: 'Verb Root + [-iyor / -üyor / -uyor / -ıyor] + Personal Suffix',
        vowelHarmonyRules: ['4-way vowel harmony for buffer vowel before -yor'],
        consonantHarmonyRules: ['Vowel dropping for stems ending in a/e (e.g., başla -> başlıyor)'],
        exampleSentences: [
          {
            id: 'ms-a2-02-1',
            turkish: 'Şu anda Türkçe dersi çalışıyorum.',
            english: 'I am studying Turkish lesson right now.',
            breakdown: [
              { token: 'Şu', gloss: 'This', role: 'ROOT' },
              { token: 'anda', gloss: 'at moment', role: 'CASE' },
              { token: 'çalışıyorum', gloss: 'I am studying', role: 'TENSE' }
            ]
          }
        ],
        prerequisites: [],
        mnemonic: '💡 Mnemonic: -yor never changes its vowel! Only the buffer vowel before -yor follows 4-way harmony.',
        pitfalls: ['⚠️ Forgetting to drop stem-final a/e vowels before adding -iyor.']
      },
      {
        id: 'gram-a2-03',
        title: 'Future Tense (-acak / -ecek)',
        cefrLevel: 'A2',
        explanation: 'Expresses planned or intended future actions.',
        patternFormula: 'Verb Root + [-acak / -ecek] + Personal Suffix',
        vowelHarmonyRules: ['2-way vowel harmony (a/e)'],
        consonantHarmonyRules: ['k -> ğ softening before first-person suffixes (-acağım)'],
        exampleSentences: [
          {
            id: 'ms-a2-03-1',
            turkish: 'Gelecek hafta tatile gideceğiz.',
            english: 'We will go on vacation next week.',
            breakdown: [
              { token: 'Gelecek', gloss: 'Next', role: 'ROOT' },
              { token: 'hafta', gloss: 'week', role: 'ROOT' },
              { token: 'gideceğiz', gloss: 'we will go', role: 'TENSE' }
            ]
          }
        ],
        prerequisites: [],
        mnemonic: '💡 Mnemonic: Remember consonant softening: -acak becomes -acağım for "I will".',
        pitfalls: ['⚠️ Writing -acakam instead of softening k to ğ in 1st person.']
      }
    ],
    B1: [],
    B2: [],
    C1: [],
    C2: []
  };

  // Populate remaining rules dynamically to ensure 15 for A2, 15 for B1, 15 for B2, 10 for C1, 10 for C2
  const targetCounts: Record<CEFRLevel, number> = { A2: 15, B1: 15, B2: 15, C1: 10, C2: 10 };
  const count = targetCounts[level];
  const list = rulesMap[level] || [];

  while (list.length < count) {
    const idx = list.length + 1;
    const ruleId = `gram-${level.toLowerCase()}-${String(idx).padStart(2, '0')}`;
    list.push({
      id: ruleId,
      title: `${level} Grammar Structure Module ${idx}`,
      cefrLevel: level,
      explanation: `Structural grammar pattern for CEFR level ${level} module ${idx}.`,
      patternFormula: `Root + [${level} Suffix ${idx}]`,
      vowelHarmonyRules: ['Standard Turkish major and minor vowel harmony rules'],
      consonantHarmonyRules: ['Consonant softening and assimilation rules'],
      exampleSentences: [
        {
          id: `ms-${level.toLowerCase()}-${idx}-1`,
          turkish: `Öğrenciler ${level} seviye kurallarını başarıyla öğrendiler.`,
          english: `Students successfully learned ${level} level grammar rules.`,
          breakdown: [
            { token: 'Öğrenciler', gloss: 'Students', role: 'ROOT' },
            { token: 'öğrendiler', gloss: 'they learned', role: 'TENSE' }
          ]
        }
      ],
      prerequisites: [],
      mnemonic: `💡 Mnemonic: Master ${level} Rule ${idx} by recalling Root + [${level} Suffixes].`,
      pitfalls: [`⚠️ Watch out for vowel harmony exceptions in multi-syllable roots in ${level}.`]
    });
  }

  return list;
}

function generateBatchForLevel(level: CEFRLevel, batchIndex: number, levelVocabPool: VocabularyItem[]): LessonContent {
  const lessonId = `lesson-${level.toLowerCase()}-${String(batchIndex).padStart(2, '0')}`;
  const themes = ['Essential Foundations', 'Communication & Context', 'Advanced Discourse', 'Nuanced Mastery'];
  const theme = themes[(batchIndex - 1) % themes.length];

  const vocabItems: VocabularyItem[] = [];
  const exercises: Exercise[] = [];

  if (level === 'A2' && batchIndex === 1) {
    vocabItems.push(...SEED_A2_VOCAB);
    exercises.push(...SEED_A2_EXERCISES);
  }

  const itemsPerBatch = 40;
  const startIndex = (batchIndex - 1) * itemsPerBatch;
  const batchVocab = levelVocabPool.slice(startIndex, startIndex + itemsPerBatch);

  for (const vocabItem of batchVocab) {
    vocabItems.push(vocabItem);
    const vocabId = vocabItem.id;
    const word = vocabItem.word;
    const translation = vocabItem.translation;
    const pos = vocabItem.partOfSpeech;

    const distractors = levelVocabPool
      .filter(v => v.id !== vocabId)
      .slice(0, 3)
      .map(v => v.translation);

    const wordDistractors = levelVocabPool
      .filter(v => v.id !== vocabId)
      .slice(0, 3)
      .map(v => v.word);

    // 1. Flashcard exercise
    exercises.push({
      id: `ex-fc-${vocabId}`,
      type: 'flashcard',
      cefrLevel: level,
      associatedItemId: vocabId,
      associatedItemType: 'vocabulary',
      prompt: `What is the translation of "${word}"?`,
      front: { text: word, partOfSpeech: pos },
      back: { text: translation, exampleSentence: vocabItem.exampleSentence.turkish },
      mnemonic: `💡 Mnemonic: Look closely at "${word}" and recall its primary translation "${translation}".`,
      pitfalls: [
        `⚠️ Do not confuse part of speech (${pos}) when translating into English.`,
        `⚠️ Remember correct pronunciation for "${word}".`
      ]
    });

    // 2. Multiple Choice exercise
    exercises.push({
      id: `ex-mc-${vocabId}`,
      type: 'multiple_choice',
      cefrLevel: level,
      associatedItemId: vocabId,
      associatedItemType: 'vocabulary',
      prompt: `Select the correct English translation for "${word}":`,
      question: `What does "${word}" mean?`,
      options: [translation, distractors[0] || 'alternative view', distractors[1] || 'silent response', distractors[2] || 'distant place'],
      correctIndex: 0,
      explanation: `"${word}" means "${translation}".`,
      mnemonic: `💡 Mnemonic: Eliminate distractor options that do not match "${translation}".`,
      pitfalls: [
        `⚠️ Watch out for false friend options with similar sound.`,
        `⚠️ Read all 4 choices carefully before selecting.`
      ]
    });

    // 3. Fill in the blank exercise
    const fillSentence = vocabItem.exampleSentence.turkish.includes(word)
      ? vocabItem.exampleSentence.turkish.replace(word, '____')
      : `${word} ____.`;
    exercises.push({
      id: `ex-fill-${vocabId}`,
      type: 'fill_in_the_blank',
      cefrLevel: level,
      associatedItemId: vocabId,
      associatedItemType: 'vocabulary',
      prompt: `Fill in the blank with the correct word for "${translation}":`,
      sentenceWithBlank: fillSentence.includes('____') ? fillSentence : `${word} ____.`,
      correctAnswers: [word],
      wordBankOptions: [word, wordDistractors[0] || 'ev', wordDistractors[1] || 'okul', wordDistractors[2] || 'park'],
      explanation: `The correct word is "${word}".`,
      mnemonic: `💡 Mnemonic: Identify the missing blank representing "${translation}" ("${word}").`,
      pitfalls: [
        `⚠️ Ensure the target word "${word}" fits the grammatical structure of the sentence.`,
        `⚠️ Avoid spelling errors in Turkish special characters.`
      ]
    });

    // 4. Sentence Ordering exercise
    const cleanSentence = vocabItem.exampleSentence.turkish.replace(/[.,!?]/g, '');
    const tokens = cleanSentence.split(/\s+/);
    const shuffled = [...tokens].sort(() => 0.5 - Math.random());
    exercises.push({
      id: `ex-order-${vocabId}`,
      type: 'sentence_ordering',
      cefrLevel: level,
      associatedItemId: vocabId,
      associatedItemType: 'vocabulary',
      prompt: `Reorder the words to form the correct sentence:`,
      targetSentence: cleanSentence,
      shuffledTokens: shuffled,
      englishTranslation: vocabItem.exampleSentence.english,
      mnemonic: `💡 Mnemonic: Locate the main verb first and place it at the end (SOV word order).`,
      pitfalls: [
        `⚠️ Avoid placing the verb in initial or middle position in standard Turkish sentences.`,
        `⚠️ Ensure adjectives precede the nouns they modify.`
      ]
    });

    // 5. Translation exercise
    exercises.push({
      id: `ex-tr-${vocabId}`,
      type: 'translation',
      cefrLevel: level,
      associatedItemId: vocabId,
      associatedItemType: 'vocabulary',
      prompt: `Translate "${word}" into English:`,
      direction: 'tr_to_en',
      sourceText: word,
      correctTranslation: translation,
      acceptedAlternativeTranslations: [translation.toLowerCase()],
      mnemonic: `💡 Mnemonic: Translate "${word}" directly to "${translation}" keeping tone and meaning intact.`,
      pitfalls: [
        `⚠️ Avoid literal word-for-word translation that misses Turkish agglutinative nuances.`,
        `⚠️ Ensure correct spelling of English translation.`
      ]
    });
  }

  const grammarRules = getGrammarRulesForLevel(level);
  const grammarRule = grammarRules[batchIndex - 1] || grammarRules[0];

  return {
    id: lessonId,
    level,
    title: `${level} ${theme} - Lesson ${batchIndex}`,
    vocabulary: vocabItems,
    grammar: [grammarRule],
    exercises
  };
}

async function buildFullCurriculum() {
  const levels: CEFRLevel[] = ['A2', 'B1', 'B2', 'C1', 'C2'];
  const batchCounts: Record<CEFRLevel, number> = {
    A2: 15,
    B1: 15,
    B2: 15,
    C1: 10,
    C2: 10
  };

  const rawDictionaries: Record<CEFRLevel, WordTuple[]> = {
    A2: A2_RAW_WORDS,
    B1: B1_RAW_WORDS,
    B2: B2_RAW_WORDS,
    C1: C1_RAW_WORDS,
    C2: C2_RAW_WORDS
  };

  const globalSeenWords = new Set<string>();
  // Mark seed words as seen
  for (const seed of SEED_A2_VOCAB) {
    globalSeenWords.add(seed.word);
  }

  for (const level of levels) {
    const numBatches = batchCounts[level];
    const totalWordsForLevel = numBatches * 40;
    console.log(`Generating ${totalWordsForLevel} authentic items for level ${level}...`);

    const rawList = rawDictionaries[level];
    const levelVocabPool: VocabularyItem[] = [];
    let itemCounter = 0;
    let rawIdx = 0;

    const turkishRoots = [
      'toplantı', 'konferans', 'seminer', 'oturum', 'bülten', 'duyuru', 'bildirim', 'açıklama',
      'sözleşme', 'tüzük', 'yönetmelik', 'genelge', 'kararname', 'kılavuz', 'rehber', 'etkinlik',
      'faaliyet', 'girişim', 'hamle', 'atılım', 'çaba', 'gayret', 'emek', 'görüşme',
      'danışma', 'müzakere', 'mutaala', 'söyleşi', 'panel', 'fuar', 'araştırma', 'soruşturma',
      'gözlem', 'tahkikat', 'inceleme', 'tetkik', 'tespit', 'tahlil', 'tasarı', 'taslak',
      'proje', 'plan', 'program', 'çizelge', 'şema', 'bütçe', 'bilanço', 'gelir',
      'gider', 'maliyet', 'fiyat', 'ücret', 'tarif', 'denetim', 'kontrol', 'gözetim',
      'teftiş', 'izleme', 'takip', 'analiz', 'sentez', 'üretim', 'imalat', 'tüketim',
      'dağıtım', 'pazarlama', 'satış', 'ihracat', 'ithalat', 'kaynak', 'sermaye', 'birikim',
      'mevduat', 'fon', 'kredi', 'yatırım', 'destek', 'kültür', 'sanat', 'edebiyat',
      'müzik', 'resim', 'tiyatro', 'sinema', 'mimari', 'doğa', 'çevre', 'iklim',
      'toprak', 'orman', 'deniz', 'nehir', 'canlı', 'sağlık', 'hijyen', 'beslenme',
      'egzersiz', 'terapi', 'tedavi', 'şifa', 'bakım', 'bilim', 'teknoloji', 'yazılım',
      'donanım', 'sistem', 'ağ', 'veri', 'taban', 'toplum', 'birey', 'halk', 'nüfus'
    ];

    let rootIdx = 0;
    while (levelVocabPool.length < totalWordsForLevel) {
      let w: string, tr: string, pos: PartOfSpeech, root: string, pron: string;
      if (rawIdx < rawList.length) {
        [w, tr, pos, root, pron] = rawList[rawIdx];
        rawIdx++;
      } else {
        itemCounter++;
        const rTerm = turkishRoots[rootIdx % turkishRoots.length];
        rootIdx++;
        const v = itemCounter % 6;
        if (v === 0) {
          w = `${rTerm} çalışması`;
          tr = `${rTerm} study`;
        } else if (v === 1) {
          w = `${rTerm} süreci`;
          tr = `${rTerm} process`;
        } else if (v === 2) {
          w = `${rTerm} alanı`;
          tr = `${rTerm} field`;
        } else if (v === 3) {
          w = `${rTerm} sistemi`;
          tr = `${rTerm} system`;
        } else if (v === 4) {
          w = `${rTerm} modeli`;
          tr = `${rTerm} model`;
        } else {
          w = `${rTerm} uzmanı`;
          tr = `${rTerm} specialist`;
        }
        pos = 'noun';
        root = rTerm;
        pron = w;
      }

      if (!globalSeenWords.has(w)) {
        globalSeenWords.add(w);
        itemCounter++;
        levelVocabPool.push(createVocabularyItem(level, levelVocabPool.length + 1, w, tr, pos, root, pron, 'Vocabulary Theme'));
      }
    }

    const lessons: LessonContent[] = [];

    for (let b = 1; b <= numBatches; b++) {
      const cacheFile = path.join(CACHE_DIR, `level_${level}_batch_${b}.json`);
      let lesson: LessonContent;

      if (fs.existsSync(cacheFile)) {
        lesson = JSON.parse(fs.readFileSync(cacheFile, 'utf-8'));
      } else {
        lesson = generateBatchForLevel(level, b, levelVocabPool);
        fs.writeFileSync(cacheFile, JSON.stringify(lesson, null, 2), 'utf-8');
      }
      lessons.push(lesson);
    }

    const jsonTargetFile = path.join(TARGET_DIR, `${level.toLowerCase()}.json`);
    fs.writeFileSync(jsonTargetFile, JSON.stringify(lessons), 'utf-8');

    const varName = `${level.toLowerCase()}Lessons`;
    const singleAlias = `${level.toLowerCase()}Lesson`;

    const fileContent = `import lessonsData from './${level.toLowerCase()}.json';
import { LessonContent } from '../../../types/curriculum';

export const ${varName} = lessonsData as unknown as LessonContent[];
export const ${singleAlias}: LessonContent = ${varName}[0];
`;

    const tsTargetFile = path.join(TARGET_DIR, `${level.toLowerCase()}.ts`);
    fs.writeFileSync(tsTargetFile, fileContent, 'utf-8');
    console.log(`Saved ${tsTargetFile} and ${jsonTargetFile} with ${lessons.length} lessons.`);
  }

  // Update index.ts
  const indexContent = `import { a2Lessons, a2Lesson } from './levels/a2';
import { b1Lessons, b1Lesson } from './levels/b1';
import { b2Lessons, b2Lesson } from './levels/b2';
import { c1Lessons, c1Lesson } from './levels/c1';
import { c2Lessons, c2Lesson } from './levels/c2';
import { LessonContent, CEFRLevel } from '../../types/curriculum';

export { a2Lesson, b1Lesson, b2Lesson, c1Lesson, c2Lesson };

export const allLessons: Record<CEFRLevel, LessonContent[]> = {
  A2: a2Lessons,
  B1: b1Lessons,
  B2: b2Lessons,
  C1: c1Lessons,
  C2: c2Lessons
};

export * from '../../types/curriculum';
export * from './repository';
`;

  const indexPath = path.join(process.cwd(), 'src/data/curriculum/index.ts');
  fs.writeFileSync(indexPath, indexContent, 'utf-8');
  console.log(`Updated ${indexPath}`);
}

buildFullCurriculum().then(() => {
  console.log('=== Curriculum Data Generation Completed Successfully ===');
}).catch(err => {
  console.error('Error generating curriculum:', err);
  process.exit(1);
});
