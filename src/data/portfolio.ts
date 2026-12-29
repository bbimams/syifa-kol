export type BrandCategory =
  | 'All'
  | 'Beauty & Skincare'
  | 'Food & Beverage'
  | 'Spa & Lifestyle'
  | 'Retail & Event';

export interface LogoItem {
  name: string;
  src: string;
}

export interface BrandCollaboration {
  id: string;
  name: string;
  category: Exclude<BrandCategory, 'All'>;
  year: string;
  collaborationType: string;
  logo?: string;
  deliverable: string;
  summary: string;
}

export interface BrandGroup {
  title: string;
  brands: string[];
}

export interface ContentPillar {
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface LookbookItem {
  id: string;
  title: string;
  brand: string;
  format: string;
  image: string;
  alt: string;
  href: string;
}

export interface RatePackage {
  code: string;
  platform: 'Instagram' | 'TikTok' | 'Cross Platform';
  name: string;
  deliverables: string;
  priceLabel: string;
  featured?: boolean;
}

export interface AudienceMetric {
  label: string;
  percent: number;
  display: string;
}

export const PROFILE = {
  name: 'Syifa Zahra',
  wordmark: 'SYIFA.Z',
  handle: '@_syifanz._',
  instagramUrl: 'https://www.instagram.com/_syifanz._/',
  tiktokHandle: '@cipuyyceunnah',
  tiktokUrl: 'https://www.tiktok.com/@cipuyyceunnah',
  location: 'Samarinda, Indonesia',
  email: 'syifazahra2405@gmail.com',
  whatsappNumber: '6281253825506',
  whatsappDisplay: '+62 812-5382-5506',
  role: 'Beauty, Fashion & Lifestyle Creator',
  heroIntro:
    'Bikin konten foto dan video untuk brand beauty, fashion, kafe, sampai kebutuhan harian dari Samarinda.',
  aboutStatement:
    'Gayanya simpel dan dekat dengan keseharian. Setiap kerja sama menyesuaikan cerita brand biar tetap enak ditonton.',
  niches: ['Beauty & Skincare', 'Modest Fashion', 'Food & Beverage', 'Lifestyle & Event'],
  stats: [
    { value: 333051, suffix: '', display: '333,051', label: 'Views / 30 Hari' },
    { value: 3216, suffix: '', display: '3,216', label: 'IG Followers' },
    { value: 1543, suffix: '', display: '1,543', label: 'TikTok Followers' },
    { value: 2.86, suffix: '%', decimals: 2, display: '2.86%', label: 'TikTok ER' },
  ],
  demographics: {
    gender: [
      { label: 'Wanita', percent: 61.6, display: '61,6%' },
      { label: 'Laki-laki', percent: 38.4, display: '38,4%' },
    ] as AudienceMetric[],
    age: [
      { label: '18-24', percent: 54.2, display: '54,2%' },
      { label: '25-34', percent: 33.9, display: '33,9%' },
      { label: '35-44', percent: 7.4, display: '7,4%' },
      { label: '45-54', percent: 2.4, display: '2,4%' },
      { label: '13-17', percent: 0.8, display: '0,8%' },
      { label: '55-64', percent: 0.7, display: '0,7%' },
      { label: '65+', percent: 0.6, display: '0,6%' },
    ] as AudienceMetric[],
  },
  images: {
    hero: '/images/hero-portrait.jpg',
    about: '/images/about-cafe.jpg',
    pillarBeauty: '/images/pillar-beauty.jpg',
    pillarFashion: '/images/pillar-fashion.jpg',
    pillarLifestyle: '/images/pillar-lifestyle.jpg',
    cta: '/images/cta-portrait.jpg',
  },
};

export const REAL_BRAND_LOGOS: LogoItem[] = [
  { name: 'Wardah', src: '/brands/wardah.png' },
  { name: 'Maybelline', src: '/brands/maybelline.svg' },
  { name: 'Burger King', src: '/brands/burger-king.svg' },
  { name: 'TOMORO COFFEE', src: '/brands/tomoro-coffee.png' },
  { name: 'Barenbliss', src: '/brands/barenbliss.png' },
  { name: 'YOU Beauty', src: '/brands/you-beauty.svg' },
  { name: 'Ichitan', src: '/brands/ichitan.png' },
];

export const BRAND_CATEGORIES: BrandCategory[] = [
  'All',
  'Beauty & Skincare',
  'Food & Beverage',
  'Spa & Lifestyle',
  'Retail & Event',
];

export const BRAND_COLLABORATIONS: BrandCollaboration[] = [
  {
    id: 'wardah',
    name: 'Wardah',
    category: 'Beauty & Skincare',
    year: '2026',
    collaborationType: 'Brand Collaboration',
    logo: '/brands/wardah.png',
    deliverable: 'Instagram Story',
    summary: 'Mengenalkan produk Wardah lewat Story harian dengan gaya santai untuk audiens beauty.',
  },
  {
    id: 'maybelline',
    name: 'Maybelline',
    category: 'Beauty & Skincare',
    year: '2026',
    collaborationType: 'Beauty Campaign',
    logo: '/brands/maybelline.svg',
    deliverable: 'Sesuai brief campaign',
    summary: 'Ikut program Holiday Beauty Carnival di Berlian Indah untuk mengenalkan produk dan pengalaman beauty.',
  },
  {
    id: 'tomoro-coffee',
    name: 'TOMORO COFFEE',
    category: 'Food & Beverage',
    year: '2026',
    collaborationType: 'Brand Collaboration',
    logo: '/brands/tomoro-coffee.png',
    deliverable: 'IG Reels & TikTok',
    summary: 'Promosi menu baru dan suasana ngopi di TOMORO COFFEE lewat video pendek di Instagram Reels dan TikTok.',
  },
  {
    id: 'burger-king',
    name: 'Burger King',
    category: 'Food & Beverage',
    year: '2026',
    collaborationType: 'Brand Collaboration',
    logo: '/brands/burger-king.svg',
    deliverable: 'Instagram Reels',
    summary: 'Video promosi menu baru Burger King yang dikemas ringan seperti ulasan makan harian.',
  },
  {
    id: 'podiy-beauty',
    name: 'Podiy Beauty Studio',
    category: 'Beauty & Skincare',
    year: '2026',
    collaborationType: 'Endorsement',
    deliverable: 'Instagram Content',
    summary: 'Mengenalkan layanan perawatan kecantikan di Podiy Beauty Studio dari pengalaman kunjungan langsung.',
  },
  {
    id: 'sohae-spa',
    name: 'Sohae Spa',
    category: 'Spa & Lifestyle',
    year: '2026',
    collaborationType: 'Barter Collaboration',
    deliverable: 'Instagram Content',
    summary: 'Berbagi pengalaman perawatan dan relaksasi berkonsep Korean Spa Experience.',
  },
  {
    id: 'berlian-indah',
    name: 'Berlian Indah',
    category: 'Retail & Event',
    year: '2026',
    collaborationType: 'Campaign Collaboration',
    deliverable: 'Sesuai brief campaign',
    summary: 'Berpartisipasi dalam promosi dan pengenalan produk selama gelaran Holiday Beauty Carnival.',
  },
  {
    id: 'decafe-resto',
    name: 'Decafe & Resto',
    category: 'Food & Beverage',
    year: '2026',
    collaborationType: 'Brand Collaboration',
    deliverable: 'Instagram Reels',
    summary: 'Mengangkat suasana tempat, sudut tiap lantai, dan menu yang ditawarkan Decafe & Resto.',
  },
  {
    id: 'sate-merah',
    name: 'Sate Merah',
    category: 'Food & Beverage',
    year: '2026',
    collaborationType: 'Brand Collaboration',
    deliverable: 'Instagram Reels',
    summary: 'Ulasan kuliner Sate Merah dengan fokus porsi, tampilan menu, dan pengalaman makan di tempat.',
  },
  {
    id: 'sky-house',
    name: 'Sky House Rooftop',
    category: 'Food & Beverage',
    year: '2026',
    collaborationType: 'Brand Collaboration',
    deliverable: 'Instagram Reels',
    summary: 'Memperkenalkan suasana rooftop dining and lounge serta pengalaman bersantap di Sky House.',
  },
];

export const ALL_BRAND_GROUPS: BrandGroup[] = [
  {
    title: 'Beauty & Skincare',
    brands: [
      'Wardah',
      'Maybelline',
      'Podiy Beauty Studio',
      'OLYU',
      'Emina',
      'Sohae Spa',
      'YOU',
      'Ushas',
      '3S Beauty',
      'Bdermabeauty',
      'Barenbliss',
      'Nuface',
      'OFAglow',
      'Timephoria',
      'Blackrouge',
      'Ainsley',
      'EZPZ',
      'Rodeos',
      'Mandatory',
      'Daita',
      'Aira Beauty',
    ],
  },
  {
    title: 'Food & Beverage',
    brands: [
      'TOMORO COFFEE',
      'Decafe & Resto',
      'Sate Merah',
      'Sky House Rooftop Dining & Lounge',
      'Burger King',
      'Nordu Cafe',
      'Kalijaga Cafe',
      'Xsmart',
      'nunaKSF',
      'mosushi',
      'ichitan',
      'Selaluteh',
    ],
  },
  {
    title: 'Retail & Event',
    brands: [
      'Berlian Indah',
      'Hotel Golden Season',
      'Benar Benar Podcast by KPK',
      'Mentimun Resto',
      'Lm Beauty',
      'sibolang kopi',
      'Xyra Studio',
      'YUP',
      'Rumah Batik Happy',
      'Venni Butik',
      'Ex.al.id',
      'dr Specs',
    ],
  },
];

export const CONTENT_PILLARS: ContentPillar[] = [
  {
    title: 'Editorial & Muse',
    description:
      'Sesi foto studio dan busana adat maupun modern untuk kebutuhan katalog atau kampanye.',
    image: '/images/pillar-beauty.jpg',
    alt: 'Syifa Zahra dalam pemotretan studio bernuansa sage',
  },
  {
    title: 'Modest Fashion',
    description:
      'Padu padan hijab dan pakaian harian yang mudah diikuti untuk acara santai maupun formal.',
    image: '/images/pillar-fashion.jpg',
    alt: 'Syifa Zahra memakai outfit modest krem dan putih',
  },
  {
    title: 'Lifestyle & Cafe',
    description:
      'Cerita kunjungan kafe, kuliner, dan aktivitas luar ruang dengan gaya santai.',
    image: '/images/pillar-lifestyle.jpg',
    alt: 'Syifa Zahra di luar ruang dengan gaya kasual netral',
  },
];

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: 'look-1',
    title: 'Editorial Muse Series',
    brand: 'Editorial Shoot',
    format: 'Studio Series',
    image: '/images/pillar-beauty.jpg',
    alt: 'Pemotretan editorial studio Syifa Zahra',
    href: 'https://www.instagram.com/_syifanz._/p/Dey-I0Gn5TS/',
  },
  {
    id: 'look-2',
    title: 'Cafe Afternoon',
    brand: 'Lifestyle Visit',
    format: '5,071 Views',
    image: '/images/about-cafe.jpg',
    alt: 'Foto kafe Syifa Zahra di dinding batu bernuansa earthy',
    href: 'https://www.instagram.com/_syifanz._/p/DhUtcpbn-8O/',
  },
  {
    id: 'look-3',
    title: 'Pastel Modest Look',
    brand: 'Modest Fashion',
    format: 'OOTD Series',
    image: '/images/pillar-fashion.jpg',
    alt: 'OOTD modest fashion Syifa Zahra',
    href: 'https://www.instagram.com/_syifanz._/p/DWTwNu_D8W3/',
  },
  {
    id: 'look-4',
    title: 'Pine Forest Escape',
    brand: 'Outdoor Story',
    format: 'Carousel',
    image: '/images/pillar-lifestyle.jpg',
    alt: 'Foto outdoor Syifa Zahra di hutan pinus',
    href: 'https://www.instagram.com/_syifanz._/p/DggzzcQEXw1/',
  },
];

export const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Brief & Alignment',
    desc: 'Bahas tujuan konten, pesan utama, dan jadwal tayang bareng brand.',
  },
  {
    num: '02',
    title: 'Concept & Moodboard',
    desc: 'Susun alur cerita, pilihan outfit, dan daftar shot sebelum ambil gambar.',
  },
  {
    num: '03',
    title: 'Production & Review',
    desc: 'Ambil foto atau video, edit rapi seperlunya, lalu kirim draf untuk dicek.',
  },
  {
    num: '04',
    title: 'Publish & Recap',
    desc: 'Tayang sesuai jadwal, pasang tag brand, lalu kirim ringkasan hasilnya.',
  },
];

export const RATE_PACKAGES: RatePackage[] = [
  {
    code: 'IG 01',
    platform: 'Instagram',
    name: 'IG Reels / Carousel',
    deliverables: '1 video Reels atau Carousel',
    priceLabel: 'Rp 400.000',
  },
  {
    code: 'IG 02',
    platform: 'Instagram',
    name: 'IG Story',
    deliverables: '3 frame, tayang 24 jam',
    priceLabel: 'Rp 100.000',
  },
  {
    code: 'IG 03',
    platform: 'Instagram',
    name: 'IG Bundle',
    deliverables: '1 Reels/Carousel + 3 Story',
    priceLabel: 'Rp 450.000',
  },
  {
    code: 'TT 01',
    platform: 'TikTok',
    name: 'TikTok Video',
    deliverables: '1 video, 30-60 detik',
    priceLabel: 'Rp 100.000',
  },
  {
    code: 'CP 01',
    platform: 'Cross Platform',
    name: 'IG Reels + TikTok Mirroring',
    deliverables: '1 video yang sama diunggah ke IG Reels dan TikTok',
    priceLabel: 'Rp 450.000',
    featured: true,
  },
  {
    code: 'CP 02',
    platform: 'Cross Platform',
    name: 'IG Reels + TikTok + 3 Story',
    deliverables: 'Video IG & TikTok ditambah 3 frame Story',
    priceLabel: 'Rp 500.000',
  },
];

export const RATE_NOTES = [
  'Harga masih bisa dinegosiasikan sesuai kebutuhan campaign.',
  'Harga belum termasuk pajak dan biaya transportasi visit.',
  'Brief dan konsep konten dapat didiskusikan bersama brand.',
  'DP 50% setelah kesepakatan, pelunasan maksimal H+7 setelah konten diunggah.',
  'Konten diunggah maksimal 7 hari setelah produk diterima atau visit dilakukan.',
  'Revisi maksimal 2 kali, revisi tambahan dikenakan biaya.',
  'Kerja sama barter menyesuaikan nilai rate card dan kesepakatan.',
  'Konten untuk ads atau penggunaan komersial tambahan dikenakan biaya terpisah.',
];
