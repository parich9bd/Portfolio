import { useState } from "react";
import { FileJson, Gauge, LayoutDashboard } from "lucide-react";

const items = [
  {
    title: "RTL Evidence Lab", icon: FileJson,
    en: { status: "In development", description: "Evidence-aware Persian and English PDF-to-JSON, in local development and not hosted yet." },
    fa: { status: "در حال توسعه", description: "تبدیل PDF فارسی و انگلیسی به JSON با توجه به شواهد؛ در حال توسعه محلی و هنوز منتشر نشده است." },
  },
  {
    title: "MotionParity", icon: Gauge,
    en: { status: "Planned", description: "Compare functional behaviour under normal and reduced-motion preferences." },
    fa: { status: "در برنامه", description: "مقایسه رفتار عملکردی در حالت حرکت معمولی و حالت کاهش حرکت." },
  },
  {
    title: "Dashboard One", icon: LayoutDashboard,
    en: { status: "In development", description: "A reusable store-admin dashboard and product template, not yet for sale." },
    fa: { status: "در حال توسعه", description: "قالبی قابل استفاده مجدد برای داشبورد مدیریت فروشگاه؛ هنوز برای فروش عرضه نشده است." },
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
