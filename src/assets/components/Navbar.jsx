import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X, Moon, Sun, Download } from "lucide-react";
import { navItems, profile } from "../lib/data";
import { useTheme } from "../hooks/useTheme";

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("hero");
  const { theme, toggleTheme } = useTheme();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25, restDelta: 0.001 });

  // Scroll spy: the section crossing the upper third of the viewport is active.
  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.35;
      let current = navItems[0].id;
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= line) current = item.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <motion.div
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-accent"
        style={{ scaleX: progress }}
      />

      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-3 z-50 px-3 md:top-5"
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl border border-line bg-[var(--glass)] px-3 py-2.5 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.5)] backdrop-blur-xl md:px-5"
        >
          {/* Logo */}
          <button
            onClick={() => go("hero")}
            className="group flex items-center gap-2.5 rounded-xl pr-2"
            aria-label="Back to top"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent font-display text-sm font-bold text-white transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-105">
              NG
            </span>
            <span className="hidden text-left leading-none sm:block">
              <span className="block font-display text-sm font-bold tracking-[0.12em] text-ink">
                NETHMAL GEESARA
              </span>
              <span className="mt-1 block text-[10px] uppercase tracking-[0.22em] text-muted">
                Full Stack Developer
              </span>
            </span>
          </button>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 xl:flex">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      go(item.id);
                    }}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative block rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-300 ${
                      isActive ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-surface-2"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {isActive && (
                      <span className="absolute left-1/2 -bottom-0.5 h-[2px] w-4 -translate-x-1/2 rounded-full bg-accent" />
                    )}
                    {item.name}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink transition-all duration-300 hover:border-accent hover:text-accent"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm font-semibold text-ink transition-all duration-300 hover:border-accent hover:text-accent lg:inline-flex"
            >
              <Download size={16} />
              Resume
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                go("contact");
              }}
              className="hidden items-center rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-[0_10px_26px_-8px_rgba(229,37,42,0.8)] md:inline-flex"
            >
              Contact
            </a>

            <button
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink xl:hidden"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col bg-page/95 px-6 pb-10 pt-28 backdrop-blur-2xl xl:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navItems.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.4 }}
                >
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      go(item.id);
                    }}
                    className={`flex items-center justify-between border-b border-line py-4 font-display text-3xl font-semibold transition-colors ${
                      active === item.id ? "text-accent" : "text-ink hover:text-accent"
                    }`}
                  >
                    {item.name}
                    <span className="text-sm font-normal text-muted">0{i + 1}</span>
                  </a>
                </motion.li>
              ))}
            </ul>

            <div className="mt-auto grid grid-cols-2 gap-3">
              <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="btn-ghost">
                <Download size={16} /> Resume
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  go("contact");
                }}
                className="btn-primary"
              >
                Contact
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
