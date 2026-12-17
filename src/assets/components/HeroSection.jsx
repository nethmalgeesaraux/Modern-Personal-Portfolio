import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, Download, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { profile, skills, socials } from "../lib/data";
import { StarBackground } from "./StarBackground";

const floatingTech = ["React", "TypeScript", "Next.js", "Node.js", "Supabase", "Docker", "Spring Boot", "Tailwind CSS"];
const orbit = [
  { top: "4%", left: "6%" },
  { top: "10%", right: "2%" },
  { top: "44%", left: "-4%" },
  { top: "40%", right: "-2%" },
  { bottom: "16%", left: "8%" },
  { bottom: "10%", right: "6%" },
  { top: "-2%", left: "46%" },
  { bottom: "-4%", left: "42%" },
];

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
});

export const HeroSection = () => {
  // Pointer-following glow and subtle parallax on the profile card.
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sx = useSpring(mx, { stiffness: 80, damping: 20 });
  const sy = useSpring(my, { stiffness: 80, damping: 20 });
  const glowX = useTransform(sx, (v) => `${v * 100}%`);
  const glowY = useTransform(sy, (v) => `${v * 100}%`);
  const tiltX = useTransform(sy, [0, 1], [6, -6]);
  const tiltY = useTransform(sx, [0, 1], [-6, 6]);

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
  };

  const techIcons = floatingTech
    .map((name) => skills.find((s) => s.name === name))
    .filter(Boolean);

  return (
    <section
      id="hero"
      onMouseMove={handleMove}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16 md:pt-32"
    >
      {/* Backgrounds */}
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-70" />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-[120px]"
        style={{ left: glowX, top: glowY }}
      />
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[420px] w-[420px] rounded-full bg-accent/10 blur-[120px]" />
      <StarBackground />

      <div className="section-wrap grid w-full items-center gap-14 py-0 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Copy */}
        <div className="relative z-10 text-center lg:text-left">
          <motion.div {...fadeUp(0.05)} className="flex justify-center lg:justify-start">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_var(--color-accent)]" />
              Software Engineer | Full Stack Developer | Web Developer
            </span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.15)}
            className="mt-7 font-display text-[3.2rem] font-bold leading-[0.9] tracking-tight sm:text-7xl lg:text-[6.4rem] xl:text-[7.6rem]"
          >
            <span className="block">NETHMAL</span>
            <span className="block text-outline">GEESARA</span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.25)}
            className="mt-6 font-display text-xl font-medium text-ink md:text-2xl"
          >
            Software Engineer & <span className="text-accent">Full Stack Developer</span>
          </motion.p>

          <motion.p
            {...fadeUp(0.32)}
            className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted md:text-lg lg:mx-0"
          >
            {profile.heroIntro}
          </motion.p>

          <motion.div {...fadeUp(0.4)} className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row lg:justify-start">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="btn-primary"
            >
              View My Projects <ArrowRight size={16} />
            </a>
            <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="btn-ghost">
              <Download size={16} /> Download Resume
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="btn-ghost"
            >
              <Mail size={16} /> Contact Me
            </a>
          </motion.div>

          <motion.div {...fadeUp(0.5)} className="mt-9 flex items-center justify-center gap-3 lg:justify-start">
            <span className="mr-2 text-xs uppercase tracking-[0.2em] text-muted">Find me</span>
            <a href={socials.github.url} target="_blank" rel="noreferrer" aria-label="GitHub" className="icon-btn">
              <FaGithub size={18} />
            </a>
            <a href={socials.linkedin.url} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="icon-btn">
              <FaLinkedinIn size={18} />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className="icon-btn">
              <Mail size={18} />
            </a>
          </motion.div>
        </div>

        {/* Profile visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto aspect-square w-full max-w-[440px]"
        >
          {/* Spinning ring */}
          <div className="absolute inset-0 animate-[spin_28s_linear_infinite] rounded-full border border-dashed border-accent/40" />
          <div className="absolute inset-6 rounded-full border border-line" />

          <motion.div style={{ rotateX: tiltX, rotateY: tiltY }} className="absolute inset-[12%] [transform-style:preserve-3d]">
            <div className="relative h-full w-full overflow-hidden rounded-[2rem] border border-line bg-surface shadow-[0_30px_80px_-30px_rgba(229,37,42,0.45)]">
              <img
                src={profile.profileImage}
                alt="Nethmal Geesara, Full Stack Developer"
                width={800}
                height={800}
                fetchPriority="high"
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-page/70 via-transparent to-transparent" />
            </div>
            {/* Corner accents */}
            <span className="absolute -left-2 -top-2 h-10 w-10 rounded-tl-2xl border-l-2 border-t-2 border-accent" />
            <span className="absolute -bottom-2 -right-2 h-10 w-10 rounded-br-2xl border-b-2 border-r-2 border-accent" />
          </motion.div>

          {/* Floating tech icons */}
          {techIcons.map((tech, i) => {
            const Icon = tech.icon;
            const pos = orbit[i % orbit.length];
            return (
              <motion.div
                key={tech.name}
                title={tech.name}
                style={pos}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
                transition={{
                  opacity: { duration: 0.6, delay: 0.6 + i * 0.08 },
                  scale: { duration: 0.6, delay: 0.6 + i * 0.08 },
                  y: { duration: 4 + (i % 3), repeat: Infinity, ease: "easeInOut", delay: i * 0.3 },
                }}
                className="absolute z-20 flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-surface/90 shadow-lg backdrop-blur transition-colors duration-300 hover:border-accent hover:text-accent md:h-14 md:w-14"
              >
                <Icon size={24} style={{ color: tech.color === "#FFFFFF" ? undefined : tech.color }} className={tech.color === "#FFFFFF" ? "text-ink" : ""} />
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted transition-colors hover:text-accent md:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <ArrowDown size={18} className="animate-bounce text-accent" />
      </motion.a>
    </section>
  );
};

export default HeroSection;
