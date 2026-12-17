import { motion } from "framer-motion";
import { certificates } from "../lib/data";
import { beyondCategories } from "../lib/showcase";
import { Reveal } from "./ui/motion";
import { TiltCard } from "./ui/TiltCard";

// Generative visual per category. Swap in real photos via a category `image` field later.
const CategoryVisual = ({ variant, Icon, className = "" }) => {
  const pattern = {
    grid: "grid-bg",
    dots: "bg-[radial-gradient(rgba(255,255,255,0.14)_1px,transparent_1px)] [background-size:14px_14px]",
    lines: "bg-[repeating-linear-gradient(135deg,rgba(255,255,255,0.05)_0_1px,transparent_1px_12px)]",
    rings: "",
    waves: "",
  }[variant];

  return (
    <div className={`relative h-full w-full overflow-hidden bg-gradient-to-br from-surface-2 via-surface to-page ${className}`}>
      <div className={`absolute inset-0 opacity-70 ${pattern}`} />
      {variant === "rings" && (
        <>
          {[0, 1, 2].map((r) => (
            <motion.span
              key={r}
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 rounded-full border border-accent/40"
              style={{ width: `${(r + 1) * 38}%`, height: `${(r + 1) * 38}%`, x: "-50%", y: "-50%" }}
              animate={{ opacity: [0.25, 0.9, 0.25] }}
              transition={{ duration: 3 + r, repeat: Infinity, ease: "easeInOut", delay: r * 0.4 }}
            />
          ))}
        </>
      )}
      {variant === "waves" && (
        <svg aria-hidden="true" viewBox="0 0 400 200" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-3/5 w-full">
          <motion.path
            d="M0 120 C 60 60, 120 180, 200 110 S 340 40, 400 100 L400 200 L0 200 Z"
            fill="rgba(229,37,42,0.18)"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.path
            d="M0 140 C 90 100, 150 190, 230 140 S 330 90, 400 130"
            fill="none"
            stroke="#E5252A"
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            transition={{ duration: 2 }}
          />
        </svg>
      )}
      {/* Red light sweep */}
      <div className="pointer-events-none absolute -inset-x-1/2 -top-1/2 h-[200%] w-1/3 rotate-[25deg] bg-gradient-to-r from-transparent via-accent/15 to-transparent opacity-0 transition-all duration-1000 group-hover:translate-x-[260%] group-hover:opacity-100" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-accent/40 bg-page/70 text-accent shadow-[0_0_40px_-6px_rgba(229,37,42,0.7)] backdrop-blur transition-transform duration-500 group-hover:scale-110">
          <Icon size={28} />
        </div>
      </div>
    </div>
  );
};

// Floating collage frames with overlap, tilt and idle float.
const frames = [
  { idx: 0, cls: "left-0 top-6 w-[72%] rotate-[-4deg]", variant: "grid", dur: 7 },
  { idx: 4, cls: "right-0 top-[38%] w-[60%] rotate-[5deg]", variant: "lines", dur: 8 },
  { idx: 2, cls: "left-[12%] bottom-0 w-[56%] rotate-[-2deg]", variant: "dots", dur: 6.5 },
];

const Collage = () => (
  <div className="relative mx-auto h-[520px] w-full max-w-md lg:mx-0 lg:h-[600px] lg:max-w-none">
    {/* Red glow orb */}
    <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-[110px]" />

    {/* Connector line */}
    <svg aria-hidden="true" viewBox="0 0 400 600" className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" preserveAspectRatio="none">
      <motion.path
        d="M 40 60 C 200 40, 260 200, 360 230 S 260 420, 90 470"
        fill="none"
        stroke="#E5252A"
        strokeWidth="1.5"
        strokeDasharray="6 10"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 0.8 }}
        viewport={{ once: true }}
        transition={{ duration: 2.2, ease: "easeInOut" }}
      />
      <motion.circle r="4" fill="#E5252A" filter="drop-shadow(0 0 6px #E5252A)">
        <animateMotion dur="7s" repeatCount="indefinite" path="M 40 60 C 200 40, 260 200, 360 230 S 260 420, 90 470" />
      </motion.circle>
    </svg>

    {frames.map((f, i) => {
      const cat = beyondCategories[f.idx];
      return (
        <motion.div
          key={cat.key}
          className={`absolute ${f.cls}`}
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: f.dur, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}>
            <TiltCard max={10} className="group">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-surface p-2 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)] transition-shadow duration-500 group-hover:shadow-[0_30px_70px_-10px_rgba(229,37,42,0.45)]">
                <div className="aspect-[4/3] overflow-hidden rounded-xl">
                  <CategoryVisual variant={f.variant} Icon={cat.icon} />
                </div>
                <div className="flex items-center justify-between px-2 pb-1 pt-3">
                  <span className="truncate text-xs font-semibold text-ink">{cat.title}</span>
                  <span className="font-mono text-[10px] text-accent">0{f.idx + 1}</span>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </motion.div>
      );
    })}

    {/* Caption */}
    <motion.p
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.8 }}
      className="absolute right-2 top-0 font-display text-sm italic tracking-wide text-muted"
    >
      Dream · Learn · Build
    </motion.p>
  </div>
);

export const BeyondCodeSection = () => (
  <section id="beyond-code" className="relative overflow-hidden border-y border-line bg-surface/40">
    <div className="grid-bg pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
    <div className="section-wrap">
      {/* Editorial heading */}
      <Reveal className="mb-20 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <span className="eyebrow">More Than Coding</span>
          <h2 className="mt-5 font-display text-[3.4rem] font-bold uppercase leading-[0.88] tracking-tight sm:text-7xl lg:text-[8.5rem]">
            Beyond <span className="text-accent">Code</span>
          </h2>
        </div>
        <p className="max-w-md text-base leading-relaxed text-muted md:text-lg lg:justify-self-end">
          Exploring ideas, discovering creativity, and experiencing life beyond programming.
        </p>
      </Reveal>

      <div className="grid items-start gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Collage />
        </div>

        {/* Staggered category composition */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:gap-6">
          {beyondCategories.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <Reveal key={cat.key} delay={(i % 2) * 0.1} className={i % 2 === 1 ? "sm:mt-14" : ""}>
                <TiltCard max={6} className="group h-full">
                  <article className="card flex h-full flex-col transition-shadow duration-500 hover:shadow-[0_24px_50px_-20px_rgba(229,37,42,0.45)]">
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <CategoryVisual variant={cat.visual} Icon={Icon} />
                      <span className="absolute left-4 top-3 z-10 font-mono text-[11px] text-accent">
                        0{i + 1}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5 md:p-6">
                      <h3 className="font-display text-lg font-bold leading-snug transition-colors duration-300 group-hover:text-accent md:text-xl">
                        {cat.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{cat.description}</p>
                      <span className="mt-5 h-[2px] w-10 origin-left scale-x-50 rounded-full bg-accent transition-transform duration-500 group-hover:scale-x-150" />
                    </div>
                  </article>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Certifications kept from the previous section */}
      <Reveal className="mt-24">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-muted">Certifications</p>
        <div className="grid gap-4 md:grid-cols-3">
          {certificates.map((cert) => (
            <a
              key={cert.id}
              href={cert.fileUrl || cert.image}
              target="_blank"
              rel="noreferrer"
              className="card group flex items-center gap-4 p-4 hover:-translate-y-1"
            >
              <div className="h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-page">
                <img src={cert.image} alt="" loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-110" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-accent">{cert.issuer}</p>
                <p className="mt-1 line-clamp-2 text-sm font-semibold leading-snug text-ink">{cert.title}</p>
              </div>
            </a>
          ))}
        </div>
      </Reveal>
    </div>
  </section>

);

export default BeyondCodeSection;
