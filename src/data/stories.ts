import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'sparkles'
  | 'shirt'
  | 'scissors'
  | 'sun'
  | 'wind'
  | 'heart'
  | 'layers'
  | 'bag';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-crimson',
    title: 'پیراهن میدی',
    icon: 'sparkles',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-1-1',
        headline: 'پیراهن میدی پلیسه مدل Crimson',
        caption: 'دامن پلیسه ریز و دراپه ظریف کمر برای ساختن استایل مجلسی و عصرانه متفاوت.',
        accentLabel: 'کلاسیک و مجلسی',
        targetProductId: 'merjaa-midi-crimson',
        gradientClass: 'from-[#18171a] via-[#3d1016] to-[#18171a]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب آسان سایز و رنگ',
        caption: 'بررسی تن‌خور، مشخصات پارچه و موجودی هر سایز پیش از افزودن به سبد خرید.',
        accentLabel: 'راهنمای سایز',
        targetProductId: 'merjaa-midi-crimson',
        gradientClass: 'from-[#221619] via-[#51151d] to-[#18171a]',
      },
    ],
  },
  {
    id: 'story-blazer',
    title: 'بلیزر کلاسیک',
    icon: 'scissors',
    badge: 'جدید',
    slides: [
      {
        id: 'st-2-1',
        headline: 'کت بلیزر خوش‌ایست Noir',
        caption: 'آیتم کلیدی کمد کپسولی که هم با شلوار پارچه‌ای و هم با جین ست می‌شود.',
        accentLabel: 'دوخت تمیز',
        targetProductId: 'merjaa-blazer-noir',
        gradientClass: 'from-[#18171a] via-[#27252a] to-[#121113]',
      },
    ],
  },
  {
    id: 'story-trench',
    title: 'ترنچ شنی',
    icon: 'wind',
    slides: [
      {
        id: 'st-3-1',
        headline: 'ترنچ‌کت کمربنددار گاباردین',
        caption: 'رنگ شنی خنثی و سردوشی کلاسیک برای استایل شیک روزهای خنک بهار و پاییز.',
        accentLabel: 'ترند چهارفصل',
        targetProductId: 'merjaa-trench-sand',
        gradientClass: 'from-[#24201c] via-[#3a322a] to-[#18171a]',
      },
    ],
  },
  {
    id: 'story-sport',
    title: 'ست اسپرت',
    icon: 'heart',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'ست سویشرت و جاگر پنبه‌ای',
        caption: 'ترکیب نرمی پنبه و برش آزاد برای پیاده‌روی، سفر و استفاده روزمره.',
        accentLabel: 'راحتی روزانه',
        targetProductId: 'merjaa-sport-set',
        gradientClass: 'from-[#241b1d] via-[#41262a] to-[#18171a]',
      },
    ],
  },
  {
    id: 'story-denim',
    title: 'کت جین',
    icon: 'layers',
    slides: [
      {
        id: 'st-5-1',
        headline: 'استایل کژوال با کت جین Indigo',
        caption: 'دوخت مقاوم و رنگ آبی سنگ‌شور متناسب با استایل دخترانه و خیابانی.',
        accentLabel: 'کژوال محبوب',
        targetProductId: 'merjaa-denim-jacket',
        gradientClass: 'from-[#181d25] via-[#263547] to-[#18171a]',
      },
    ],
  },
  {
    id: 'story-linen',
    title: 'شومیز کتان',
    icon: 'sun',
    slides: [
      {
        id: 'st-6-1',
        headline: 'شومیز خنک کتان مدل Ivory',
        caption: 'تن‌خور آزاد و پارچه تنفس‌پذیر مناسب روزهای گرم و لایه‌پوشی زیر کت.',
        accentLabel: 'کژوال مینیمال',
        targetProductId: 'merjaa-linen-shirt',
        gradientClass: 'from-[#26231e] via-[#3b362f] to-[#18171a]',
      },
    ],
  },
  {
    id: 'story-knit',
    title: 'بافت پاییزه',
    icon: 'shirt',
    slides: [
      {
        id: 'st-7-1',
        headline: 'کاردیگان بافت دکمه‌دار',
        caption: 'لطافت نخ پنبه‌ای با یقه هفت و رنگ‌های گرم مناسب لایه‌پوشی.',
        accentLabel: 'نرم و سبک',
        targetProductId: 'merjaa-knit-cardigan',
        gradientClass: 'from-[#261f1b] via-[#40322a] to-[#18171a]',
      },
    ],
  },
  {
    id: 'story-acc',
    title: 'اکسسوری',
    icon: 'bag',
    slides: [
      {
        id: 'st-8-1',
        headline: 'شال ابریشمی و کمربند مینیمال',
        caption: 'تکمیل استایل تک‌رنگ با یک نقطه کانونی قرمز یاقوتی و سگک طلایی مات.',
        accentLabel: 'تکمیل استایل',
        targetProductId: 'merjaa-scarf-belt',
        gradientClass: 'from-[#1c1416] via-[#4b1219] to-[#18171a]',
      },
    ],
  },
];
