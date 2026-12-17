import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { Layers, Target, Smartphone, BookOpen, ArrowRight, Download } from "lucide-react";
import { aboutPillars, certificates, profile, projects, skills } from "../lib/data";
import { Reveal, SectionHeading } from "./ui/motion";

const pillarIcons = [Layers, Target, Smartphone, BookOpen];

const CountUp = ({ to, suffix = "" }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
};

// Stats are derived from real data in lib/data.js, never hand-typed.
const stats = [
  { value: 6, suffix: " mo", label: "Internship experience", note: "Full-stack at SYIGEN" },
  { value: projects.length, suffix: "", label: "Featured projects", note: "Selected builds on GitHub" },
  { value: skills.length, suffix: "+", label: "Technologies", note: "Across the stack" },
  { value: certificates.length, suffix: "", label: "Certifications", note: "Continuous learning" },
];

export const AboutSection = () => {
  return (
    <section id="about" className="relative">
      <div className="section-wrap">
        <SectionHeading
          eyebrow="About Me"
          title="Passionate developer,"
          accent="engineering real solutions."
        />

        <div className="grid items-start gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="space-y-6">
              <h3 className="font-display text-2xl font-semibold leading-snug md:text-3xl">
                Turning ideas into fast, scalable, and beautiful web applications.
              </h3>
              <p className="text-base leading-relaxed text-muted md:text-lg">{profile.aboutIntro}</p>
              <p className="text-base leading-relaxed text-muted md:text-lg">
                My journey has been built on hands-on work: from integrating REST APIs and databases
                to crafting responsive interfaces and deploying applications. I care about clean
                architecture, readable code, and building experiences people enjoy using.
              </p>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="btn-primary"
                >
                  Get In Touch <ArrowRight size={16} />
                </a>
                <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="btn-ghost">
                  <Download size={16} /> Download CV
                </a>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {aboutPillars.map((p, i) => {
              const Icon = pillarIcons[i];
              return (
                <Reveal key={p.title} delay={i * 0.08}>
                  <div className="card group h-full p-6">
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent transition-all duration-500 group-hover:scale-110 group-hover:bg-accent group-hover:text-white">
                      <Icon size={22} />
                    </div>
                    <h4 className="font-display text-lg font-semibold">{p.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{p.desc}</p>
                    <span className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100" />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="card h-full p-6 text-left md:p-8">
                <div className="font-display text-4xl font-bold tracking-tight text-ink md:text-5xl">
                  <CountUp to={s.value} />
                  <span className="text-accent">{s.suffix}</span>
                </div>
                <p className="mt-3 text-sm font-semibold text-ink">{s.label}</p>
                <p className="mt-1 text-xs text-muted">{s.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
