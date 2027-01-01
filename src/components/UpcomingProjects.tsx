import { useState } from "react";
import { Bot, Flag, Gauge, LayoutDashboard, ListChecks } from "lucide-react";

const items = [
  {
    title: "Dashboard Collection", icon: LayoutDashboard,
    en: { status: "In development", description: "A series of reusable, customisable admin dashboards planned for sale. Coming soon." },
    fa: { status: "در حال توسعه", description: "مجموعه‌ای از داشبوردهای مدیریتی قابل استفاده مجدد و شخصی‌سازی، با برنامه عرضه برای فروش؛ به‌زودی." },
  },
  {
    title: "MotionParity", icon: Gauge,
    en: { status: "Planned", description: "Compare website interaction behaviour with and without motion." },
    fa: { status: "در برنامه", description: "مقایسه رفتار تعاملات وب‌سایت با حرکت و بدون حرکت." },
  },
  {
    title: "CatalogGuard", icon: ListChecks,
    en: { status: "Planned", description: "Business automation for finding catalogue price, stock and data inconsistencies." },
    fa: { status: "در برنامه", description: "اتوماسیون کسب‌وکار برای شناسایی ناسازگاری قیمت، موجودی و داده‌های کاتالوگ." },
  },
  {
    title: "Persian AI Evaluation Lab", icon: Bot,
    en: { status: "Planned research", description: "Evaluate AI performance on Persian web tasks with measurable accuracy and error analysis." },
    fa: { status: "پژوهش برنامه‌ریزی‌شده", description: "ارزیابی عملکرد هوش مصنوعی در وظایف وب فارسی با سنجش دقت و تحلیل خطا." },
  },
  {
    title: "Telegram Racing Mini App", icon: Flag,
    en: { status: "Exploratory side project", description: "A lightweight racing game for learning and experimentation." },
    fa: { status: "پروژه جانبی اکتشافی", description: "یک بازی مسابقه‌ای سبک برای یادگیری و تجربه‌کردن." },
  },
] as const;

export default function UpcomingProjects() {
  const [language, setLanguage] = useState<"en" | "fa">("en");
  const isFa = language === "fa";
  return (
    <section id="upcoming" className="sec upcoming" aria-labelledby="upcoming-heading" lang={language} dir={isFa ? "rtl" : "ltr"}>
      <div className="upcoming__heading">
        <div>
          <span className="upcoming__eyebrow">{isFa ? "در مسیر ساخت" : "ON THE HORIZON"}</span>
          <h2 id="upcoming-heading">{isFa ? "پروژه‌های آینده" : "Upcoming Projects"}</h2>
        </div>
        <button type="button" className="section-language-toggle" onClick={() => setLanguage(isFa ? "en" : "fa")} aria-label={isFa ? "Switch to English" : "تغییر به فارسی"}>
          {isFa ? "EN ↗" : "فا ↗"}
        </button>
      </div>
      <ul className="upcoming__grid">
        {items.map(({ title, icon: Icon, ...copy }, index) => (
          <li className="upcoming__card" key={title}>
            <div className="upcoming__top"><Icon size={22} aria-hidden="true" /><span aria-hidden="true">0{index + 1}</span></div>
            <span className="upcoming__status">{copy[language].status}</span>
            <h3 dir="ltr">{title}</h3>
            <p>{copy[language].description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
