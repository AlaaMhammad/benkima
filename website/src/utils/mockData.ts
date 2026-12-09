import { Booking } from "./booking";

// Create demo bookings for the demo account
export const createDemoBookings = (userId: string): Booking[] => {
  const today = new Date();
  const bookings: Booking[] = [
    {
      id: "RP1001",
      serviceId: "screen-repair",
      serviceTitle: "تصليح الشاشة",
      userId: userId,
      date: new Date(today.getTime() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      distance: 2, // ظهراً
      pickupLocation: "حي النخيل، الرياض",
      deliveryLocation: "iPhone 14 Pro Max",
      notes: "الشاشة مكسورة من الزاوية العلوية اليمنى مع وجود خطوط على الشاشة",
      totalPrice: 850,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "RP1002",
      serviceId: "battery-replacement",
      serviceTitle: "تغيير البطارية",
      userId: userId,
      date: new Date(today.getTime() + 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      distance: 3, // مساءً
      pickupLocation: "حي الملقا، الرياض",
      deliveryLocation: "Samsung Galaxy S23 Ultra",
      notes: "البطارية تنفد بسرعة، الهاتف يطفئ عند 20%",
      totalPrice: 450,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "RP1003",
      serviceId: "water-damage",
      serviceTitle: "معالجة أضرار الماء",
      userId: userId,
      date: new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      distance: 1, // صباحاً
      pickupLocation: "حي العليا، الرياض",
      deliveryLocation: "iPhone 13",
      notes: "سقط الهاتف في الماء، لا يعمل الآن، تم الإصلاح بنجاح وعاد يعمل",
      totalPrice: 650,
      status: "completed",
      createdAt: new Date(today.getTime() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "RP1004",
      serviceId: "charging-port",
      serviceTitle: "إصلاح منفذ الشحن",
      userId: userId,
      date: new Date(today.getTime() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      distance: 2, // ظهراً
      pickupLocation: "حي الياسمين، الرياض",
      deliveryLocation: "Xiaomi Redmi Note 12 Pro",
      notes: "منفذ الشحن لا يعمل، يحتاج تغيير القطعة",
      totalPrice: 180,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "RP1005",
      serviceId: "screen-repair",
      serviceTitle: "تصليح الشاشة",
      userId: userId,
      date: new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      distance: 3, // مساءً
      pickupLocation: "حي المروج، الرياض",
      deliveryLocation: "OPPO Reno 8",
      notes: "الشاشة لا تستجيب للمس في بعض الأماكن، تم استبدال الشاشة بنجاح",
      totalPrice: 320,
      status: "completed",
      createdAt: new Date(today.getTime() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "RP1006",
      serviceId: "battery-replacement",
      serviceTitle: "تغيير البطارية",
      userId: userId,
      date: new Date(today.getTime() + 4 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      distance: 1, // صباحاً
      pickupLocation: "حي الربوة، الرياض",
      deliveryLocation: "iPhone 12 Pro",
      notes: "البطارية منتفخة قليلاً، يجب تغييرها فوراً",
      totalPrice: 380,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "RP1007",
      serviceId: "back-glass",
      serviceTitle: "تصليح الغطاء الخلفي",
      userId: userId,
      date: new Date(today.getTime() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      distance: 4, // ليلاً
      pickupLocation: "حي النرجس، الرياض",
      deliveryLocation: "iPhone 14",
      notes: "الزجاج الخلفي مكسور بعد سقوط الهاتف",
      totalPrice: 280,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "RP1008",
      serviceId: "camera-repair",
      serviceTitle: "إصلاح الكاميرا",
      userId: userId,
      date: new Date(today.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      distance: 2, // ظهراً
      pickupLocation: "حي الملز، الرياض",
      deliveryLocation: "Samsung Galaxy S22",
      notes: "الكاميرا الخلفية لا تعمل، تم إصلاحها وأصبحت تعمل بشكل ممتاز",
      totalPrice: 420,
      status: "completed",
      createdAt: new Date(today.getTime() - 12 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "RP1009",
      serviceId: "speaker-repair",
      serviceTitle: "إصلاح السماعة",
      userId: userId,
      date: new Date(today.getTime() + 6 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      distance: 3, // مساءً
      pickupLocation: "ح�� الحمراء، الرياض",
      deliveryLocation: "Huawei P50 Pro",
      notes: "السماعة الداخلية لا يوجد بها صوت أثناء المكالمات",
      totalPrice: 200,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "RP1010",
      serviceId: "screen-repair",
      serviceTitle: "تصليح الشاشة",
      userId: userId,
      date: new Date(today.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      distance: 1, // صباحاً
      pickupLocation: "حي الورود، الرياض",
      deliveryLocation: "iPhone 11",
      notes: "الشاشة مكسورة بالكامل، تم استبدالها وأصبحت كالجديدة",
      totalPrice: 550,
      status: "completed",
      createdAt: new Date(today.getTime() - 8 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "RP1011",
      serviceId: "software-repair",
      serviceTitle: "إصلاح مشاكل البرمجيات",
      userId: userId,
      date: new Date(today.getTime() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      distance: 4, // ليلاً
      pickupLocation: "حي العقيق، الرياض",
      deliveryLocation: "Google Pixel 7",
      notes: "الهاتف بطيء جداً ويتعلق كثيراً، يحتاج فورمات وتحديث",
      totalPrice: 120,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "RP1012",
      serviceId: "battery-replacement",
      serviceTitle: "تغيير البطارية",
      userId: userId,
      date: new Date(today.getTime() - 4 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      distance: 2, // ظهراً
      pickupLocation: "حي الفيصلية، الرياض",
      deliveryLocation: "Samsung Galaxy A54",
      notes: "البطارية صحتها 65% فقط، تم تغييرها ببطارية أصلية",
      totalPrice: 280,
      status: "completed",
      createdAt: new Date(today.getTime() - 11 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "RP1013",
      serviceId: "water-damage",
      serviceTitle: "معالجة أضرار الماء",
      userId: userId,
      date: new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      distance: 3, // مساءً
      pickupLocation: "حي السليمانية، الرياض",
      deliveryLocation: "OnePlus 11",
      notes: "سقط في حمام السباحة، يحتاج تنظيف داخلي كامل",
      totalPrice: 580,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "RP1014",
      serviceId: "charging-port",
      serviceTitle: "إصلاح منفذ الشحن",
      userId: userId,
      date: new Date(today.getTime() - 6 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      distance: 1, // صباحاً
      pickupLocation: "حي الروضة، الرياض",
      deliveryLocation: "iPhone SE 2022",
      notes: "الشاحن لا يثبت في المنفذ، تم إصلاح المنفذ بنجاح",
      totalPrice: 150,
      status: "completed",
      createdAt: new Date(today.getTime() - 9 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "RP1015",
      serviceId: "screen-repair",
      serviceTitle: "تصليح الشاشة",
      userId: userId,
      date: new Date(today.getTime() + 8 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      distance: 2, // ظهراً
      pickupLocation: "حي الشفا، الرياض",
      deliveryLocation: "Realme GT 3",
      notes: "شاشة مكسورة مع وجود بقع سوداء عليها",
      totalPrice: 380,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "RP1016",
      serviceId: "button-repair",
      serviceTitle: "إصلاح الأزرار",
      userId: userId,
      date: new Date(today.getTime() - 8 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      distance: 4, // ليلاً
      pickupLocation: "حي النسيم، الرياض",
      deliveryLocation: "iPhone XR",
      notes: "زر الصوت لا يعمل، تم تغييره وأصبح يعمل بشكل ممتاز",
      totalPrice: 180,
      status: "completed",
      createdAt: new Date(today.getTime() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "RP1017",
      serviceId: "camera-repair",
      serviceTitle: "إصلاح الكاميرا",
      userId: userId,
      date: new Date(today.getTime() + 9 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      distance: 3, // مساءً
      pickupLocation: "حي الصحافة، الرياض",
      deliveryLocation: "Xiaomi Mi 13",
      notes: "الكاميرا الأمامية صورتها ضبابية، تحتاج تنظيف أو استبدال",
      totalPrice: 320,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "RP1018",
      serviceId: "battery-replacement",
      serviceTitle: "تغيير البطارية",
      userId: userId,
      date: new Date(today.getTime() - 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      distance: 1, // صباحاً
      pickupLocation: "حي الندى، الرياض",
      deliveryLocation: "iPhone 15",
      notes: "البطارية تنفد خلال ساعات قليلة، تم تغييرها ببطارية أصلية",
      totalPrice: 680,
      status: "completed",
      createdAt: new Date(today.getTime() - 13 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "RP1019",
      serviceId: "screen-repair",
      serviceTitle: "تصليح الشاشة",
      userId: userId,
      date: new Date(today.getTime() + 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      distance: 2, // ظهراً
      pickupLocation: "حي قرطبة، الرياض",
      deliveryLocation: "Samsung Galaxy Z Flip 5",
      notes: "شاشة قابلة للطي بها خدوش عميقة، تحتاج استبدال",
      totalPrice: 1450,
      status: "confirmed",
      createdAt: new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "RP1020",
      serviceId: "water-damage",
      serviceTitle: "معالجة أضرار الماء",
      userId: userId,
      date: new Date(today.getTime() - 11 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      distance: 3, // مساءً
      pickupLocation: "حي المحمدية، الرياض",
      deliveryLocation: "Vivo X90 Pro",
      notes: "تعرض للماء بسبب المطر، تم تجفيفه وإصلاحه بنجاح",
      totalPrice: 520,
      status: "completed",
      createdAt: new Date(today.getTime() - 16 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ];

  return bookings;
};

// Initialize demo data when user logs in
export const initializeDemoData = (userId: string): void => {
  // Always create fresh demo bookings for demo account
  if (userId === "demo@benkima.shop" || userId === "demo@tawseel.shop" || userId === "demo@masarlimted.shop") {
    const demoBookings = createDemoBookings(userId);
    localStorage.setItem("bookings", JSON.stringify(demoBookings));
  }
};
