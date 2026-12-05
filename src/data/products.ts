import type { CategoryId } from './categories';

import cropRibbedImg from '../assets/images/product_crop_top_ribbed_1796488434350.jpg';
import oversizeTshirtImg from '../assets/images/product_oversize_tshirt_1796488434414.jpg';
import satinBlouseImg from '../assets/images/product_satin_blouse_1796488435469.jpg';
import sportSetImg from '../assets/images/product_sport_set_1796488435746.jpg';
import summerTankImg from '../assets/images/product_summer_tank_top_1796488436946.jpg';
import cardiganCropSvg from '../assets/images/apparel_cardigan_crop.svg';
import hoodieCropSvg from '../assets/images/apparel_hoodie_crop.svg';
import bodysuitBasicSvg from '../assets/images/apparel_bodysuit_basic.svg';
import denimOvershirtSvg from '../assets/images/apparel_denim_overshirt.svg';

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
    id: 'nil-crop-ribbed',
    title: 'کراپ آستین‌بلند ریب‌دوزی نیل‌شاپ مدل روزانا',
    englishModel: 'Nilshoope Rosana Ribbed Crop',
    brandName: 'Nilshoope',
    categoryId: 'crop',
    categoryLabel: 'کراپ و نیم‌تنه',
    image: cropRibbedImg,
    gallery: [cropRibbedImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'کراپ آستین‌بلند با بافت کبریتی کشسان، یقه گرد خوش‌فرم و تن‌خور استاندارد روزمره (مدل نمونه).',
    fullDescription:
      'مدل نمونه روزانا یک کراپ‌آپ چهارفصل از کالکشن نیل‌شاپ است که با پارچه نخ‌پنبه ریب‌دوزی لطیف و کشسانی متعادل طراحی شده تا روی شلوارهای فاق‌بلند مام‌استایل یا کارگو به‌خوبی بنشیند. مشخصات، قیمت و موجودی نمایش داده‌شده جنبه نمونه دارند.',
    variants: [
      {
        id: 'rosana-rose-s',
        label: 'رز خاکی · سایز S (۳۶-۳۸)',
        colorName: 'رز خاکی',
        colorHex: '#a56774',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'S (مناسب ۳۶ تا ۳۸)',
        price: 540000,
        originalPrice: 630000,
        stock: 9,
        image: cropRibbedImg,
      },
      {
        id: 'rosana-rose-m',
        label: 'رز خاکی · سایز M (۳۸-۴۰)',
        colorName: 'رز خاکی',
        colorHex: '#a56774',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'M (مناسب ۳۸ تا ۴۰)',
        price: 540000,
        originalPrice: 630000,
        stock: 6,
        image: cropRibbedImg,
      },
      {
        id: 'rosana-black-m',
        label: 'مشکی ذغالی · سایز M (۳۸-۴۰)',
        colorName: 'مشکی ذغالی',
        colorHex: '#1f1a1c',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'M (مناسب ۳۸ تا ۴۰)',
        price: 540000,
        stock: 5,
        image: cropRibbedImg,
      },
      {
        id: 'rosana-cream-l',
        label: 'کرم وانیلی · سایز L (۴۰-۴۲)',
        colorName: 'کرم وانیلی',
        colorHex: '#e4dacb',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'L (مناسب ۴۰ تا ۴۲)',
        price: 560000,
        stock: 0,
        image: cropRibbedImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: '۹۵٪ نخ‌پنبه ریب‌دوزی + ۵٪ الاستان کشسان' },
      { label: 'فرم و تن‌خور', value: 'اسلیم فیت کراپ · قد روی کمر' },
      { label: 'یقه و آستین', value: 'یقه گرد کلاسیک · آستین بلند سرآستین‌دار' },
      { label: 'ابعاد تقریبی نمونه', value: 'قد لباس ۴۲ تا ۴۵ سانتی‌متر بسته به سایز' },
      { label: 'نحوه شستشو', value: 'شستشو با آب خنک ۳۰ درجه و اتوکشی غیرمستقیم' },
    ],
    faqs: [
      {
        question: 'آیا پارچه این کراپ بدن‌نما است؟',
        answer: 'بافت کبریتی تراکم متوسط تا بالایی دارد و در استفاده روزمره نیاز به زیرسارافونی ندارد (اطلاعات نمونه).',
      },
      {
        question: 'اگر بین دو سایز S و M مردد باشم کدام بهتر است؟',
        answer: 'برای تن‌خور جذب‌تر سایز کوچک‌تر و برای راحتی بیشتر در ناحیه سرشانه سایز بزرگ‌تر انتخاب مناسبی است.',
      },
    ],
  },
  {
    id: 'nil-tshirt-oversize',
    title: 'تیشرت اورسایز پنبه‌ای نیل‌شاپ مدل مینیمال',
    englishModel: 'Nilshoope Minimal Oversize Tee',
    brandName: 'Nilshoope',
    categoryId: 'tshirt',
    categoryLabel: 'تیشرت و لانگ',
    image: oversizeTshirtImg,
    gallery: [oversizeTshirtImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'تیشرت کژوال با دوخت افتاده سرشانه، پارچه پنبه‌ای گرم‌بالا و یقه ریب پهن مقاوم.',
    fullDescription:
      'تیشرت اورسایز مینیمال برای استایل‌های خیابانی، دانشگاهی و روزمره طراحی شده است. پارچه سوپرپنبه ضخیم ایستایی شیکی روی تن ایجاد می‌کند و در ترکیب با شلوار وایدلگ یا لگ اسپرت استایلی مرتب می‌سازد.',
    variants: [
      {
        id: 'tee-ivory-m',
        label: 'کرم استخوانی · سایز M (۳۸-۴۲)',
        colorName: 'کرم استخوانی',
        colorHex: '#ede3cf',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'M (آزاد · مناسب ۳۸ تا ۴۲)',
        price: 495000,
        originalPrice: 580000,
        stock: 14,
        image: oversizeTshirtImg,
      },
      {
        id: 'tee-ivory-l',
        label: 'کرم استخوانی · سایز L (۴۲-۴۶)',
        colorName: 'کرم استخوانی',
        colorHex: '#ede3cf',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'L (لانگ · مناسب ۴۲ تا ۴۶)',
        price: 495000,
        originalPrice: 580000,
        stock: 8,
        image: oversizeTshirtImg,
      },
      {
        id: 'tee-charcoal-m',
        label: 'نوک‌مدادی · سایز M (۳۸-۴۲)',
        colorName: 'نوک‌مدادی',
        colorHex: '#3f3f46',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'M (آزاد · مناسب ۳۸ تا ۴۲)',
        price: 510000,
        stock: 7,
        image: oversizeTshirtImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: '۱۰۰٪ نخ سوپرپنبه یک‌رو با گرماژ ۲۲۰ گرم' },
      { label: 'فرم و تن‌خور', value: 'اورسایز آزاد · سرشانه افتاده' },
      { label: 'قد لباس نمونه', value: 'حدود ۶۸ تا ۷۲ سانتی‌متر' },
      { label: 'نحوه شستشو', value: 'شستشوی ماشینی پشت‌ورو با دمای ۳۰ درجه' },
    ],
    faqs: [
      {
        question: 'آیا بعد از شستشو تغییر سایز یا آبرفت دارد؟',
        answer: 'در صورت شستشو با آب سرد و خشک‌کردن روی سطح صاف، فرم یقه و قد لباس حفظ می‌شود.',
      },
    ],
  },
  {
    id: 'nil-blouse-poplin',
    title: 'بلوز شومیز دکمه‌دار پاپلین نیل‌شاپ مدل آوا',
    englishModel: 'Nilshoope Ava Poplin Blouse',
    brandName: 'Nilshoope',
    categoryId: 'blouse',
    categoryLabel: 'بلوز و شومیز',
    image: satinBlouseImg,
    gallery: [satinBlouseImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'بلوز شومیز خوش‌ایست با یقه کلاسیک، سرآستین دکمه‌دار و پارچه پاپلین نخی خنک.',
    fullDescription:
      'شومیز آوا انتخابی منعطف برای استایل روزمره مرتب و قرارهای دوستانه است. می‌توان آن را هم به‌صورت دکمه‌بسته و هم روی کراپ‌تاپ به‌عنوان لایه رویی ست کرد.',
    variants: [
      {
        id: 'ava-champagne-s',
        label: 'بژ شامپاینی · سایز S (۳۶-۳۸)',
        colorName: 'بژ شامپاینی',
        colorHex: '#dcc8b0',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'S (مناسب ۳۶ تا ۳۸)',
        price: 890000,
        originalPrice: 1050000,
        stock: 10,
        image: satinBlouseImg,
      },
      {
        id: 'ava-champagne-m',
        label: 'بژ شامپاینی · سایز M (۳۸-۴۰)',
        colorName: 'بژ شامپاینی',
        colorHex: '#dcc8b0',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'M (مناسب ۳۸ تا ۴۰)',
        price: 890000,
        originalPrice: 1050000,
        stock: 6,
        image: satinBlouseImg,
      },
      {
        id: 'ava-lilac-l',
        label: 'یاسی ملایم · سایز L (۴۰-۴۴)',
        colorName: 'یاسی ملایم',
        colorHex: '#b89bb2',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'L (مناسب ۴۰ تا ۴۴)',
        price: 920000,
        stock: 4,
        image: satinBlouseImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'پاپلین نخ‌پنبه سبک با سطح نیمه‌مات' },
      { label: 'نوع دوخت', value: 'ریلکس فیت با لبه پایین هلالی' },
      { label: 'جزئیات', value: 'دکمه‌های صدفی هم‌رنگ و سرآستین دو دکمه' },
      { label: 'نگهداری', value: 'اتوکشی با بخار ملایم و دمای متوسط' },
    ],
    faqs: [
      {
        question: 'آیا این بلوز برای روی تاپ مناسب است؟',
        answer: 'بله، برش آزاد و پارچه سبک آن امکان پوشیدن به‌صورت لایه‌ای روی تاپ و کراپ را فراهم می‌کند.',
      },
    ],
  },
  {
    id: 'nil-sport-set',
    title: 'ست دوتکه اسپرت زیپ‌دار و جاگر نیل‌شاپ مدل آدرینا',
    englishModel: 'Nilshoope Adrina Sport Set',
    brandName: 'Nilshoope',
    categoryId: 'sport',
    categoryLabel: 'ست اسپرت و هودی',
    image: sportSetImg,
    gallery: [sportSetImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'ترند فصل',
    bestSellerRank: 4,
    shortDescription:
      'ست ورزشی و روزمره شامل سویشرت کراپ زیپ‌دار یقه ایستاده و شلوار جاگر کمرکش.',
    fullDescription:
      'ست آدرینا برای فعالیت‌های سبک ورزشی، پیاده‌روی و استایل کژوال شهری طراحی شده است. پارچه دورس پنبه‌ای بدون پرزدهی و کشسانی مناسب سرمچ و دمپا آزادی حرکت بالایی ایجاد می‌کند.',
    variants: [
      {
        id: 'adrina-berry-sm',
        label: 'زرشکی آلبالویی · سایز S/M',
        colorName: 'زرشکی آلبالویی',
        colorHex: '#6c243b',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'S / M (مناسب ۳۶ تا ۴۰)',
        price: 1480000,
        originalPrice: 1750000,
        stock: 11,
        image: sportSetImg,
      },
      {
        id: 'adrina-berry-lxl',
        label: 'زرشکی آلبالویی · سایز L/XL',
        colorName: 'زرشکی آلبالویی',
        colorHex: '#6c243b',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'L / XL (مناسب ۴۲ تا ۴۶)',
        price: 1480000,
        originalPrice: 1750000,
        stock: 5,
        image: sportSetImg,
      },
      {
        id: 'adrina-black-sm',
        label: 'مشکی کلاسیک · سایز S/M',
        colorName: 'مشکی کلاسیک',
        colorHex: '#18181b',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'S / M (مناسب ۳۶ تا ۴۰)',
        price: 1520000,
        stock: 7,
        image: sportSetImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'دورس دو نخ پنبه لاکرادار تنفس‌پذیر' },
      { label: 'اجزای ست', value: 'بالاتنه کراپ زیپ‌دار + شلوار جاگر دو جیب' },
      { label: 'جزئیات کمر', value: 'کمر کشی همراه با بند تنظیم هم‌رنگ' },
      { label: 'کاربرد پیشنهادی', value: 'باشگاه، پیاده‌روی، سفر و استفاده روزمره' },
    ],
    faqs: [
      {
        question: 'آیا امکان سفارش بالاتنه و شلوار در سایز متفاوت وجود دارد؟',
        answer: 'در نسخه نمونه، هر بسته به‌صورت ست هم‌سایز ارائه شده و کمر کشی شلوار بازه دو سایز را پوشش می‌دهد.',
      },
    ],
  },
  {
    id: 'nil-tank-halter',
    title: 'تاپ بافت هالتر بدون آستین نیل‌شاپ مدل لیلی',
    englishModel: 'Nilshoope Lily Halter Tank',
    brandName: 'Nilshoope',
    categoryId: 'tank',
    categoryLabel: 'تاپ و بادی',
    image: summerTankImg,
    gallery: [summerTankImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'تاپ ریب‌دوزی خنک با طراحی یقه هالتر و برش ظریف زیر یقه مناسب زیر شومیز یا تک‌پوش.',
    fullDescription:
      'تاپ هالتر لیلی با فرم‌پذیری مناسب دور گردن و کمر خوش‌تراش، یکی از کاربردی‌ترین آیتم‌های کمد کپسولی تابستانه و چهارفصل است.',
    variants: [
      {
        id: 'lily-sage-free',
        label: 'سبز زیتونی · فری‌سایز (۳۶ تا ۴۰)',
        colorName: 'سبز زیتونی',
        colorHex: '#6e7b58',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'فری‌سایز (۳۶ تا ۴۰)',
        price: 420000,
        originalPrice: 490000,
        stock: 16,
        image: summerTankImg,
      },
      {
        id: 'lily-black-free',
        label: 'مشکی · فری‌سایز (۳۶ تا ۴۰)',
        colorName: 'مشکی',
        colorHex: '#171717',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'فری‌سایز (۳۶ تا ۴۰)',
        price: 420000,
        stock: 12,
        image: summerTankImg,
      },
      {
        id: 'lily-ivory-l',
        label: 'سفید عاجی · سایز L (۴۰ تا ۴۴)',
        colorName: 'سفید عاجی',
        colorHex: '#ece7dc',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'L (مناسب ۴۰ تا ۴۴)',
        price: 445000,
        stock: 4,
        image: summerTankImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'بافت نخی ریب‌دوزی ریز با کشسانی بالا' },
      { label: 'مدل یقه', value: 'هالتر پشت‌باز با برش قطره جلو' },
      { label: 'قد تاپ نمونه', value: 'حدود ۵۲ سانتی‌متر' },
    ],
    faqs: [
      {
        question: 'بند گردنی تاپ چطور بسته می‌شود؟',
        answer: 'بند یقه به‌صورت یکپارچه و کشسان طراحی شده و به‌راحتی روی شانه و پشت گردن قرار می‌گیرد.',
      },
    ],
  },
  {
    id: 'nil-cardigan-crop',
    title: 'کراپ کاردیگان بافت دکمه‌دار نیل‌شاپ مدل هلنا',
    englishModel: 'Nilshoope Helena Crop Cardigan',
    brandName: 'Nilshoope',
    categoryId: 'crop',
    categoryLabel: 'کراپ و نیم‌تنه',
    image: cardiganCropSvg,
    gallery: [cardiganCropSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'کاردیگان کوتاه یقه هفت با دکمه‌های طرح لاک‌پشتی و بافت نرم مناسب لایه‌پوشیدن.',
    fullDescription:
      'مدل هلنا را می‌توانید به‌تنهایی با دکمه‌های بسته یا به‌عنوان رویه روی تاپ‌های روزمره ست کنید؛ بافت لطیف و سرآستین کش‌بافت آن برای بهار و پاییز ایده‌آل است.',
    variants: [
      {
        id: 'helena-oat-sm',
        label: 'کرم جودوسر · سایز S/M',
        colorName: 'کرم جودوسر',
        colorHex: '#dfd3c3',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'S / M (مناسب ۳۶ تا ۴۰)',
        price: 780000,
        originalPrice: 890000,
        stock: 9,
        image: cardiganCropSvg,
      },
      {
        id: 'helena-mocha-l',
        label: 'موکا قهوه‌ای · سایز L',
        colorName: 'موکا قهوه‌ای',
        colorHex: '#7c5d4c',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'L (مناسب ۴۰ تا ۴۴)',
        price: 795000,
        stock: 5,
        image: cardiganCropSvg,
      },
    ],
    specs: [
      { label: 'جنس نخ (نمونه)', value: 'اکریلیک لطیف و نخ پنبه ضدحساسیت' },
      { label: 'فرم', value: 'کراپ یقه هفت دکمه‌دار' },
      { label: 'نگهداری', value: 'خشک‌کردن روی سطح صاف بدون آویزان‌کردن خیس' },
    ],
    faqs: [
      {
        question: 'آیا بافت کاردیگان زبر نیست؟',
        answer: 'خیر، الیاف ترکیبی پنبه و اکریلیک بسیار نرم است و بدون زیرپوش نیز روی پوست راحت می‌نشیند.',
      },
    ],
  },
  {
    id: 'nil-hoodie-crop',
    title: 'هودی کراپ اسپرت دورس نیل‌شاپ مدل ویولت',
    englishModel: 'Nilshoope Violet Crop Hoodie',
    brandName: 'Nilshoope',
    categoryId: 'sport',
    categoryLabel: 'ست اسپرت و هودی',
    image: hoodieCropSvg,
    gallery: [hoodieCropSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'هودی کراپ کلاه‌دار با جیب کانگورویی و کمر کش‌بافت پهن برای استایل اسپرت و کژوال.',
    fullDescription:
      'هودی ویولت ترکیبی از گرمای متعادل دورس پنبه‌ای و برش کوتاه مدرن است که همراه با شلوار جاگر یا جین فاق‌بلند استایلی جوان‌پسند و راحت می‌سازد.',
    variants: [
      {
        id: 'violet-charcoal-sm',
        label: 'ذغالی ملانژ · سایز S/M',
        colorName: 'ذغالی ملانژ',
        colorHex: '#4b5563',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'S / M (مناسب ۳۶ تا ۴۰)',
        price: 860000,
        originalPrice: 990000,
        stock: 13,
        image: hoodieCropSvg,
      },
      {
        id: 'violet-rose-l',
        label: 'صورتی پودری · سایز L',
        colorName: 'صورتی پودری',
        colorHex: '#d48ca3',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'L (مناسب ۴۰ تا ۴۴)',
        price: 880000,
        stock: 6,
        image: hoodieCropSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'دورس سه نخ پنبه‌ای نرم داخل کرکی سبک' },
      { label: 'جزئیات', value: 'کلاه دولایه بنددار و جیب کانگورویی جلو' },
      { label: 'فرم', value: 'رگلان راحت با کش‌بافت پهن پایین' },
    ],
    faqs: [
      {
        question: 'برای چه فصلی مناسب است؟',
        answer: 'مناسب پاییز، بهار و روزهای خنک یا استفاده در مسیر باشگاه است.',
      },
    ],
  },
  {
    id: 'nil-bodysuit-square',
    title: 'بادی جذب یقه اسکوئر روزمره نیل‌شاپ مدل لونا',
    englishModel: 'Nilshoope Luna Square Bodysuit',
    brandName: 'Nilshoope',
    categoryId: 'tank',
    categoryLabel: 'تاپ و بادی',
    image: bodysuitBasicSvg,
    gallery: [bodysuitBasicSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'بادی نخی کشسان با یقه مربعی شیک و بست قزن‌دار، بدون چروک و بالا رفتن داخل شلوار.',
    fullDescription:
      'بادی لونا استایل زیر کت، جین و دامن را کاملاً مرتب نگه می‌دارد؛ پارچه دولایه قسمت جلو مانع دیده‌شدن زیر لباس می‌شود.',
    variants: [
      {
        id: 'luna-mocha-std',
        label: 'قهوه‌ای اسپرسو · فری‌سایز (۳۶ تا ۴۰)',
        colorName: 'قهوه‌ای اسپرسو',
        colorHex: '#7d5a4b',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز کشسان (۳۶ تا ۴۰)',
        price: 530000,
        originalPrice: 610000,
        stock: 20,
        image: bodysuitBasicSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'مودال و نخ‌پنبه لطیف با کشسانی چهارطرفه' },
      { label: 'نوع یقه', value: 'یقه اسکوئر (مربعی)' },
      { label: 'بست زیرین', value: 'قزن دوتایی قابل تنظیم' },
    ],
    faqs: [
      {
        question: 'آیا قسمت پایین بادی آزاردهنده نیست؟',
        answer: 'دوخت نرم و قزن‌های روکش‌دار به‌گونه‌ای طراحی شده تا در استفاده طولانی‌مدت راحت باشد.',
      },
    ],
  },
  {
    id: 'nil-denim-overshirt',
    title: 'شومیز جین کژوال دخترانه نیل‌شاپ مدل دنیز',
    englishModel: 'Nilshoope Deniz Denim Shirt',
    brandName: 'Nilshoope',
    categoryId: 'blouse',
    categoryLabel: 'بلوز و شومیز',
    image: denimOvershirtSvg,
    gallery: [denimOvershirtSvg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'شومیز جین کاغذی سبک با جیب‌های پاکتی سینه و دکمه‌های فلزی مناسب استایل چهارفصل.',
    fullDescription:
      'دنیز یک شومیز جین نرم و سبک است که به‌راحتی روی کراپ و تیشرت سفید پوشیده می‌شود یا به‌تنهایی با شلوار کتان استایلی مدرن می‌سازد.',
    variants: [
      {
        id: 'deniz-blue-m',
        label: 'آبی جین کلاسیک · سایز M (۳۸-۴۰)',
        colorName: 'آبی جین کلاسیک',
        colorHex: '#4b6b8c',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'M (مناسب ۳۸ تا ۴۰)',
        price: 960000,
        stock: 10,
        image: denimOvershirtSvg,
      },
      {
        id: 'deniz-slate-l',
        label: 'جین ذغالی · سایز L (۴۰-۴۴)',
        colorName: 'جین ذغالی',
        colorHex: '#334155',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'L (مناسب ۴۰ تا ۴۴)',
        price: 990000,
        stock: 5,
        image: denimOvershirtSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'جین کاغذی ۱۰۰٪ پنبه‌ای شسته شده' },
      { label: 'نوع بست', value: 'دکمه‌های پرسی فلزی مات' },
      { label: 'جزئیات', value: 'دو جیب پاکتی روی سینه با دوخت تقویتی' },
    ],
    faqs: [
      {
        question: 'آیا پارچه جین ضخیم و سنگین است؟',
        answer: 'خیر، از جین سبک و نرم مناسب بلوز و شومیز استفاده شده تا در تمام فصول قابل استفاده باشد.',
      },
    ],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
