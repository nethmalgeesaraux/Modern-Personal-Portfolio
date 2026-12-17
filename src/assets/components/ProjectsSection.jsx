import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github, X, Eye, Clock } from "lucide-react";
import { featuredProjects, moreProjects, techLogos } from "../lib/showcase";
import { Reveal, SectionHeading } from "./ui/motion";
import { TiltCard } from "./ui/TiltCard";

// Bento placement: 7/5 split, then three equal cards. Only the first two rows are asymmetric.
const spans = [
  "lg:col-span-7 lg:row-span-2 min-h-[460px]",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
];

const TechChip = ({ name }) => {
  const logo = techLogos[name];
  const Icon = logo?.icon;
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-page/70 px-2.5 py-1 text-[11px] font-medium text-ink backdrop-blur">
      {Icon && (
        <Icon size={12} style={{ color: logo.color === "#FFFFFF" ? undefined : logo.color }} className={logo.color === "#FFFFFF" ? "text-ink" : ""} />
      )}
      {name}
    </span>
  );
};

// Cover used where no verified screenshot exists. Typography only, no fake imagery.
const Cover = ({ title, index }) => (
  <div className="relative flex h-full w-full items-end overflow-hidden bg-surface">
    <div className="grid-bg absolute inset-0 opacity-60" />
    <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-accent/25 blur-[90px]" />
    <span className="absolute right-5 top-4 font-display text-[9rem] font-bold leading-none text-white/[0.04]">
      {String(index).padStart(2, "0")}
    </span>
    <p className="relative p-6 font-display text-3xl font-bold uppercase leading-[0.95] tracking-tight md:text-4xl">
      {title}
    </p>
  </div>
);

const ProjectMedia = ({ project, index }) =>
  project.image ? (
    <img
      src={project.image}
      alt={`${project.title} preview`}
      loading="lazy"
      className="h-full w-full object-cover object-top transition-transform duration-[1000ms] ease-out group-hover:scale-110"
    />
  ) : (
    <Cover title={project.title} index={index} />
  );

const ActionButtons = ({ project, compact = false }) => (
  <div className="flex flex-wrap items-center gap-2">
    {project.githubUrl ? (
      <a
        href={project.githubUrl}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-page px-3.5 py-2 text-xs font-semibold text-ink transition-all duration-300 hover:border-accent hover:text-accent"
      >
        <Github size={14} /> GitHub
      </a>
    ) : (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-line px-3.5 py-2 text-xs font-medium text-muted">
        <Clock size={13} /> GitHub soon
      </span>
    )}
    {project.demoUrl ? (
      <a
        href={project.demoUrl}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-2 text-xs font-semibold text-white shadow-[0_8px_20px_-8px_rgba(229,37,42,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-hover"
      >
        <ExternalLink size={14} /> Live Demo
      </a>
    ) : (
      !compact && (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-line px-3.5 py-2 text-xs font-medium text-muted">
          Live demo soon
        </span>
      )
    )}
  </div>
);

const ProjectModal = ({ project, index, onClose }) => {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.97 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-h-[90svh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-line bg-page shadow-2xl"
      >
        <button
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface/90 text-ink backdrop-blur transition-colors hover:border-accent hover:bg-accent hover:text-white"
        >
          <X size={18} />
        </button>

        <div className="aspect-video w-full overflow-hidden bg-surface">
          <ProjectMedia project={project} index={index + 1} />
        </div>

        <div className="p-6 md:p-10">
          <span className="eyebrow">Project {String(index + 1).padStart(2, "0")}</span>
          <h3 id="project-modal-title" className="mt-4 font-display text-3xl font-bold md:text-4xl">
            {project.title}
          </h3>
          {project.description ? (
            <p className="mt-4 text-base leading-relaxed text-muted">{project.description}</p>
          ) : (
            <p className="mt-4 text-base text-muted">Case study details are in progress.</p>
          )}

          {project.tags.length > 0 && (
            <div className="mt-6">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted">Tech Stack</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((t) => (
                  <TechChip key={t} name={t} />
                ))}
              </div>
            </div>
          )}

          <div className="mt-8">
            <ActionButtons project={project} />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const FeaturedCard = ({ project, index, onOpen, className }) => (
  <Reveal delay={(index % 3) * 0.08} className={`${className}`}>
    <TiltCard max={5} className="group h-full">
      <article className="card flex h-full flex-col transition-shadow duration-500 hover:shadow-[0_30px_70px_-25px_rgba(229,37,42,0.5)]">
        {/* Media */}
        <button
          onClick={() => onOpen(index)}
          aria-label={`View details for ${project.title}`}
          className={`relative w-full flex-1 overflow-hidden bg-page text-left ${index === 0 ? "min-h-[300px]" : "aspect-[16/10]"}`}
        >
          <ProjectMedia project={project} index={index + 1} />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/10 to-transparent" />
          <span className="absolute left-4 top-4 flex h-9 items-center rounded-full bg-accent px-3 font-mono text-xs font-bold text-white shadow-[0_8px_20px_-6px_rgba(229,37,42,0.9)]">
            {String(index + 1).padStart(2, "0")}
          </span>
          {project.pending && (
            <span className="absolute right-4 top-4 rounded-full border border-line bg-page/70 px-3 py-1 text-[11px] font-medium text-muted backdrop-blur">
              Case study in progress
            </span>
          )}
          {project.concept && (
            <span className="absolute bottom-4 left-4 rounded-full border border-line bg-page/70 px-3 py-1 text-[11px] font-medium text-muted backdrop-blur">
              Concept preview
            </span>
          )}
        </button>

        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-display text-2xl font-bold leading-tight transition-colors duration-300 group-hover:text-accent md:text-[1.7rem]">
              {project.title}
            </h3>
            <button
              onClick={() => onOpen(index)}
              aria-label={`Open ${project.title} details`}
              className="icon-btn h-10 w-10 shrink-0"
            >
              <ArrowUpRight size={16} />
            </button>
          </div>

          {project.description && <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>}

          {project.tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.tags.map((t) => (
                <TechChip key={t} name={t} />
              ))}
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
            <ActionButtons project={project} compact />
            <button
              onClick={() => onOpen(index)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink transition-colors hover:text-accent"
            >
              <Eye size={14} /> View Details
            </button>
          </div>
        </div>
      </article>
    </TiltCard>
  </Reveal>
);

export const ProjectsSection = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const current = openIndex !== null ? featuredProjects[openIndex] : null;

  return (
    <section id="projects" className="relative">
      <div className="section-wrap">
        <SectionHeading
          align="left"
          eyebrow="Featured Work"
          title="Projects built"
          accent="with intent."
          description="A bento of selected builds: real interfaces, practical features and clean code."
        />

        {/* Bento grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:auto-rows-auto lg:grid-cols-12 lg:gap-6">
          {featuredProjects.map((project, i) => (
            <FeaturedCard
              key={project.key}
              project={project}
              index={i}
              onOpen={setOpenIndex}
              className={spans[i]}
            />
          ))}
        </div>

        {/* Additional verified repo projects */}
        {moreProjects.length > 0 && (
          <Reveal className="mt-20">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">More from GitHub</p>
                <h3 className="mt-2 font-display text-2xl font-bold md:text-3xl">Also in my portfolio</h3>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {moreProjects.map((p) => (
                <a
                  key={p.id}
                  href={p.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="card group flex flex-col hover:-translate-y-1"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-page">
                    <img
                      src={p.image}
                      alt={p.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h4 className="font-display text-base font-bold transition-colors group-hover:text-accent">{p.title}</h4>
                    <p className="mt-1.5 flex-1 text-xs leading-relaxed text-muted">{p.description}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-ink">
                      <Github size={13} /> View on GitHub <ArrowUpRight size={12} />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </Reveal>
        )}
      </div>

      <AnimatePresence>
        {current && (
          <ProjectModal project={current} index={openIndex} onClose={() => setOpenIndex(null)} />
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectsSection;
