import { ArrowUpRight, FileText, Award } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaInstagram, FaFacebookF } from "react-icons/fa";
import { certificates, socials } from "../lib/data";
import { Reveal, SectionHeading } from "./ui/motion";

const profileLinks = [
  { ...socials.github, icon: FaGithub },
  { ...socials.linkedin, icon: FaLinkedinIn },
  { ...socials.instagram, icon: FaInstagram },
  { ...socials.facebook, icon: FaFacebookF },
];

export const BeyondCodeSection = () => {
  return (
    <section id="beyond-code" className="relative border-y border-line bg-surface/40">
      <div className="section-wrap">
        <SectionHeading
          eyebrow="Beyond Code"
          title="Learning that"
          accent="goes past the editor."
          description="Certifications I have earned while growing as a developer, and the places where you can follow my work."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert, i) => (
            <Reveal key={cert.id} delay={i * 0.08}>
              <article className="card group flex h-full flex-col">
                <div className="relative aspect-[16/10] overflow-hidden bg-page">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-[900ms] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-page/80 px-3 py-1 text-[11px] font-semibold text-ink backdrop-blur">
                    <Award size={12} className="text-accent" /> {cert.issuer}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap gap-1.5">
                    {cert.tags.map((t) => (
                      <span key={t} className="rounded-md border border-line px-2 py-0.5 text-[11px] font-medium text-muted">
                        {t}
                      </span>
                    ))}
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold leading-snug transition-colors group-hover:text-accent">
                    {cert.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{cert.description}</p>

                  {cert.fileUrl && (
                    <a
                      href={cert.fileUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-accent"
                    >
                      <FileText size={16} /> View certificate <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16">
          <p className="mb-5 text-center text-xs font-semibold uppercase tracking-[0.3em] text-muted">
            Follow along
          </p>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {profileLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="card group flex items-center gap-4 p-5 hover:-translate-y-1"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-page transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                    <Icon size={18} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-ink">{link.label}</span>
                    <span className="block truncate text-xs text-muted">{link.handle}</span>
                  </span>
                </a>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default BeyondCodeSection;
