import { AgglutinationExercise, CEFRLevel } from '../../types/curriculum';

export const AGGLUTINATION_EXERCISES: AgglutinationExercise[] = [
  {
    id: 'agglut-a2-gelmedim',
    type: 'agglutination',
    cefrLevel: 'A2',
    associatedItemId: 'gram-a2-past-di',
    associatedItemType: 'grammar',
    prompt: "Construisez le verbe agglutiné : 'Je ne suis pas venu(e)'",
    hint: "Ordre : Racine (gel) ➔ Négation (-me) ➔ Temps Passé (-di) ➔ Personne Je (-m)",
    targetTurkish: 'gelmedim',
    targetFrench: 'Je ne suis pas venu(e)',
    explanationFr: "En turc, le verbe négatif au passé réunit la racine 'gel' (venir), la négation '-me', l'indice de passé fini '-di' et le pronom de 1ère personne '-m'.",
    mnemonic: "💡 Mnemonic : Ordre canonique verbe : Racine (gel) -> Négation (-me) -> Passé (-di) -> Personne (-m).",
    pitfalls: [
      "⚠️ Ne pas placer le suffixe de personne avant le temps.",
      "⚠️ La négation (-me/-ma) se place toujours juste après la racine."
    ],
    availableMorphemes: [
      {
        id: 'gel-root',
        text: 'gel',
        cleanText: 'gel',
        category: 'root',
        labelFr: 'Racine (Venir)',
        frenchPartial: 'Venir',
      },
      {
        id: 'gel-neg',
        text: '-me',
        cleanText: 'me',
        category: 'negation',
        labelFr: 'Négation (Ne... pas)',
        frenchPartial: 'Ne pas venir',
      },
      {
        id: 'gel-tense',
        text: '-di',
        cleanText: 'di',
        category: 'tense_aspect',
        labelFr: 'Passé Déterminé (-di)',
        frenchPartial: "N'est pas venu",
      },
      {
        id: 'gel-person',
        text: '-m',
        cleanText: 'm',
        category: 'person_agreement',
        labelFr: 'Personne (Je / 1ère sg)',
        frenchPartial: 'Je ne suis pas venu(e)',
      },
      {
        id: 'dist-yor',
        text: '-iyor',
        cleanText: 'iyor',
        category: 'tense_aspect',
        labelFr: 'Présent continu',
      },
      {
        id: 'dist-sin',
        text: '-sin',
        cleanText: 'sin',
        category: 'person_agreement',
        labelFr: 'Personne (Tu / 2ème sg)',
      },
    ],
    correctSequenceIds: ['gel-root', 'gel-neg', 'gel-tense', 'gel-person'],
    partialTranslations: {
      'gel': 'Venir',
      'gelme': 'Ne pas venir',
      'gelmedi': "N'est pas venu(e)",
      'gelmedim': 'Je ne suis pas venu(e)',
    },
  },
  {
    id: 'agglut-a2-evlerimizde',
    type: 'agglutination',
    cefrLevel: 'A2',
    associatedItemId: 'vocab-a2-0001',
    associatedItemType: 'grammar',
    prompt: "Construisez le nom décliné : 'Dans nos maisons'",
    hint: "Ordre : Racine (ev) ➔ Pluriel (-ler) ➔ Possessif nos (-imiz) ➔ Locatif dans (-de)",
    targetTurkish: 'evlerimizde',
    targetFrench: 'Dans nos maisons',
    explanationFr: "La racine nominale 'ev' prend le suffixe de pluriel '-ler', puis la marque possessive 'nos' (-imiz), puis le cas locatif '-de' (dans).",
    mnemonic: "💡 Mnemonic : Empilement nominal : Racine -> Pluriel (-ler) -> Possessif (-imiz) -> Cas (-de).",
    pitfalls: [
      "⚠️ Le suffixe de pluriel (-ler/-lar) doit précéder le possessif.",
      "⚠️ Le cas locatif (-de/-da) se place en toute fin d'agglutination."
    ],
    availableMorphemes: [
      {
        id: 'ev-root',
        text: 'ev',
        cleanText: 'ev',
        category: 'root',
        labelFr: 'Racine (Maison)',
        frenchPartial: 'Maison',
      },
      {
        id: 'ev-plural',
        text: '-ler',
        cleanText: 'ler',
        category: 'case_ending',
        labelFr: 'Pluriel (-ler)',
        frenchPartial: 'Maisons',
      },
      {
        id: 'ev-poss',
        text: '-imiz',
        cleanText: 'imiz',
        category: 'person_agreement',
        labelFr: 'Possessif (Nos)',
        frenchPartial: 'Nos maisons',
      },
      {
        id: 'ev-case',
        text: '-de',
        cleanText: 'de',
        category: 'case_ending',
        labelFr: 'Locatif (Dans / À)',
        frenchPartial: 'Dans nos maisons',
      },
      {
        id: 'dist-den',
        text: '-den',
        cleanText: 'den',
        category: 'case_ending',
        labelFr: 'Ablatif (De / Depuis)',
      },
    ],
    correctSequenceIds: ['ev-root', 'ev-plural', 'ev-poss', 'ev-case'],
    partialTranslations: {
      'ev': 'Maison',
      'evler': 'Maisons',
      'evlerimiz': 'Nos maisons',
      'evlerimizde': 'Dans nos maisons',
    },
  },
  {
    id: 'agglut-b1-yazdiriliyor',
    type: 'agglutination',
    cefrLevel: 'B1',
    associatedItemId: 'gram-b1-01',
    associatedItemType: 'grammar',
    prompt: "Construisez la forme complexe : 'C'est en train d'être imprimé'",
    hint: "Ordre : Racine (yaz) ➔ Causatif (-dır) ➔ Passif (-ıl) ➔ Présent (-ıyor)",
    targetTurkish: 'yazdırılıyor',
    targetFrench: "C'est en train d'être imprimé",
    explanationFr: "Accumulation de voix : 'yaz' (écrire) + '-dır' (causatif: faire écrire/imprimer) + '-ıl' (passif: être imprimé) + '-ıyor' (présent continu).",
    mnemonic: "💡 Mnemonic : Ordre des voix : Racine -> Causatif (-dır) -> Passif (-ıl) -> Temps (-ıyor).",
    pitfalls: [
      "⚠️ Le causatif précède toujours le passif en agglutination complexe.",
      "⚠️ Prêter attention aux voyelles d'harmonie entre suffixes de voix."
    ],
    availableMorphemes: [
      {
        id: 'yaz-root',
        text: 'yaz',
        cleanText: 'yaz',
        category: 'root',
        labelFr: 'Racine (Écrire)',
        frenchPartial: 'Écrire',
      },
      {
        id: 'yaz-caus',
        text: '-dır',
        cleanText: 'dır',
        category: 'passive_causative',
        labelFr: 'Causatif (Faire faire)',
        frenchPartial: 'Faire écrire / Imprimer',
      },
      {
        id: 'yaz-pass',
        text: '-ıl',
        cleanText: 'ıl',
        category: 'passive_causative',
        labelFr: 'Passif (Être fait)',
        frenchPartial: "Être imprimé",
      },
      {
        id: 'yaz-tense',
        text: '-ıyor',
        cleanText: 'ıyor',
        category: 'tense_aspect',
        labelFr: 'Présent continu (-ıyor)',
        frenchPartial: "C'est en train d'être imprimé",
      },
      {
        id: 'dist-ma',
        text: '-ma',
        cleanText: 'ma',
        category: 'negation',
        labelFr: 'Négation',
      },
    ],
    correctSequenceIds: ['yaz-root', 'yaz-caus', 'yaz-pass', 'yaz-tense'],
    partialTranslations: {
      'yaz': 'Écrire',
      'yazdır': 'Faire écrire (Imprimer)',
      'yazdırıl': 'Être imprimé',
      'yazdırılıyor': "C'est en train d'être imprimé",
    },
  },
  {
    id: 'agglut-b1-gitmeyecek-mi',
    type: 'agglutination',
    cefrLevel: 'B1',
    associatedItemId: 'vocab-b1-0001',
    associatedItemType: 'grammar',
    prompt: "Construisez la question négative au futur : 'Est-ce qu'il/elle n'ira pas ?'",
    hint: "Ordre : Racine (git) ➔ Négation (-me) ➔ Futur (-yecek) ➔ Particule Question (mi)",
    targetTurkish: 'gitmeyecek mi',
    targetFrench: "Est-ce qu'il/elle n'ira pas ?",
    explanationFr: "La racine verbal 'git' s'agglutine avec '-me' (négation) + '-yecek' (futur avec consonne de liaison 'y') puis la particule interrogative détachée 'mi'.",
    mnemonic: "💡 Mnemonic : Racine -> Négation -> Futur -> Particule interrogative mi (séparée).",
    pitfalls: [
      "⚠️ La particule interrogative 'mi' s'écrit de manière séparée.",
      "⚠️ Insérer la consonne de tampon 'y' avant le futur -ecek après la négation -me."
    ],
    availableMorphemes: [
      {
        id: 'git-root',
        text: 'git',
        cleanText: 'git',
        category: 'root',
        labelFr: 'Racine (Aller)',
        frenchPartial: 'Aller',
      },
      {
        id: 'git-neg',
        text: '-me',
        cleanText: 'me',
        category: 'negation',
        labelFr: 'Négation (-me)',
        frenchPartial: 'Ne pas aller',
      },
      {
        id: 'git-tense',
        text: '-yecek',
        cleanText: 'yecek',
        category: 'tense_aspect',
        labelFr: 'Futur (-yecek)',
        frenchPartial: "N'ira pas",
      },
      {
        id: 'git-modal',
        text: 'mi',
        cleanText: 'mi',
        category: 'modal_particle',
        labelFr: 'Particule Interrogative (mi)',
        frenchPartial: "Est-ce qu'il/elle n'ira pas ?",
      },
      {
        id: 'dist-di',
        text: '-di',
        cleanText: 'di',
        category: 'tense_aspect',
        labelFr: 'Passé (-di)',
      },
    ],
    correctSequenceIds: ['git-root', 'git-neg', 'git-tense', 'git-modal'],
    partialTranslations: {
      'git': 'Aller',
      'gitme': 'Ne pas aller',
      'gitmeyecek': "N'ira pas",
      'gitmeyecek mi': "Est-ce qu'il/elle n'ira pas ?",
    },
  },
  {
    id: 'agglut-b2-gormemisler',
    type: 'agglutination',
    cefrLevel: 'B2',
    associatedItemId: 'gram-b2-01',
    associatedItemType: 'grammar',
    prompt: "Construisez la forme verbale : 'Il paraît qu'ils n'ont pas vu'",
    hint: "Ordre : Racine (gör) ➔ Négation (-me) ➔ Passé Apparent (-miş) ➔ Accord Ils (-ler)",
    targetTurkish: 'görmemişler',
    targetFrench: "Il paraît qu'ils n'ont pas vu",
    explanationFr: "Le suffixe '-miş' indique le passé d'inférence ou de ouï-dire (constat indirect).",
    mnemonic: "💡 Mnemonic : Suffixe -miş indique le passé rapporté / non-observé.",
    pitfalls: [
      "⚠️ Ne pas confondre -miş (passé indirect) avec -di (passé direct).",
      "⚠️ Respecter l'harmonie vocalique antérieure pour 'gör'."
    ],
    availableMorphemes: [
      {
        id: 'gor-root',
        text: 'gör',
        cleanText: 'gör',
        category: 'root',
        labelFr: 'Racine (Voir)',
        frenchPartial: 'Voir',
      },
      {
        id: 'gor-neg',
        text: '-me',
        cleanText: 'me',
        category: 'negation',
        labelFr: 'Négation (-me)',
        frenchPartial: 'Ne pas voir',
      },
      {
        id: 'gor-tense',
        text: '-miş',
        cleanText: 'miş',
        category: 'tense_aspect',
        labelFr: 'Passé Indirect / Apparent (-miş)',
        frenchPartial: "Il paraît qu'il n'a pas vu",
      },
      {
        id: 'gor-person',
        text: '-ler',
        cleanText: 'ler',
        category: 'person_agreement',
        labelFr: 'Personne (Ils/Elles / 3ème pl)',
        frenchPartial: "Il paraît qu'ils n'ont pas vu",
      },
      {
        id: 'dist-dur',
        text: '-dür',
        cleanText: 'dür',
        category: 'passive_causative',
        labelFr: 'Causatif (Faire voir)',
      },
    ],
    correctSequenceIds: ['gor-root', 'gor-neg', 'gor-tense', 'gor-person'],
    partialTranslations: {
      'gör': 'Voir',
      'görme': 'Ne pas voir',
      'görmemiş': "Il paraît qu'il/elle n'a pas vu",
      'görmemişler': "Il paraît qu'ils n'ont pas vu",
    },
  },
  {
    id: 'agglut-c1-okuldan-da',
    type: 'agglutination',
    cefrLevel: 'C1',
    associatedItemId: 'gram-c1-01',
    associatedItemType: 'grammar',
    prompt: "Construisez la tournure : 'Aussi depuis l'école'",
    hint: "Ordre : Racine (okul) ➔ Ablatif depuis (-dan) ➔ Particule d'insistance aussi (da)",
    targetTurkish: 'okuldan da',
    targetFrench: "Aussi depuis l'école",
    explanationFr: "'okul' + '-dan' (déplacement depuis la source) + 'da' (particule modale d'addition/insistance séparée).",
    mnemonic: "💡 Mnemonic : Particule modale 'da/de' séparée après le cas ablatif '-dan'.",
    pitfalls: [
      "⚠️ Écrire 'da' de manière séparée comme particule modale d'insistance.",
      "⚠️ L'ablatif (-dan) précède la particule d'addition."
    ],
    availableMorphemes: [
      {
        id: 'okul-root',
        text: 'okul',
        cleanText: 'okul',
        category: 'root',
        labelFr: 'Racine (École)',
        frenchPartial: 'École',
      },
      {
        id: 'okul-case',
        text: '-dan',
        cleanText: 'dan',
        category: 'case_ending',
        labelFr: 'Ablatif (De / Depuis)',
        frenchPartial: "Depuis l'école",
      },
      {
        id: 'okul-modal',
        text: 'da',
        cleanText: 'da',
        category: 'modal_particle',
        labelFr: "Particule d'addition (Aussi / Également)",
        frenchPartial: "Aussi depuis l'école",
      },
      {
        id: 'dist-de',
        text: '-de',
        cleanText: 'de',
        category: 'case_ending',
        labelFr: 'Locatif (À)',
      },
    ],
    correctSequenceIds: ['okul-root', 'okul-case', 'okul-modal'],
    partialTranslations: {
      'okul': 'École',
      'okuldan': "Depuis l'école",
      'okuldan da': "Aussi depuis l'école",
    },
  },
  {
    id: 'agglut-c2-kitaplarimizdan',
    type: 'agglutination',
    cefrLevel: 'C2',
    associatedItemId: 'gram-c2-01',
    associatedItemType: 'grammar',
    prompt: "Construisez la forme déclinée complexe : 'De nos livres'",
    hint: "Ordre : Racine (kitap) ➔ Pluriel (-lar) ➔ Possessif nos (-ımız) ➔ Ablatif de (-dan)",
    targetTurkish: 'kitaplarımızdan',
    targetFrench: 'De nos livres',
    explanationFr: "Empilement morphologique nominal complet : Racine + Pluriel + Possessif + Cas de provenance.",
    mnemonic: "💡 Mnemonic : Racine (kitap) -> Pluriel (-lar) -> Possessif (-ımız) -> Ablatif (-dan).",
    pitfalls: [
      "⚠️ Conserver l'ordre exact : Pluriel avant possessif, possessif avant cas.",
      "⚠️ 'p' dans 'kitap' ne s'adoucit pas devant '-lar'."
    ],
    availableMorphemes: [
      {
        id: 'kitap-root',
        text: 'kitap',
        cleanText: 'kitap',
        category: 'root',
        labelFr: 'Racine (Livre)',
        frenchPartial: 'Livre',
      },
      {
        id: 'kitap-pl',
        text: '-lar',
        cleanText: 'lar',
        category: 'case_ending',
        labelFr: 'Pluriel (-lar)',
        frenchPartial: 'Livres',
      },
      {
        id: 'kitap-poss',
        text: '-ımız',
        cleanText: 'ımız',
        category: 'person_agreement',
        labelFr: 'Possessif (Nos)',
        frenchPartial: 'Nos livres',
      },
      {
        id: 'kitap-case',
        text: '-dan',
        cleanText: 'dan',
        category: 'case_ending',
        labelFr: 'Ablatif (De / Depuis)',
        frenchPartial: 'De nos livres',
      },
      {
        id: 'dist-ma',
        text: '-ma',
        cleanText: 'ma',
        category: 'negation',
        labelFr: 'Négation',
      },
    ],
    correctSequenceIds: ['kitap-root', 'kitap-pl', 'kitap-poss', 'kitap-case'],
    partialTranslations: {
      'kitap': 'Livre',
      'kitaplar': 'Livres',
      'kitaplarımız': 'Nos livres',
      'kitaplarımızdan': 'De nos livres',
    },
  },
];

export function getAllAgglutinationExercises(): AgglutinationExercise[] {
  return [...AGGLUTINATION_EXERCISES];
}

export function getAgglutinationExerciseById(id: string): AgglutinationExercise | undefined {
  return AGGLUTINATION_EXERCISES.find(e => e.id === id);
}

export function getAgglutinationExercisesByLevel(level: CEFRLevel): AgglutinationExercise[] {
  return AGGLUTINATION_EXERCISES.filter(e => e.cefrLevel === level);
}

export const MORPHEME_CATEGORY_PRECEDENCE: Record<string, number> = {
  root: 0,
  negation: 1,
  passive_causative: 2,
  tense_aspect: 3,
  person_agreement: 4,
  case_ending: 5,
  modal_particle: 6,
};

export function validateMorphemeCategoryOrder(categories: string[]): boolean {
  if (!categories || categories.length <= 1) return true;
  for (let i = 0; i < categories.length - 1; i++) {
    const currentWeight = MORPHEME_CATEGORY_PRECEDENCE[categories[i]] ?? 99;
    const nextWeight = MORPHEME_CATEGORY_PRECEDENCE[categories[i + 1]] ?? 99;
    if (currentWeight > nextWeight) {
      return false; // Violates natural Turkish agglutination order hierarchy
    }
  }
  return true;
}

export interface AgglutinationValidationResult {
  isValidOrder: boolean;
  isCorrect: boolean;
  constructedText: string;
  feedbackFr?: string;
}

export function validateAgglutinationOrder(
  selectedIds: string[],
  exercise: AgglutinationExercise
): AgglutinationValidationResult {
  if (!selectedIds || selectedIds.length === 0) {
    return {
      isValidOrder: false,
      isCorrect: false,
      constructedText: '',
      feedbackFr: 'Aucun morphème n\'a été sélectionné.'
    };
  }

  const selectedChips = selectedIds
    .map(id => exercise.availableMorphemes.find(m => m.id === id))
    .filter(Boolean);

  if (selectedChips.length !== selectedIds.length) {
    return {
      isValidOrder: false,
      isCorrect: false,
      constructedText: '',
      feedbackFr: 'Un ou plusieurs identifiants de morphèmes sont invalides.'
    };
  }

  // Check category hierarchy validity
  const categories = selectedChips.map(c => c!.category);
  const isValidOrder = validateMorphemeCategoryOrder(categories);

  // Construct accumulated text
  const constructedText = selectedChips
    .map(c => c!.text.replace(/^-/, ''))
    .join('')
    .trim();

  // Check exact sequence match with correctSequenceIds
  const isSequenceMatching =
    selectedIds.length === exercise.correctSequenceIds.length &&
    selectedIds.every((id, index) => id === exercise.correctSequenceIds[index]);

  const isCorrect = isValidOrder && isSequenceMatching;

  let feedbackFr = exercise.explanationFr;
  if (!isValidOrder) {
    feedbackFr = 'Ordre morphologique incorrect. En turc, la racine précède les suffixes de négation, de temps, de personne et de cas.';
  } else if (!isCorrect) {
    feedbackFr = 'La combinaison de morphèmes construite ne correspond pas à la cible attendue.';
  }

  return {
    isValidOrder,
    isCorrect,
    constructedText,
    feedbackFr
  };
}

