export type BirthdayPackageCard = {
  slug: "basic" | "special" | "vip";
  name: string;
  duration: string;
  guests: string;
  popular?: boolean;
  summary: string;
  includes: string[];
};

export const birthdayPackageCards: BirthdayPackageCard[] = [
  {
    slug: "basic",
    name: "پکیج پایه",
    duration: "۲ ساعت",
    guests: "تا ۱۰ کودک",
    summary: "یک جشن خودمونی و شاد برای کوچولو و دوست‌های نزدیکش.",
    includes: [
      "۲ ساعت بازی در سالن خانه بازی",
      "استفاده کامل از سالن بازی",
      "میز اختصاصی کیک و پذیرایی",
      "دیزاین ساده و بادکنک‌آرایی پایه",
    ],
  },
  {
    slug: "special",
    name: "پکیج ویژه",
    duration: "۳ ساعت",
    guests: "تا ۲۰ کودک",
    popular: true,
    summary: "جشن کامل با تم رنگی، مربی بازی و خوراکی‌های خوشمزه.",
    includes: [
      "۳ ساعت جشن و بازی",
      "تم اختصاصی و بادکنک‌آرایی کامل",
      "مربی بازی و سرگرمی اختصاصی",
      "پذیرایی میان‌وعده برای کودکان",
    ],
  },
  {
    slug: "vip",
    name: "پکیج VIP",
    duration: "۴ ساعت",
    guests: "تا ۳۰ کودک",
    summary: "یک روز کاملاً اختصاصی با سالن دربست، عکس یادگاری و پذیرایی کامل.",
    includes: [
      "۴ ساعت جشن اختصاصی",
      "اجاره دربست سالن",
      "عکاسی حرفه‌ای",
      "کیک اختصاصی و پکیج هدیه",
      "پذیرایی کامل کودکان و والدین",
    ],
  },
];

export function getBirthdayPackageCard(slug: string | null | undefined) {
  return birthdayPackageCards.find((item) => item.slug === slug) || birthdayPackageCards[1];
}
