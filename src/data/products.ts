import type { CategoryId } from './categories';

import blazerImg from '../assets/images/product_classic_blazer_1796733159922.jpg';
import trenchImg from '../assets/images/product_casual_trench_1796733159045.jpg';
import sportSetImg from '../assets/images/product_sport_set_1796733160276.jpg';
import midiDressImg from '../assets/images/product_midi_dress_1796733158278.jpg';
import denimJacketImg from '../assets/images/product_denim_jacket_1796733158752.jpg';
import linenShirtSvg from '../assets/images/apparel_linen_shirt.svg';
import wideTrousersSvg from '../assets/images/apparel_wide_trousers.svg';
import knitCardiganSvg from '../assets/images/apparel_knit_cardigan.svg';
import sportCropSvg from '../assets/images/apparel_sport_crop.svg';
import scarfBeltSvg from '../assets/images/apparel_scarf_belt.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'merjaa-midi-crimson',
    title: 'پیراهن میدی پلیسه کمردار مرجا درس مدل Crimson',
    englishModel: 'Merjaa Crimson Pleated Midi',
    brandName: 'Merjaa Dress',
    categoryId: 'classic',
    categoryLabel: 'کلاسیک و مجلسی',
    image: midiDressImg,
    gallery: [midiDressImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'پیراهن میدی زنانه با دامن پلیسه ریز، دراپه متقارن در بخش کمر و پارچه کرپ لطیف مناسب مهمانی و قرارهای رسمی.',
    fullDescription:
      'این مدل نمایشی در کالکشن کلاسیک مرجا درس برای نشان‌دادن انتخاب سایز و رنگ طراحی شده است. برش کمری با دراپه ظریف و آستین سه‌ربع، تن‌خوری متناسب و آزاد روی اندام ایجاد می‌کند. مشخصات و موجودی ثبت‌شده در این صفحه نمونه هستند.',
    variants: [
      {
        id: 'midi-crimson-s',
        label: 'زرشکی یاقوتی · سایز S (۳۶-۳۸)',
        colorName: 'زرشکی یاقوتی',
        colorHex: '#9b111e',
        optionGroupLabel: 'سایز',
        optionValue: 'S (۳۶-۳۸)',
        price: 2680000,
        originalPrice: 3150000,
        stock: 7,
        image: midiDressImg,
      },
      {
        id: 'midi-crimson-m',
        label: 'زرشکی یاقوتی · سایز M (۳۸-۴۰)',
        colorName: 'زرشکی یاقوتی',
        colorHex: '#9b111e',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۸-۴۰)',
        price: 2680000,
        originalPrice: 3150000,
        stock: 5,
        image: midiDressImg,
      },
      {
        id: 'midi-noir-l',
        label: 'مشکی کلاسیک · سایز L (۴۰-۴۲)',
        colorName: 'مشکی کلاسیک',
        colorHex: '#18171a',
        optionGroupLabel: 'سایز',
        optionValue: 'L (۴۰-۴۲)',
        price: 2790000,
        stock: 0,
        image: midiDressImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کرپ حریر مات با آستر نخی سبک' },
      { label: 'تن‌خور و برش', value: 'کمر‌فیت با دامن پلیسه آزاد' },
      { label: 'قد پیراهن', value: 'میدی (حدود ۱۱۸ سانتی‌متر)' },
      { label: 'مناسب موقعیت', value: 'مهمانی، مجالس و استایل نیمه‌رسمی' },
      { label: 'نگهداری و شست‌وشو', value: 'شست‌وشوی ملایم با دست یا آب سرد ۳۰ درجه' },
    ],
    faqs: [
      {
        question: 'آیا تن‌خور این مدل کشسانی دارد؟',
        answer: 'در مشخصات نمونه این مدل، پارچه کرپ بدون کشسانی بالا در نظر گرفته شده و برای راحتی حرکت، زیپ مخفی پشت در نظر گرفته می‌شود.',
      },
      {
        question: 'چطور سایز مناسب را انتخاب کنیم؟',
        answer: 'برای استایل فیت‌تر می‌توانید سایز دقیق خود و برای آزادی بیشتر در بخش کمر یک سایز بالاتر را در راهنمای نمونه بررسی کنید.',
      },
    ],
  },
  {
    id: 'merjaa-blazer-noir',
    title: 'کت بلیزر کلاسیک دو‌دکمه مرجا درس مدل Noir',
    englishModel: 'Merjaa Noir Tailored Blazer',
    brandName: 'Merjaa Dress',
    categoryId: 'outerwear',
    categoryLabel: 'مانتو، کت و ترنچ',
    image: blazerImg,
    gallery: [blazerImg, wideTrousersSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'کت بلیزر خوش‌ایست با یقه انگلیسی کلاسیک، جیب پاکتی و آستر کامل برای استایل اداری، دانشگاهی و کژوال شیک.',
    fullDescription:
      'بلیزر Noir یکی از آیتم‌های پایه کمد لباس زنانه است که هم روی شومیز و شلوار پارچه‌ای استایل کلاسیک می‌سازد و هم با تیشرت ساده و شلوار جین استایلی روزمره و ترند خلق می‌کند. اطلاعات این کالا جهت پیش‌نمایش فروشگاه درج شده است.',
    variants: [
      {
        id: 'blazer-charcoal-s',
        label: 'مشکی زغالی · سایز ۳۶-۳۸ (S)',
        colorName: 'مشکی زغالی',
        colorHex: '#232226',
        optionGroupLabel: 'سایز',
        optionValue: 'S (۳۶-۳۸)',
        price: 3180000,
        originalPrice: 3650000,
        stock: 9,
        image: blazerImg,
      },
      {
        id: 'blazer-charcoal-m',
        label: 'مشکی زغالی · سایز ۳۸-۴۰ (M)',
        colorName: 'مشکی زغالی',
        colorHex: '#232226',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۸-۴۰)',
        price: 3180000,
        originalPrice: 3650000,
        stock: 6,
        image: blazerImg,
      },
      {
        id: 'blazer-espresso-l',
        label: 'قهوه‌ای اسپرسو · سایز ۴۰-۴۲ (L)',
        colorName: 'قهوه‌ای اسپرسو',
        colorHex: '#4b3832',
        optionGroupLabel: 'سایز',
        optionValue: 'L (۴۰-۴۲)',
        price: 3290000,
        stock: 4,
        image: blazerImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'فوتر سبک ترکیبی پشم و ویسکوز' },
      { label: 'آسترکشی', value: 'آستر کامل ضدالکتریسیته ساکن' },
      { label: 'نوع دوخت', value: 'شانه استاندارد اپل‌دار و یقه انگلیسی' },
      { label: 'قد کت', value: 'حدود ۷۲ سانتی‌متر' },
      { label: 'مراقبت از پارچه', value: 'خشکشویی یا بخاردهی ملایم با فاصله' },
    ],
    faqs: [
      {
        question: 'آیا این کت برای استفاده در چهار فصل مناسب است؟',
        answer: 'ضخامت متوسط پارچه در این مدل نمونه، استفاده از آن را در بهار، پاییز و محیط‌های سرپوشیده چهارفصل آسان می‌کند.',
      },
    ],
  },
  {
    id: 'merjaa-trench-sand',
    title: 'ترنچ‌کت کمربنددار کتان گاباردین مرجا درس',
    englishModel: 'Merjaa Sand Belted Trench',
    brandName: 'Merjaa Dress',
    categoryId: 'outerwear',
    categoryLabel: 'مانتو، کت و ترنچ',
    image: trenchImg,
    gallery: [trenchImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'ترنچ‌کت میان‌قد به رنگ شنی با دکمه‌های طرح شاخ، کمربند قابل تنظیم و سردوشی کلاسیک برای روزهای خنک.',
    fullDescription:
      'ترنچ‌کت کمربنددار مرجا درس با رنگ خنثی شنی به‌راحتی با بوت، کتانی و کیف‌های مشکی یا قهوه‌ای ست می‌شود و انتخابی کاربردی برای استایل پاییزی و بهاری است.',
    variants: [
      {
        id: 'trench-sand-m',
        label: 'شنی کرم · سایز M (۳۸-۴۰)',
        colorName: 'شنی کرم',
        colorHex: '#c8b092',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۸-۴۰)',
        price: 3890000,
        originalPrice: 4450000,
        stock: 8,
        image: trenchImg,
      },
      {
        id: 'trench-sand-l',
        label: 'شنی کرم · سایز L (۴۰-۴۲)',
        colorName: 'شنی کرم',
        colorHex: '#c8b092',
        optionGroupLabel: 'سایز',
        optionValue: 'L (۴۰-۴۲)',
        price: 3890000,
        originalPrice: 4450000,
        stock: 5,
        image: trenchImg,
      },
      {
        id: 'trench-olive-s',
        label: 'خاکی زیتونی · سایز S (۳۶-۳۸)',
        colorName: 'خاکی زیتونی',
        colorHex: '#6b705c',
        optionGroupLabel: 'سایز',
        optionValue: 'S (۳۶-۳۸)',
        price: 3950000,
        stock: 3,
        image: trenchImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'گاباردین کتان با بافت متراکم' },
      { label: 'بسته شدن', value: 'دوردیف دکمه + کمربند سگک‌دار' },
      { label: 'قد ترنچ‌کت', value: 'حدود ۹۵ سانتی‌متر' },
      { label: 'فصل مناسب', value: 'بهار و پاییز' },
    ],
    faqs: [
      {
        question: 'آیا کمربند از کت جدا می‌شود؟',
        answer: 'بله، کمربند داخل پل‌های کمری قرار دارد و در صورت نیاز به‌راحتی جدا یا بسته می‌شود.',
      },
    ],
  },
  {
    id: 'merjaa-sport-set',
    title: 'ست دو‌تکه سویشرت و جاگر پنبه‌ای مرجا درس',
    englishModel: 'Merjaa Soft Fleece Set',
    brandName: 'Merjaa Dress',
    categoryId: 'sport',
    categoryLabel: 'اسپرت و راحتی',
    image: sportSetImg,
    gallery: [sportSetImg, sportCropSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'ست راحتی و اسپرت زنانه شامل سویشرت یقه گرد و شلوار جاگر کمرکش با پارچه پنبه‌ای نرم و تنفس‌پذیر.',
    fullDescription:
      'برای پیاده‌روی، سفر و استایل کژوال روزمره، ست دو‌تکه سویشرت و جاگر با برش آزاد و مچ‌های کشباف، راحتی کامل را بدون از دست دادن ظاهر مرتب فراهم می‌کند.',
    variants: [
      {
        id: 'sport-rose-s',
        label: 'صورتی چرک · سایز S/M',
        colorName: 'صورتی چرک',
        colorHex: '#b57274',
        optionGroupLabel: 'سایز',
        optionValue: 'S / M (۳۶ تا ۴۰)',
        price: 2150000,
        originalPrice: 2490000,
        stock: 12,
        image: sportSetImg,
      },
      {
        id: 'sport-rose-l',
        label: 'صورتی چرک · سایز L/XL',
        colorName: 'صورتی چرک',
        colorHex: '#b57274',
        optionGroupLabel: 'سایز',
        optionValue: 'L / XL (۴۰ تا ۴۴)',
        price: 2150000,
        originalPrice: 2490000,
        stock: 9,
        image: sportSetImg,
      },
      {
        id: 'sport-charcoal-m',
        label: 'ذغالی مه‌آلود · سایز S/M',
        colorName: 'ذغالی مه‌آلود',
        colorHex: '#3f3f46',
        optionGroupLabel: 'سایز',
        optionValue: 'S / M (۳۶ تا ۴۰)',
        price: 2190000,
        stock: 6,
        image: sportSetImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'دورس پنبه با درصد کم الاستین' },
      { label: 'اقلام ست', value: 'سویشرت یقه گرد + شلوار جاگر جیب‌دار' },
      { label: 'فرم تن‌خور', value: 'راحت و آزاد (Relaxed Fit)' },
      { label: 'شست‌وشو', value: 'ماشین لباسشویی با دمای ۳۰ درجه (پشت‌ورو)' },
    ],
    faqs: [
      {
        question: 'آیا کمر شلوار بند تنظیم دارد؟',
        answer: 'بله، کمر کشی همراه با بند هم‌رنگ برای تنظیم اندازه دلخواه تعبیه شده است.',
      },
    ],
  },
  {
    id: 'merjaa-denim-jacket',
    title: 'کت جین کلاسیک دخترانه مرجا درس مدل Indigo',
    englishModel: 'Merjaa Classic Denim Jacket',
    brandName: 'Merjaa Dress',
    categoryId: 'outerwear',
    categoryLabel: 'مانتو، کت و ترنچ',
    image: denimJacketImg,
    gallery: [denimJacketImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'کت جین آبی سنگ‌شور با دوخت تمیز، جیب‌های سینه دکمه‌دار و تن‌خور جوان‌پسند برای استایل خیابانی و روزمره.',
    fullDescription:
      'کت جین کلاسیک یکی از محبوب‌ترین انتخاب‌ها برای استایل‌های کژوال و دخترانه است که روی پیراهن‌های نخی، تیشرت‌های پایه و هودی به‌خوبی می‌نشیند.',
    variants: [
      {
        id: 'denim-blue-s',
        label: 'آبی سنگ‌شور · سایز S (۳۶-۳۸)',
        colorName: 'آبی سنگ‌شور',
        colorHex: '#3b648b',
        optionGroupLabel: 'سایز',
        optionValue: 'S (۳۶-۳۸)',
        price: 2450000,
        originalPrice: 2820000,
        stock: 11,
        image: denimJacketImg,
      },
      {
        id: 'denim-blue-m',
        label: 'آبی سنگ‌شور · سایز M (۳۸-۴۰)',
        colorName: 'آبی سنگ‌شور',
        colorHex: '#3b648b',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۸-۴۰)',
        price: 2450000,
        originalPrice: 2820000,
        stock: 8,
        image: denimJacketImg,
      },
      {
        id: 'denim-ice-l',
        label: 'آبی یخی روشن · سایز L (۴۰-۴۲)',
        colorName: 'آبی یخی روشن',
        colorHex: '#7da1c4',
        optionGroupLabel: 'سایز',
        optionValue: 'L (۴۰-۴۲)',
        price: 2490000,
        stock: 4,
        image: denimJacketImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'دنیم کتان با دوخت صنعتی دو‌سوزنه' },
      { label: 'نوع دکمه', value: 'دکمه‌های فلزی مات مقاوم' },
      { label: 'قد کت', value: 'روی کمر (حدود ۵۶ سانتی‌متر)' },
    ],
    faqs: [
      {
        question: 'آیا هنگام شست‌وشو تغییر رنگ می‌دهد؟',
        answer: 'در پیش‌نمایش نگهداری پوشاک جین توصیه می‌شود اولین بار به‌صورت مجزا و با آب سرد شسته شود.',
      },
    ],
  },
  {
    id: 'merjaa-wide-trousers',
    title: 'شلوار پارچه‌ای وایدلگ کمر‌بلند مرجا درس',
    englishModel: 'Merjaa High-Waist Wide Trousers',
    brandName: 'Merjaa Dress',
    categoryId: 'classic',
    categoryLabel: 'کلاسیک و مجلسی',
    image: wideTrousersSvg,
    gallery: [wideTrousersSvg, blazerImg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'شلوار پارچه‌ای دمپاگشاد با خط اتوی جلو، کمربند صاف و تن‌خور کشیده برای ست‌شدن با بلیزر یا شومیز.',
    fullDescription:
      'شلوار وایدلگ کمر‌بلند به‌لطف پیلی‌های ظریف جلو و ریزش تمیز پارچه، استایلی کشیده و مرتب برای محیط کار، دانشگاه و مهمانی ایجاد می‌کند.',
    variants: [
      {
        id: 'wide-black-36',
        label: 'مشکی پرکلاغی · سایز ۳۶',
        colorName: 'مشکی پرکلاغی',
        colorHex: '#1c1b1e',
        optionGroupLabel: 'سایز',
        optionValue: '۳۶ (S)',
        price: 1690000,
        originalPrice: 1920000,
        stock: 10,
        image: wideTrousersSvg,
      },
      {
        id: 'wide-black-38',
        label: 'مشکی پرکلاغی · سایز ۳۸',
        colorName: 'مشکی پرکلاغی',
        colorHex: '#1c1b1e',
        optionGroupLabel: 'سایز',
        optionValue: '۳۸ (M)',
        price: 1690000,
        originalPrice: 1920000,
        stock: 7,
        image: wideTrousersSvg,
      },
      {
        id: 'wide-stone-40',
        label: 'نسکافه‌ای سنگی · سایز ۴۰',
        colorName: 'نسکافه‌ای سنگی',
        colorHex: '#8d7b6c',
        optionGroupLabel: 'سایز',
        optionValue: '۴۰ (L)',
        price: 1740000,
        stock: 5,
        image: wideTrousersSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'تنسل و کرپ مازراتی کم‌چروک' },
      { label: 'فاق شلوار', value: 'بلند (High-Waist)' },
      { label: 'جزئیات', value: 'دو جیب کاربردی کناری و پل کمربند' },
    ],
    faqs: [],
  },
  {
    id: 'merjaa-linen-shirt',
    title: 'شومیز کتان آستین‌دار روزمره مرجا درس مدل Ivory',
    englishModel: 'Merjaa Relaxed Linen Shirt',
    brandName: 'Merjaa Dress',
    categoryId: 'casual',
    categoryLabel: 'کژوال و روزمره',
    image: linenShirtSvg,
    gallery: [linenShirtSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'شومیز آزاد و خنک با یقه کلاسیک، جیب سینه و دکمه‌های صدفی مناسب روزهای گرم و لایه‌پوشی زیر کت.',
    fullDescription:
      'شومیز کتان Ivory با بافت سبک و خنک خود برای استایل‌های روزمره مینیمال طراحی شده است و هم به‌تنهایی و هم روی تاپ نخی جلوه‌ای شیک دارد.',
    variants: [
      {
        id: 'linen-ivory-sm',
        label: 'سفید استخوانی · سایز S/M',
        colorName: 'سفید استخوانی',
        colorHex: '#f3efe9',
        optionGroupLabel: 'سایز',
        optionValue: 'S / M (۳۶ تا ۴۰)',
        price: 1290000,
        originalPrice: 1480000,
        stock: 15,
        image: linenShirtSvg,
      },
      {
        id: 'linen-sky-lxl',
        label: 'آبی آسمانی ملایم · سایز L/XL',
        colorName: 'آبی آسمانی ملایم',
        colorHex: '#bfd7ea',
        optionGroupLabel: 'سایز',
        optionValue: 'L / XL (۴۰ تا ۴۴)',
        price: 1320000,
        stock: 9,
        image: linenShirtSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'لینن و کتان نخی تنفس‌پذیر' },
      { label: 'برش', value: 'آزاد (Oversized / Relaxed)' },
      { label: 'مراقبت', value: 'شست‌وشو با آب ولرم و اتوی مرطوب' },
    ],
    faqs: [],
  },
  {
    id: 'merjaa-knit-cardigan',
    title: 'کاردیگان بافت دکمه‌دار یقه هفت مرجا درس',
    englishModel: 'Merjaa Ribbed Knit Cardigan',
    brandName: 'Merjaa Dress',
    categoryId: 'casual',
    categoryLabel: 'کژوال و روزمره',
    image: knitCardiganSvg,
    gallery: [knitCardiganSvg],
    hasVariants: true,
    bestSellerRank: 8,
    shortDescription:
      'ژاکت بافت ظریف و نرم با دکمه‌های چوبی و کشباف کمر برای تکمیل استایل پاییزه دخترانه.',
    fullDescription:
      'کاردیگان بافت مرجا درس با گرماژ متعادل و لمس لطیف روی پوست، هم به‌عنوان لایه رویی روی شومیز و هم به‌صورت دکمه‌بسته با شلوار جین استفاده می‌شود.',
    variants: [
      {
        id: 'knit-oat-free',
        label: 'کرم بیسکوییتی · فری‌سایز (۳۶ تا ۴۲)',
        colorName: 'کرم بیسکوییتی',
        colorHex: '#d8c3b0',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز (۳۶ تا ۴۲)',
        price: 1580000,
        originalPrice: 1850000,
        stock: 11,
        image: knitCardiganSvg,
      },
      {
        id: 'knit-crimson-free',
        label: 'زرشکی گرم · فری‌سایز (۳۶ تا ۴۲)',
        colorName: 'زرشکی گرم',
        colorHex: '#8c1d28',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز (۳۶ تا ۴۲)',
        price: 1580000,
        stock: 6,
        image: knitCardiganSvg,
      },
    ],
    specs: [
      { label: 'جنس نخ (نمونه)', value: 'بافت پنبه‌ای نرم ضدپرزدهی' },
      { label: 'نوع یقه', value: 'یقه هفت دکمه‌دار' },
      { label: 'سایزبندی', value: 'مناسب سایزهای ۳۶ تا ۴۲' },
    ],
    faqs: [],
  },
  {
    id: 'merjaa-active-crop',
    title: 'ست کراپ زیپ‌دار و لگینگ ورزشی مرجا درس',
    englishModel: 'Merjaa Active Zip & Legging',
    brandName: 'Merjaa Dress',
    categoryId: 'sport',
    categoryLabel: 'اسپرت و راحتی',
    image: sportCropSvg,
    gallery: [sportCropSvg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'ست ورزشی فیت‌بدن شامل نیم‌تنه آستین‌بلند زیپ‌دار و لگینگ کمرپهن مناسب باشگاه، یوگا و پیلاتس.',
    fullDescription:
      'این ست اسپرت با پارچه کشی چهارجهته و کمرپهن حمایتی طراحی شده است تا در حرکات کششی و تمرین‌های روزانه کاملاً ثابت و راحت باقی بماند.',
    variants: [
      {
        id: 'active-forest-s',
        label: 'سبز جنگلی و مشکی · سایز S',
        colorName: 'سبز جنگلی و مشکی',
        colorHex: '#3b4d46',
        optionGroupLabel: 'سایز',
        optionValue: 'S (۳۶-۳۸)',
        price: 1840000,
        originalPrice: 2100000,
        stock: 10,
        image: sportCropSvg,
      },
      {
        id: 'active-forest-m',
        label: 'سبز جنگلی و مشکی · سایز M',
        colorName: 'سبز جنگلی و مشکی',
        colorHex: '#3b4d46',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۸-۴۰)',
        price: 1840000,
        stock: 8,
        image: sportCropSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'نایلون اسپندکس تنفس‌پذیر با کشسانی بالا' },
      { label: 'اقلام ست', value: 'کراپ‌تاپ زیپ‌دار + لگینگ کمرپهن' },
      { label: 'کاربری', value: 'باشگاه، پیلاتس، پیاده‌روی و استایل اسپرت' },
    ],
    faqs: [],
  },
  {
    id: 'merjaa-scarf-belt',
    title: 'ست شال ابریشمی و کمربند مینیمال مرجا درس',
    englishModel: 'Merjaa Silk Scarf & Belt Duo',
    brandName: 'Merjaa Dress',
    categoryId: 'accessories',
    categoryLabel: 'اکسسوری استایل',
    image: scarfBeltSvg,
    gallery: [scarfBeltSvg],
    hasVariants: false,
    shortDescription:
      'پک دو‌تکه اکسسوری شامل دستمال‌گردن ابریشمی قرمز یاقوتی و کمربند چرمی مشکی با سگک طلایی مات.',
    fullDescription:
      'اکسسوری‌های ظریف امضای استایل شخصی شما هستند. این ست تکمیلی برای ایجاد نقطه کانونی رنگی روی بلیزر مشکی، شومیز سفید یا ترنچ‌کت شنی انتخاب شده است.',
    variants: [
      {
        id: 'acc-crimson-std',
        label: 'قرمز یاقوتی + مشکی سگک طلایی',
        colorName: 'قرمز یاقوتی و مشکی',
        colorHex: '#c1121f',
        optionGroupLabel: 'ابعاد',
        optionValue: 'استاندارد (شال ۷۰×۷۰ + کمربند ۱۰۰cm)',
        price: 940000,
        originalPrice: 1120000,
        stock: 16,
        image: scarfBeltSvg,
      },
    ],
    specs: [
      { label: 'جنس شال (نمونه)', value: 'تویل ابریشمی نرم با لبه‌دوزی تمیز' },
      { label: 'جنس کمربند (نمونه)', value: 'چرم صنعتی نرم با سگک فلزی مات' },
      { label: 'کاربرد', value: 'ست‌کردن با کت بلیزر، مانتو و پیراهن' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
