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
    'Membuat konten visual yang tenang dan jujur untuk brand skincare, modest fashion, dan lifestyle.',
  aboutStatement:
    'Estetika bersih tanpa berlebihan. Setiap kolaborasi dibangun dari cerita harian yang dekat dan selaras dengan identitas brand.',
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
    summary: 'Konten rutin pagi berdurasi 35 detik dengan fokus tekstur serum, cahaya alami jendela, dan review singkat yang ringan.',
    outcome: 'Format Reels edukatif & soft-selling',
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
    summary: 'Styling tiga tampilan modest bernuansa sage dan krem untuk acara kasual maupun pertemuan siang.',
    outcome: 'Visual editorial serasi dengan warna koleksi',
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
    summary: 'Ulasan suasana kafe, proses penyajian iced matcha latte, serta rekomendasi menu favorit untuk akhir pekan.',
    outcome: 'Mendorong kunjungan lokal & saves tinggi',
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
    summary: 'Pendekatan clean-beauty untuk peluncuran pelembap harian dengan penekanan pada kenyamanan kulit sensitif.',
    outcome: 'Konsep minimal yang mudah diadaptasi ke iklan',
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
    summary: 'Penataan sudut meja kerja bernuansa earthy dengan produk keramik, lilin aroma, dan linen harian.',
    outcome: 'Storytelling hangat & relevan bagi audiens muda',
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
    summary: 'Dokumentasi kunjungan sore hari dengan sentuhan fotografi analog lembut dan interaksi tanya-jawab singkat.',
    outcome: 'Interaksi organik kuat di Instagram Stories',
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
    summary: 'Pemotretan tas kulit cokelat tua sebagai aksen outfit netral untuk kebutuhan harian maupun bekerja.',
    outcome: 'Aset visual siap pakai untuk katalog brand',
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
    summary: 'Video swatch dan pemakaian sehari-hari tanpa filter berlebihan agar warna asli produk terlihat jujur.',
    outcome: 'Ulasan transparan membangun kepercayaan audiens',
    isSample: true,
  },
];

export const CONTENT_PILLARS: ContentPillar[] = [
  {
    index: '01',
    title: 'Editorial & Muse',
    subtitle: 'Studio & Campaign',
    description:
      'Pemotretan studio, busana adat dan modern, serta kampanye visual yang rapi dan berkarakter.',
    image: '/images/pillar-beauty.jpg',
    alt: 'Syifa Zahra dalam pemotretan editorial studio bernuansa sage',
  },
  {
    index: '02',
    title: 'Modest Fashion',
    subtitle: 'Daily & Occasion',
    description:
      'Inspirasi OOTD hijab, padu padan warna netral dan pastel, serta styling praktis untuk keseharian.',
    image: '/images/pillar-fashion.jpg',
    alt: 'Syifa Zahra dalam outfit modest bernuansa krem dan putih',
  },
  {
    index: '03',
    title: 'Lifestyle & Cafe',
    subtitle: 'Daily Stories',
    description:
      'Kunjungan kafe, momen outdoor, dan storytelling ringan yang terasa dekat dengan audiens.',
    image: '/images/pillar-lifestyle.jpg',
    alt: 'Syifa Zahra di luar ruangan dengan gaya kasual netral',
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
    desc: 'Diskusi objektif kampanye, key message, jadwal tayang, serta nuansa visual agar sesuai karakter brand.',
  },
  {
    num: '02',
    title: 'Concept & Moodboard',
    desc: 'Penyusunan alur cerita singkat, arah outfit/warna, serta daftar shot sebelum produksi dimulai.',
  },
  {
    num: '03',
    title: 'Production & Review',
    desc: 'Pengambilan foto atau video dengan cahaya natural, proses editing bersih, dan sesi approval draf.',
  },
  {
    num: '04',
    title: 'Publish & Recap',
    desc: 'Unggah sesuai jadwal, optimasi tag & tautan brand, serta laporan performa kampanye setelah tayang.',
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
    deliverables: 'Up to 6 slides · Editorial retouch · Caption copy',
    priceLabel: 'On Request',
  },
  {
    code: 'PKG 03',
    name: 'Instagram Reels',
    deliverables: '30–45s vertical video · Natural lighting · Revision',
    priceLabel: 'On Request',
  },
  {
    code: 'PKG 04',
    name: 'Monthly Brand Bundle',
    deliverables: '2 Reels + 1 Carousel + 4 Stories · Priority slot',
    priceLabel: 'Custom Rate',
  },
];
