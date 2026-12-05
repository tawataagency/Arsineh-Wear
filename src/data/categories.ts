export type CategoryId =
  | 'all'
  | 'crop'
  | 'tank'
  | 'tshirt'
  | 'blouse'
  | 'sport';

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
    description: 'نمایش تمام پوشاک زنانه و دخترانه منتخب در فروشگاه نمونه نیل‌شاپ',
  },
  {
    id: 'crop',
    title: 'کراپ و نیم‌تنه',
    shortTitle: 'کراپ',
    description: 'کراپ‌تاپ‌های ریب‌دوزی آستین‌بلند و کاردیگان‌های کوتاه ترند روز',
  },
  {
    id: 'tank',
    title: 'تاپ و بادی',
    shortTitle: 'تاپ',
    description: 'تاپ‌های هالتر بافت، مدل‌های یقه اسکوئر و بادی‌های روزمره',
  },
  {
    id: 'tshirt',
    title: 'تیشرت و لانگ',
    shortTitle: 'تیشرت',
    description: 'تیشرت‌های اورسایز پنبه‌ای و بیسیک‌های راحت کژوال',
  },
  {
    id: 'blouse',
    title: 'بلوز و شومیز',
    shortTitle: 'بلوز',
    description: 'بلوزهای پاپلین دکمه‌دار و شومیزهای کژوال مناسب دانشگاه و دورهمی',
  },
  {
    id: 'sport',
    title: 'ست اسپرت و هودی',
    shortTitle: 'اسپرت',
    description: 'ست‌های دوتکه ورزشی، هودی کراپ و لباس‌های راحت روزمره',
  },
];
