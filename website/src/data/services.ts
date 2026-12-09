export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  basePrice: number;
  pricePerHour: number;
  image: string;
  features: string[];
}

export const services: Service[] = [
  {
    id: "screen-repair",
    title: "تصليح الشاشة",
    description: "إصلاح واستبدال شاشات الهواتف المكسورة والتالفة",
    icon: "Smartphone",
    basePrice: 150,
    pricePerHour: 0,
    image: "broken phone screen repair",
    features: [
      "فني متخصص محترف",
      "قطع غيار أصلية",
      "ضمان على الشاشة الجديدة",
      "إصلاح في المنزل خلال 30 دقيقة",
    ],
  },
  {
    id: "battery-replacement",
    title: "تغيير البطارية",
    description: "استبدال بطارية الهاتف القديمة ببطارية جديدة أصلية",
    icon: "Battery",
    basePrice: 100,
    pricePerHour: 0,
    image: "smartphone battery replacement",
    features: [
      "بطاريات أصلية معتمدة",
      "فحص شامل للهاتف",
      "ضمان 6 أشهر",
      "خدمة سريعة في المنزل",
    ],
  },
  {
    id: "water-damage",
    title: "معالجة الماء",
    description: "إصلاح الأضرار الناتجة عن تعرض الهاتف للماء",
    icon: "Droplets",
    basePrice: 200,
    pricePerHour: 0,
    image: "water damaged phone repair",
    features: [
      "تجفيف احترافي متخصص",
      "تنظيف اللوحة الإلكترونية",
      "فحص شامل للقطع",
      "استعادة البيانات إن أمكن",
    ],
  },
  {
    id: "software-issues",
    title: "مشاكل البرمجيات",
    description: "حل مشاكل النظام وتحديث البرمجيات واستعادة البيانات",
    icon: "Settings",
    basePrice: 80,
    pricePerHour: 0,
    image: "smartphone software update",
    features: [
      "إصلاح مشاكل النظام",
      "تحديث وتثبيت التطبيقات",
      "استعادة البيانات المحذوفة",
      "حماية من الفيروسات",
    ],
  },
  {
    id: "charging-port",
    title: "إصلاح منفذ الشحن",
    description: "إصلاح واستبدال منافذ الشحن والسماعات التالفة",
    icon: "Plug",
    basePrice: 120,
    pricePerHour: 0,
    image: "phone charging port repair",
    features: [
      "قطع غيار أصلية",
      "إصلاح سريع ودقيق",
      "فحص الكابلات والشواحن",
      "ضمان على القطع المستبدلة",
    ],
  },
];
