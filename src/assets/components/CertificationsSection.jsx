import { useEffect, useMemo, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, BadgeCheck, Calendar, Copy, Check, Download, ExternalLink, Fingerprint, Layers, ShieldCheck, Sparkles, X, ChevronLeft, ChevronRight } from "lucide-react";
import { certificates } from "../lib/data";
import { Reveal, SectionHeading } from "./ui/motion";
import { TiltCard } from "./ui/TiltCard";

const ALL = "All";

// Only categories that have at least one certificate are offered.
const categoriesWithItems = () => {
  const present = new Set(certificates.map((c) => c.category).filter(Boolean));
  return [ALL, ...["Software Engineering", "Web Development", "Programming", "Cloud & DevOps", "Other"].filter((c) => present.has(c))];
};

const formatDate = (iso) =>
  iso
    ? new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })
    : "";

// Bento spans depend on how many items are visible, so filtered views stay balanced.
const spansFor = (count) => {
  if (count === 1) return ["lg:col-span-12"];
  if (count === 2) return ["lg:col-span-7", "lg:col-span-5"];
  return ["lg:col-span-7", "lg:col-span-5", "lg:col-span-12"];
};

const CopyButton = ({ value }) => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable */
    }
  };
  return (
    <button
      onClick={copy}
      aria-label="Copy credential ID"
      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line text-muted transition-colors hover:border-accent hover:text-accent"
    >
      {copied ? <Check size={14} /> : <Copy size={14} />}
    </button>
  );
};

const CertificateCard = ({ cert, index, wide, onOpen }) => (
  <Reveal delay={(index % 3) * 0.08} className={wide}>
    <TiltCard max={5} className="group h-full">
      <motion.article
        layout
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.4 }}
        className="card flex h-full flex-col hover:shadow-[0_0_0_1px_rgba(229,37,42,.55),0_30px_70px_-25px_rgba(229,37,42,.55)]"
      >
        <button
          onClick={() => onOpen(index)}
          aria-label={`Open certificate: ${cert.title}`}
          className="relative flex items-center justify-center overflow-hidden bg-page p-4 md:p-6"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
          <img
            src={cert.image}
            alt={`${cert.title} certificate`}
            loading="lazy"
            decoding="async"
            className="relative max-h-[300px] w-auto max-w-full rounded-lg object-contain shadow-[0_20px_40px_-15px_rgba(0,0,0,.8)] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </button>

        <div className="flex flex-1 flex-col gap-3 border-t border-line p-5 md:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-accent/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-accent">
              {cert.category}
            </span>
            {cert.verifyUrl && (
              <span className="inline-flex items-center gap-1 rounded-full border border-line px-2.5 py-1 text-[11px] font-medium text-ink">
                <BadgeCheck size={12} className="text-accent" /> Verified
              </span>
            )}
          </div>

          <h3 className="font-display text-lg font-bold leading-snug transition-colors duration-300 group-hover:text-accent md:text-xl">
            {cert.title}
          </h3>

          <div className="grid grid-cols-2 gap-3 text-xs text-muted">
            <span className="flex items-center gap-1.5 truncate">
              <Award size={13} className="shrink-0 text-accent" /> <span className="truncate">{cert.issuer}</span>
            </span>
            {cert.issueDate && (
              <span className="flex items-center gap-1.5">
                <Calendar size={13} className="shrink-0 text-accent" /> {formatDate(cert.issueDate)}
              </span>
            )}
          </div>

          {cert.skills.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {cert.skills.map((s) => (
                <span key={s} className="rounded-md border border-line px-2 py-0.5 text-[11px] text-muted">
                  {s}
                </span>
              ))}
            </div>
          )}

          {cert.credentialId && (
            <div className="mt-auto flex items-center justify-between gap-2 pt-2">
              <span className="flex min-w-0 items-center gap-1.5 text-[11px] text-muted">
                <Fingerprint size={12} className="shrink-0" />
                <span className="truncate font-mono">{cert.credentialId.slice(0, 14)}…</span>
              </span>
              <button
                onClick={() => onOpen(index)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink transition-colors hover:text-accent"
              >
                View <ExternalLink size={12} />
              </button>
            </div>
          )}
        </div>
      </motion.article>
    </TiltCard>
  </Reveal>
);

const Lightbox = ({ items, index, onClose, onNav }) => {
  const cert = items[index];

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNav(1);
      if (e.key === "ArrowLeft") onNav(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onNav]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-3 backdrop-blur-md md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 32, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 32, scale: 0.97 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex max-h-[92svh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-line bg-page shadow-2xl lg:flex-row"
      >
        <button
          onClick={onClose}
          aria-label="Close certificate preview"
          className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface/90 text-ink backdrop-blur transition-colors hover:border-accent hover:bg-accent hover:text-white"
        >
          <X size={18} />
        </button>

        {/* Image stage: contain keeps the original aspect ratio */}
        <div className="relative flex min-h-[260px] flex-1 items-center justify-center bg-surface p-4 md:p-8">
          <AnimatePresence mode="wait">
            <motion.img
              key={cert.id}
              src={cert.image}
              alt={`${cert.title} certificate`}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.35 }}
              className="max-h-[68svh] w-auto max-w-full rounded-lg object-contain shadow-[0_25px_60px_-20px_rgba(0,0,0,.9)]"
            />
          </AnimatePresence>
          {items.length > 1 && (
            <>
              <button
                onClick={() => onNav(-1)}
                aria-label="Previous certificate"
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-page/80 text-ink backdrop-blur hover:border-accent hover:text-accent"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => onNav(1)}
                aria-label="Next certificate"
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-page/80 text-ink backdrop-blur hover:border-accent hover:text-accent"
              >
                <ChevronRight size={18} />
              </button>
            </>
          )}
        </div>

        {/* Details */}
        <div className="w-full overflow-y-auto border-t border-line p-6 md:p-8 lg:w-[360px] lg:border-l lg:border-t-0">
          <span className="eyebrow">{cert.category}</span>
          <h3 id="cert-modal-title" className="mt-4 font-display text-2xl font-bold leading-tight md:text-3xl">
            {cert.title}
          </h3>
          <dl className="mt-6 space-y-4 text-sm">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Issued by</dt>
              <dd className="mt-1 text-ink">{cert.issuer}</dd>
            </div>
            {cert.issueDate && (
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Issue date</dt>
                <dd className="mt-1 text-ink">{formatDate(cert.issueDate)}</dd>
              </div>
            )}
            {cert.credentialId && (
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Credential ID</dt>
                <dd className="mt-1 flex items-start gap-2">
                  <span className="min-w-0 break-all font-mono text-xs text-ink">{cert.credentialId}</span>
                  <CopyButton value={cert.credentialId} />
                </dd>
              </div>
            )}
            {cert.verifyUrl ? (
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Verification</dt>
                <dd className="mt-1">
                  <a href={cert.verifyUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-accent hover:underline">
                    <ShieldCheck size={14} /> Verify credential <ExternalLink size={12} />
                  </a>
                </dd>
              </div>
            ) : null}
          </dl>

          <p className="mt-6 text-sm leading-relaxed text-muted">{cert.description}</p>

          <div className="mt-8 flex flex-col gap-3">
            {cert.fileUrl && (
              <a href={cert.fileUrl} download className="btn-primary">
                <Download size={16} /> Download certificate
              </a>
            )}
            <a href={cert.image} target="_blank" rel="noreferrer" className="btn-ghost">
              <ExternalLink size={16} /> Open full image
            </a>
          </div>
          <p className="mt-4 text-center text-xs text-muted">
            {index + 1} / {items.length}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export const CertificationsSection = () => {
  const categories = useMemo(() => categoriesWithItems(), []);
  const [filter, setFilter] = useState(ALL);
  const [openIndex, setOpenIndex] = useState(null);

  const visible = useMemo(
    () => (filter === ALL ? certificates : certificates.filter((c) => c.category === filter)),
    [filter]
  );
  const spans = spansFor(visible.length);
  const close = useCallback(() => setOpenIndex(null), []);
  const nav = useCallback(
    (dir) => setOpenIndex((i) => (i === null ? null : (i + dir + visible.length) % visible.length)),
    [visible.length]
  );

  return (
    <section id="certifications" className="relative">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="section-wrap">
        {/* Header */}
        <div className="relative">
          <motion.div
            aria-hidden="true"
            animate={{ y: [0, -10, 0], rotate: [0, 8, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-2 top-0 hidden text-accent/70 md:block"
          >
            <Sparkles size={34} />
          </motion.div>
          <SectionHeading
            eyebrow="My Achievements"
            title="Certifications &"
            accent="Credentials."
            description="Continuous learning, professional development, and a commitment to mastering modern technologies."
          />
        </div>

        {/* Filters */}
        <Reveal className="mb-12 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => {
            const count = cat === ALL ? certificates.length : certificates.filter((c) => c.category === cat).length;
            const isActive = filter === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  setFilter(cat);
                  setOpenIndex(null);
                }}
                aria-pressed={isActive}
                className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                  isActive ? "text-white" : "text-muted hover:text-ink"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="cert-filter"
                    className="absolute inset-0 rounded-full bg-accent shadow-[0_8px_24px_-8px_rgba(229,37,42,.8)]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  {cat === ALL && <Layers size={14} />}
                  {cat}
                  <span className={`rounded-full px-1.5 text-[11px] ${isActive ? "bg-white/20" : "bg-surface-2"}`}>{count}</span>
                </span>
              </button>
            );
          })}
        </Reveal>

        {/* Bento gallery */}
        <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
          <AnimatePresence mode="popLayout">
            {visible.map((cert, i) => (
              <CertificateCard
                key={cert.id}
                cert={cert}
                index={i}
                wide={spans[i]}
                onOpen={setOpenIndex}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {visible.length === 0 && (
          <p className="py-16 text-center text-muted">No certificates in this category yet.</p>
        )}
      </div>

      <AnimatePresence>
        {openIndex !== null && visible[openIndex] && (
          <Lightbox items={visible} index={openIndex} onClose={close} onNav={nav} />
        )}
      </AnimatePresence>
    </section>
  );
};

export default CertificationsSection;
