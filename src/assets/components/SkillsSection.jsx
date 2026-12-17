import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { skillCategories, skills } from "../lib/data";
import { Reveal, SectionHeading } from "./ui/motion";

export const SkillsSection = () => {
  const [active, setActive] = useState("All");

  const visible = skills.filter((s) => active === "All" || s.category === active);

  return (
    <section id="skills" className="relative border-y border-line bg-surface/40">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="section-wrap">
        <SectionHeading
          eyebrow="Technical Skills"
          title="The stack I"
          accent="build with."
          description="Frontend, backend, databases and tooling I use to design, build and ship software."
        />

        {/* Filter tabs */}
        <Reveal className="mb-12 flex flex-wrap justify-center gap-2">
          {skillCategories.map((cat) => {
            const isActive = active === cat;
            return (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                aria-pressed={isActive}
                className={`relative rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-300 ${
                  isActive ? "text-white" : "text-muted hover:text-ink"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skill-tab"
                    className="absolute inset-0 rounded-full bg-accent shadow-[0_8px_24px_-8px_rgba(229,37,42,0.8)]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </Reveal>

        <motion.div layout className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 md:gap-4">
          <AnimatePresence mode="popLayout">
            {visible.map((skill, i) => {
              const Icon = skill.icon;
              const isWhite = skill.color === "#FFFFFF";
              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.9, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: Math.min(i * 0.02, 0.3) }}
                  className="card group flex flex-col items-center justify-center gap-3 p-5 text-center hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(229,37,42,0.6)]"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-xl border border-line bg-page transition-all duration-500 group-hover:scale-110 group-hover:border-accent group-hover:shadow-[0_0_24px_-4px_rgba(229,37,42,0.7)]">
                    <Icon
                      size={28}
                      style={isWhite ? undefined : { color: skill.color }}
                      className={isWhite ? "text-ink" : ""}
                    />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-ink">{skill.name}</h3>
                    <p className="mt-0.5 text-[11px] uppercase tracking-wider text-muted">{skill.category}</p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
