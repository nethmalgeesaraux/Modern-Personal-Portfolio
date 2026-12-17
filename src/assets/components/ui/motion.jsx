import { motion } from "framer-motion";

// Scroll-reveal wrapper: fades and lifts children into view once.
export const Reveal = ({ children, delay = 0, y = 28, className = "" }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

export const SectionHeading = ({ eyebrow, title, accent, description, align = "center" }) => (
  <Reveal className={align === "center" ? "mx-auto mb-16 max-w-3xl text-center" : "mb-16 max-w-3xl"}>
    <span className={`eyebrow ${align === "center" ? "justify-center" : ""}`}>{eyebrow}</span>
    <h2 className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl text-balance">
      {title} {accent && <span className="text-accent">{accent}</span>}
    </h2>
    {description && (
      <p className="mt-6 text-base leading-relaxed text-muted md:text-lg">{description}</p>
    )}
  </Reveal>
);
