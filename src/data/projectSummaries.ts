type Summary = { problem: string; role: string; outcome: string };

export const projectSummaries: Record<string, { en: Summary; fa: Summary }> = {
  Shappet: {
    en: { problem: "Bring pet-shop shopping and administration together.", role: "Built the storefront, API, product management and authentication.", outcome: "An application with shopping flows and product and order management." },
    fa: { problem: "یکپارچه‌سازی خرید و مدیریت فروشگاه حیوانات خانگی.", role: "فروشگاه، API، مدیریت محصولات و احراز هویت را پیاده‌سازی کردم.", outcome: "اپلیکیشنی با فرایندهای خرید و مدیریت محصولات و سفارش‌ها." },
  },
  Torino: {
    en: { problem: "Make tour discovery and booking accessible on different screens.", role: "Built reusable interfaces, search filters and validated forms.", outcome: "A travel interface with Persian date selection and booking flows." },
    fa: { problem: "ساده‌سازی جست‌وجو و رزرو تور در دستگاه‌های مختلف.", role: "رابط‌های قابل استفاده مجدد، فیلترهای جست‌وجو و فرم‌های اعتبارسنجی‌شده را ساختم.", outcome: "رابط گردشگری با انتخاب تاریخ شمسی و فرایندهای رزرو." },
  },
  Nava: {
    en: { problem: "Present psychology content in a cohesive, welcoming space.", role: "Built responsive layouts and reusable components.", outcome: "A content site with articles and an audio player; audio is supplied separately." },
    fa: { problem: "ارائه محتوای روان‌شناسی در فضایی منسجم و خوشایند.", role: "چیدمان‌های واکنش‌گرا و کامپوننت‌های قابل استفاده مجدد را ساختم.", outcome: "سایتی برای نمایش مقاله با پخش‌کننده صوت؛ فایل صوتی جداگانه تأمین می‌شود." },
  },
  VYBERN: {
    en: { problem: "Explore online eyewear shopping and catalogue management.", role: "Built the storefront and administration interfaces and API.", outcome: "A development prototype with shopping flows and experimental try-on; payments are mocked." },
    fa: { problem: "بررسی خرید آنلاین عینک و مدیریت محصولات.", role: "رابط فروشگاه و مدیریت و API را پیاده‌سازی کردم.", outcome: "نمونه‌ای توسعه‌ای با فرایندهای خرید و پرو مجازی تجربی؛ پرداخت آزمایشی است." },
  },
  REBEL: {
    en: { problem: "Bring VPN profiles and connection information into one macOS interface.", role: "Built a SwiftUI companion around OpenVPN Connect.", outcome: "A prototype showing profiles, connection states and identifiable tunnel traffic." },
    fa: { problem: "گردآوری پروفایل‌ها و اطلاعات اتصال VPN در یک رابط macOS.", role: "برنامه همراهی با SwiftUI و بر پایه OpenVPN Connect ساختم.", outcome: "نمونه‌ای برای نمایش پروفایل، وضعیت اتصال و ترافیک تونل در صورت شناسایی." },
  },
  "RTL Evidence Lab": {
    en: { problem: "Link PDF table values to their source evidence for review.", role: "Built a bilingual review workspace with PDF inspection and a local backend.", outcome: "A browser demo for reviewing a synthetic sample and exporting JSON." },
    fa: { problem: "پیوند مقادیر جدول PDF به شواهد منبع برای بازبینی.", role: "محیط بازبینی دوزبانه، بررسی PDF و بک‌اند محلی را ساختم.", outcome: "نمونه‌ای در مرورگر برای بازبینی داده ساختگی و خروجی JSON." },
  },
};
