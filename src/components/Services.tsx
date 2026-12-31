import { useState } from "react";
import { ArrowUpRight, Braces, LayoutDashboard, MonitorSmartphone, ShoppingBag } from "lucide-react";

const services = [
  { icon: ShoppingBag, en: ["Custom storefronts", "Product discovery and shopping interfaces tailored to your catalogue."], fa: ["فروشگاه‌های اختصاصی", "رابط‌های مرور و خرید متناسب با محصولات شما."] },
  { icon: MonitorSmartphone, en: ["Responsive websites", "Clear, adaptable websites for screens of different sizes."], fa: ["وب‌سایت‌های واکنش‌گرا", "وب‌سایت‌هایی خوانا و سازگار با اندازه‌های مختلف صفحه‌نمایش."] },
  { icon: Braces, en: ["Frontend development", "React and Next.js interfaces built from reusable components."], fa: ["توسعه فرانت‌اند", "رابط‌های React و Next.js با کامپوننت‌های قابل استفاده مجدد."] },
  { icon: LayoutDashboard, en: ["Dashboards", "Structured interfaces for presenting and managing information."], fa: ["داشبوردها", "رابط‌های ساختاریافته برای نمایش و مدیریت اطلاعات."] },
] as const;

export default function Services() {
  const [language, setLanguage] = useState<"en" | "fa">("en");
  const isFa = language === "fa";
  return (
    <section id="services" className="sec services" lang={language} dir={isFa ? "rtl" : "ltr"} aria-labelledby="services-title">
      <div className="services__heading">
        <div><span className="services__eyebrow">{isFa ? "همکاری پروژه‌ای" : "AVAILABLE FOR PROJECTS"}</span><h2 id="services-title">{isFa ? "خدمات فریلنس" : "Freelance services"}</h2><p>{isFa ? "از ایده تا رابطی قابل استفاده، با دقت در طراحی و اجرا." : "From an idea to a usable interface, with care in design and implementation."}</p></div>
        <button type="button" className="section-language-toggle" onClick={() => setLanguage(isFa ? "en" : "fa")} aria-label={isFa ? "Switch to English" : "تغییر به فارسی"}>{isFa ? "EN ↗" : "فا ↗"}</button>
      </div>
      <ul className="services__grid">
        {services.map(({ icon: Icon, ...copy }, index) => <li className="services__item" key={copy.en[0]}><span className="services__number">0{index + 1}</span><Icon size={23} aria-hidden="true" /><div><h3>{copy[language][0]}</h3><p>{copy[language][1]}</p></div></li>)}
      </ul>
      <a className="btn btn--solid services__cta" href="#contact">{isFa ? "درخواست همکاری" : "Enquire about a project"}<ArrowUpRight size={17} aria-hidden="true" /></a>
    </section>
  );
}
