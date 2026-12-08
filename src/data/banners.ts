import type { CategoryId } from './categories';

import heroFashionImg from '../assets/images/hero_merjaa_fashion_1796733159704.jpg';
import blazerImg from '../assets/images/product_classic_blazer_1796733159922.jpg';
import trenchImg from '../assets/images/product_casual_trench_1796733159045.jpg';
import sportSetImg from '../assets/images/product_sport_set_1796733160276.jpg';
import midiDressImg from '../assets/images/product_midi_dress_1796733158278.jpg';
import denimJacketImg from '../assets/images/product_denim_jacket_1796733158752.jpg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface StyleEditCard {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-collection',
    eyebrow: 'کالکشن منتخب مرجا درس · Merjaa Dress',
    title: 'استایل کلاسیک، کژوال و ترند روز',
    subtitle:
      'ترکیب بلیزرهای خوش‌فرم، شلوار وایدلگ و پوشاک روزمره دخترانه برای ساخت استایلی شیک و راحت',
    ctaLabel: 'مشاهده کت بلیزر Noir',
    targetProductId: 'merjaa-blazer-noir',
    image: heroFashionImg,
    gradientBg: 'from-[#18171a] via-[#262328] to-[#3f161b]',
  },
  {
    id: 'slide-midi',
    eyebrow: 'ویژه مهمانی و دورهمی',
    title: 'پیراهن میدی پلیسه زرشکی',
    subtitle:
      'برش کمری ظریف و ریزش لطیف پارچه کرپ برای درخشش در قرارهای عصرانه و مجالس خاص',
    ctaLabel: 'بررسی پیراهن میدی',
    targetProductId: 'merjaa-midi-crimson',
    image: midiDressImg,
    gradientBg: 'from-[#1a1315] via-[#381016] to-[#18171a]',
  },
  {
    id: 'slide-casual',
    eyebrow: 'راحتی در کنار خوش‌پوشی روزمره',
    title: 'از ترنچ‌کت تا ست‌های اسپرت',
    subtitle:
      'مدل‌های کاربردی روزمره و اسپرت با رنگ‌های طبیعی و قابلیت ست‌کردن آسان در هر فصل',
    ctaLabel: 'مشاهده کژوال و روزمره',
    targetCategory: 'casual',
    image: trenchImg,
    gradientBg: 'from-[#1c1917] via-[#2d2722] to-[#18171a]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-classic',
    tag: 'استایل مجلسی و شیک',
    title: 'پیراهن و کلاسیک',
    subtitle: 'دوخت تمیز و تن‌خور ظریف',
    categoryId: 'classic',
    image: midiDressImg,
    surfaceGradient: 'from-[#18171a] via-[#2c191e] to-[#4c1118]',
  },
  {
    id: 'quad-outerwear',
    tag: 'ترند چهارفصل',
    title: 'کت بلیزر و ترنچ',
    subtitle: 'ایستایی کامل روی اندام',
    categoryId: 'outerwear',
    image: trenchImg,
    surfaceGradient: 'from-[#22201e] via-[#352f29] to-[#18171a]',
  },
  {
    id: 'quad-casual',
    tag: 'استایل روزمره',
    title: 'کژوال و دنیم',
    subtitle: 'آزاد، سبک و جوان‌پسند',
    categoryId: 'casual',
    image: denimJacketImg,
    surfaceGradient: 'from-[#191d24] via-[#242c38] to-[#18171a]',
  },
  {
    id: 'quad-sport',
    tag: 'تحرک و راحتی',
    title: 'اسپرت و پنبه‌ای',
    subtitle: 'نرمی و تنفس‌پذیری بالا',
    categoryId: 'sport',
    image: sportSetImg,
    surfaceGradient: 'from-[#231d1f] via-[#36272b] to-[#18171a]',
  },
];

export const STYLE_EDITS_ROW_1: StyleEditCard[] = [
  { id: 'st-casual', name: 'Casual Chic', subtitle: 'استایل روزمره شیک و بی‌تکلف' },
  { id: 'st-classic', name: 'Classic Tailored', subtitle: 'برش‌های دقیق و دوخت رسمی' },
  { id: 'st-sport', name: 'Sport Luxe', subtitle: 'ست‌های راحت و اسپرت شهری' },
  { id: 'st-midi', name: 'Midi Silhouette', subtitle: 'پیراهن‌های میدی و پلیسه' },
  { id: 'st-denim', name: 'Denim Layer', subtitle: 'کت جین و ترکیب‌های چهارفصل' },
  { id: 'st-capsule', name: 'Capsule Edit', subtitle: 'آیتم‌های پایه قابل ست‌شدن' },
];

export const STYLE_EDITS_ROW_2: StyleEditCard[] = [
  { id: 'st-crimson', name: 'Crimson Accent', subtitle: 'جزئیات رنگی جسورانه' },
  { id: 'st-linen', name: 'Linen Breeze', subtitle: 'شومیزهای خنک و تنفس‌پذیر' },
  { id: 'st-knit', name: 'Soft Knitwear', subtitle: 'بافت‌های ظریف و لطیف' },
  { id: 'st-wide', name: 'Wide-Leg Fit', subtitle: 'شلوارهای کمر‌بلند کشیده' },
  { id: 'st-minimal', name: 'Monochrome', subtitle: 'هماهنگی مشکی و کرم استخوانی' },
  { id: 'st-active', name: 'Active Comfort', subtitle: 'انعطاف‌پذیری در حرکت روزانه' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-outerwear',
    title: 'بلیزرهای کلاسیک و ترنچ‌کت',
    subtitle: 'دوخت تمیز برای استایل رسمی، اداری و پاییزه',
    categoryId: 'outerwear',
    image: blazerImg,
  },
  {
    id: 'spot-sport',
    title: 'ست‌های اسپرت و کژوال روزمره',
    subtitle: 'پارچه‌های پنبه‌ای لطیف برای راحتی در طول روز',
    categoryId: 'sport',
    image: sportSetImg,
  },
];
