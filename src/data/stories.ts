import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'shirt'
  | 'sparkles'
  | 'tag'
  | 'bag'
  | 'sun'
  | 'heart'
  | 'layers'
  | 'scissors';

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
    id: 'story-crop',
    title: 'کراپ جدید',
    icon: 'shirt',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'کراپ آستین‌بلند ریب‌دوزی روزانا',
        caption: 'بافت کبریتی لطیف با کشسانی مناسب برای ست با جین فاق‌بلند و کارگو.',
        accentLabel: 'کالکشن کراپ',
        targetProductId: 'nil-crop-ribbed',
        gradientClass: 'from-[#8a3b5c] via-[#c7497a] to-[#df6392]',
      },
      {
        id: 'st-1-2',
        headline: 'تنوع رنگ رز، مشکی و کرم در ۳ سایز',
        caption: 'در صفحه محصول می‌توانید رنگ و سایز مورد نظر را انتخاب کرده و موجودی نمونه را ببینید.',
        accentLabel: 'راهنمای انتخاب',
        targetProductId: 'nil-crop-ribbed',
        gradientClass: 'from-[#913d60] via-[#ce5284] to-[#e4729f]',
      },
    ],
  },
  {
    id: 'story-sport',
    title: 'ست اسپرت',
    icon: 'sparkles',
    badge: 'ترند',
    slides: [
      {
        id: 'st-2-1',
        headline: 'ست دوتکه آدرینا با پارچه دورس پنبه',
        caption: 'ترکیب سویشرت کراپ زیپ‌دار و جاگر راحت برای باشگاه و استایل روزمره.',
        accentLabel: 'اسپرت زنانه',
        targetProductId: 'nil-sport-set',
        gradientClass: 'from-[#833454] via-[#b84674] to-[#d64b82]',
      },
    ],
  },
  {
    id: 'story-tshirt',
    title: 'تیشرت لانگ',
    icon: 'layers',
    slides: [
      {
        id: 'st-3-1',
        headline: 'تیشرت اورسایز سوپرپنبه مینیمال',
        caption: 'گرماژ بالا بدون بدن‌نمایی، یقه ریب پهن و تن‌خور آزاد سرشانه افتاده.',
        accentLabel: 'کژوال روزمره',
        targetProductId: 'nil-tshirt-oversize',
        gradientClass: 'from-[#8a3b5c] via-[#bc4b79] to-[#df6b99]',
      },
    ],
  },
  {
    id: 'story-tank',
    title: 'تاپ هالتر',
    icon: 'sun',
    badge: 'محبوب',
    slides: [
      {
        id: 'st-4-1',
        headline: 'تاپ بافت هالتر مدل لیلی',
        caption: 'خنک، خوش‌فرم و مناسب برای پوشیدن زیر شومیز یا به‌تنهایی در روزهای گرم.',
        accentLabel: 'تاپ و بادی',
        targetProductId: 'nil-tank-halter',
        gradientClass: 'from-[#8a3b5c] via-[#b94d78] to-[#dc6d9a]',
      },
    ],
  },
  {
    id: 'story-blouse',
    title: 'شومیز آوا',
    icon: 'scissors',
    slides: [
      {
        id: 'st-5-1',
        headline: 'بلوز شومیز پاپلین نخی مدل آوا',
        caption: 'برش ریلکس با دکمه‌های صدفی هم‌رنگ برای استایل مرتب و راحت روزانه.',
        accentLabel: 'بلوز و شومیز',
        targetProductId: 'nil-blouse-poplin',
        gradientClass: 'from-[#8e3d5f] via-[#c74f7f] to-[#e2719d]',
      },
    ],
  },
  {
    id: 'story-cardigan',
    title: 'کاردیگان',
    icon: 'heart',
    slides: [
      {
        id: 'st-6-1',
        headline: 'کراپ کاردیگان دکمه‌دار هلنا',
        caption: 'بافت نرم برای لایه‌پوشیدن روی تاپ‌های ساده در هوای بهاری و پاییزی.',
        accentLabel: 'لایه‌پوشی شیک',
        targetProductId: 'nil-cardigan-crop',
        gradientClass: 'from-[#8a3b5c] via-[#b84976] to-[#d96997]',
      },
    ],
  },
  {
    id: 'story-hoodie',
    title: 'هودی کراپ',
    icon: 'bag',
    slides: [
      {
        id: 'st-7-1',
        headline: 'هودی کراپ اسپرت مدل ویولت',
        caption: 'دورس نرم با کلاه دولایه و جیب کانگورویی در رنگ‌های ذغالی و صورتی پودری.',
        accentLabel: 'اسپرت و کژوال',
        targetProductId: 'nil-hoodie-crop',
        gradientClass: 'from-[#833454] via-[#b44875] to-[#d64b82]',
      },
    ],
  },
  {
    id: 'story-denim',
    title: 'شومیز جین',
    icon: 'tag',
    slides: [
      {
        id: 'st-8-1',
        headline: 'شومیز جین سبک دخترانه دنیز',
        caption: 'جین کاغذی نرم با دکمه‌های فلزی مات برای ست شدن با هر رنگ تاپ و کراپ.',
        accentLabel: 'ترند چهارفصل',
        targetProductId: 'nil-denim-overshirt',
        gradientClass: 'from-[#8a3b5c] via-[#bd4d7c] to-[#de6c9b]',
      },
    ],
  },
];
