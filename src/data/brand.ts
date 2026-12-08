export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'merjaa-dress',
  persianName: 'مرجا درس',
  latinName: 'Merjaa Dress',
  domainTitle: 'پوشاک زنانه و دخترانه',
  slogan: 'استایل شیک و راحت، برای هر روز تو',
  description:
    'پیش‌نمایش فروشگاه اینترنتی مرجا درس برای نمایش انواع پوشاک زنانه و دخترانه با تمرکز بر استایل‌های کژوال، کلاسیک، اسپرت و مدل‌های متناسب با ترندهای روز.',
  previewNotice: 'پیشنمایش طراحی؛ مدل‌ها، قیمت‌ها و موجودی سایزها نمونهاند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/718315834_18099054604921546_486201993819547103_n_83397187.jpg`,
  palette: {
    primary: '#c1121f',
    primaryHover: '#9b0e18',
    primarySoft: 'rgba(193, 18, 31, 0.1)',
    secondary: '#15803d',
    background: '#faf8f6',
    surface: '#ffffff',
    surfaceAlt: '#f3efea',
    text: '#18171a',
    muted: '#6b6560',
    border: '#e5dfd7',
    dark: '#18171a',
    darkElevated: '#242226',
  },
  searchKeywords: [
    'کت و بلیزر',
    'پیراهن میدی',
    'ترنچ‌کت',
    'ست اسپرت',
    'شومیز کتان',
    'کت جین',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
