import type { CategoryId } from './categories';

import heroFashionImg from '../assets/images/hero_nilshoope_fashion_1796488434452.jpg';
import cropRibbedImg from '../assets/images/product_crop_top_ribbed_1796488434350.jpg';
import oversizeTshirtImg from '../assets/images/product_oversize_tshirt_1796488434414.jpg';
import satinBlouseImg from '../assets/images/product_satin_blouse_1796488435469.jpg';
import sportSetImg from '../assets/images/product_sport_set_1796488435746.jpg';
import summerTankImg from '../assets/images/product_summer_tank_top_1796488436946.jpg';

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

export interface StyleHighlight {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-collection',
    eyebrow: 'کالکشن تازه نیل‌شاپ',
    title: 'استایل روزمره، به سبک تو',
    subtitle:
      'کراپ‌تاپ‌های ریب‌دوزی، تیشرت‌های اورسایز و بلوزهای کژوال هماهنگ با ترندهای روز بانوان و دختران جوان',
    ctaLabel: 'مشاهده کراپ روزانا',
    targetProductId: 'nil-crop-ribbed',
    image: heroFashionImg,
    gradientBg: 'from-[#8a3b5c] via-[#c44f7f] to-[#e4729f]',
  },
  {
    id: 'slide-sport',
    eyebrow: 'راحتی و فرم‌پذیری در حرکت',
    title: 'ست‌های اسپرت و دورس نیل‌شاپ',
    subtitle:
      'ست دوتکه زیپ‌دار و هودی‌های کراپ با پارچه پنبه‌ای تنفس‌پذیر برای باشگاه، پیاده‌روی و استایل خیابانی',
    ctaLabel: 'بررسی ست اسپرت آدرینا',
    targetProductId: 'nil-sport-set',
    image: sportSetImg,
    gradientBg: 'from-[#833454] via-[#b84674] to-[#df6392]',
  },
  {
    id: 'slide-casual',
    eyebrow: 'از استایل کژوال تا نیمه‌رسمی',
    title: 'تیشرت، تاپ و بلوزهای چهارفصل',
    subtitle:
      'تنوع رنگ‌های طبیعی، برش‌های استاندارد و سایزبندی شفاف برای انتخابی راحت و به‌روز',
    ctaLabel: 'مشاهده مدل‌های بلوز و شومیز',
    targetCategory: 'blouse',
    image: satinBlouseImg,
    gradientBg: 'from-[#8a3b5c] via-[#c95282] to-[#e87ea8]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-crop',
    tag: 'ترند محبوب',
    title: 'کراپ و نیم‌تنه‌ها',
    subtitle: 'مدل‌های ریب‌دوزی و کاردیگان',
    categoryId: 'crop',
    image: cropRibbedImg,
    surfaceGradient: 'from-[#fff2f7] via-[#fde1ed] to-[#f8cade]',
  },
  {
    id: 'quad-tank',
    tag: 'چهارفصل و خنک',
    title: 'تاپ هالتر و بادی',
    subtitle: 'تن‌خور جذب و خوش‌فرم',
    categoryId: 'tank',
    image: summerTankImg,
    surfaceGradient: 'from-[#fdf5f8] via-[#fae6ef] to-[#f4d4e2]',
  },
  {
    id: 'quad-tshirt',
    tag: 'کژوال روزمره',
    title: 'تیشرت‌های اورسایز',
    subtitle: 'سوپرپنبه آزاد و سبک',
    categoryId: 'tshirt',
    image: oversizeTshirtImg,
    surfaceGradient: 'from-[#fff4f8] via-[#fce4ee] to-[#f6cfe0]',
  },
  {
    id: 'quad-blouse',
    tag: 'شیک و کاربردی',
    title: 'بلوز و شومیزها',
    subtitle: 'پاپلین نخی و جین کژوال',
    categoryId: 'blouse',
    image: satinBlouseImg,
    surfaceGradient: 'from-[#fcf1f5] via-[#f9dfe9] to-[#f2cddc]',
  },
];

export const PARTNER_BRANDS_ROW_1: StyleHighlight[] = [
  { id: 's-ribbed', name: 'Ribbed Knit', subtitle: 'بافت کبریتی کشسان و خوش‌فرم' },
  { id: 's-oversize', name: 'Oversized Fit', subtitle: 'تیشرت‌های آزاد سرشانه افتاده' },
  { id: 's-crop', name: 'Crop Tops', subtitle: 'کراپ‌های آستین‌بلند و روزمره' },
  { id: 's-poplin', name: 'Cotton Poplin', subtitle: 'شومیزهای نخی خنک و مرتب' },
  { id: 's-halter', name: 'Halter Neck', subtitle: 'تاپ‌های یقه هالتر و مینیمال' },
  { id: 's-athleisure', name: 'Athleisure', subtitle: 'ست‌های اسپرت راحت و شهری' },
];

export const PARTNER_BRANDS_ROW_2: StyleHighlight[] = [
  { id: 's-street', name: 'Street Casual', subtitle: 'استایل روزمره دانشگاه و کافه' },
  { id: 's-bodysuit', name: 'Square Neck', subtitle: 'بادی‌های جذب یقه مربعی' },
  { id: 's-fleece', name: 'Soft Fleece', subtitle: 'دورس پنبه‌ای لطیف و بادوام' },
  { id: 's-denim', name: 'Light Denim', subtitle: 'شومیز جین سبک چهارفصل' },
  { id: 's-capsule', name: 'Capsule Basics', subtitle: 'رنگ‌های خنثی و قابل ست' },
  { id: 's-cardigan', name: 'Knit Cardigan', subtitle: 'کاردیگان‌های دکمه‌دار کوتاه' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-crop-tank',
    title: 'کراپ‌تاپ، تاپ هالتر و بادی',
    subtitle: 'مدل‌های جذب و ریب‌دوزی برای استایل لایه‌ای یا تک‌پوش',
    categoryId: 'crop',
    image: cropRibbedImg,
  },
  {
    id: 'spot-blouse-tshirt',
    title: 'تیشرت اورسایز و بلوز شومیز',
    subtitle: 'تن‌خور آزاد و راحت از صبح تا شب',
    categoryId: 'blouse',
    image: satinBlouseImg,
  },
];
