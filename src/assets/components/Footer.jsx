import { ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaInstagram, FaFacebookF } from "react-icons/fa";
import { navItems, profile, socials } from "../lib/data";

const footerSocials = [
  { ...socials.github, icon: FaGithub },
  { ...socials.linkedin, icon: FaLinkedinIn },
  { ...socials.instagram, icon: FaInstagram },
  { ...socials.facebook, icon: FaFacebookF },
];

export const Footer = () => {
  const go = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-line bg-surface/50">
      <div className="section-wrap py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent font-display text-base font-bold text-white">
                NG
              </span>
              <span className="font-display text-base font-bold tracking-[0.14em]">NETHMAL GEESARA</span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              Building modern digital experiences through code & creativity. Software Engineer and Full Stack Developer based in Sri Lanka.
            </p>
            <div className="mt-6 flex gap-3">
              {footerSocials.map((s) => {
                const Icon = s.icon;
                return (
                  <a key={s.label} href={s.url} target="_blank" rel="noreferrer" aria-label={s.label} className="icon-btn">
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>

          <nav aria-label="Footer">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-muted">Navigate</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => go(e, item.id)}
                    className="text-ink/80 transition-colors hover:text-accent"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-muted">Get in touch</p>
            <a href={`mailto:${profile.email}`} className="block break-all text-sm text-ink/80 transition-colors hover:text-accent">
              {profile.email}
            </a>
            <p className="mt-3 text-sm text-muted">{profile.location}</p>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex text-sm font-semibold text-accent transition-opacity hover:opacity-80"
            >
              Download Resume →
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-line pt-8 text-xs text-muted sm:flex-row">
          <p>
            © {new Date().getFullYear()} <span className="text-accent">Nethmal Geesara</span>. All rights reserved.
          </p>
          <p>Designed & built with React, Framer Motion & Tailwind CSS.</p>
        </div>
      </div>

      <a
        href="#hero"
        aria-label="Back to top"
        onClick={(e) => go(e, "hero")}
        className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white shadow-[0_12px_30px_-8px_rgba(229,37,42,0.8)] transition-transform duration-300 hover:-translate-y-1 hover:scale-105"
      >
        <ArrowUp size={20} />
      </a>
    </footer>
  );
};

export default Footer;
