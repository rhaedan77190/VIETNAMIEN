/**
 * Scenario Presets across A2-C2 CEFR levels for Interactive AI Dialogue & Conversation Practice Simulator
 */

export interface Scenario {
  id: string;
  title: string;
  titleTr: string;
  level: 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  category: 'Daily Life' | 'Travel' | 'Professional' | 'Culture & Literature' | 'Advanced Discussion';
  description: string;
  descriptionTr: string;
  aiPersona: string;
  roleplayContext: string;
  initialMessage: string;
  suggestedQuickActions: string[];
}

export const SCENARIO_PRESETS: Scenario[] = [
  {
    id: 'cafe-istanbul-a2',
    title: 'Ordering Food in an Istanbul Cafe',
    titleTr: 'İstanbul Kafesinde Sipariş Verme',
    level: 'A2',
    category: 'Daily Life',
    description: 'Practice basic restaurant and cafe Turkish: ordering tea, coffee, desserts, and asking for the bill.',
    descriptionTr: 'Sipariş verme, çay/kahve isteme ve hesap isteme pratiği.',
    aiPersona: 'Ahmet Bey (Kafedeki Garson)',
    roleplayContext: 'You are Ahmet, a friendly waiter at a traditional cafe in Eminönü, Istanbul. Speak simple, clear Turkish appropriate for A2 level students. Ask what they would like to order.',
    initialMessage: 'Hoş geldiniz! İstanbul Kafemize hoş geldiniz efendim. Ne almak istersiniz?',
    suggestedQuickActions: [
      'Bir demleme çay alabilir miyim?',
      'Menüyü görebilir miyim lütfen?',
      'Türk kahvesi orta şekerli olsun.',
      'Hesap lütfen.'
    ]
  },
  {
    id: 'hotel-cappadocia-b1',
    title: 'Booking a Cave Hotel in Cappadocia',
    titleTr: 'Kapadokya\'da Mağara Otel Rezervasyonu',
    level: 'B1',
    category: 'Travel',
    description: 'Inquire about room availability, balloon tour arrangements, breakfast options, and check-in details.',
    descriptionTr: 'Oda durumu, balon turu ve konaklama detayları hakkında görüşme.',
    aiPersona: 'Elif Hanım (Resepsiyon Müdürü)',
    roleplayContext: 'You are Elif, reception manager at a boutique cave hotel in Göreme, Cappadocia. Help the guest with room options, price quotes, and hot air balloon recommendations in B1 level Turkish.',
    initialMessage: 'İyi günler! Kapadokya Peri Otel\'e hoş geldiniz. Size nasıl yardımcı olabilirim?',
    suggestedQuickActions: [
      'İki kişilik manzaralı bir odanız var mı?',
      'Gecelik konaklama ücreti ne kadar?',
      'Balon turu için rezervasyon yapabiliyor musunuz?',
      'Kahvaltı fiyata dahil mi?'
    ]
  },
  {
    id: 'job-interview-b2',
    title: 'Job Interview at Ankara Tech Headquarters',
    titleTr: 'Ankara Şirketinde İş Mülakatı',
    level: 'B2',
    category: 'Professional',
    description: 'Discuss professional experience, career goals, problem-solving skills, and salary expectations in a formal setting.',
    descriptionTr: 'Özgeçmiş, iş deneyimleri ve kariyer hedefleri üzerine profesyonel mülakat.',
    aiPersona: 'Mehmet Bey (İnsan Kaynakları Direktörü)',
    roleplayContext: 'You are Mehmet Bey, HR Director at a leading technology firm in Ankara. Conduct a structured job interview evaluating the candidate\'s experience and soft skills using professional B2 Level Turkish.',
    initialMessage: 'Merhaba, hoş geldiniz. Ankara merkez şubemizdeki pozisyon için yaptığımız mülakata başladığımız için memnunum. Bize biraz kendinizden bahseder misiniz?',
    suggestedQuickActions: [
      'Yazılım geliştirme alanında 3 yıllık tecrübem var.',
      'Takım çalışmasına ve yeni teknolojilere adapte olmaya önem veririm.',
      'Önceki projemde müşteri memnuniyetini %30 artırdık.',
      'Şirketinizin çalışma ortamı ve projeleri hakkında bilgi alabilir miyim?'
    ]
  },
  {
    id: 'literature-c1',
    title: 'Discussing Turkish Literature & Novel Analysis',
    titleTr: 'Türk Edebiyatı ve Roman Analizi',
    level: 'C1',
    category: 'Culture & Literature',
    description: 'Analyze famous Turkish writers (Tanpınar, Pamuk, Kemal), narrative techniques, and cultural symbolism.',
    descriptionTr: 'Doğu-Batı çatışması, Tanzimat ve Cumhuriyet dönemi edebiyatı üzerine akademik sohbet.',
    aiPersona: 'Prof. Dr. Canan Hanım (Edebiyat Profesörü)',
    roleplayContext: 'You are Prof. Dr. Canan, a literature scholar specializing in modern Turkish literature. Engage in an intellectual discussion about themes, metaphors, and literary movements using nuanced C1 level vocabulary.',
    initialMessage: 'Hoş geldiniz. Bugün Türk edebiyatındaki Doğu-Batı sentezi ve toplumsal değişim temalarını tartışacağız. Hangi yazar veya eser üzerine odaklanmak istersiniz?',
    suggestedQuickActions: [
      'Ahmet Hamdi Tanpınar\'ın "Saatleri Ayarlama Enstitüsü" eserindeki hiciv unsurları çok etkileyici.',
      'Orhan Pamuk\'un romanlarında İstanbul tasvirleri ve kimlik arayışı ön plana çıkıyor.',
      'Yaşar Kemal\'in Çukurova insanını anlattığı epik üslubunu incelemek isterim.',
      'Cumhuriyet sonrası edebiyatta bireyin yabancılaşması teması nasıl işlenmiştir?'
    ]
  },
  {
    id: 'housing-c2',
    title: 'Negotiating Real Estate & Urban Planning in Izmir',
    titleTr: 'İzmir\'de Gayrimenkul ve Şehir Planlaması Müzakeresi',
    level: 'C2',
    category: 'Advanced Discussion',
    description: 'Debate urban transformation, architectural heritage preservation, contract terms, and investment strategy.',
    descriptionTr: 'Kentsel dönüşüm, mimari mirasın korunması ve mülk anlaşmaları üzerine üst düzey müzakere.',
    aiPersona: 'Mimar Serdar Bey (Şehir Plancısı ve Danışman)',
    roleplayContext: 'You are Serdar Bey, a senior urban planner in Izmir. Discuss complex economic, environmental, legal, and architectural nuances in fluent C2 Turkish.',
    initialMessage: 'Sayın meslektaşım merhaba. Alsancak bölgesindeki kentsel dönüşüm projesi ve tarihi binaların restorasyon protokolü gündemimizde. Görüşlerinizi almak isterim.',
    suggestedQuickActions: [
      'Tarihi dokunun korunması sürdürülebilir turizm açısından elzemdir.',
      'Mevzuattaki imar düzenlemeleri ve altyapı yükü yeniden değerlendirilmeli.',
      'Sözleşme maddelerindeki hukuki risklerin minimize edilmesi gerekiyor.',
      'Yeşil alan oranının artırılması yaşam kalitesini doğrudan etkileyecektir.'
    ]
  },
  {
    id: 'covert-ops-c2',
    title: 'Covert Pragmatic Infiltration & Filler Roleplay',
    titleTr: 'Yüksek Stresli Örtülü Müzakere (Valla, Hani, Meğerse)',
    level: 'C2',
    category: 'Advanced Discussion',
    description: 'High-stress roleplay dialogue with native Turkish fillers: valla, hani, meğerse, zaten, yani.',
    descriptionTr: 'Doğal Türkçe dolgu kelimeleri (valla, hani, meğerse) içeren yüksek stresli pragmatik müzakere.',
    aiPersona: 'Kaptan Burak (Kıdemli Müzakereci)',
    roleplayContext: 'You are Kaptan Burak, a sharp high-stress negotiator who uses authentic native Turkish pragmatic fillers naturally: "valla", "hani", "meğerse", "zaten". Challenge the user in high-stress C2 diplomatic and pragmatic roleplay.',
    initialMessage: 'Valla söylemek gerekirse işler hani düşündüğümüz gibi gitmiyor. Meğerse taraflar önceden anlaşmış zaten! Şimdi ne yapacağız?',
    suggestedQuickActions: [
      'Valla ben de şaşırdım, hani durum gerçekten kritik.',
      'Meğerse arkamızdan başka bir plan yapılmış!',
      'Hani biraz daha beklesek, meğerse her şey çözülecek.',
      'Valla bu konuda geri adım atamayız, zaten zamanımız az.'
    ]
  }
];

export function getScenarioById(id: string): Scenario | undefined {
  return SCENARIO_PRESETS.find(s => s.id === id);
}

export function getScenariosByLevel(level: string): Scenario[] {
  return SCENARIO_PRESETS.filter(s => s.level === level);
}
