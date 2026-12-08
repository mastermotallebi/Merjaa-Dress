export type CategoryId =
  | 'all'
  | 'classic'
  | 'outerwear'
  | 'casual'
  | 'sport'
  | 'accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه مدل‌ها',
    shortTitle: 'همه',
    description: 'نمایش تمام پوشاک منتخب زنانه و دخترانه در پیش‌نمایش مرجا درس',
  },
  {
    id: 'classic',
    title: 'کلاسیک و مجلسی',
    shortTitle: 'کلاسیک',
    description: 'پیراهن‌های میدی، شلوارهای پارچه‌ای خوش‌فرم و استایل‌های شیک رسمی',
  },
  {
    id: 'outerwear',
    title: 'مانتو، کت و ترنچ',
    shortTitle: 'کت و پالتو',
    description: 'کت‌های بلیزر دوخت تمیز، ترنچ‌کت‌های کمربنددار و کت جین',
  },
  {
    id: 'casual',
    title: 'کژوال و روزمره',
    shortTitle: 'کژوال',
    description: 'شومیزهای کتان راحت، کاردیگان بافت و لباس‌های روزمره دخترانه',
  },
  {
    id: 'sport',
    title: 'اسپرت و راحتی',
    shortTitle: 'اسپرت',
    description: 'ست‌های سویشرت و جاگر پنبه‌ای و پوشاک سبک فعالیت روزانه',
  },
  {
    id: 'accessories',
    title: 'اکسسوری استایل',
    shortTitle: 'اکسسوری',
    description: 'شال‌های ابریشمی و کمربندهای مینیمال برای تکمیل استایل',
  },
];
