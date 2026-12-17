import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github, X, Eye } from "lucide-react";
import { projects, socials } from "../lib/data";
import { Reveal, SectionHeading } from "./ui/motion";

const ProjectModal = ({ project, onClose }) => {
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
          <img src={project.image} alt={project.title} className="h-full w-full object-cover object-top" />
        </div>

        <div className="p-6 md:p-10">
          <span className="eyebrow">Project Details</span>
          <h3 id="project-modal-title" className="mt-4 font-display text-3xl font-bold md:text-4xl">
            {project.title}
          </h3>
          <p className="mt-4 text-base leading-relaxed text-muted">{project.description}</p>

          <div className="mt-6">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted">Tech Stack</p>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((t) => (
                <span key={t} className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-ink">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {project.demoUrl && (
              <a href={project.demoUrl} target="_blank" rel="noreferrer" className="btn-primary">
                <ExternalLink size={16} /> Live Demo
              </a>
            )}
            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn-ghost">
              <Github size={16} /> View Source
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export const ProjectsSection = () => {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" className="relative">
      <div className="section-wrap">
        <SectionHeading
          eyebrow="Featured Work"
          title="Selected"
          accent="projects."
          description="A selection of builds crafted with sharp interfaces, clean code and practical features."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={(i % 3) * 0.08}>
              <article className="card group flex h-full flex-col hover:-translate-y-2 hover:shadow-[0_30px_60px_-25px_rgba(229,37,42,0.45)]">
                <button
                  onClick={() => setSelected(project)}
                  aria-label={`View details for ${project.title}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-page text-left"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-[900ms] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/10 to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 font-mono text-[10px] font-semibold text-white">
                    0{i + 1}
                  </span>
                </button>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 4).map((t) => (
                      <span key={t} className="rounded-md border border-line px-2 py-0.5 text-[11px] font-medium text-muted">
                        {t}
                      </span>
                    ))}
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold transition-colors duration-300 group-hover:text-accent">
                    {project.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-5">
                    <div className="flex items-center gap-2">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="icon-btn h-9 w-9"
                      >
                        <Github size={16} />
                      </a>
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} live demo`}
                          className="icon-btn h-9 w-9"
                        >
                          <ExternalLink size={16} />
                        </a>
                      )}
                    </div>

                    <button
                      onClick={() => setSelected(project)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-accent"
                    >
                      <Eye size={16} /> View Project
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 flex justify-center">
          <a href={socials.github.url} target="_blank" rel="noreferrer" className="btn-ghost group">
            See all projects on GitHub
            <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </Reveal>
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
};

export default ProjectsSection;
