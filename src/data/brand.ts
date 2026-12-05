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

const BASE_URL = import.meta.env.BASE_URL || '/';

export const BRAND: BrandConfig = {
  id: 'nilshoope',
  persianName: 'نیل‌شاپ',
  latinName: 'Nilshoope',
  domainTitle: 'پوشاک زنانه و دخترانه',
  slogan: 'استایل روزمره، به سبک تو',
  description:
    'پیش‌نمایش فروشگاه اینترنتی نیل‌شاپ — فروش آنلاین انواع پوشاک زنانه و دخترانه، با تمرکز بر کراپ، تاپ، تیشرت، بلوز و لباس‌های روزمره، اسپرت و مطابق با ترندهای روز.',
  previewNotice: 'پیش‌نمایش طراحی؛ مدل‌ها، قیمت‌ها و موجودی سایزها نمونه هستند.',
  logoUrl: `${BASE_URL}assets/aistudio/573096827_17846484063595178_1250142272990461682_n_12a3a0bf.jpg`,
  palette: {
    primary: '#d64b82',
    primaryHover: '#be386d',
    primarySoft: 'rgba(214, 75, 130, 0.12)',
    secondary: '#8a3b5c',
    background: '#fffafc',
    surface: '#ffffff',
    surfaceAlt: '#fdf1f6',
    text: '#23151c',
    muted: '#785c6a',
    border: '#f2dce5',
    dark: '#8a3b5c',
    darkElevated: '#752e4c',
  },
  searchKeywords: [
    'کراپ تاپ',
    'تیشرت اورسایز',
    'تاپ هالتر',
    'بلوز شومیز',
    'ست اسپرت',
    'کاردیگان بافت',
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
