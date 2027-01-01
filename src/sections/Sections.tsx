import { projectSummaries } from "../data/projectSummaries";
import ProjectPreview from "../components/ProjectPreview";
import SectionHeading from "../components/SectionHeading";
import { site } from "../data/site";
import { projects } from "../data/projects";
import { skills } from "../data/skills";
import { experience } from "../data/experience";
import {
  ArrowUpRight,
  FileText,
  Github,
  Linkedin,
  Instagram,
  LockKeyhole,
  X,
  Mail,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function Contact({ onGitHubClick }: { onGitHubClick: () => void }) {
  const socialIcons = {
    GitHub: Github,
    LinkedIn: Linkedin,
    Instagram: Instagram,
  };

  return (
    <section id="contact" className="sec contact" aria-labelledby="contact-h">
      <SectionHeading index="06" id="contact-h">
        Contact
      </SectionHeading>

      <p className="contact__big reveal">
        Let’s build something <em>unforgettable.</em>
      </p>

      <a className="btn btn--solid reveal" href={`mailto:${site.email}`}>
        {site.email}
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>

      <ul className="social-links reveal">
        {site.socials.map((s) => {
          const Icon = socialIcons[s.label as keyof typeof socialIcons];

          return (
            <li key={s.label}>
              {s.label === "GitHub" ? (
                <button
                  type="button"
                  className="social-link"
                  onClick={onGitHubClick}
                  aria-haspopup="dialog"
                  aria-label="Request access to my GitHub source code"
                >
                  <span className="social-link__icon">
                    {Icon && <Icon size={19} strokeWidth={1.8} />}
                  </span>

                  <span>{s.label}</span>

                  <ArrowUpRight
                    className="social-link__arrow"
                    size={15}
                    aria-hidden="true"
                  />
                </button>
              ) : (
                <a
                  className="social-link"
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label === "Instagram" ? "Visit @webpari.exe on Instagram" : `Visit my ${s.label} profile`}
                >
                  <span className="social-link__icon">
                    {Icon && <Icon size={19} strokeWidth={1.8} />}
                  </span>

                  <span>{s.label === "Instagram" ? "@webpari.exe" : s.label}</span>

                  <ArrowUpRight
                    className="social-link__arrow"
                    size={15}
                    aria-hidden="true"
                  />
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function About() {
  const a = site.about;

  // زبان این بخش مستقل از سایر بخش‌هاست.
  const [aboutLanguage, setAboutLanguage] = useState<"en" | "fa">("en");
  const isFa = aboutLanguage === "fa";

  function toggleAboutLanguage() {
    setAboutLanguage((current) => (current === "en" ? "fa" : "en"));
  }

  const content = isFa
    ? {
        intro:
          "من یک توسعه‌دهنده فرانت‌اند هستم که به ساخت تجربه‌های وب متمایز علاقه دارم؛ تجربه‌هایی که طراحی سنجیده، تعاملات روان و مهندسی اصولی را در کنار هم قرار می‌دهند.",
        background:
          "تمرکز من بر توسعه مدرن فرانت‌اند است. با استفاده از JavaScript، TypeScript و React اپلیکیشن‌های وب واکنش‌گرا و قابل نگهداری می‌سازم.",
        philosophy:
          "رابط کاربری خوب فقط نباید زیبا باشد؛ باید قابل‌فهم، روان و استفاده از آن آسان باشد و تعاملات پیچیده را ساده کند.",
        interests:
          "توسعه خلاقانه فرانت‌اند، تجربه‌های تعاملی، انیمیشن وب، سیستم‌های طراحی، مهندسی رابط کاربری و قابلیت‌های در حال تحول وب مدرن.",
        approach:
          "کار را با درک مسئله شروع می‌کنم، ساختار مناسبی برای پیاده‌سازی انتخاب می‌کنم و جزئیات را با تکرار و بازبینی بهبود می‌دهم. کیفیت کد، دسترس‌پذیری، عملکرد و یکپارچگی در دستگاه‌های مختلف برایم اهمیت دارند.",
      }
    : a;

  const labels = isFa
    ? {
        background: "سوابق و زمینه کاری",
        philosophy: "فلسفه کاری",
        interests: "علاقه‌مندی‌ها",
        approach: "رویکرد کاری",
      }
    : {
        background: "Background",
        philosophy: "Philosophy",
        interests: "Interests",
        approach: "Approach",
      };

  return (
    <section
      id="about"
      className="sec"
      aria-labelledby="about-h"
      dir={isFa ? "rtl" : "ltr"}
    >
      <SectionHeading index="01" id="about-h">
        {isFa ? "درباره من" : "About"}
      </SectionHeading>

      <div className="about">
        <figure className="about__photo reveal">
          <img
            src="/pari.webp"
            alt={
              isFa
                ? "پریچهر، توسعه‌دهنده خلاق فرانت‌اند"
                : "Parichehr, Creative Frontend Developer"
            }
            loading="lazy"
            decoding="async"
          />

          <figcaption className="about__badge mono">
            {isFa
              ? "توسعه‌دهنده خلاق فرانت‌اند"
              : "CREATIVE FRONTEND DEVELOPER"}
          </figcaption>
        </figure>

        <div className="about__text reveal">
          <div className="about__intro">
            <p className="lead" dir={isFa ? "rtl" : "ltr"}>
              {content.intro}
            </p>

            <button
              type="button"
              className="section-language-toggle"
              onClick={toggleAboutLanguage}
              aria-label={isFa ? "Switch to English" : "تغییر به فارسی"}
              title={isFa ? "Switch to English" : "تغییر زبان به فارسی"}
            >
              {isFa ? "EN ↗" : "فا ↗"}
            </button>
          </div>

          <dl>
            <dt>{labels.background}</dt>
            <dd>{content.background}</dd>

            <dt>{labels.philosophy}</dt>
            <dd>{content.philosophy}</dd>

            <dt>{labels.interests}</dt>
            <dd>{content.interests}</dd>

            <dt>{labels.approach}</dt>
            <dd>{content.approach}</dd>
          </dl>
        </div>
      </div>
    </section>
  );
}

export function Projects() {
  const [projectsLanguage, setProjectsLanguage] = useState<"en" | "fa">("en");
  const isFa = projectsLanguage === "fa";

  const [selectedSourceProject, setSelectedSourceProject] = useState<
    string | null
  >(null);

  const sourceDialogRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!selectedSourceProject) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const dialog = sourceDialogRef.current;
    const focusable = () => Array.from(dialog?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])') ?? []);
    focusable()[0]?.focus();

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedSourceProject(null);
      } else if (event.key === "Tab") {
        const items = focusable();
        if (!items.length) return;
        const first = items[0], last = items[items.length - 1];
        if (event.shiftKey && (document.activeElement === first || !dialog?.contains(document.activeElement))) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && (document.activeElement === last || !dialog?.contains(document.activeElement))) { event.preventDefault(); first.focus(); }
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
      previousFocus?.focus();
    };
  }, [selectedSourceProject]);

  function toggleProjectsLanguage() {
    setProjectsLanguage((current) => (current === "en" ? "fa" : "en"));
  }

  const translations: Record<
    string,
    {
      category: string;
      description: string;
      caseStudy?: {
        problem: string;
        approach: string;
        implementation: string;
        results: string;
      };
    }
  > = {
    Shappet: {
      category: "فروشگاه اینترنتی حیوانات خانگی",
      description:
        "یک پلتفرم فروشگاهی فول‌استک برای حیوانات خانگی، شامل جست‌وجو و کشف محصولات، فهرست علاقه‌مندی‌ها، سبد خرید، رابط پرداخت، پیگیری سفارش‌ها و پنل مدیریت. توسعه‌یافته با Next.js، Express.js و MariaDB.",
      caseStudy: {
        problem:
          "ساخت یک فروشگاه اینترنتی کامل با امکانات خرید برای مشتریان و ابزارهای مدیریتی.",
        approach:
          "تفکیک فرانت‌اند، API بک‌اند، پایگاه داده و قابلیت‌های مدیریتی به لایه‌هایی مستقل و قابل نگهداری.",
        implementation:
          "توسعه رابط‌های کاربری قابل استفاده مجدد، REST API، عملیات ایجاد و مدیریت محصولات، احراز هویت JWT و کنترل دسترسی مبتنی بر نقش.",
        results:
          "پیاده‌سازی یک اپلیکیشن فروشگاهی فول‌استک با داده‌های پایدار و قابلیت مدیریت محصولات و سفارش‌ها.",
      },
    },

    Torino: {
      category: "پلتفرم گردشگری و رزرو",
      description:
        "یک پلتفرم واکنش‌گرا برای کشف تورها، فیلتر مقصد و تاریخ، مشاهده جزئیات تور، رزرو بلیت و مدیریت حساب کاربری.",
      caseStudy: {
        problem:
          "ایجاد تجربه‌ای واکنش‌گرا برای رزرو سفر، همراه با جست‌وجوی تورها بر اساس تاریخ و کشف مقصدها.",
        approach:
          "سازمان‌دهی اپلیکیشن با کامپوننت‌های قابل استفاده مجدد و بخش‌های مستقل برای صفحات عمومی، احراز هویت، رزرو و داشبورد.",
        implementation:
          "استفاده از TanStack Query برای مدیریت داده‌های سرور، Zustand برای وضعیت مشترک سمت کاربر و React Hook Form به همراه Yup برای اعتبارسنجی فرم‌ها.",
        results:
          "ساخت رابطی ماژولار برای اپلیکیشن گردشگری، با چیدمان‌های قابل استفاده مجدد، فیلترهای جست‌وجو، انتخاب تاریخ شمسی و فرایندهای مرتبط با رزرو.",
      },
    },

    Nava: {
      category: "توسعه وب‌سایت",
      description:
        "یک وب‌سایت واکنش‌گرا با محوریت روان‌شناسی که از تایپوگرافی اختصاصی، چیدمان‌های قابل استفاده مجدد، پخش‌کننده صوتی و نمایش مقاله‌ها بهره می‌برد.",
      caseStudy: {
        problem:
          "ایجاد فضایی دیجیتال و خوشایند برای محتوای مرتبط با روان‌شناسی، با هویت بصری یکپارچه.",
        approach:
          "استفاده از چیدمان‌های واکنش‌گرا، تایپوگرافی سنجیده و کامپوننت‌های قابل استفاده مجدد برای ایجاد تجربه‌ای منسجم.",
        implementation:
          "توسعه با Next.js App Router، زبان TypeScript، فریم‌ورک Tailwind CSS و کتابخانه Lucide React.",
        results:
          "ساخت وب‌سایتی واکنش‌گرا برای نمایش مقاله و پخش صوت؛ فایل صوتی باید جداگانه تأمین شود.",
      },
    },
    VYBERN: {
      category: "نمونه فروشگاه اینترنتی عینک",
      description: "پروژه‌ای مستقل برای فروش عینک، با فروشگاه، پنل مدیریت و پرو مجازی تجربی.",
      caseStudy: {
        problem: "ساده‌تر کردن بررسی و انتخاب عینک به‌صورت آنلاین و فراهم کردن ابزار مدیریت محصولات.",
        approach: "فروشگاه، بخش مدیریت و نمونه پرو مجازی را با رابط وب و API مجزا پیاده‌سازی کردم.",
        implementation: "فرانت‌اند با Next.js، React، TypeScript، Tailwind CSS و GSAP و بک‌اند با Fastify، Prisma، PostgreSQL و Redis ساخته شده است.",
        results: "پروژه توسعه‌ای شامل مرور محصولات، فرایندهای خرید، مدیریت و بررسی پرو مجازی تجربی است. پرداخت در محیط محلی آزمایشی است.",
      },
    },
    REBEL: {
      category: "نمونه همراه VPN برای macOS",
      description: "نمونه‌ای بومی برای مدیریت پروفایل‌ها و نمایش وضعیت اتصال VPN در macOS با استفاده از OpenVPN Connect.",
      caseStudy: {
        problem: "گردآوری پروفایل‌ها، وضعیت اتصال و اطلاعات ترافیک VPN در یک رابط دسکتاپ.",
        approach: "یک برنامه همراه بومی بر پایه OpenVPN Connect ساختم؛ موتور مستقل VPN بخشی از این نمونه نیست.",
        implementation: "رابط Swift و SwiftUI انتخاب پروفایل و کنترل اتصال را فراهم می‌کند و وضعیت گزارش‌شده توسط macOS و ترافیک قابل انتساب به تونل را نمایش می‌دهد.",
        results: "نمونه macOS پروفایل‌ها، وضعیت اتصال و در صورت شناسایی تونل، ترافیک مشاهده‌شده را نشان می‌دهد.",
      },
    },
    "RTL Evidence Lab": {
      category: "نمونه بررسی شواهد دوزبانه",
      description: "محیطی دوزبانه برای بررسی مقادیر جدول‌های PDF، مشاهده شواهد منبع و خروجی JSON ساختاریافته پس از بازبینی انسانی.",
      caseStudy: {
        problem: "بررسی مقادیر جدول‌های PDF به ارتباطی روشن میان هر مقدار و شواهد منبع نیاز دارد.",
        approach: "محیط فارسی و انگلیسی با چیدمان راست‌به‌چپ و چپ‌به‌راست، بررسی شواهد PDF و بازبینی انسانی را پشتیبانی می‌کند.",
        implementation: "این نمونه محلی Next.js و PDF.js را با FastAPI و SQLite، بازیابی نشست، Playwright و GitHub Actions ترکیب می‌کند.",
        results: "بازبینان می‌توانند نشست را بازیابی کرده و خروجی JSON ساختاریافته و تأییدشده پس از بازبینی انسانی دریافت کنند.",
      },
    },
  };

  const context: Record<string, { en: { role: string; limitations: string }; fa: { role: string; limitations: string } }> = {
    Shappet: { en: { role: "I developed storefront and administration features and backend APIs. Project commissioning is not specified.", limitations: "Checkout is shown as UI; live payments are not verified. SMS activation depends on the provider." }, fa: { role: "قابلیت‌های فروشگاه و مدیریت و APIهای بک‌اند را توسعه دادم. نوع سفارش پروژه مشخص نشده است.", limitations: "پرداخت در نمونه به‌صورت رابط کاربری نمایش داده می‌شود و پرداخت واقعی تأیید نشده است. فعال‌سازی پیامک به ارائه‌دهنده وابسته است." } },
    Torino: { en: { role: "I developed the responsive travel interface and booking-related flows. Project commissioning is not specified.", limitations: "Live booking and payment processing are not verified in this portfolio demo." }, fa: { role: "رابط واکنش‌گرای سفر و مسیرهای مرتبط با رزرو را توسعه دادم. نوع سفارش پروژه مشخص نشده است.", limitations: "عملکرد رزرو و پرداخت واقعی در این نمونه پورتفولیو تأیید نشده است." } },
    Nava: { en: { role: "I developed the content-focused website and reusable interface. Project commissioning is not specified.", limitations: "The audio player requires a separately supplied audio file; deployment is not verified here." }, fa: { role: "وب‌سایت محتوایی و رابط قابل استفاده مجدد آن را توسعه دادم. نوع سفارش پروژه مشخص نشده است.", limitations: "پخش‌کننده به فایل صوتی جداگانه نیاز دارد؛ انتشار سایت در اینجا تأیید نشده است." } },
    VYBERN: { en: { role: "I developed this independent eyewear commerce project across the storefront and administration interface.", limitations: "Payments use a mock provider locally; virtual try-on is experimental and not a fitting guarantee." }, fa: { role: "این پروژه مستقل فروش عینک را در بخش فروشگاه و رابط مدیریت توسعه دادم.", limitations: "پرداخت در محیط محلی آزمایشی است؛ پرو مجازی نمونه‌ای تجربی است و تناسب عینک را تضمین نمی‌کند." } },
    REBEL: { en: { role: "I developed the native macOS companion prototype. Project commissioning is not specified.", limitations: "OpenVPN Connect handles the connection; a standalone VPN engine and iOS tunnel are not delivered. Traffic is shown only when attributable." }, fa: { role: "نمونه برنامه همراه بومی macOS را توسعه دادم. نوع سفارش پروژه مشخص نشده است.", limitations: "اتصال با OpenVPN Connect انجام می‌شود؛ موتور مستقل VPN و تونل iOS ارائه نشده‌اند. ترافیک فقط در صورت انتساب به تونل نمایش داده می‌شود." } },

    "RTL Evidence Lab": { en: { role: "I developed this bilingual evidence review workspace as a local portfolio demo.", limitations: "PDF values require human review before structured JSON export." }, fa: { role: "این محیط دوزبانه بررسی شواهد را به‌عنوان نمونه محلی پورتفولیو توسعه دادم.", limitations: "مقادیر PDF پیش از خروجی JSON ساختاریافته به بازبینی انسانی نیاز دارند." } },
  };

  return (
    <section
      id="projects"
      className="sec"
      aria-labelledby="work-h"
      dir={isFa ? "rtl" : "ltr"}
      lang={isFa ? "fa" : "en"}
    >
      <div className="projects__heading">
        <SectionHeading index="02" id="work-h">
          {isFa ? "پروژه‌های منتخب" : "Selected work"}
        </SectionHeading>

        <button
          type="button"
          className="section-language-toggle"
          onClick={toggleProjectsLanguage}
          aria-label={isFa ? "Switch to English" : "تغییر به فارسی"}
          title={isFa ? "Switch to English" : "تغییر زبان به فارسی"}
        >
          {isFa ? "EN ↗" : "فا ↗"}
        </button>
      </div>

      <ol className="work">
        {projects.map((p, i) => {
          const translated = translations[p.title];
          const category = isFa
            ? (translated?.category ?? p.category)
            : p.category;
          const description = isFa
            ? (translated?.description ?? p.description)
            : p.description;

          return (
            <li
              key={p.title}
              id={`project-${p.title.toLowerCase()}`}
              className={`proj reveal ${i % 2 ? "proj--flip" : ""}`}
            >
              <ProjectPreview title={p.title} video={p.video} poster={p.poster ?? p.image} posterFit={p.posterFit} videoFit={p.videoFit} isFa={isFa} />

              <div className="proj__body">
                <span className="mono">
                  {String(i + 1).padStart(2, "0")} / {category}
                </span>

                <h3>{p.title}</h3>
                <a className="proj__permalink" href={`#project-${p.title.toLowerCase()}`} aria-label={isFa ? `پیوند مستقیم پروژه ${p.title}` : `Direct link to ${p.title}`}>
                  {isFa ? "پیوند مستقیم" : "Project link"} <span aria-hidden="true">↗</span>
                </a>

                <p>{description}</p>
                {p.title === "VYBERN" && <p className="proj__recording-note">{isFa ? "تصویر مدل مصنوعی و صرفاً برای نمایش ایده است؛ شواهد ردیابی زنده نیست. ویدیو نمونه‌ای توسعه‌ای است و نسخه دقیق آن مشخص نیست. شاخه اصلی مخزن رابط پرداخت و پرو مجازی نمایش‌داده‌شده را ندارد؛ پرداخت محلی آزمایشی و پرو مجازی تجربی است." : "The synthetic model is an illustration, not evidence of live tracking. This video is a development prototype of unconfirmed revision; the repository’s default branch does not include the shown checkout or try-on interface. Development payments are mocked and try-on is experimental."}</p>}

                {p.stack.length > 0 && (
                  <ul className="tags" aria-label={isFa ? "فناوری‌ها" : "Technologies"}>
                    {p.stack.map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                )}

                <dl className="proj__summary">
                  <div><dt>{isFa ? "مسئله" : "Problem"}</dt><dd>{projectSummaries[p.title][projectsLanguage].problem}</dd></div>
                  <div><dt>{isFa ? "نقش من" : "My Role"}</dt><dd>{projectSummaries[p.title][projectsLanguage].role}</dd></div>
                  <div><dt>{isFa ? "نتیجه" : "Outcome"}</dt><dd>{projectSummaries[p.title][projectsLanguage].outcome}</dd></div>
                </dl>

                {isFa && translated?.caseStudy && (
                  <details className="proj__case-study">
                    <summary>جزئیات پروژه</summary>

                    <dl>
                      <dt>مسئله</dt>
                      <dd>{translated.caseStudy.problem}</dd>

                      <dt>نقش من</dt>
                      <dd>{context[p.title].fa.role}</dd>

                      <dt>رویکرد فنی</dt>
                      <dd>{translated.caseStudy.approach}</dd>

                      <dt>پیاده‌سازی</dt>
                      <dd>{translated.caseStudy.implementation}</dd>

                      <dt>قابلیت‌های نمایش‌داده‌شده</dt>
                      <dd>{translated.caseStudy.results}</dd>

                      <dt>محدودیت‌ها</dt>
                      <dd>{context[p.title].fa.limitations}</dd>
                    </dl>
                  </details>
                )}

                {(!isFa || !translated?.caseStudy) && p.caseStudy && (
                  <details className="proj__case-study">
                    <summary>Case study</summary>

                    <dl>
                      <dt>Problem</dt>
                      <dd>{p.caseStudy.problem}</dd>

                      <dt>My role</dt>
                      <dd>{context[p.title].en.role}</dd>

                      <dt>Technical approach</dt>
                      <dd>{p.caseStudy.approach}</dd>

                      <dt>Implementation</dt>
                      <dd>{p.caseStudy.implementation}</dd>

                      <dt>Demonstrated features</dt>
                      <dd>{p.caseStudy.results}</dd>

                      <dt>Current limitations</dt>
                      <dd>{context[p.title].en.limitations}</dd>
                    </dl>
                  </details>
                )}

                <div className="row">
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noopener noreferrer">
                      {isFa ? "مشاهده پروژه" : "Live project"}
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  )}

                  {p.title === "RTL Evidence Lab" && (
                    <a className="proj__rtl-demo" href="/demos/rtl/index.html">
                      <FileText size={18} aria-hidden="true" />
                      Try Demo
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  )}

                  {p.publicSource && p.title !== "RTL Evidence Lab" && (
                    <a href={p.publicSource} target="_blank" rel="noopener noreferrer">
                      {isFa ? "کد منبع" : "Source code"}
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  )}

                  {p.source && (
                    <button
                      type="button"
                      className="source-access-trigger"
                      onClick={() => setSelectedSourceProject(p.title)}
                      aria-haspopup="dialog"
                    >
                      <LockKeyhole size={15} aria-hidden="true" />
                      {isFa ? "سورس خصوصی" : "Private Source"}
                    </button>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      {selectedSourceProject && (
        <div
          className="source-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedSourceProject(null);
            }
          }}
        >
          <section
            className="source-modal"
            ref={sourceDialogRef}
            lang={isFa ? "fa" : "en"}
            role="dialog"
            aria-modal="true"
            aria-labelledby="source-modal-title"
            dir={isFa ? "rtl" : "ltr"}
          >
            <button
              type="button"
              className="source-modal__close"
              onClick={() => setSelectedSourceProject(null)}
              aria-label={isFa ? "بستن پنجره" : "Close dialog"}
            >
              <X size={19} aria-hidden="true" />
            </button>

            <div className="source-modal__icon">
              <LockKeyhole size={25} aria-hidden="true" />
            </div>

            <span className="source-modal__eyebrow">
              {isFa ? "دسترسی محدود" : "RESTRICTED ACCESS"}
            </span>

            <h3 id="source-modal-title">
              {isFa ? "سورس کد خصوصی" : "Private Source Code"}
            </h3>

            <p>
              {isFa
                ? `کد منبع پروژهٔ ${selectedSourceProject} به‌صورت عمومی منتشر نشده است. اگر کارفرما یا استخدام‌کننده هستید و مایلید ساختار و پیاده‌سازی پروژه را بررسی کنید، می‌توانید درخواست دسترسی ارسال کنید.`
                : `The source code for ${selectedSourceProject} is not publicly available. If you are a recruiter or potential employer interested in reviewing the implementation, you can request access.`}
            </p>

            <a
              className="source-modal__request"
              href={`mailto:${site.email}?subject=${encodeURIComponent(
                `Source code access request — ${selectedSourceProject}`,
              )}&body=${encodeURIComponent(
                `Hello Parichehr,\n\nI would like to request access to the source code for ${selectedSourceProject}.\n\nMy name and role:\nReason for access:\n\nThank you.`,
              )}`}
            >
              <Mail size={17} aria-hidden="true" />
              {isFa ? "درخواست دسترسی" : "Request Access"}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>

            <span className="source-modal__note">
              {isFa
                ? "درخواست‌ها به‌صورت جداگانه بررسی می‌شوند."
                : "Access requests are reviewed individually."}
            </span>
          </section>
        </div>
      )}
    </section>
  );
}
export function Skills() {
  const [skillsLanguage, setSkillsLanguage] = useState<"en" | "fa">("en");
  const isFa = skillsLanguage === "fa";

  const groupTranslations: Record<string, string> = {
    "Frontend Development": "توسعه فرانت‌اند",
    "Styling and UI Engineering": "استایل‌دهی و مهندسی رابط کاربری",
    "State Management and Data Fetching": "مدیریت وضعیت و دریافت داده‌ها",
    "Backend Development": "توسعه بک‌اند",
    Databases: "پایگاه‌های داده",
    "Tools and Workflow": "ابزارها و گردش کار",
  };

  return (
    <section
      id="skills"
      className="sec"
      aria-labelledby="skills-h"
      dir={isFa ? "rtl" : "ltr"}
    >
      <div className="skills__heading">
        <SectionHeading index="03" id="skills-h">
          {isFa ? "مهارت‌ها" : "Skills"}
        </SectionHeading>

        <button
          type="button"
          className="section-language-toggle"
          onClick={() =>
            setSkillsLanguage((current) => (current === "en" ? "fa" : "en"))
          }
          aria-label={isFa ? "Switch to English" : "تغییر به فارسی"}
          title={isFa ? "Switch to English" : "تغییر زبان به فارسی"}
        >
          {isFa ? "EN ↗" : "فا ↗"}
        </button>
      </div>

      <div className="skills">
        {Object.entries(skills).map(([group, list]) => (
          <div key={group} className="reveal">
            <h3>{isFa ? (groupTranslations[group] ?? group) : group}</h3>

            <ul className="tags">
              {list.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
export function Experience() {
  const [experienceLanguage, setExperienceLanguage] = useState<"en" | "fa">(
    "en",
  );

  const isFa = experienceLanguage === "fa";

  const translations: Record<
    string,
    {
      title: string;
      company: string;
      dates: string;
      points: string[];
    }
  > = {
    "Frontend Developer": {
      title: "توسعه‌دهنده فرانت‌اند",
      company: "پروژه‌های مستقل",
      dates: "۲۰۲۲ — تاکنون",
      points: [
        "توسعه اپلیکیشن‌های وب واکنش‌گرا با استفاده از React، Next.js، JavaScript و Tailwind CSS.",
        "توسعه کامپوننت‌های رابط کاربری قابل استفاده مجدد و رابط‌های تعاملی با تمرکز بر سهولت استفاده و نگهداری‌پذیری.",
        "اتصال به REST APIها و پیاده‌سازی قابلیت‌های فرانت‌اند برای احراز هویت، فرم‌ها، جست‌وجو، فیلترکردن و مدیریت داده‌ها.",
        "استفاده از TanStack Query و Zustand برای مدیریت وضعیت داده‌های سرور و وضعیت مشترک اپلیکیشن.",
        "استفاده از Git و GitHub برای کنترل نسخه، اشکال‌زدایی اپلیکیشن و انجام فرایندهای استقرار و رفع مشکلات محیط عملیاتی.",
      ],
    },
  };

  if (!site.showExperience) return null;

  return (
    <section
      id="experience"
      className="sec"
      aria-labelledby="exp-h"
      dir={isFa ? "rtl" : "ltr"}
    >
      <div className="experience__heading">
        <SectionHeading index="04" id="exp-h">
          {isFa ? "سوابق کاری" : "Experience"}
        </SectionHeading>

        <button
          type="button"
          className="section-language-toggle"
          onClick={() =>
            setExperienceLanguage((current) => (current === "en" ? "fa" : "en"))
          }
          aria-label={isFa ? "Switch to English" : "تغییر به فارسی"}
          title={isFa ? "Switch to English" : "تغییر زبان به فارسی"}
        >
          {isFa ? "EN ↗" : "فا ↗"}
        </button>
      </div>

      <ol className="timeline">
        {experience.map((item, i) => {
          const translated = translations[item.title];

          return (
            <li key={`${item.title}-${i}`} className="reveal">
              <span className="mono">
                {isFa ? (translated?.dates ?? item.dates) : item.dates}
              </span>

              <h3>
                {isFa ? (translated?.title ?? item.title) : item.title}{" "}
                <em>
                  ·{" "}
                  {isFa ? (translated?.company ?? item.company) : item.company}
                </em>
              </h3>

              <ul>
                {item.points.map((point, j) => (
                  <li key={j}>
                    {isFa ? (translated?.points[j] ?? point) : point}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export function Process() {
  const [processLanguage, setProcessLanguage] = useState<"en" | "fa">("en");
  const isFa = processLanguage === "fa";

  const translations = [
    {
      title: "درک مسئله",
      description:
        "اهداف پروژه را مشخص می‌کنم، نیازهای کاربران را می‌سنجم و نیازمندی‌ها را به وظایفی روشن و قابل مدیریت تقسیم می‌کنم.",
    },
    {
      title: "ساختاربندی",
      description:
        "ساختار اپلیکیشن را برنامه‌ریزی می‌کنم، کامپوننت‌ها را سازمان‌دهی می‌کنم و ابزارهای مناسب برای توسعه فرانت‌اندی قابل نگهداری را انتخاب می‌کنم.",
    },
    {
      title: "پیاده‌سازی",
      description:
        "ایده‌ها را با استفاده از React، Next.js و Tailwind CSS به رابط‌های واکنش‌گرا تبدیل می‌کنم؛ با کامپوننت‌های قابل استفاده مجدد و تعاملات سنجیده.",
    },
    {
      title: "یکپارچه‌سازی",
      description:
        "REST APIها را متصل می‌کنم، وضعیت اپلیکیشن را مدیریت می‌کنم، فرم‌ها را پیاده‌سازی می‌کنم و جریان‌های کاربری قابل اعتماد می‌سازم.",
    },
    {
      title: "بهینه‌سازی و انتشار",
      description:
        "واکنش‌گرایی رابط را آزمایش می‌کنم، باگ‌ها را برطرف می‌کنم، تجربه کاربری را بهبود می‌دهم و اپلیکیشن را برای انتشار آماده می‌کنم.",
    },
  ];

  return (
    <section
      id="process"
      className="sec"
      aria-labelledby="proc-h"
      dir={isFa ? "rtl" : "ltr"}
    >
      <div className="process__heading">
        <SectionHeading index="05" id="proc-h">
          {isFa ? "فرایند کاری من" : "Process"}
        </SectionHeading>

        <button
          type="button"
          className="section-language-toggle"
          onClick={() =>
            setProcessLanguage((current) => (current === "en" ? "fa" : "en"))
          }
          aria-label={isFa ? "Switch to English" : "تغییر به فارسی"}
          title={isFa ? "Switch to English" : "تغییر زبان به فارسی"}
        >
          {isFa ? "EN ↗" : "فا ↗"}
        </button>
      </div>

      <ol className="process">
        {site.process.map(([number, title, description], index) => (
          <li key={number} className="reveal">
            <span className="mono">{number}</span>

            <h3>{isFa ? translations[index].title : title}</h3>

            <p>{isFa ? translations[index].description : description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
