export type BrandCategory = 'All' | 'Skincare' | 'Modest Fashion' | 'Cafe & F&B' | 'Lifestyle';

export interface BrandCollaboration {
  id: string;
  name: string;
  category: Exclude<BrandCategory, 'All'>;
  year: string;
  logo: string;
  deliverable: string;
  campaignTitle: string;
  summary: string;
  outcome: string;
  isSample?: boolean;
}

export interface ContentPillar {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
}

export interface LookbookItem {
  id: string;
  title: string;
  brand: string;
  format: string;
  metric: string;
  image: string;
  alt: string;
  span: 'wide' | 'narrow' | 'half';
  href: string;
}

export interface RatePackage {
  code: string;
  name: string;
  deliverables: string;
  priceLabel: string;
}

export const PROFILE = {
  monogram: 'SZ',
  name: 'Syifa Zahra',
  wordmark: 'SYIFA.Z',
  handle: '@_syifanz._',
  instagramUrl: 'https://www.instagram.com/_syifanz._/',
  location: 'Indonesia',
  email: 'hello@syifazahra.id',
  whatsappNumber: '6281200000000',
  role: 'Beauty, Modest Fashion & Lifestyle KOL',
  heroIntro:
    'Bikin konten foto dan video untuk brand fashion modest, kafe, sampai kebutuhan harian.',
  aboutStatement:
    'Gayanya simpel dan rapi. Setiap kerja sama menyesuaikan karakter brand biar tetap enak dilihat.',
  niches: ['Skincare & Beauty', 'Modest Fashion', 'Cafe & Matcha', 'Daily Lifestyle'],
  stats: [
    { value: 3216, suffix: '', display: '3,216', label: 'Instagram Followers' },
    { value: 36, suffix: '', display: '36', label: 'Posts' },
    { value: 1785, suffix: '', display: '1,785', label: 'Following' },
    { value: 8, suffix: '+', display: '8+', label: 'Brand Partners' },
  ],
  images: {
    hero: '/images/hero-portrait.jpg',
    about: '/images/about-cafe.jpg',
    pillarBeauty: '/images/pillar-beauty.jpg',
    pillarFashion: '/images/pillar-fashion.jpg',
    pillarLifestyle: '/images/pillar-lifestyle.jpg',
    cta: '/images/cta-portrait.jpg',
  },
};

export const BRAND_CATEGORIES: BrandCategory[] = [
  'All',
  'Skincare',
  'Modest Fashion',
  'Cafe & F&B',
  'Lifestyle',
];

/**
 * Daftar logo brand kolaborasi.
 * Ganti file SVG/PNG di /public/brands/ dan sesuaikan data di bawah sesuai histori kerja sama asli.
 */
export const BRAND_COLLABORATIONS: BrandCollaboration[] = [
  {
    id: 'nara-botanical',
    name: 'Nara Botanical',
    category: 'Skincare',
    year: '2026',
    logo: '/brands/nara-botanical.svg',
    deliverable: 'IG Reels + 3 Stories',
    campaignTitle: 'Morning Calm Serum Routine',
    summary: 'Video rutinitas pagi 35 detik yang menyorot tekstur serum dan cara pakainya sehari-hari.',
    outcome: 'Format Reels edukatif',
    isSample: true,
  },
  {
    id: 'kala-modest',
    name: 'Kala Studio',
    category: 'Modest Fashion',
    year: '2026',
    logo: '/brands/kala-modest.svg',
    deliverable: 'Carousel 6 Slide + Reels',
    campaignTitle: 'Linen Days Lookbook',
    summary: 'Tiga padu padan busana modest warna sage dan krem untuk acara santai maupun pertemuan siang.',
    outcome: 'Serasi dengan palet koleksi',
    isSample: true,
  },
  {
    id: 'sora-matcha',
    name: 'Sora Matcha Bar',
    category: 'Cafe & F&B',
    year: '2025',
    logo: '/brands/sora-matcha.svg',
    deliverable: 'IG Reels + Tag Lokasi',
    campaignTitle: 'Slow Weekend Visit',
    summary: 'Cerita suasana kafe dan menu iced matcha favorit untuk kunjungan akhir pekan.',
    outcome: 'Dorong kunjungan lokal',
    isSample: true,
  },
  {
    id: 'luma-skin',
    name: 'Luma Skin Lab',
    category: 'Skincare',
    year: '2025',
    logo: '/brands/luma-skin.svg',
    deliverable: 'Feed Photo + Story Link',
    campaignTitle: 'Barrier Care Essentials',
    summary: 'Foto dan ulasan pelembap harian untuk kulit sensitif saat peluncuran produk.',
    outcome: 'Mudah dipakai ulang untuk iklan',
    isSample: true,
  },
  {
    id: 'sejenak-living',
    name: 'Sejenak Living',
    category: 'Lifestyle',
    year: '2025',
    logo: '/brands/sejenak-living.svg',
    deliverable: 'IG Reels + 2 Stories',
    campaignTitle: 'Quiet Desk Corner',
    summary: 'Menata sudut meja kerja dengan keramik, lilin aroma, dan kain linen.',
    outcome: 'Visual dekat dengan keseharian',
    isSample: true,
  },
  {
    id: 'ruang-kopi',
    name: 'Ruang Roastery',
    category: 'Cafe & F&B',
    year: '2025',
    logo: '/brands/ruang-kopi.svg',
    deliverable: 'Carousel + Story Poll',
    campaignTitle: 'Afternoon Coffee Ritual',
    summary: 'Foto kunjungan sore plus tanya-jawab singkat di Instagram Stories.',
    outcome: 'Balasan organik tinggi di Stories',
    isSample: true,
  },
  {
    id: 'tara-atelier',
    name: 'Tara Atelier',
    category: 'Modest Fashion',
    year: '2026',
    logo: '/brands/tara-atelier.svg',
    deliverable: 'Editorial Lookbook',
    campaignTitle: 'Everyday Earthy Tote',
    summary: 'Pemotretan tas kulit cokelat tua bersama outfit netral harian.',
    outcome: 'Siap dipakai untuk katalog brand',
    isSample: true,
  },
  {
    id: 'embun-glow',
    name: 'Embun Cosmetics',
    category: 'Skincare',
    year: '2026',
    logo: '/brands/embun-glow.svg',
    deliverable: 'Reels Try-On + Link',
    campaignTitle: 'Soft Natural Tint',
    summary: 'Swatch dan pemakaian harian tanpa filter berat biar warna asli produk kelihatan jelas.',
    outcome: 'Review jujur dan mudah dipercaya',
    isSample: true,
  },
];

export const CONTENT_PILLARS: ContentPillar[] = [
  {
    index: '01',
    title: 'Editorial & Muse',
    subtitle: 'Studio & Campaign',
    description:
      'Sesi foto studio dan busana adat maupun modern untuk kebutuhan katalog atau kampanye.',
    image: '/images/pillar-beauty.jpg',
    alt: 'Syifa Zahra dalam pemotretan studio bernuansa sage',
  },
  {
    index: '02',
    title: 'Modest Fashion',
    subtitle: 'Daily & Occasion',
    description:
      'Padu padan hijab dan pakaian harian yang mudah diikuti untuk acara santai maupun formal.',
    image: '/images/pillar-fashion.jpg',
    alt: 'Syifa Zahra memakai outfit modest krem dan putih',
  },
  {
    index: '03',
    title: 'Lifestyle & Cafe',
    subtitle: 'Daily Stories',
    description:
      'Cerita kunjungan kafe dan aktivitas luar ruang dengan gaya santai.',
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
    metric: 'Editorial',
    image: '/images/pillar-beauty.jpg',
    alt: 'Pemotretan editorial studio Syifa Zahra',
    span: 'half',
    href: 'https://www.instagram.com/_syifanz._/p/Dey-I0Gn5TS/',
  },
  {
    id: 'look-2',
    title: 'Cafe Afternoon',
    brand: 'Lifestyle Visit',
    format: 'Carousel',
    metric: 'Cafe & Lifestyle',
    image: '/images/about-cafe.jpg',
    alt: 'Foto kafe Syifa Zahra di dinding batu bernuansa earthy',
    span: 'half',
    href: 'https://www.instagram.com/_syifanz._/p/DhUtcpbn-8O/',
  },
  {
    id: 'look-3',
    title: 'Pastel Modest Look',
    brand: 'Modest Fashion',
    format: 'OOTD Series',
    metric: 'Modest Fashion',
    image: '/images/pillar-fashion.jpg',
    alt: 'OOTD modest fashion Syifa Zahra',
    span: 'half',
    href: 'https://www.instagram.com/_syifanz._/p/DWTwNu_D8W3/',
  },
  {
    id: 'look-4',
    title: 'Pine Forest Escape',
    brand: 'Outdoor Story',
    format: 'Carousel',
    metric: 'Daily Story',
    image: '/images/pillar-lifestyle.jpg',
    alt: 'Foto outdoor Syifa Zahra di hutan pinus',
    span: 'half',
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
    code: 'PKG 01',
    name: 'Instagram Story Series',
    deliverables: '3 slides · Link sticker · Mention & tag brand',
    priceLabel: 'On Request',
  },
  {
    code: 'PKG 02',
    name: 'Feed Photo / Carousel',
    deliverables: 'Up to 6 slides · Natural retouch · Caption copy',
    priceLabel: 'On Request',
  },
  {
    code: 'PKG 03',
    name: 'Instagram Reels',
    deliverables: '30-45s vertical video · Natural lighting · Revision',
    priceLabel: 'On Request',
  },
  {
    code: 'PKG 04',
    name: 'Monthly Brand Bundle',
    deliverables: '2 Reels + 1 Carousel + 4 Stories · Priority slot',
    priceLabel: 'Custom Rate',
  },
];
