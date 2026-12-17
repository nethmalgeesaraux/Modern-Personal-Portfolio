import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Briefcase, GraduationCap, CheckCircle2 } from "lucide-react";
import { education, experience } from "../lib/data";
import { Reveal, SectionHeading } from "./ui/motion";

const TimelineItem = ({ icon: Icon, badge, title, org, duration, children }) => (
  <li className="relative pl-12 md:pl-16">
    {/* Node */}
    <span className="absolute left-0 top-1 flex h-9 w-9 items-center justify-center rounded-full border border-accent bg-page text-accent shadow-[0_0_0_6px_var(--color-page)] md:left-[18px]">
      <Icon size={16} />
    </span>

    <Reveal>
      <div className="card group p-6 md:p-9">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent">
            {badge}
          </span>
          <span className="text-sm text-muted">{duration}</span>
        </div>
        <h3 className="mt-4 font-display text-2xl font-bold md:text-3xl">{title}</h3>
        <p className="mt-1 text-lg font-medium text-accent">{org}</p>
        <div className="mt-6">{children}</div>
        <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-accent transition-transform duration-700 group-hover:scale-x-100" />
      </div>
    </Reveal>
  </li>
);

export const ExperienceSection = () => {
  const listRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 80%", "end 60%"] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <section id="experience" className="relative">
      <div className="section-wrap">
        <SectionHeading
          eyebrow="Career Journey"
          title="Experience &"
          accent="Education"
          description="Hands-on experience building production-style applications, backed by formal training in computer engineering."
        />

        <div ref={listRef} className="relative mx-auto max-w-4xl">
          {/* Timeline rail */}
          <div className="absolute left-[17px] top-0 bottom-0 w-px bg-line md:left-[35px]" aria-hidden="true">
            <motion.div className="h-full w-full origin-top bg-accent" style={{ scaleY: lineScale }} />
          </div>

          <ul className="space-y-12">
            {experience.map((job) => (
              <TimelineItem
                key={job.role}
                icon={Briefcase}
                badge={job.type}
                title={job.role}
                org={job.company}
                duration={job.duration}
              >
                <ul className="grid gap-3 md:grid-cols-1">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted md:text-base">
                      <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-accent" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  {job.tags.map((t) => (
                    <span key={t} className="rounded-full border border-line bg-page px-3 py-1 text-xs font-medium text-ink">
                      {t}
                    </span>
                  ))}
                </div>
              </TimelineItem>
            ))}

            {education.map((edu) => (
              <TimelineItem
                key={edu.degree}
                icon={GraduationCap}
                badge="Education"
                title={edu.degree}
                org={edu.institution}
                duration={edu.duration}
              >
                <p className="text-sm leading-relaxed text-muted md:text-base">{edu.desc}</p>
              </TimelineItem>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
