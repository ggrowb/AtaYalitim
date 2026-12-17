export const SITE = {
  name: 'Ata Yalıtım İnşaat',
  shortName: 'Ata Yalıtım',
  foundedYear: 1980,
  experienceLabel: '40+ Yıllık Tecrübe',
  tagline: "1980'den Bu Yana Ankara'da Kalıcı Su Yalıtımı ve Yapı İzolasyonu",
  phoneDisplay: '0506 309 08 06',
  phoneInternational: '+90 506 309 08 06',
  phoneHref: 'tel:+905063090806',
  whatsappHref:
    'https://wa.me/905063090806?text=Merhaba%2C%20atayalitiminsaat.com%20sitesinden%20ula%C5%9F%C4%B1yorum.',
  email: 'iletisim@atayalitiminsaat.com',
  emailHref: 'mailto:iletisim@atayalitiminsaat.com',
  address: 'Cumhuriyet Mahallesi, 5427. Sokak No: 1/20, 06370 Yenimahalle / Ankara',
  addressShort: 'Cumhuriyet Mah., 5427. Sk. No:1/20, Yenimahalle / Ankara',
  serviceArea:
    "Ağırlıklı olarak Çankaya ve Yenimahalle olmak üzere Ankara'nın tüm ilçeleri (Ar-Ge ürünü ve proje danışmanlığı Türkiye geneli).",
  workingHours: 'Pazartesi – Pazar: 08:00 – 19:00',
  workingHoursShort: 'Her Gün 08:00 – 19:00',
  mapsDirectionsUrl:
    'https://maps.google.com/?q=Cumhuriyet+Mahallesi+5427.+Sokak+No+1/20+Yenimahalle+Ankara',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Cumhuriyet+Mahallesi+5427.+Sokak+No+1/20+Yenimahalle+Ankara&hl=tr&z=16&output=embed',
  manifestoLead: 'Su yalıtımında işi malzeme değil, uygulama belirler.',
  manifestoBody:
    'Aynı malzeme iki farklı ekibin elinde iki farklı sonuç verir. Bir membranın bindirmesi, bir giderin çevresi, bir parapetin dibi doğru yapılmazsa en pahalı malzeme dahi sonuç vermez.',
} as const;

export const PARTNER_BRANDS = [
  {
    name: 'KÖSTER',
    subtitle: 'Alman Yapı Kimyasalları',
    focus: 'Kristalize sistemler, poliüretan enjeksiyon ve temel/perde yalıtımı',
  },
  {
    name: 'WEBER SAINT-GOBAIN',
    subtitle: 'Fransız Yapı Sistemleri',
    focus: 'Çimento esaslı elastik su yalıtımı, tamir harçları ve cephe çözümleri',
  },
  {
    name: 'MAPEI',
    subtitle: 'İtalyan Mühendislik Ürünleri',
    focus: 'Havuz, teras, dilatasyon ve endüstriyel zemin sistemleri',
  },
  {
    name: 'SIKA',
    subtitle: 'İsviçre İzolasyon Teknolojisi',
    focus: 'TPO/PVC membranlar, derz sızdırmazlık ve yapısal güçlendirme',
  },
] as const;

export type DisciplineCategory =
  | 'all'
  | 'su-drenaj'
  | 'membran-cati'
  | 'havuz-zemin'
  | 'tavan-tadilat';

export interface Discipline {
  id: string;
  code: string;
  title: string;
  category: Exclude<DisciplineCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  highlights: string[];
  applicationScope: string;
}

export const DISCIPLINE_CATEGORIES: { id: DisciplineCategory; label: string }[] = [
  { id: 'all', label: 'Tümü (12)' },
  { id: 'su-drenaj', label: 'Su Yalıtımı & Drenaj' },
  { id: 'membran-cati', label: 'Membran & Kenet Çatı' },
  { id: 'havuz-zemin', label: 'Havuz, Zemin & Polyurea' },
  { id: 'tavan-tadilat', label: 'Tavan & Villa Tadilatı' },
];

export const DISCIPLINES: Discipline[] = [
  {
    id: 'su-yalitim-sistemleri',
    code: '01',
    title: 'Su Yalıtım Sistemleri',
    category: 'su-drenaj',
    categoryLabel: 'Su Yalıtımı & Drenaj',
    summary:
      'Teras, çatı, bodrum, banyo, asansör kuyusu ve negatif basınçlı alanlarda yerinde keşfe dayalı kalıcı sızdırmazlık ve poliüretan enjeksiyon çözümleri.',
    highlights: [
      'Teras, çatı ve ıslak hacim detay çözümleri',
      'Asansör kuyusu ve bodrum negatif su yalıtımı',
      'Aktif sızıntılarda yüksek basınçlı poliüretan enjeksiyon',
    ],
    applicationScope: 'Konut, Site, Ticari Bina',
  },
  {
    id: 'temel-su-yalitimi-ve-drenaj',
    code: '02',
    title: 'Temel Su Yalıtımı ve Drenaj',
    category: 'su-drenaj',
    categoryLabel: 'Su Yalıtımı & Drenaj',
    summary:
      'Temel altı ve perde duvar yalıtımı, drenaj levhası, çevre ve bahçe drenaj hatları ile mevcut binalarda içeriden enjeksiyon ve temel onarımı.',
    highlights: [
      'Temel altı bohçalama & perde duvar su yalıtımı',
      'Drenaj levhası, çevre ve bahçe drenaj hatları',
      'Mevcut binalarda içeriden enjeksiyon ile temel onarımı',
    ],
    applicationScope: 'Yeni İnşaat & Mevcut Yapı',
  },
  {
    id: 'dilatasyon-su-yalitimi',
    code: '03',
    title: 'Dilatasyon Su Yalıtımı',
    category: 'su-drenaj',
    categoryLabel: 'Su Yalıtımı & Drenaj',
    summary:
      'Bloklar arası yapısal hareket derzlerinde yüksek uzama kapasiteli esnek mastik ve epoksi ankrajlı dilatasyon bandı sistemleri.',
    highlights: [
      'Yapısal hareketlere uyumlu elastik dilatasyon bantları',
      'Yüksek dayanımlı poliüretan/MS polimer derz mastikleri',
      'Teras, cephe ve otopark geçiş derzlerinde sızdırmazlık',
    ],
    applicationScope: 'Site Blokları & AVM / Otopark',
  },
  {
    id: 'otopark-ve-garaj-su-yalitimi',
    code: '04',
    title: 'Otopark ve Garaj Su Yalıtımı',
    category: 'su-drenaj',
    categoryLabel: 'Su Yalıtımı & Drenaj',
    summary:
      'Kapalı otoparklarda perde, tavan, zemin ve dilatasyon kaynaklı su sızıntılarına otoparkı kullanıma kapatmadan bölüm bölüm mühendislik müdahalesi.',
    highlights: [
      'Otoparkı kapatmadan etaplı ve planlı uygulama',
      'Tavan, perde duvar, zemin ve dilatasyon sızıntı giderimi',
      'Araç trafiğine ve kimyasal yüklere dayanıklı kaplama',
    ],
    applicationScope: 'Kapalı Otopark & Garaj',
  },
  {
    id: 'bitumlu-ve-tpo-membran',
    code: '05',
    title: 'Bitümlü Membran & TPO Membran',
    category: 'membran-cati',
    categoryLabel: 'Membran & Kenet Çatı',
    summary:
      'APP/SBS katkılı bitümlü membran uygulamaları ve güneşe açık geniş çatılarda sıcak hava kaynaklı uzun ömürlü TPO sentetik membran sistemleri.',
    highlights: [
      'APP ve SBS esaslı çift kat bitümlü membran bindirme detayı',
      'UV dayanımlı sıcak hava kaynaklı TPO sentetik membran',
      'Parapet dibi, süzgeç ve baca kenarı kritik detay işçiliği',
    ],
    applicationScope: 'Geniş Çatı & Endüstriyel Tesis',
  },
  {
    id: 'kenet-cati-sistemleri',
    code: '06',
    title: 'Kenet Çatı Sistemleri',
    category: 'membran-cati',
    categoryLabel: 'Membran & Kenet Çatı',
    summary:
      'Vidasız, gizli klipsli, ölçüye özel tek parça uzun kenet paneller; ısı yalıtımı ve havalandırma katmanlarıyla birlikte komple çatı sistemi.',
    highlights: [
      'Vidasız, gizli klipsli sızdırmaz kenet birleşimi',
      'Galvaniz, alüminyum ve titanyum çinko panel seçenekleri',
      'Isı yalıtımı, buhar dengeleyici ve çatı havalandırması',
    ],
    applicationScope: 'Villa, Modern Çatı & Ticari Yapı',
  },
  {
    id: 'havuz-yalitimi',
    code: '07',
    title: 'Havuz Yalıtımı',
    category: 'havuz-zemin',
    categoryLabel: 'Havuz, Zemin & Polyurea',
    summary:
      'Betonarme yüzme havuzları, taşma detaylı ve süs/peyzaj havuzları, spa/jakuzi, denge deposu ile skimmer, nozul ve aydınlatma nişi sızdırmazlığı.',
    highlights: [
      'Yüzme, taşmalı, süs/peyzaj havuzu ve spa/jakuzi',
      'Skimmer, nozul, aydınlatma nişi ve denge deposu detayı',
      'Yüksek su basıncına ve havuz kimyasallarına dayanım',
    ],
    applicationScope: 'Villa, Otel, Spor Tesisi',
  },
  {
    id: 'zemin-kaplama-sistemleri',
    code: '08',
    title: 'Zemin Kaplama Sistemleri',
    category: 'havuz-zemin',
    categoryLabel: 'Havuz, Zemin & Polyurea',
    summary:
      'Mimari mikro beton ve metalik epoksi uygulamalardan multilayer, self-leveling ve kimyasala dayanıklı endüstriyel zemin sistemlerine kadar eksiksiz çözümler.',
    highlights: [
      'Mikro beton ve dekoratif metalik epoksi zeminler',
      'Multilayer ve self-leveling epoksi kaplama sistemleri',
      'Kimyasala ve ağır aşınmaya dayanıklı endüstriyel zeminler',
    ],
    applicationScope: 'Fabrika, Depo, Showroom, Villa',
  },
  {
    id: 'polyurea-kaplama-sistemleri',
    code: '09',
    title: 'Polyurea Kaplama Sistemleri',
    category: 'havuz-zemin',
    categoryLabel: 'Havuz, Zemin & Polyurea',
    summary:
      'Saf polyurea teknolojisiyle yüksek basınçlı özel makinelerde püskürtülen, ek yersiz, saniyeler içinde kürlenen yüksek elastikiyetli koruma.',
    highlights: [
      'Ek yersiz, yekpare saf polyurea su ve aşınma bariyeri',
      'Hızlı kürlenme ile minimum saha bekleme süresi',
      'Çatı, havuz, otopark ve endüstriyel zemin uygulamaları',
    ],
    applicationScope: 'Teras, Havuz, Otopark, Endüstri',
  },
  {
    id: 'poliuretan-sprey-kopuk',
    code: '10',
    title: 'Poliüretan Sprey Köpük',
    category: 'membran-cati',
    categoryLabel: 'Membran & Kenet Çatı',
    summary:
      'Çatı, duvar, bodrum tavanı ve mekanik tesisatlarda ısı köprüsü bırakmadan yüzeye tam yapışan, boşluksuz ısı ve su yalıtımı uygulaması.',
    highlights: [
      'Ek yeri ve ısı köprüsü oluşturmayan yekpare püskürtme',
      'Çatı arası, cephe, bodrum ve tesisat yalıtımı',
      'Yüksek ısıl verimlilik ve nem kontrolü',
    ],
    applicationScope: 'Çatı, Duvar, Bodrum, Tesisat',
  },
  {
    id: 'asma-tavan-sistemleri',
    code: '11',
    title: 'Asma Tavan Sistemleri',
    category: 'tavan-tadilat',
    categoryLabel: 'Tavan & Villa Tadilatı',
    summary:
      'Ticari, ofis ve konut mekanlarında ses kontrolü ve modern mimari görünüm için akustik, alüminyum, metal, gergi, mesh, petek ve baffle tavan sistemleri.',
    highlights: [
      'Akustik, baffle, petek ve mesh mimari tavan çözümleri',
      'Alüminyum, metal ve gergi tavan sistemleri',
      'Aydınlatma ve tesisat entegrasyonuna uygun montaj',
    ],
    applicationScope: 'Ofis, Ticari Mekan & Villa',
  },
  {
    id: 'villa-tadilati',
    code: '12',
    title: 'Villa Tadilatı',
    category: 'tavan-tadilat',
    categoryLabel: 'Tavan & Villa Tadilatı',
    summary:
      'Teras, çatı ve cephe su yalıtımı, ıslak hacim yenileme, zemin kaplama ve tavan/akustik işlerinin tek mühendislik iş programında anahtar teslim yönetimi.',
    highlights: [
      'Çatı, teras ve cephe su yalıtımının tek elden çözümü',
      'Islak hacim, zemin ve asma tavan yenileme koordinasyonu',
      'Planlı iş programı, tek sorumlu ekip ve temiz teslim',
    ],
    applicationScope: 'Müstakil Villa & Özel Konut',
  },
];

export const WATERPROOF_008 = {
  name: 'Waterproof Beton - 008',
  subtitle: 'Beton Güçlendirici · Nano Teknoloji Kristalize Solüsyon',
  badge: 'ATA YALITIM AR-GE ÜRÜNÜ',
  lead: 'Betonun kılcal gözeneklerine derinlemesine nüfuz ederek kalıcı kristal ağ oluşturan, 0,4 mm’ye kadar kılcal çatlakları onaran ve kendi kendini iyileştirme özelliğine sahip nano teknoloji beton güçlendirici.',
  keyMetrics: [
    { label: 'Çatlak Onarımı', value: '0,4 mm', detail: 'Kılcal çatlaklarda sürekli kendini iyileştirme' },
    { label: 'Ambalaj Seçenekleri', value: '5 L / 20 L', detail: 'Proje ölçeğine uygun hazır ambalaj' },
    { label: 'Uygulama Biçimi', value: 'Tek Adım', detail: 'Kuru veya rutubetli beton yüzeylere doğrudan' },
    { label: 'Yüzey Etkisi', value: 'Nefes Alan', detail: 'Yanıcı değil, estetik dokuyu bozmaz' },
  ],
  advantages: [
    {
      title: '0,4 mm Kılcal Çatlak Onarımı',
      description:
        'Beton içindeki nemle reaksiyona girerek 0,4 mm genişliğe kadar kılcal çatlakları kristalize yapı ile kapatır ve sürekli kendi kendini iyileştirir.',
    },
    {
      title: 'Basınç Mukavemeti & Tozuma Önleme',
      description:
        'Beton matrisini yoğunlaştırarak basınç dayanımını artırır, donma-çözülme döngülerine direnç kazandırır ve yüzey tozumayı engeller.',
    },
    {
      title: 'Donatı Korozyon Koruması',
      description:
        'Suyun betonarme içindeki çelik donatılara ulaşmasını keserek korozyonu önler; tuz, asit ve klorür saldırılarına karşı yapı ömrünü uzatır.',
    },
    {
      title: 'Nefes Alan Kalıcı Kristal Bariyer',
      description:
        'Yüzeyde soyulabilecek film tabakası oluşturmaz; buhar geçirgenliğini korur, bozulmaz, yanıcı değildir ve mimari görünümü değiştirmez.',
    },
    {
      title: 'Kuru veya Rutubetli Yüzeye Tek Adım',
      description:
        'Şantiye veya mevcut yapılarda kuru ya da nemli beton yüzeylere tek aşamada pratik biçimde uygulanabilir.',
    },
    {
      title: 'Çok Sektörlü Mühendislik Kullanımı',
      description:
        'Konut bodrumlarından endüstriyel otoparklara, su depolarından köprü ve tünel altyapılarına kadar geniş kullanım alanına sahiptir.',
    },
  ],
  sectors: [
    {
      name: 'Konut & Bina',
      areas: 'Bodrum katları, çatı altı betonarme döşemeler, dış cephe beton yüzeyler',
    },
    {
      name: 'Ticari & Endüstriyel',
      areas: 'Kapalı otoparklar, garajlar, fabrika zeminleri ve üretim tesisleri',
    },
    {
      name: 'Su Yapıları',
      areas: 'Su depoları, sarnıçlar, baraj yapıları ve deniz/kıyı betonarme yapıları',
    },
    {
      name: 'Altyapı',
      areas: 'Köprüler, karayolları, tüneller ve metro betonarme elemanları',
    },
  ],
  specsTable: [
    { property: 'Ürün Sınıfı', value: 'Nano teknoloji kristalize beton katkısı ve yüzey koruma solüsyonu' },
    { property: 'Geliştirici', value: 'Ata Yalıtım İnşaat (Kendi Ar-Ge Ürünü)' },
    { property: 'Kılcal Çatlak Kapatma', value: '0,4 mm genişliğe kadar kendi kendini iyileştirme' },
    { property: 'Yüzey Uygunluğu', value: 'Kuru veya rutubetli beton yüzeylere tek adımda uygulama' },
    { property: 'Kimyasal & Çevresel Direnç', value: 'Donma-çözülme döngüsü, tuz, asit ve klorürlere dayanıklı' },
    { property: 'Yangın & Estetik Davranış', value: 'Yanıcı değildir · Nefes alan kristal yapı · Görünümü bozmaz' },
    { property: 'Ambalaj Seçenekleri', value: '5 L ve 20 L bidon' },
    { property: 'Tedarik & Danışmanlık', value: 'Ankara merkezli, Türkiye geneli tedarik ve teknik destek' },
  ],
} as const;

export const PRINCIPLES = [
  {
    code: '01',
    title: 'Müşteri Memnuniyeti',
    description:
      'Beklentiyi doğru anlar, şantiye ve yapı gerçekleriyle uyumlu biçimde işi o beklentiye göre eksiksiz teslim ederiz.',
  },
  {
    code: '02',
    title: 'Dürüstlük',
    description:
      'İhtiyacı olduğundan farklı göstermeyiz; gereksiz işlem önermeden neyin gerçekten gerekli olduğunu açıkça söyleriz.',
  },
  {
    code: '03',
    title: 'Çözüm Odaklılık',
    description:
      'Her projeye yerinde analizle özel, uzun ömürlü, ekonomik ve kesin sonuç üreten mühendislik çözümü geliştiririz.',
  },
  {
    code: '04',
    title: 'Sürekli Gelişim',
    description:
      "1980'den gelen saha bilgi birikimini, dünya lideri markalar ve kendi Ar-Ge ürünümüz Waterproof Beton - 008 ile birleştiririz.",
  },
] as const;

export const EXECUTION_STEPS = [
  {
    step: '01',
    title: 'İhtiyacı Analiz Ederiz',
    description:
      'Sızıntının kaynağını, yapısal hareketleri, beton durumunu ve kritik detay noktalarını (parapet, gider, dilatasyon) yerinde inceleriz.',
  },
  {
    step: '02',
    title: 'Doğru Çözümü Belirleriz',
    description:
      'Köster, Weber Saint-Gobain, Mapei, Sika sistemleri veya Waterproof Beton - 008 arasından yapıya uygun malzeme ve katman planını şeffaf teklifle sunarız.',
  },
  {
    step: '03',
    title: 'Kalıcı Uygularız',
    description:
      'Bindirme, pah, süzgeç ve derz detaylarını standartlara uygun işleyerek yazılı işçilik garantisiyle uzun ömürlü teslimat yaparız.',
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: "Ankara'nın hangi ilçelerinde yerinde keşif ve uygulama yapıyorsunuz?",
    answer:
      "Yenimahalle Cumhuriyet Mahallesi merkezli ekibimizle başta Çankaya ve Yenimahalle olmak üzere Ankara'nın tüm ilçelerinde yerinde keşif ve uygulama hizmeti veriyoruz. Ar-Ge ürünümüz Waterproof Beton - 008 ve teknik danışmanlık için ise Türkiye geneline destek sağlıyoruz.",
  },
  {
    question: 'Hangi uluslararası yalıtım markalarıyla çalışıyorsunuz?',
    answer:
      'Uygulamalarımızda yalıtım konusunda uzman global markalar olan Köster, Weber Saint-Gobain, Mapei ve Sika sistemlerini kullanıyor; beton güçlendirme ve kristalize su yalıtımı gerektiren projelerde kendi Ar-Ge ürünümüz Waterproof Beton - 008 ile kalıcı koruma sağlıyoruz.',
  },
  {
    question: 'Kapalı otopark su yalıtımı yapılırken otopark tamamen kapatılır mı?',
    answer:
      'Hayır. Kapalı otopark ve garaj uygulamalarında perde duvar, tavan, zemin ve dilatasyon sızıntılarına otoparkı tamamen kapatmadan bölüm bölüm, site sakinlerinin kullanımını aksatmayacak etaplı iş programıyla müdahale ediyoruz.',
  },
  {
    question: 'Waterproof Beton - 008 mevcut rutubetli beton yüzeylere uygulanabilir mi?',
    answer:
      "Evet. Waterproof Beton - 008 hem kuru hem de rutubetli beton yüzeylere tek adımda uygulanabilir. 0,4 mm'ye kadar kılcal çatlakları onarır, nefes alan kalıcı kristal yapı oluşturur ve 5 L / 20 L ambalaj seçenekleriyle temin edilir.",
  },
  {
    question: 'Çalışma saatleriniz nedir ve hafta sonu ulaşabilir miyiz?',
    answer:
      'Haftanın 7 günü, Pazartesi–Pazar 08:00 – 19:00 saatleri arasında 0506 309 08 06 numaralı telefonumuzdan, WhatsApp hattımızdan veya iletisim@atayalitiminsaat.com e-posta adresimizden bize ulaşabilirsiniz.',
  },
] as const;
