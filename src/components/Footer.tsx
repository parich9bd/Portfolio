import { ArrowUp, ArrowUpRight, Github, Instagram, Linkedin } from "lucide-react";
import { site } from "../data/site";

type FooterProps = {
  onGitHubClick: () => void;
};

export default function Footer({ onGitHubClick }: FooterProps) {
  const socialIcons = {
    GitHub: Github,
    LinkedIn: Linkedin,
    Instagram: Instagram,
  };

  return (
    <footer className="footer">
      <a
        className="wordmark"
        href="#home"
        aria-label={`${site.brand} — Back to home`}
      >
        <img src="/Logo/3.jpg" alt="PARI" className="wordmark__logo" />
      </a>

      <small>
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </small>

      <ul className="footer__socials">
        {site.socials.map((s) => {
          const Icon = socialIcons[s.label as keyof typeof socialIcons];

          return (
            <li key={s.label}>
              {s.label === "GitHub" ? (
                <button
                  type="button"
                  className="footer__social-link"
                  onClick={onGitHubClick}
                  aria-haspopup="dialog"
                  aria-label="Request access to my GitHub source code"
                >
                  {Icon && <Icon size={17} strokeWidth={1.8} />}
                  <span>{s.label}</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </button>
              ) : (
                <a
                  className="footer__social-link"
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label === "Instagram" ? "Visit @webpari.exe on Instagram" : `Visit my ${s.label} profile`}
                >
                  {Icon && <Icon size={17} strokeWidth={1.8} />}
                  <span>{s.label === "Instagram" ? "@webpari.exe" : s.label}</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              )}
            </li>
          );
        })}
      </ul>

      <a className="top" href="#home" aria-label="Back to top">
        <ArrowUp size={19} />
      </a>
    </footer>
  );
}