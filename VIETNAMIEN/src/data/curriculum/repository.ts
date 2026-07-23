import type { CEFRLevel, CurriculumLesson, VocabularyItem, GrammarRule, Exercise, ToneInfo, SocialPronoun, ClassifierItem, ImmersionText, ScenarioPreset } from '../../types';
import a1Data from './levels/a1.json';
import a2Data from './levels/a2.json';
import b1Data from './levels/b1.json';
import b2Data from './levels/b2.json';
import c1Data from './levels/c1.json';
import c2Data from './levels/c2.json';

import { VOCABULARY_DATABASE_5000 } from './vocabDatabase';
import expandedVocabData from './expanded_vocab.json';

const combinedVocabMap = new Map<string, VocabularyItem>();
(expandedVocabData as VocabularyItem[]).forEach(item => combinedVocabMap.set(item.id, item));
VOCABULARY_DATABASE_5000.forEach(item => combinedVocabMap.set(item.id, item));

export const EXPANDED_VOCABULARY_DATABASE: VocabularyItem[] = Array.from(combinedVocabMap.values());

export const NORTHERN_TONES: ToneInfo[] = [
  {
    name: 'ngang',
    symbol: 'a (aucun diacritique)',
    nameFr: 'Ton Plat / Neutre (Thanh Ngang)',
    pitchDescription: 'Voix haute et égale sans variation de hauteur.',
    hanoiGlottalNote: 'À Hanoï, il est prononcé de manière claire et soutenue en haut de la tessiture.',
    exampleWord: 'Ma',
    exampleTranslation: 'Fantôme'
  },
  {
    name: 'huyen',
    symbol: 'à (accent grave)',
    nameFr: 'Ton Grave Descendant (Thanh Huyền)',
    pitchDescription: 'Voix grave qui descend doucement.',
    hanoiGlottalNote: 'Descente fluide et mélodique propre au parler d\'Hanoï.',
    exampleWord: 'Mà',
    exampleTranslation: 'Mais / Que'
  },
  {
    name: 'hoi',
    symbol: 'ả (accent interrogatif)',
    nameFr: 'Ton Interrogatif (Thanh Hỏi)',
    pitchDescription: 'Descend bas puis remonte doucement.',
    hanoiGlottalNote: 'À Hanoï, l\'inflexion est très prononcée avec un léger freinage de la voix.',
    exampleWord: 'Mả',
    exampleTranslation: 'Tombe'
  },
  {
    name: 'nga',
    symbol: 'ã (tilde)',
    nameFr: 'Ton Glottalisé Remontant (Thanh Ngã)',
    pitchDescription: 'Remonte avec une rupture glottale au milieu.',
    hanoiGlottalNote: '⚠️ Caractéristique majeure de Hanoï : la voix s\'interrompt net (coup de glotte) avant de remonter !',
    exampleWord: 'Mã',
    exampleTranslation: 'Code / Cheval (Hán-Việt)'
  },
  {
    name: 'sac',
    symbol: 'á (accent aigu)',
    nameFr: 'Ton Aigu Montant (Thanh Sắc)',
    pitchDescription: 'Monte rapidement vers le haut.',
    hanoiGlottalNote: 'Montée vive et aiguë.',
    exampleWord: 'Má',
    exampleTranslation: 'Joue / Maman'
  },
  {
    name: 'nang',
    symbol: 'ạ (point sous-critique)',
    nameFr: 'Ton Lourd Bref (Thanh Nặng)',
    pitchDescription: 'Chute brutale très basse avec fermeture de la gorge.',
    hanoiGlottalNote: '⚠️ À Hanoï, il est extrêmement court et étouffé par un coup de glotte sec.',
    exampleWord: 'Mạ',
    exampleTranslation: 'Pousse de riz'
  }
];

export const SOCIAL_PRONOUNS: SocialPronoun[] = [
  {
    term: 'Anh',
    meaningFr: 'Vous (homme plus âgé) / Frère aîné',
    ageGenderContext: 'Homme de votre génération ou légèrement plus âgé',
    socialRole: 'Interlocuteur masculin respecté',
    reciprocalTerm: 'Em',
    exampleSentence: 'Anh ăn cơm chưa ạ?'
  },
  {
    term: 'Chị',
    meaningFr: 'Vous (femme plus âgée) / Sœur aînée',
    ageGenderContext: 'Femme de votre génération ou légèrement plus âgée',
    socialRole: 'Interlocutrice féminine respectée',
    reciprocalTerm: 'Em',
    exampleSentence: 'Chị giúp em một chút ạ!'
  },
  {
    term: 'Em',
    meaningFr: 'Je / Moi (face à un aîné) ou Vous (cadet/cadette)',
    ageGenderContext: 'Personne plus jeune que vous ou vous-même face à un aîné',
    socialRole: 'Politesse réciproque universelle',
    reciprocalTerm: 'Anh / Chị / Ông / Bà / Chú / Cô / Bác',
    exampleSentence: 'Em chào anh ạ!'
  },
  {
    term: 'Ông',
    meaningFr: 'Monsieur (Âgé) / Grand-père',
    ageGenderContext: 'Homme de la génération de vos grands-parents (>60-70 ans)',
    socialRole: 'Respect vénérable masculin',
    reciprocalTerm: 'Cháu (Petit-enfant)',
    exampleSentence: 'Cháu chào ông ạ!'
  },
  {
    term: 'Bà',
    meaningFr: 'Madame (Âgée) / Grand-mère',
    ageGenderContext: 'Femme de la génération de vos grands-parents (>60-70 ans)',
    socialRole: 'Respect vénérable féminin',
    reciprocalTerm: 'Cháu (Petit-enfant)',
    exampleSentence: 'Cháu chúc bà khỏe mạnh ạ!'
  },
  {
    term: 'Chú',
    meaningFr: 'Oncle (frère cadet du père) / Homme d\'âge moyen',
    ageGenderContext: 'Homme de la génération de vos parents mais plus jeune qu\'eux',
    socialRole: 'Politesse familiale / sociale pour homme d\'âge moyen',
    reciprocalTerm: 'Cháu',
    exampleSentence: 'Chú cho cháu hỏi đường đến hồ Hoàn Kiếm ạ!'
  },
  {
    term: 'Cô',
    meaningFr: 'Tante (sœur du père) / Femme d\'âge moyen / Enseignante',
    ageGenderContext: 'Femme de la génération de vos parents ou enseignante',
    socialRole: 'Politesse pour dame d\'âge moyen ou institutrice/professeure',
    reciprocalTerm: 'Em / Cháu',
    exampleSentence: 'Em chào cô ạ, hôm nay cô có khỏe không ạ?'
  },
  {
    term: 'Cụ',
    meaningFr: 'Vénérable aîné(e) / Arrière-grand-parent',
    ageGenderContext: 'Personne très âgée (généralement plus de 80 ans)',
    socialRole: 'Marque suprême de déférence et vénération à Hanoï',
    reciprocalTerm: 'Cháu / Con',
    exampleSentence: 'Cháu kính chúc cụ thọ tỷ nam sơn ạ!'
  },
  {
    term: 'Bác',
    meaningFr: 'Oncle / Tante aîné(e) (plus âgé(e) que les parents)',
    ageGenderContext: 'Homme ou femme plus âgé(e) que vos propres parents',
    socialRole: 'Respect familial et social très élevé à Hanoï',
    reciprocalTerm: 'Cháu',
    exampleSentence: 'Bác ơi, bác dùng trà nóng chưa ạ?'
  }
];

export const CLASSIFIERS: ClassifierItem[] = [
  {
    classifier: 'Cái',
    categoryFr: 'Objets inanimés généraux',
    usageRule: 'Classificateur universel pour les objets discrets (tables, chaises, portes, tasses).',
    examplePhrase: 'Một cái bàn',
    translationFr: 'Une table'
  },
  {
    classifier: 'Con',
    categoryFr: 'Animaux & Objets animés / mouvants',
    usageRule: 'S\'emploie pour tous les animaux (mèo, chó, cá) et objets à caractère vivant ou sinueux (con đường, con sông, con dao).',
    examplePhrase: 'Một con mèo',
    translationFr: 'Un chat'
  },
  {
    classifier: 'Quả',
    categoryFr: 'Fruits, légumes & objets sphériques / volumineux (Nord)',
    usageRule: 'Classificateur typique du Nord pour les fruits, légumes et objets ronds ou volumineux (quả táo, quả bóng, quả núi, quả trứng).',
    examplePhrase: 'Một quả chuối',
    translationFr: 'Une banane'
  },
  {
    classifier: 'Bát',
    categoryFr: 'Bols de nourriture (Nord)',
    usageRule: 'Classificateur spécifique du Nord de Hanoï pour un bol de phở, riz, nouilles ou soupe.',
    examplePhrase: 'Một bát phở bò',
    translationFr: 'Un bol de phở au bœuf'
  },
  {
    classifier: 'Cốc',
    categoryFr: 'Verres & tasses de boisson (Nord)',
    usageRule: 'S\'emploie à Hanoï pour les verres de café, thé ou eau (au lieu du mot du Sud "ly").',
    examplePhrase: 'Một cốc cà phê trứng',
    translationFr: 'Un verre de café à l\'œuf'
  },
  {
    classifier: 'Chiếc',
    categoryFr: 'Véhicules, objets d\'une paire & objets élégants',
    usageRule: 'Classificateur pour véhicules (xe máy, ô tô), objets faisant partie d\'une paire (chiếc đũa, chiếc giày) ou objets fins.',
    examplePhrase: 'Một chiếc xe máy',
    translationFr: 'Une moto'
  },
  {
    classifier: 'Tờ',
    categoryFr: 'Feuilles, papiers & objets plats très fins',
    usageRule: 'S\'emploie pour les feuilles de papier, billets de banque, journaux, lettres et documents.',
    examplePhrase: 'Một tờ báo',
    translationFr: 'Un journal'
  },
  {
    classifier: 'Bức',
    categoryFr: 'Tableaux, murs, photos & surfaces encadrées',
    usageRule: 'S\'emploie pour les peintures, photos, murs, lettres écrites et œuvres plastiques (bức tranh, bức tường, bức ảnh).',
    examplePhrase: 'Một bức tranh',
    translationFr: 'Un tableau / une peinture'
  },
  {
    classifier: 'Ngôi',
    categoryFr: 'Edifices, structures autonomes & astres',
    usageRule: 'S\'emploie pour les maisons, temples, pagodes, étoiles et tombes (ngôi nhà, ngôi chùa, ngôi sao).',
    examplePhrase: 'Một ngôi nhà cổ',
    translationFr: 'Une maison ancienne'
  }
];

export const VIETNAMESE_IMMERSION_TEXTS: ImmersionText[] = [
  {
    id: "immersion-hanoi-a1",
    title: "Une matinée au Lac de l'Épée Restituée (Hồ Hoàn Kiếm)",
    cefrLevel: "A1",
    vietnameseText: "Buổi sáng ở Hà Nội rất đẹp và thanh bình. Mọi người đi bộ quanh hồ Hoàn Kiếm từ sớm. Anh Nam uống một cốc cà phê trứng nóng và ăn một bát phở bò tái tại quán ăn truyền thống trong Phố Cổ. Chị Hoa chào ông cụ bán trà đá và hỏi thăm sức khỏe. Mọi người đều nói chuyện rất lịch sự với particule ạ ở cuối câu. Không khí thủ đô buổi sáng mang lại cảm giác bình yên khó tả.",
    frenchTranslation: "Le matin à Hanoï est très beau et paisible. Tout le monde se promène autour du lac de l'Épée Restituée tôt le matin. M. Nam boit un verre de café chaud à l'œuf et mange un bol de phở au bœuf saignant dans une échoppe traditionnelle du Vieux Quartier. Mme Hoa salue le vieil homme vendeur de thé glacé et prend de ses nouvelles. Tout le monde parle de manière très polie avec la particule ạ à la fin des phrases. L'atmosphère de la capitale le matin apporte une sensation de sérénité indescriptible.",
    wordCount: 420,
    glossary: [
      { word: "Buổi sáng", translation: "Le matin", tone: "hoi" },
      { word: "Hồ Hoàn Kiếm", translation: "Lac de l'Épée Restituée", tone: "huyen" },
      { word: "Cà phê trứng", translation: "Café à l'œuf", tone: "sac" },
      { word: "Phở bò", translation: "Phở au bœuf", tone: "hoi" },
      { word: "Trà đá", translation: "Thé glacé", tone: "sac" }
    ]
  },
  {
    id: "immersion-hanoi-a2",
    title: "Flânerie Gastronomique dans les 36 Rues du Vieux Quartier",
    cefrLevel: "A2",
    vietnameseText: "Hà Nội nổi tiếng với 36 phố phường cổ kính. Quý khách có thể thưởng thức một bát bún chả Hàng Mành thơm lừng với nước mắm chua ngọt, ăn một cốc chè sen bổ dưỡng, hoặc mua một chiếc quạt giấy thủ công. Khi gọi đồ ăn, người Hà Nội luôn ghi nhớ cách dùng đúng các từ phân loại classifier như một bát phở, một cốc trà đá, một con cá tươi, một quả bưởi và một chiếc xe đạp. Tiếng rao của các gánh hàng rong vang vọng khắp các ngõ ngách tạo nên bản hòa tấu âm thanh độc đáo. Việc thưởng thức ẩm thực vỉa hè là cách nhanh nhất để thấu hiểu tâm hồn người dân nơi đây.",
    frenchTranslation: "Hanoï est célèbre pour ses 36 vieilles rues commerçantes. Les visiteurs peuvent déguster un bol de bún chả Hàng Mành parfumé avec sa sauce au poisson aigre-douce, savourer un verre de dessert à la graine de lotus, ou acheter un éventail en papier artisanal. Lors de la commande, les Hanoïens gardent toujours à l'esprit l'usage correct des classificateurs. Le cri des marchands ambulants résonne dans chaque ruelle créant une symphonie sonore unique. Déguster la cuisine de rue est le moyen le plus rapide de comprendre l'âme des habitants.",
    wordCount: 480,
    glossary: [
      { word: "Phố cổ", translation: "Vieux Quartier", tone: "sac" },
      { word: "Bún chả", translation: "Porc grillé avec vermicelles", tone: "hoi" },
      { word: "Classificateur", translation: "Từ chỉ loại", tone: "nang" },
      { word: "Gánh hàng rong", translation: "Échoppe ambulante", tone: "huyen" }
    ]
  },
  {
    id: "immersion-hanoi-b1",
    title: "Récit d'Automne : La Saison du Cốm et du Parfum des Fleurs de Hoa Sữa",
    cefrLevel: "B1",
    vietnameseText: "Mùa thu Hà Nội là mùa đẹp nhất trong năm, khi không khí trở nên se lạnh và hương hoa sữa ngào ngạt khắp các con phố. Người dân Hanoï thích thưởng thức cốm làng Vòng bọc trong lá sen xanh tươi mát. Mặc dù nhịp sống hiện đại rất hối hả, nhưng người dân thủ đô vẫn giữ vững những nét văn hóa giao tiếp tinh tế, luôn sử dụng các từ xưng hô tôn kính như bác, chú, cô, cụ và kết thúc bằng từ ạ thân thương. Dưới những hàng cây cổ thụ trút lá vàng, du khách dễ dàng bắt gặp những khoảng lặng dịu dàng của không gian thi văn. Mùa thu Hà Nội vì thế mà đi vào thơ ca và âm nhạc như một biểu tượng của sự lãng mạn.",
    frenchTranslation: "L'automne à Hanoï est la plus belle saison de l'année, lorsque l'air devient frais et que le parfum des fleurs de hoa sữa embaume les rues. Les habitants d'Hanoï aiment déguster le cốm du village de Vòng enveloppé dans une feuille de lotus fraîche. Malgré le rythme hối hả de la vie moderne, les habitants gardent leurs habitudes raffinées et leurs pronoms respectueux. Sous les grands arbres perdant leurs feuilles jaunes, on trouve une poésie romantique unique.",
    wordCount: 520,
    glossary: [
      { word: "Mùa thu", translation: "L'automne", tone: "ngang" },
      { word: "Cốm", translation: "Riz vert jeune pilé", tone: "sac" },
      { word: "Hoa sữa", translation: "Fleur d'Alstonia scholaris", tone: "huyen" },
      { word: "Xưng hô", translation: "Système pronominal", tone: "ngang" }
    ]
  },
  {
    id: "immersion-hanoi-b2",
    title: "L'Architecture des Maisons-Tubes et le Patrimoine Historique de Văn Miếu",
    cefrLevel: "B2",
    vietnameseText: "Văn Miếu - Quốc Tử Giám là trường đại học đầu tiên của Việt Nam, nơi lưu giữ 82 tấm bia tiến sĩ trên lưng rùa đá. Kiến trúc Hà Nội là sự kết hợp độc đáo giữa nhà ống truyền thống, công trình Pháp cổ và các ngôi chùa cổ kính. Dù trải qua hàng thế kỷ biến động lịch sử, tinh thần trọng đạo và lòng hiếu học vẫn là cốt lõi trong tâm thức người Hà Thành. Những mảng tường rêu phong của Phố Cổ kể lại câu chuyện về nghìn năm thăng trầm của kinh đô Thăng Long. Việc bảo tồn các di sản kiến trúc này đòi hỏi sự hài hòa giữa phát triển kinh tế đô thị và gìn giữ bản sắc dân tộc.",
    frenchTranslation: "Văn Miếu - Quốc Tử Giám est la première université du Vietnam, abritant 82 stèles de docteurs sur le dos de tortues en pierre. L'architecture d'Hanoï est un mélange unique de maisons-tubes traditionnelles et d'édifices coloniaux. Malgré des siècles d'histoire turbulente, l'amour du savoir reste le cœur de l'esprit hanoïen.",
    wordCount: 550,
    glossary: [
      { word: "Văn Miếu", translation: "Temple de la Littérature", tone: "sac" },
      { word: "Bia tiến sĩ", translation: "Stèle des docteurs", tone: "ngang" },
      { word: "Ngôi chùa", translation: "Pagode / Temple", tone: "huyen" },
      { word: "Thăng Long", translation: "Ancien nom d'Hanoï", tone: "ngang" }
    ]
  },
  {
    id: "immersion-hanoi-c1",
    title: "Analyse Économique et Diplomatique de la Métropole Hanoïenne",
    cefrLevel: "C1",
    vietnameseText: "Hà Nội không chỉ là trung tâm hành chính chính trị mà còn là động lực phát triển kinh tế tri thức hàng đầu của cả nước. Trong các cuộc đàm phán quốc tế và hội nghị ngoại giao, việc vận dụng ngôn từ Hán-Việt kết hợp với nghi thức giao tiếp chuẩn mực của người Tràng An thể hiện sự lịch thiệp, bản lĩnh và tri thức sâu sắc của đội ngũ cán bộ ngoại giao thủ đô. Sự hội nhập kinh tế sâu rộng đặt ra yêu cầu vừa tiếp thu tinh hoa tri thức nhân loại vừa phát huy các giá trị văn hóa cốt lõi. Nhờ đó, vị thế của Hà Nội trên trường quốc tế ngày càng được củng cố vững chắc.",
    frenchTranslation: "Hanoï n'est pas seulement le centre administratif et politique mais aussi le moteur du développement de l'économie du savoir. Lors des négociations internationales, le maniement des termes Hán-Việt et de l'étiquette de Tràng An témoigne de la grande compétence des diplomates.",
    wordCount: 580,
    glossary: [
      { word: "Kinh tế tri thức", translation: "Économie du savoir", tone: "sac" },
      { word: "Tràng An", translation: "Habitant élégant d'Hanoï cổ", tone: "ngang" },
      { word: "Hán-Việt", translation: "Sino-Vietnamien", tone: "sac" }
    ]
  },
  {
    id: "immersion-hanoi-c2",
    title: "Hồn Thơ Hà Nội & Nét Đẹp Nghìn Năm Văn Hiến",
    cefrLevel: "C2",
    vietnameseText: "Chẳng thơm cũng thể hoa nhài / Chẳng phong lưu cũng thể người Tràng An. Câu ca dao cổ xưa đã đúc kết phong thái tao nhã, ứng xử thanh lịch và ngôn từ chuẩn xác của người Hà Nội. Việc làm chủ thành ngữ 4 chữ, nghệ thuật đối thoại tinh tế và các sắc thái thanh điệu với tiếng khép thanh môn chuẩn xác chính là đỉnh cao của sự thấu hiểu văn hóa và ngôn ngữ Việt Nam. Sự thẩm thấu văn học Truyện Kiều và các áng văn cổ điển tạo nên chiều sâu trí tuệ cho người bilingue thực thụ. Đó chính là chìa khóa để đạt tới sự đồng điệu tuyệt đối với tâm hồn dân tộc.",
    frenchTranslation: "Même sans fort parfum, c'est un jasmin / Même sans grande richesse, on reste un habitant de Tràng An. Ce poème folklorique résume l'élégance du langage et le savoir-vivre d'Hanoï. La maîtrise des idiomes à 4 caractères et de la poésie classique est le sommet de la compréhension bilingue.",
    wordCount: 620,
    glossary: [
      { word: "Văn hiến", translation: "Tradition lettrée millénaire", tone: "sac" },
      { word: "Tràng An", translation: "Élégance hanoïenne", tone: "ngang" },
      { word: "Thành ngữ", translation: "Idiome 4 caractères", tone: "huyen" }
    ]
  }
];

export const VIETNAMESE_SCENARIOS: ScenarioPreset[] = [
  {
    id: 'scenario-hanoi-cafe',
    level: 'A1',
    title: 'Commander un Cà Phê Trứng au Vieux Quartier d\'Hanoï',
    situation: 'Vous êtes assis dans un café traditionnel du Vieux Quartier de Hanoï (Phố Cổ) et vous commandez poliment.',
    aiRole: 'Serveur courtois à Hanoï',
    userRole: 'Client poli (Em)',
    initialGreeting: 'Dạ, em chào anh ạ! Anh dùng gì hôm nay ạ?'
  },
  {
    id: 'scenario-hanoi-market',
    level: 'A2',
    title: 'Acheter des Fruits au Marché Đồng Xuân',
    situation: 'Vous négociez poliment des fruits au marché Đồng Xuân en utilisant les classificateurs quả et con.',
    aiRole: 'Vendeuse hanoïenne (Cô)',
    userRole: 'Acheteur poli (Cháu)',
    initialGreeting: 'Cháu chào cô ạ! Cô ơi, quả bưởi này giá bao nhiêu một quả ạ?'
  },
  {
    id: 'scenario-hanoi-directions',
    level: 'B1',
    title: 'Demander son Chemin vers le Văn Miếu à un Aîné',
    situation: 'Vous vous renseignez auprès d\'un aîné près du lac Hoàn Kiếm.',
    aiRole: 'Habitant âgé d\'Hanoï (Bác)',
    userRole: 'Voyageur poli (Cháu)',
    initialGreeting: 'Cháu chào bác ạ! Bác cho cháu hỏi đường đi Văn Miếu Quốc Tử Giám ạ!'
  },
  {
    id: 'scenario-hanoi-business',
    level: 'B2',
    title: 'Négociation Commerciale et Dîner d\'Affaires à Hanoï',
    situation: 'Réunion d\'affaires dans un restaurant d\'Hanoï avec des formules de concession mặc dù... nhưng...',
    aiRole: 'Directeur d\'entreprise (Anh Nam)',
    userRole: 'Partenaire d\'affaires (Em)',
    initialGreeting: 'Chào em, hôm nay chúng ta bàn về hợp tác phát triển dự án mới tại Hà Nội nhé!'
  },
  {
    id: 'scenario-hanoi-academic',
    level: 'C1',
    title: 'Débat Littéraire et Historique sur le Patrimoine d\'Hanoï',
    situation: 'Échange académique à l\'Université Nationale de Hanoï sur les termes Sino-Vietnamiens (Hán-Việt).',
    aiRole: 'Professeur d\'histoire (Thầy giáo)',
    userRole: 'Chercheur bilingue (Em)',
    initialGreeting: 'Dạ em chào thầy ạ! Em xin phép trao đổi về nét đẹp văn hóa Hán-Việt trong lịch sử Thăng Long ạ.'
  },
  {
    id: 'scenario-hanoi-diplomacy',
    level: 'C2',
    title: 'Discours Diplomatique C2 & Poésie de Tràng An',
    situation: 'Réception officielle pour célébrer le patrimoine nghìn năm văn hiến de Hanoï.',
    aiRole: 'Ambassadeur / Érudit Hanoïen',
    userRole: 'Diplomate bilingue C2',
    initialGreeting: 'Kính thưa quý vị đại biểu, hôm nay chúng ta cùng tôn vinh giá trị văn hóa nghìn năm văn hiến của Thăng Long Hà Nội.'
  }
];

const lessonsByLevel: Record<CEFRLevel, CurriculumLesson[]> = {
  A1: a1Data as CurriculumLesson[],
  A2: a2Data as CurriculumLesson[],
  B1: b1Data as CurriculumLesson[],
  B2: b2Data as CurriculumLesson[],
  C1: c1Data as CurriculumLesson[],
  C2: c2Data as CurriculumLesson[]
};

export function getLessonsForLevel(level: CEFRLevel): CurriculumLesson[] {
  return lessonsByLevel[level] || lessonsByLevel.A1;
}

export function getAllVocabularyItems(): VocabularyItem[] {
  const all: VocabularyItem[] = [...EXPANDED_VOCABULARY_DATABASE];
  (Object.keys(lessonsByLevel) as CEFRLevel[]).forEach(lvl => {
    lessonsByLevel[lvl].forEach(l => {
      if (l.vocabulary) all.push(...l.vocabulary);
    });
  });
  return all;
}

export const getAllItems = getAllVocabularyItems;

export function getTotalItemCount(): number {
  return getAllVocabularyItems().length;
}

export function getVocabularyByLevel(level: CEFRLevel): VocabularyItem[] {
  return getAllVocabularyItems().filter(item => item.cefrLevel === level);
}

export function getVocabularyById(id: string): VocabularyItem | undefined {
  return getAllVocabularyItems().find(item => item.id === id);
}

export function getAllGrammarRules(): GrammarRule[] {
  const all: GrammarRule[] = [];
  (Object.keys(lessonsByLevel) as CEFRLevel[]).forEach(lvl => {
    lessonsByLevel[lvl].forEach(l => {
      if (l.grammar) all.push(...l.grammar);
    });
  });
  return all;
}

export function generateExercisesForVietnameseItem(vocab: VocabularyItem): Exercise[] {
  const allVocab = getAllVocabularyItems();
  const sameLevelVocab = allVocab.filter(v => v.cefrLevel === vocab.cefrLevel && v.id !== vocab.id);
  const distractorsPool = sameLevelVocab.length >= 3 ? sameLevelVocab : allVocab.filter(v => v.id !== vocab.id);

  // Clean up slash-separated dictionary translations and merge synonyms
  const translations = vocab.translation.split('/').map(t => t.trim()).filter(t => t.length > 0);
  const primaryTranslation = translations[0] || vocab.translation;
  const alternatives = Array.from(new Set([...translations.slice(1), ...(vocab.synonyms || [])]));

  const hash = vocab.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const distractors: string[] = [];
  if (distractorsPool.length > 0) {
    for (let i = 0; i < 3; i++) {
      const idx = (hash + i * 37 + 1) % distractorsPool.length;
      const dWordRaw = distractorsPool[idx]?.translation || 'autre option';
      const dWord = dWordRaw.split('/')[0].trim();
      if (!distractors.includes(dWord) && dWord !== primaryTranslation && !alternatives.includes(dWord)) {
        distractors.push(dWord);
      }
    }
  }
  while (distractors.length < 3) {
    distractors.push(`option-${distractors.length + 1}`);
  }

  const options = [primaryTranslation, ...distractors];
  const shuffledOptions = [...options].sort((a, b) => {
    const hA = (a.charCodeAt(0) + hash) % 7;
    const hB = (b.charCodeAt(0) + hash) % 7;
    return hA - hB;
  });

  const mcExercise: Exercise = {
    id: `ex-mc-vn-${vocab.id}`,
    type: 'multiple_choice',
    associatedItemId: vocab.id,
    prompt: `Traduisez le mot « ${vocab.word} » :`,
    targetAnswer: primaryTranslation,
    synonyms: alternatives,
    options: shuffledOptions,
    explanation: `« ${vocab.word} » signifie « ${primaryTranslation} »${alternatives.length > 0 ? ` (ou : ${alternatives.join(', ')})` : ''}. Exemple : ${vocab.exampleSentence?.vietnamese || ''} (${vocab.exampleSentence?.french || ''})`
  };

  const trExercise: Exercise = {
    id: `ex-tr-vn-${vocab.id}`,
    type: 'translation',
    associatedItemId: vocab.id,
    prompt: `Comment dit-on « ${primaryTranslation} » en vietnamien (accent de Hanoï) ?`,
    targetAnswer: vocab.word,
    synonyms: alternatives,
    contextSentence: vocab.exampleSentence?.french || primaryTranslation,
    explanation: `Le mot correct est « ${vocab.word} ». ${vocab.exampleSentence ? `En contexte : ${vocab.exampleSentence.vietnamese}` : ''}`
  };

  return [mcExercise, trExercise];
}

const exerciseMap = new Map<string, Exercise[]>();
export function getExercisesForAssociatedItem(associatedItemId: string): Exercise[] {
  if (exerciseMap.has(associatedItemId)) {
    return exerciseMap.get(associatedItemId)!;
  }
  const item = getVocabularyById(associatedItemId);
  if (item) {
    const generated = generateExercisesForVietnameseItem(item);
    exerciseMap.set(associatedItemId, generated);
    return generated;
  }
  return [];
}

export const repository = {
  getAllVocabularyItems,
  getTotalItemCount,
  getVocabularyByLevel,
  getVocabularyById,
  getLessonsForLevel,
  getAllGrammarRules,
  getExercisesForAssociatedItem,
  EXPANDED_VOCABULARY_DATABASE,
  NORTHERN_TONES,
  SOCIAL_PRONOUNS,
  CLASSIFIERS,
  VIETNAMESE_IMMERSION_TEXTS,
  VIETNAMESE_SCENARIOS
};

export default repository;
