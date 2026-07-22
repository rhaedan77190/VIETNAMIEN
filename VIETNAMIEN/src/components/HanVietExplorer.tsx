import React, { useState, useMemo } from 'react';
import { GitFork, Search, BookOpen, Layers, Sparkles, Filter, Network } from 'lucide-react';
import { AudioButton } from './AudioButton';

export interface HanVietDerivedWord {
  id: string;
  word: string;
  hanzi: string;
  pinyin: string;
  category: string;
  translationFr: string;
  morphemeBreakdown: { token: string; hanzi: string; gloss: string }[];
  hanoiNote?: string;
  cefrLevel: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  exampleSentence?: { vietnamese: string; french: string };
}

export interface HanVietRoot {
  id: string;
  rootWord: string;
  hanzi: string;
  pinyin: string;
  meaningFr: string;
  etymology: string;
  derivedWords: HanVietDerivedWord[];
}

export const HAN_VIET_ROOTS_DATABASE: HanVietRoot[] = [
  {
    id: 'root-than',
    rootWord: 'THÂN',
    hanzi: '親',
    pinyin: 'qīn',
    meaningFr: 'Parent, Intime, Soi-même, Proche',
    etymology: 'Du chinois classique 親 (parenté, affection intime, soi-même).',
    derivedWords: [
      { id: 't1', word: 'Thân thiết', hanzi: '親切', pinyin: 'qīnqiè', category: 'Relation', translationFr: 'Intime, chaleureux', morphemeBreakdown: [{ token: 'Thân', hanzi: '親', gloss: 'Intime' }, { token: 'thiết', hanzi: '切', gloss: 'Urgent/Sincère' }], cefrLevel: 'B1', hanoiNote: 'Utilisé pour des amis très proches à Hanoï.' },
      { id: 't2', word: 'Thân nhân', hanzi: '親人', pinyin: 'qīnrén', category: 'Famille', translationFr: 'Membre de la famille, proche', morphemeBreakdown: [{ token: 'Thân', hanzi: '親', gloss: 'Parent' }, { token: 'nhân', hanzi: '人', gloss: 'Personne' }], cefrLevel: 'B2' },
      { id: 't3', word: 'Thân mẫu', hanzi: '親母', pinyin: 'qīnmǔ', category: 'Famille', translationFr: 'Mère honorifique', morphemeBreakdown: [{ token: 'Thân', hanzi: '親', gloss: 'Parent' }, { token: 'mẫu', hanzi: '母', gloss: 'Mère' }], cefrLevel: 'C1' },
      { id: 't4', word: 'Thân phụ', hanzi: '親父', pinyin: 'qīnfù', category: 'Famille', translationFr: 'Père honorifique', morphemeBreakdown: [{ token: 'Thân', hanzi: '親', gloss: 'Parent' }, { token: 'phụ', hanzi: '父', gloss: 'Père' }], cefrLevel: 'C1' },
      { id: 't5', word: 'Thân thuộc', hanzi: '親屬', pinyin: 'qīnshǔ', category: 'Famille', translationFr: 'Parente, proches', morphemeBreakdown: [{ token: 'Thân', hanzi: '親', gloss: 'Parent' }, { token: 'thuộc', hanzi: '屬', gloss: 'Appartenir' }], cefrLevel: 'B2' },
      { id: 't6', word: 'Thân hữu', hanzi: '親友', pinyin: 'qīnyǒu', category: 'Relation', translationFr: 'Amis intimes', morphemeBreakdown: [{ token: 'Thân', hanzi: '親', gloss: 'Intime' }, { token: 'hữu', hanzi: '友', gloss: 'Ami' }], cefrLevel: 'B2' },
      { id: 't7', word: 'Bản thân', hanzi: '隨身 / 本身', pinyin: 'běnshēn', category: 'Identité', translationFr: 'Soi-même, propre personne', morphemeBreakdown: [{ token: 'Bản', hanzi: '本', gloss: 'Racine/Propre' }, { token: 'thân', hanzi: '身', gloss: 'Corps/Soi' }], cefrLevel: 'A2' },
      { id: 't8', word: 'Thân cận', hanzi: '親近', pinyin: 'qīnjìn', category: 'Relation', translationFr: 'Proche, confident', morphemeBreakdown: [{ token: 'Thân', hanzi: '親', gloss: 'Intime' }, { token: 'cận', hanzi: '近', gloss: 'Proche' }], cefrLevel: 'C1' },
      { id: 't9', word: 'Thân tình', hanzi: '親情', pinyin: 'qīnqíng', category: 'Emotion', translationFr: 'Affection familiale', morphemeBreakdown: [{ token: 'Thân', hanzi: '親', gloss: 'Parent' }, { token: 'tình', hanzi: '情', gloss: 'Sentiment' }], cefrLevel: 'B2' },
      { id: 't10', word: 'Thân tộc', hanzi: '親族', pinyin: 'qīnzú', category: 'Famille', translationFr: 'Clan familial', morphemeBreakdown: [{ token: 'Thân', hanzi: '親', gloss: 'Parent' }, { token: 'tộc', hanzi: '族', gloss: 'Clan' }], cefrLevel: 'C1' },
      { id: 't11', word: 'Thân mật', hanzi: '親密', pinyin: 'qīnmì', category: 'Relation', translationFr: 'Chaleureux, affectueux', morphemeBreakdown: [{ token: 'Thân', hanzi: '親', gloss: 'Intime' }, { token: 'mật', hanzi: '密', gloss: 'Dence/Dense' }], cefrLevel: 'B1' },
      { id: 't12', word: 'Thân mến', hanzi: '親愛', pinyin: 'qīn\'ài', category: 'Emotion', translationFr: 'Cher, bien-aimé', morphemeBreakdown: [{ token: 'Thân', hanzi: '親', gloss: 'Intime' }, { token: 'mến', hanzi: '愛', gloss: 'Aimer' }], cefrLevel: 'A2' },
      { id: 't13', word: 'Thân ái', hanzi: '親愛', pinyin: 'qīn\'ài', category: 'Emotion', translationFr: 'Cordialement (salutation)', morphemeBreakdown: [{ token: 'Thân', hanzi: '親', gloss: 'Intime' }, { token: 'ái', hanzi: '愛', gloss: 'Amour' }], cefrLevel: 'B1' },
      { id: 't14', word: 'Thân hành', hanzi: '親行', pinyin: 'qīnxíng', category: 'Action', translationFr: 'Se déplacer en personne', morphemeBreakdown: [{ token: 'Thân', hanzi: '親', gloss: 'Soi-même' }, { token: 'hành', hanzi: '行', gloss: 'Agir/Marcher' }], cefrLevel: 'C2' },
      { id: 't15', word: 'Thân sinh', hanzi: '親生', pinyin: 'qīnshēng', category: 'Famille', translationFr: 'Biologique (parents)', morphemeBreakdown: [{ token: 'Thân', hanzi: '親', gloss: 'Parent' }, { token: 'sinh', hanzi: '生', gloss: 'Engendrer' }], cefrLevel: 'C1' },
      { id: 't16', word: 'Thân thế', hanzi: '身世', pinyin: 'shēnshì', category: 'Identité', translationFr: 'Origine sociale, biographie', morphemeBreakdown: [{ token: 'Thân', hanzi: '身', gloss: 'Corps/Vie' }, { token: 'thế', hanzi: '世', gloss: 'Monde/Génération' }], cefrLevel: 'C2' },
      { id: 't17', word: 'Thân hình', hanzi: '身形', pinyin: 'shēnxíng', category: 'Corps', translationFr: 'Silhouete, stature', morphemeBreakdown: [{ token: 'Thân', hanzi: '身', gloss: 'Corps' }, { token: 'hình', hanzi: '形', gloss: 'Forme' }], cefrLevel: 'B1' },
      { id: 't18', word: 'Thân thương', hanzi: '親傷 / 親愛', pinyin: 'qīn', category: 'Emotion', translationFr: 'Affectueux et précieux', morphemeBreakdown: [{ token: 'Thân', hanzi: '親', gloss: 'Intime' }, { token: 'thương', hanzi: '愛', gloss: 'Chérir' }], cefrLevel: 'B2' },
      { id: 't19', word: 'Thân tín', hanzi: '親信', pinyin: 'qīnxìn', category: 'Relation', translationFr: 'Homme de confiance', morphemeBreakdown: [{ token: 'Thân', hanzi: '親', gloss: 'Intime' }, { token: 'tín', hanzi: '信', gloss: 'Confiance' }], cefrLevel: 'C1' },
      { id: 't20', word: 'Thân vương', hanzi: '親王', pinyin: 'qīnwáng', category: 'Titre', translationFr: 'Prince du sang', morphemeBreakdown: [{ token: 'Thân', hanzi: '親', gloss: 'Proche royal' }, { token: 'vương', hanzi: '王', gloss: 'Roi' }], cefrLevel: 'C2' },
      { id: 't21', word: 'Thân hào', hanzi: '親豪', pinyin: 'qīnháo', category: 'Statut', translationFr: 'Notables de la province', morphemeBreakdown: [{ token: 'Thân', hanzi: '親', gloss: 'Notable' }, { token: 'hào', hanzi: '豪', gloss: 'Prestigieux' }], cefrLevel: 'C2' },
      { id: 't22', word: 'Thân chủ', hanzi: '親主', pinyin: 'qīnzhǔ', category: 'Droit', translationFr: 'Client d\'un avocat', morphemeBreakdown: [{ token: 'Thân', hanzi: '親', gloss: 'Soi' }, { token: 'chủ', hanzi: '主', gloss: 'Maître' }], cefrLevel: 'C1' },
      { id: 't23', word: 'Thân sâm', hanzi: '親參', pinyin: 'qīncān', category: 'Action', translationFr: 'Participer en personne', morphemeBreakdown: [{ token: 'Thân', hanzi: '親', gloss: 'Soi' }, { token: 'sâm', hanzi: '參', gloss: 'Participer' }], cefrLevel: 'C2' },
      { id: 't24', word: 'Thân bằng', hanzi: '親朋', pinyin: 'qīnpéng', category: 'Relation', translationFr: 'Parents et amis', morphemeBreakdown: [{ token: 'Thân', hanzi: '親', gloss: 'Parent' }, { token: 'bằng', hanzi: '朋', gloss: 'Ami' }], cefrLevel: 'B2' },
      { id: 't25', word: 'Thân giáo', hanzi: '親教', pinyin: 'qīnjiào', category: 'Education', translationFr: 'Enseigner par l\'exemple', morphemeBreakdown: [{ token: 'Thân', hanzi: '親', gloss: 'Soi-même' }, { token: 'giáo', hanzi: '教', gloss: 'Enseigner' }], cefrLevel: 'C2' },
      { id: 't26', word: 'Thân quyến', hanzi: '親眷', pinyin: 'qīnjuàn', category: 'Famille', translationFr: 'Parentèle proche', morphemeBreakdown: [{ token: 'Thân', hanzi: '親', gloss: 'Parent' }, { token: 'quyến', hanzi: '眷', gloss: 'Famille' }], cefrLevel: 'C1' },
      { id: 't27', word: 'Thân sơ', hanzi: '親疏', pinyin: 'qīnshū', category: 'Relation', translationFr: 'Degré de proximité social', morphemeBreakdown: [{ token: 'Thân', hanzi: '親', gloss: 'Proche' }, { token: 'sơ', hanzi: '疏', gloss: 'Distant' }], cefrLevel: 'C2' },
      { id: 't28', word: 'Thân truyền', hanzi: '親傳', pinyin: 'qīnchuán', category: 'Education', translationFr: 'Transmis directement par le maître', morphemeBreakdown: [{ token: 'Thân', hanzi: '親', gloss: 'En personne' }, { token: 'truyền', hanzi: '傳', gloss: 'Transmettre' }], cefrLevel: 'C1' },
      { id: 't29', word: 'Toàn thân', hanzi: '全身', pinyin: 'quánshēn', category: 'Corps', translationFr: 'Tout le corps', morphemeBreakdown: [{ token: 'Toàn', hanzi: '全', gloss: 'Entier' }, { token: 'thân', hanzi: '身', gloss: 'Corps' }], cefrLevel: 'A2' },
      { id: 't30', word: 'Xuất thân', hanzi: '出身', pinyin: 'chūshēn', category: 'Identité', translationFr: 'Extraction sociale', morphemeBreakdown: [{ token: 'Xuất', hanzi: '出', gloss: 'Sortir' }, { token: 'thân', hanzi: '身', gloss: 'Corps/Origine' }], cefrLevel: 'B2' },
      { id: 't31', word: 'Xác thân', hanzi: '軀身', pinyin: 'qūshēn', category: 'Corps', translationFr: 'Enveloppe corporelle', morphemeBreakdown: [{ token: 'Xác', hanzi: '軀', gloss: 'Corps' }, { token: 'thân', hanzi: '身', gloss: 'Soi' }], cefrLevel: 'C1' },
      { id: 't32', word: 'Nghệ thân', hanzi: '藝身', pinyin: 'yìshēn', category: 'Art', translationFr: 'Artiste dévoué corps et âme', morphemeBreakdown: [{ token: 'Nghệ', hanzi: '藝', gloss: 'Art' }, { token: 'thân', hanzi: '身', gloss: 'Soi' }], cefrLevel: 'C2' }
    ]
  },
  {
    id: 'root-hoc',
    rootWord: 'HỌC',
    hanzi: '學',
    pinyin: 'xué',
    meaningFr: 'Étude, Science, Discipline, Apprendre',
    etymology: 'Du chinois 學 (étudier, imiter, savoir scientifique).',
    derivedWords: [
      { id: 'h1', word: 'Học sinh', hanzi: '學生', pinyin: 'xuésheng', category: 'Éducation', translationFr: 'Élève, étudiant', morphemeBreakdown: [{ token: 'Học', hanzi: '學', gloss: 'Étudier' }, { token: 'sinh', hanzi: '生', gloss: 'Élève' }], cefrLevel: 'A1' },
      { id: 'h2', word: 'Học viện', hanzi: '學院', pinyin: 'xuéyuàn', category: 'Éducation', translationFr: 'Académie, institut', morphemeBreakdown: [{ token: 'Học', hanzi: '學', gloss: 'Étude' }, { token: 'viện', hanzi: '院', gloss: 'Institut' }], cefrLevel: 'B1' },
      { id: 'h3', word: 'Học thuật', hanzi: '學術', pinyin: 'xuéshù', category: 'Science', translationFr: 'Académique, scientifique', morphemeBreakdown: [{ token: 'Học', hanzi: '學', gloss: 'Savoir' }, { token: 'thuật', hanzi: '術', gloss: 'Art/Méthode' }], cefrLevel: 'B2' },
      { id: 'h4', word: 'Học giả', hanzi: '學者', pinyin: 'xuézhě', category: 'Statut', translationFr: 'Savant, érudit', morphemeBreakdown: [{ token: 'Học', hanzi: '學', gloss: 'Savoir' }, { token: 'giả', hanzi: '者', gloss: 'Celui qui' }], cefrLevel: 'C1' },
      { id: 'h5', word: 'Đại học', hanzi: '大學', pinyin: 'dàxué', category: 'Éducation', translationFr: 'Université', morphemeBreakdown: [{ token: 'Đại', hanzi: '大', gloss: 'Grand' }, { token: 'học', hanzi: '學', gloss: 'Étude' }], cefrLevel: 'A2' },
      { id: 'h6', word: 'Triết học', hanzi: '哲學', pinyin: 'zhéxué', category: 'Science', translationFr: 'Philosophie', morphemeBreakdown: [{ token: 'Triết', hanzi: '哲', gloss: 'Sagesse' }, { token: 'học', hanzi: '學', gloss: 'Science' }], cefrLevel: 'B2' },
      { id: 'h7', word: 'Y học', hanzi: '醫學', pinyin: 'yīxué', category: 'Science', translationFr: 'Médecine', morphemeBreakdown: [{ token: 'Y', hanzi: '醫', gloss: 'Soigner' }, { token: 'học', hanzi: '學', gloss: 'Science' }], cefrLevel: 'B1' },
      { id: 'h8', word: 'Văn học', hanzi: '文學', pinyin: 'wénxué', category: 'Art', translationFr: 'Littérature', morphemeBreakdown: [{ token: 'Văn', hanzi: '文', gloss: 'Écrit/Culture' }, { token: 'học', hanzi: '學', gloss: 'Science' }], cefrLevel: 'B1' },
      { id: 'h9', word: 'Khoa học', hanzi: '科學', pinyin: 'kēxué', category: 'Science', translationFr: 'Science, scientifique', morphemeBreakdown: [{ token: 'Khoa', hanzi: '科', gloss: 'Discipline' }, { token: 'học', hanzi: '學', gloss: 'Savoir' }], cefrLevel: 'A2' },
      { id: 'h10', word: 'Toán học', hanzi: '數學', pinyin: 'shùxué', category: 'Science', translationFr: 'Mathématiques', morphemeBreakdown: [{ token: 'Toán', hanzi: '數', gloss: 'Calculer' }, { token: 'học', hanzi: '學', gloss: 'Science' }], cefrLevel: 'A2' },
      { id: 'h11', word: 'Sinh học', hanzi: '生物學', pinyin: 'shēngwùxué', category: 'Science', translationFr: 'Biologie', morphemeBreakdown: [{ token: 'Sinh', hanzi: '生', gloss: 'Vie' }, { token: 'học', hanzi: '學', gloss: 'Science' }], cefrLevel: 'B1' },
      { id: 'h12', word: 'Địa lý học', hanzi: '地理學', pinyin: 'dìlǐxué', category: 'Science', translationFr: 'Géographie', morphemeBreakdown: [{ token: 'Địa lý', hanzi: '地理', gloss: 'Terre/Lois' }, { token: 'học', hanzi: '學', gloss: 'Science' }], cefrLevel: 'B1' },
      { id: 'h13', word: 'Tâm lý học', hanzi: '心理學', pinyin: 'xīnlǐxué', category: 'Science', translationFr: 'Psychologie', morphemeBreakdown: [{ token: 'Tâm lý', hanzi: '心理', gloss: 'Psyché' }, { token: 'học', hanzi: '學', gloss: 'Science' }], cefrLevel: 'B2' },
      { id: 'h14', word: 'Ngôn ngữ học', hanzi: '言語學', pinyin: 'yǔyánxué', category: 'Science', translationFr: 'Linguistique', morphemeBreakdown: [{ token: 'Ngôn ngữ', hanzi: '言語', gloss: 'Langue' }, { token: 'học', hanzi: '學', gloss: 'Science' }], cefrLevel: 'B2' },
      { id: 'h15', word: 'Học đường', hanzi: '學堂', pinyin: 'xuétáng', category: 'Éducation', translationFr: 'Milieu scolaire, établissement', morphemeBreakdown: [{ token: 'Học', hanzi: '學', gloss: 'Étude' }, { token: 'đường', hanzi: '堂', gloss: 'Salle/Palais' }], cefrLevel: 'B2' },
      { id: 'h16', word: 'Học lực', hanzi: '學力', pinyin: 'xuélì', category: 'Éducation', translationFr: 'Niveau académique, compétence', morphemeBreakdown: [{ token: 'Học', hanzi: '學', gloss: 'Étude' }, { token: 'lực', hanzi: '力', gloss: 'Force/Capacité' }], cefrLevel: 'B2' },
      { id: 'h17', word: 'Học phí', hanzi: '學費', pinyin: 'xuéfèi', category: 'Éducation', translationFr: 'Frais de scolarité', morphemeBreakdown: [{ token: 'Học', hanzi: '學', gloss: 'Étude' }, { token: 'phí', hanzi: '費', gloss: 'Dépense' }], cefrLevel: 'A2' },
      { id: 'h18', word: 'Học bổng', hanzi: '學俸', pinyin: 'xuéfèng', category: 'Éducation', translationFr: 'Bourse d\'études', morphemeBreakdown: [{ token: 'Học', hanzi: '學', gloss: 'Étude' }, { token: 'bổng', hanzi: '俸', gloss: 'Traitement/Rente' }], cefrLevel: 'B1' },
      { id: 'h19', word: 'Học phần', hanzi: '學分', pinyin: 'xuéfēn', category: 'Éducation', translationFr: 'Unité d\'enseignement (crédit)', morphemeBreakdown: [{ token: 'Học', hanzi: '學', gloss: 'Étude' }, { token: 'phần', hanzi: '分', gloss: 'Part' }], cefrLevel: 'B2' },
      { id: 'h20', word: 'Học vị', hanzi: '學位', pinyin: 'xuéwèi', category: 'Statut', translationFr: 'Diplôme universiatire, grade', morphemeBreakdown: [{ token: 'Học', hanzi: '學', gloss: 'Savoir' }, { token: 'vị', hanzi: '位', gloss: 'Rang/Poste' }], cefrLevel: 'C1' },
      { id: 'h21', word: 'Học kỳ', hanzi: '學期', pinyin: 'xuéqī', category: 'Éducation', translationFr: 'Semestre scolaire', morphemeBreakdown: [{ token: 'Học', hanzi: '學', gloss: 'Étude' }, { token: 'kỳ', hanzi: '期', gloss: 'Période' }], cefrLevel: 'A2' },
      { id: 'h22', word: 'Tự học', hanzi: '自學', pinyin: 'zìxué', category: 'Action', translationFr: 'Autodidacte, apprendre seul', morphemeBreakdown: [{ token: 'Tự', hanzi: '自', gloss: 'Soi-même' }, { token: 'học', hanzi: '學', gloss: 'Apprendre' }], cefrLevel: 'A2' },
      { id: 'h23', word: 'Du học', hanzi: '游學', pinyin: 'yóuxué', category: 'Action', translationFr: 'Étudier à l\'étranger', morphemeBreakdown: [{ token: 'Du', hanzi: '游', gloss: 'Voyager' }, { token: 'học', hanzi: '學', gloss: 'Étudier' }], cefrLevel: 'B1' },
      { id: 'h24', word: 'Tiểu học', hanzi: '小學', pinyin: 'xiǎoxué', category: 'Éducation', translationFr: 'École primaire', morphemeBreakdown: [{ token: 'Tiểu', hanzi: '小', gloss: 'Petit' }, { token: 'học', hanzi: '學', gloss: 'École' }], cefrLevel: 'A1' },
      { id: 'h25', word: 'Trung học', hanzi: '中學', pinyin: 'zhōngxué', category: 'Éducation', translationFr: 'Collège/Lycée', morphemeBreakdown: [{ token: 'Trung', hanzi: '中', gloss: 'Moyen' }, { token: 'học', hanzi: '學', gloss: 'École' }], cefrLevel: 'A2' },
      { id: 'h26', word: 'Cao học', hanzi: '高學', pinyin: 'gāoxué', category: 'Éducation', translationFr: 'Master / Écoles doctorales', morphemeBreakdown: [{ token: 'Cao', hanzi: '高', gloss: 'Haut' }, { token: 'học', hanzi: '學', gloss: 'Études' }], cefrLevel: 'C1' },
      { id: 'h27', word: 'Bác học', hanzi: '博學', pinyin: 'bóxué', category: 'Statut', translationFr: 'Polymathe, érudit d\'exception', morphemeBreakdown: [{ token: 'Bác', hanzi: '博', gloss: 'Vaste' }, { token: 'học', hanzi: '學', gloss: 'Savoir' }], cefrLevel: 'C2' },
      { id: 'h28', word: 'Khảo cổ học', hanzi: '考古學', pinyin: 'kǎogǔxué', category: 'Science', translationFr: 'Archéologie', morphemeBreakdown: [{ token: 'Khảo cổ', hanzi: '考古', gloss: 'Examiner l\'antique' }, { token: 'học', hanzi: '學', gloss: 'Science' }], cefrLevel: 'C1' },
      { id: 'h29', word: 'Xã hội học', hanzi: '社會學', pinyin: 'shèhuìxué', category: 'Science', translationFr: 'Sociologie', morphemeBreakdown: [{ token: 'Xã hội', hanzi: '社會', gloss: 'Société' }, { token: 'học', hanzi: '學', gloss: 'Science' }], cefrLevel: 'B2' },
      { id: 'h30', word: 'Kinh tế học', hanzi: '經濟學', pinyin: 'jīngjìxué', category: 'Science', translationFr: 'Économie (discipline)', morphemeBreakdown: [{ token: 'Kinh tế', hanzi: '經濟', gloss: 'Économie' }, { token: 'học', hanzi: '學', gloss: 'Science' }], cefrLevel: 'B2' },
      { id: 'h31', word: 'Mỹ học', hanzi: '美學', pinyin: 'měixué', category: 'Art', translationFr: 'Esthétique (discipline)', morphemeBreakdown: [{ token: 'Mỹ', hanzi: '美', gloss: 'Beau' }, { token: 'học', hanzi: '學', gloss: 'Science' }], cefrLevel: 'C2' },
      { id: 'h32', word: 'Thần học', hanzi: '神學', pinyin: 'shénxué', category: 'Science', translationFr: 'Théologie', morphemeBreakdown: [{ token: 'Thần', hanzi: '神', gloss: 'Divin' }, { token: 'học', hanzi: '學', gloss: 'Science' }], cefrLevel: 'C2' }
    ]
  },
  {
    id: 'root-tam',
    rootWord: 'TÂM',
    hanzi: '心',
    pinyin: 'xīn',
    meaningFr: 'Cœur, Esprit, Psyché, Centre',
    etymology: 'Du chinois 心 (organe du cœur, siège des sentiments et de l\'intelligence).',
    derivedWords: [
      { id: 'm1', word: 'Tâm lý', hanzi: '心理', pinyin: 'xīnlǐ', category: 'Psyché', translationFr: 'Psychologie, état d\'esprit', morphemeBreakdown: [{ token: 'Tâm', hanzi: '心', gloss: 'Esprit' }, { token: 'lý', hanzi: '理', gloss: 'Loi/Raison' }], cefrLevel: 'B1' },
      { id: 'm2', word: 'Tâm trí', hanzi: '心智', pinyin: 'xīnzhì', category: 'Psyché', translationFr: 'Mental, intellect', morphemeBreakdown: [{ token: 'Tâm', hanzi: '心', gloss: 'Cœur' }, { token: 'trí', hanzi: '智', gloss: 'Sagesse' }], cefrLevel: 'B2' },
      { id: 'm3', word: 'Tâm huyết', hanzi: '心血', pinyin: 'xīnxuè', category: 'Emotion', translationFr: 'Dévouement total, passion', morphemeBreakdown: [{ token: 'Tâm', hanzi: '心', gloss: 'Cœur' }, { token: 'huyết', hanzi: '血', gloss: 'Sang' }], cefrLevel: 'C1' },
      { id: 'm4', word: 'Tâm nguyện', hanzi: '心願', pinyin: 'xīnyuàn', category: 'Emotion', translationFr: 'Vœu le plus cher', morphemeBreakdown: [{ token: 'Tâm', hanzi: '心', gloss: 'Cœur' }, { token: 'nguyện', hanzi: '願', gloss: 'Désir' }], cefrLevel: 'B2' },
      { id: 'm5', word: 'Tâm linh', hanzi: '心靈', pinyin: 'xīnlíng', category: 'Psyché', translationFr: 'Spiritualité, âme', morphemeBreakdown: [{ token: 'Tâm', hanzi: '心', gloss: 'Cœur' }, { token: 'linh', hanzi: '靈', gloss: 'Esprit/Sacré' }], cefrLevel: 'B2' },
      { id: 'm6', word: 'Trung tâm', hanzi: '中心', pinyin: 'zhōngxīn', category: 'Lieu', translationFr: 'Centre, cœur de la ville', morphemeBreakdown: [{ token: 'Trung', hanzi: '中', gloss: 'Milieu' }, { token: 'tâm', hanzi: '心', gloss: 'Centre' }], cefrLevel: 'A1' },
      { id: 'm7', word: 'Nội tâm', hanzi: '內心', pinyin: 'nèixīn', category: 'Psyché', translationFr: 'Vie intérieure, forum intime', morphemeBreakdown: [{ token: 'Nội', hanzi: '內', gloss: 'Intérieur' }, { token: 'tâm', hanzi: '心', gloss: 'Cœur' }], cefrLevel: 'B2' },
      { id: 'm8', word: 'Thành tâm', hanzi: '誠心', pinyin: 'chéngxīn', category: 'Statut', translationFr: 'Sincère, de tout cœur', morphemeBreakdown: [{ token: 'Thành', hanzi: '誠', gloss: 'Sincère' }, { token: 'tâm', hanzi: '心', gloss: 'Cœur' }], cefrLevel: 'B2' },
      { id: 'm9', word: 'Đồng tâm', hanzi: '同心', pinyin: 'tóngxīn', category: 'Relation', translationFr: 'Unanimes, d\'un même cœur', morphemeBreakdown: [{ token: 'Đồng', hanzi: '同', gloss: 'Même' }, { token: 'tâm', hanzi: '心', gloss: 'Cœur' }], cefrLevel: 'B2' },
      { id: 'm10', word: 'Trọng tâm', hanzi: '重心', pinyin: 'zhòngxīn', category: 'Lieu', translationFr: 'Point focal, centre de gravité', morphemeBreakdown: [{ token: 'Trọng', hanzi: '重', gloss: 'Lourd/Principal' }, { token: 'tâm', hanzi: '心', gloss: 'Centre' }], cefrLevel: 'C1' },
      { id: 'm11', word: 'Tĩnh tâm', hanzi: '靜心', pinyin: 'jìngxīn', category: 'Psyché', translationFr: 'Sérénité du cœur, méditation', morphemeBreakdown: [{ token: 'Tĩnh', hanzi: '靜', gloss: 'Calme' }, { token: 'tâm', hanzi: '心', gloss: 'Esprit' }], cefrLevel: 'C1' },
      { id: 'm12', word: 'Nhân tâm', hanzi: '人心', pinyin: 'rénxīn', category: 'Statut', translationFr: 'Cœur des hommes, bonté', morphemeBreakdown: [{ token: 'Nhân', hanzi: '人', gloss: 'Humain' }, { token: 'tâm', hanzi: '心', gloss: 'Cœur' }], cefrLevel: 'B2' },
      { id: 'm13', word: 'Quan tâm', hanzi: '關心', pinyin: 'guānxīn', category: 'Emotion', translationFr: 'S\'intéresser à, prendre soin', morphemeBreakdown: [{ token: 'Quan', hanzi: '關', gloss: 'Porter intérêt' }, { token: 'tâm', hanzi: '心', gloss: 'Cœur' }], cefrLevel: 'A2' },
      { id: 'm14', word: 'Quyết tâm', hanzi: '決心', pinyin: 'juéxīn', category: 'Action', translationFr: 'Déterminé, fermement résolu', morphemeBreakdown: [{ token: 'Quyết', hanzi: '決', gloss: 'Trancher' }, { token: 'tâm', hanzi: '心', gloss: 'Esprit' }], cefrLevel: 'B1' },
      { id: 'm15', word: 'Yên tâm', hanzi: '安心', pinyin: 'ānxīn', category: 'Emotion', translationFr: 'Tranquille, rassuré', morphemeBreakdown: [{ token: 'Yên', hanzi: '安', gloss: 'Paix' }, { token: 'tâm', hanzi: '心', gloss: 'Cœur' }], cefrLevel: 'A2' },
      { id: 'm16', word: 'Tâm can', hanzi: '心肝', pinyin: 'xīngān', category: 'Emotion', translationFr: 'Entrailles, précieux trésor', morphemeBreakdown: [{ token: 'Tâm', hanzi: '心', gloss: 'Cœur' }, { token: 'can', hanzi: '肝', gloss: 'Foie' }], cefrLevel: 'C2' },
      { id: 'm17', word: 'Tâm tư', hanzi: '心思', pinyin: 'xīnsī', category: 'Psyché', translationFr: 'Pensées intimes, préoccupation', morphemeBreakdown: [{ token: 'Tâm', hanzi: '心', gloss: 'Cœur' }, { token: 'tư', hanzi: '思', gloss: 'Penser' }], cefrLevel: 'B2' },
      { id: 'm18', word: 'Tâm phục', hanzi: '心服', pinyin: 'xīnfú', category: 'Relation', translationFr: 'Admirer sans réserve', morphemeBreakdown: [{ token: 'Tâm', hanzi: '心', gloss: 'Cœur' }, { token: 'phục', hanzi: '服', gloss: 'Se soumettre' }], cefrLevel: 'C1' },
      { id: 'm19', word: 'Tâm sự', hanzi: '心事', pinyin: 'xīnshì', category: 'Emotion', translationFr: 'Se confier, secrets du cœur', morphemeBreakdown: [{ token: 'Tâm', hanzi: '心', gloss: 'Cœur' }, { token: 'sự', hanzi: '事', gloss: 'Chose' }], cefrLevel: 'A2' },
      { id: 'm20', word: 'Tâm đắc', hanzi: '心得', pinyin: 'xīndé', category: 'Emotion', translationFr: 'Mouvement d\'adhésion profonde', morphemeBreakdown: [{ token: 'Tâm', hanzi: '心', gloss: 'Cœur' }, { token: 'đắc', hanzi: '得', gloss: 'Obtenir' }], cefrLevel: 'C1' },
      { id: 'm21', word: 'Tâm giao', hanzi: '心交', pinyin: 'xīnjiāo', category: 'Relation', translationFr: 'Ambiance de communion spirituelle', morphemeBreakdown: [{ token: 'Tâm', hanzi: '心', gloss: 'Cœur' }, { token: 'giao', hanzi: '交', gloss: 'Échanger' }], cefrLevel: 'C2' },
      { id: 'm22', word: 'Ác tâm', hanzi: '惡心', pinyin: 'èxīn', category: 'Statut', translationFr: 'Intention malveillante', morphemeBreakdown: [{ token: 'Ác', hanzi: '惡', gloss: 'Mauvais' }, { token: 'tâm', hanzi: '心', gloss: 'Cœur' }], cefrLevel: 'C1' },
      { id: 'm23', word: 'Chân tâm', hanzi: '衷心 / 真心', pinyin: 'zhēnxīn', category: 'Statut', translationFr: 'Sincérité absolue', morphemeBreakdown: [{ token: 'Chân', hanzi: '真', gloss: 'Vrai' }, { token: 'tâm', hanzi: '心', gloss: 'Cœur' }], cefrLevel: 'B2' },
      { id: 'm24', word: 'Băng tâm', hanzi: '冰心', pinyin: 'bīngxīn', category: 'Statut', translationFr: 'Cœur pur comme la glace', morphemeBreakdown: [{ token: 'Băng', hanzi: '冰', gloss: 'Glace' }, { token: 'tâm', hanzi: '心', gloss: 'Cœur' }], cefrLevel: 'C2' },
      { id: 'm25', word: 'Thiện tâm', hanzi: '善心', pinyin: 'shànxīn', category: 'Statut', translationFr: 'Bienveillance, cœur bon', morphemeBreakdown: [{ token: 'Thiện', hanzi: '善', gloss: 'Bien' }, { token: 'tâm', hanzi: '心', gloss: 'Cœur' }], cefrLevel: 'B2' },
      { id: 'm26', word: 'Phản tâm', hanzi: '反心', pinyin: 'fǎnxīn', category: 'Psyché', translationFr: 'Intention de révolte', morphemeBreakdown: [{ token: 'Phản', hanzi: '反', gloss: 'Opposer' }, { token: 'tâm', hanzi: '心', gloss: 'Cœur' }], cefrLevel: 'C2' },
      { id: 'm27', word: 'Hướng tâm', hanzi: '向心', pinyin: 'xiàngxīn', category: 'Lieu', translationFr: 'Centripète, dirigé vers le centre', morphemeBreakdown: [{ token: 'Hướng', hanzi: '向', gloss: 'Diriger' }, { token: 'tâm', hanzi: '心', gloss: 'Centre' }], cefrLevel: 'C1' },
      { id: 'm28', word: 'Li tâm', hanzi: '離心', pinyin: 'líxīn', category: 'Lieu', translationFr: 'Centrifuge', morphemeBreakdown: [{ token: 'Li', hanzi: '離', gloss: 'S\'éloigner' }, { token: 'tâm', hanzi: '心', gloss: 'Centre' }], cefrLevel: 'C1' },
      { id: 'm29', word: 'Bi tâm', hanzi: '悲心', pinyin: 'bēixīn', category: 'Emotion', translationFr: 'Compassion bouddhique', morphemeBreakdown: [{ token: 'Bi', hanzi: '悲', gloss: 'Pitié' }, { token: 'tâm', hanzi: '心', gloss: 'Cœur' }], cefrLevel: 'C2' },
      { id: 'm30', word: 'Khổ tâm', hanzi: '苦心', pinyin: 'kǔxīn', category: 'Emotion', translationFr: 'Peine de cœur, tourment', morphemeBreakdown: [{ token: 'Khổ', hanzi: '苦', gloss: 'Amer' }, { token: 'tâm', hanzi: '心', gloss: 'Cœur' }], cefrLevel: 'B2' }
    ]
  }
];

export const HanVietExplorer: React.FC = () => {
  const [selectedRootId, setSelectedRootId] = useState<string>('root-than');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedWordId, setSelectedWordId] = useState<string | null>(null);

  const currentRoot = useMemo(() => {
    return HAN_VIET_ROOTS_DATABASE.find(r => r.id === selectedRootId) || HAN_VIET_ROOTS_DATABASE[0];
  }, [selectedRootId]);

  const categories = useMemo(() => {
    const set = new Set<string>();
    currentRoot.derivedWords.forEach(w => set.add(w.category));
    return ['ALL', ...Array.from(set)];
  }, [currentRoot]);

  const filteredWords = useMemo(() => {
    return currentRoot.derivedWords.filter(w => {
      const matchCat = selectedCategory === 'ALL' || w.category === selectedCategory;
      const matchSearch =
        searchQuery.trim() === '' ||
        w.word.toLowerCase().includes(searchQuery.toLowerCase()) ||
        w.translationFr.toLowerCase().includes(searchQuery.toLowerCase()) ||
        w.hanzi.includes(searchQuery);
      return matchCat && matchSearch;
    });
  }, [currentRoot, selectedCategory, searchQuery]);

  React.useEffect(() => {
    if (selectedWordId && !filteredWords.some(w => w.id === selectedWordId)) {
      setSelectedWordId(null);
    }
  }, [filteredWords, selectedWordId]);

  const activeWordDetail = useMemo(() => {
    if (selectedWordId) {
      const matchInFiltered = filteredWords.find(w => w.id === selectedWordId);
      if (matchInFiltered) return matchInFiltered;
    }
    return filteredWords[0] || null;
  }, [selectedWordId, filteredWords]);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Banner */}
      <div className="bg-slate-950/90 border border-emerald-500/40 rounded-3xl p-6 shadow-2xl relative overflow-hidden glass-card-glow-emerald">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-emerald-950 border border-emerald-500/50 rounded-2xl text-emerald-300 shadow-md">
              <Network className="w-6 h-6 text-emerald-400 animate-pulse" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400 bg-emerald-950 border border-emerald-800 px-2.5 py-0.5 rounded-full">
                Moteur R1 — Déconstruction Morphologique Hán-Việt
              </span>
              <h2 className="text-xl font-black text-slate-100 mt-1 flex items-center space-x-2">
                <span>Arbre Génératif de Racine Sino-Vietnamienne</span>
              </h2>
            </div>
          </div>

          <div className="text-xs font-mono text-emerald-300 bg-emerald-950/90 px-3.5 py-1.5 rounded-xl border border-emerald-800 flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>1 Racine R1 ➔ {currentRoot.derivedWords.length}+ Mots Dérivés Unlocked</span>
          </div>
        </div>

        {/* Root Selector Bar */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {HAN_VIET_ROOTS_DATABASE.map(root => (
            <button
              key={root.id}
              onClick={() => {
                setSelectedRootId(root.id);
                setSelectedCategory('ALL');
                setSelectedWordId(null);
              }}
              className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between shadow-md ${
                selectedRootId === root.id
                  ? 'bg-emerald-950 border-emerald-400 text-emerald-200 ring-1 ring-emerald-500/40 scale-[1.02]'
                  : 'bg-slate-900/90 border-slate-800 text-slate-400 hover:border-emerald-700 hover:bg-slate-850'
              }`}
            >
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-lg font-black text-rose-300 font-mono">{root.rootWord}</span>
                  <span className="text-base font-bold text-amber-300">({root.hanzi})</span>
                </div>
                <span className="text-[11px] text-slate-300 block truncate">{root.meaningFr}</span>
              </div>
              <span className="text-xs font-mono font-bold px-2 py-1 bg-slate-950 border border-emerald-900 rounded-lg text-emerald-400">
                {root.derivedWords.length} mots
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Root Etymology & Info Card */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-lg">
        <div className="space-y-1">
          <div className="flex items-center space-x-3">
            <span className="text-3xl font-black text-emerald-300 font-mono">{currentRoot.rootWord}</span>
            <span className="text-3xl font-black text-rose-400">{currentRoot.hanzi}</span>
            <span className="text-xs font-mono text-slate-400 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
              Pinyin : {currentRoot.pinyin}
            </span>
          </div>
          <p className="text-xs text-slate-300 font-semibold">{currentRoot.etymology}</p>
        </div>

        {/* Search & Category Filter */}
        <div className="w-full md:w-auto flex flex-col sm:flex-row items-center gap-2">
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Filtrer un mot dérivé..."
              className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-800 focus:border-emerald-500 text-xs text-slate-200 rounded-xl outline-none"
            />
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-1.5 bg-slate-950 p-1.5 rounded-2xl border border-slate-800/80">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 text-xs font-mono font-bold rounded-xl transition-all cursor-pointer ${
              selectedCategory === cat
                ? 'bg-rose-950 border border-rose-500 text-rose-200 shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            {cat === 'ALL' ? `🌿 Tous les embranchements (${currentRoot.derivedWords.length})` : cat}
          </button>
        ))}
      </div>

      {/* Root-to-Branch Visual Tree Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Branch Word List (2 Cols) */}
        <div className="lg:col-span-2 space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-400 font-mono px-1">
            <span>Mots Dérivés de la Racine {currentRoot.rootWord} ({filteredWords.length})</span>
            <span>Cliquez sur une branche pour déconstruire</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[500px] overflow-y-auto pr-1">
            {filteredWords.map(w => {
              const isSelected = activeWordDetail?.id === w.id;
              return (
                <button
                  key={w.id}
                  onClick={() => setSelectedWordId(w.id)}
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between space-y-2 shadow-sm ${
                    isSelected
                      ? 'bg-emerald-950/90 border-emerald-400 text-emerald-100 shadow-md ring-1 ring-emerald-500/50 scale-[1.01]'
                      : 'bg-slate-950/80 border-slate-800 text-slate-300 hover:border-emerald-700 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-base font-black text-rose-300">{w.word}</span>
                        <span className="text-xs font-bold text-amber-300 font-mono">({w.hanzi})</span>
                      </div>
                      <span className="text-xs font-semibold text-slate-200">{w.translationFr}</span>
                    </div>

                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 bg-slate-900 text-teal-300 rounded border border-slate-800">
                      {w.cefrLevel}
                    </span>
                  </div>

                  {/* Micro Breakdown Tokens */}
                  <div className="flex flex-wrap gap-1 pt-1 font-mono text-[10px]">
                    {w.morphemeBreakdown.map((mb, idx) => (
                      <span key={idx} className="px-1.5 py-0.5 bg-slate-900 border border-slate-800 rounded text-slate-300">
                        {mb.token} ({mb.hanzi}) = {mb.gloss}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Detailed Morphemic Deconstruction Panel (1 Col) */}
        {activeWordDetail && (
          <div className="bg-slate-950/90 border border-emerald-500/40 rounded-3xl p-6 space-y-5 shadow-2xl backdrop-blur-xl glass-card-glow">
            <div className="border-b border-emerald-900/60 pb-3 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 bg-emerald-950 border border-emerald-800 px-2 py-0.5 rounded">
                  Fiche de Déconstruction
                </span>
                <h3 className="text-2xl font-black text-rose-300 mt-1">{activeWordDetail.word}</h3>
              </div>
              <AudioButton text={activeWordDetail.word} size="md" />
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="flex justify-between items-center bg-slate-900 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-400">Caractères Hán (漢字) :</span>
                <span className="text-lg font-black text-amber-300">{activeWordDetail.hanzi}</span>
              </div>

              <div className="flex justify-between items-center bg-slate-900 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-400">Pinyin Chinois :</span>
                <span className="text-slate-200 font-bold">{activeWordDetail.pinyin}</span>
              </div>

              <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 space-y-1">
                <span className="text-slate-400 block text-[10px]">Traduction C2 Idiomatique :</span>
                <span className="text-sm font-bold text-emerald-300">{activeWordDetail.translationFr}</span>
              </div>
            </div>

            {/* Tree Branch Composition Breakdown */}
            <div className="bg-slate-900/90 border border-emerald-900/80 rounded-2xl p-4 space-y-2">
              <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-wider block">
                🧩 Décomposition Morphémique Racinaire :
              </span>

              <div className="space-y-2">
                {activeWordDetail.morphemeBreakdown.map((mb, idx) => (
                  <div key={idx} className="flex items-center justify-between bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-xs">
                    <div className="flex items-center space-x-2">
                      <span className="w-5 h-5 rounded-full bg-rose-950 border border-rose-700 text-rose-300 font-mono text-[10px] flex items-center justify-center font-bold">
                        {idx + 1}
                      </span>
                      <span className="font-bold text-slate-100">{mb.token}</span>
                      <span className="text-amber-300 font-bold font-mono">({mb.hanzi})</span>
                    </div>
                    <span className="text-slate-400 font-mono text-[11px]">{mb.gloss}</span>
                  </div>
                ))}
              </div>
            </div>

            {activeWordDetail.hanoiNote && (
              <div className="bg-amber-950/40 border border-amber-800/50 rounded-xl p-3 text-xs space-y-1">
                <span className="text-amber-400 font-bold text-[10px] uppercase tracking-wider block">
                  🗣️ Contextualisation Dialectale Hanoï :
                </span>
                <p className="text-slate-300 leading-relaxed">{activeWordDetail.hanoiNote}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default HanVietExplorer;
