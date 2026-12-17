import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { profile, socials } from "../lib/data";
import { Reveal } from "./ui/motion";

// Same Web3Forms access key the existing site already uses.
const WEB3FORMS_KEY = "9ab1fee5-4ec9-44ca-8f5e-7452e497230e";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const initial = { name: "", email: "", subject: "", message: "" };

const validate = (v) => {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name (at least 2 characters).";
  if (!EMAIL_RE.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (v.subject.trim().length < 3) e.subject = "Please add a short subject.";
  if (v.message.trim().length < 10) e.message = "Message should be at least 10 characters.";
  return e;
};

const Field = ({ label, error, children }) => (
  <label className="block">
    <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-muted">{label}</span>
    {children}
    <AnimatePresence>
      {error && (
        <motion.span
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="mt-1.5 block text-xs text-accent"
        >
          {error}
        </motion.span>
      )}
    </AnimatePresence>
  </label>
);

const inputClass = (err) =>
  `w-full rounded-xl border bg-page px-4 py-3.5 text-sm text-ink placeholder:text-muted/60 outline-none transition-all duration-300 focus:border-accent focus:shadow-[0_0_0_4px_rgba(229,37,42,0.15)] ${
    err ? "border-accent" : "border-line hover:border-muted/50"
  }`;

export const ContactSection = () => {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", message: "" }); // idle | loading | success | error
  const sending = status.type === "loading";

  const update = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((err) => ({ ...err, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus({ type: "error", message: "Please fix the highlighted fields and try again." });
      return;
    }

    setStatus({ type: "loading", message: "" });
    const formData = new FormData(e.currentTarget);
    formData.append("access_key", WEB3FORMS_KEY);
    formData.append("from_name", "Portfolio Contact");

    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: formData });
      const data = await res.json();
      if (data.success) {
        setStatus({ type: "success", message: "Message sent! Thank you, I'll get back to you soon." });
        setValues(initial);
      } else {
        setStatus({ type: "error", message: data.message || "Something went wrong. Please try again." });
      }
    } catch {
      setStatus({ type: "error", message: "Network error. Please try again or email me directly." });
    }
  };

  const contactItems = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: "Phone", value: profile.phones.join("  /  "), href: `tel:${profile.phones[0].replace(/\s/g, "")}` },
    { icon: MapPin, label: "Location", value: profile.location },
  ];

  return (
    <section id="contact" className="relative">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="section-wrap">
        <Reveal className="mx-auto mb-16 max-w-4xl text-center">
          <span className="eyebrow justify-center">Contact</span>
          <h2 className="mt-5 font-display text-4xl font-bold uppercase leading-[1.02] tracking-tight md:text-6xl text-balance">
            Let's build something <span className="text-accent">great</span> together.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base text-muted md:text-lg">
            Have a project in mind, an opportunity, or just want to say hello? Send a message and I'll reply as soon as I can.
          </p>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Info */}
          <Reveal className="space-y-4">
            {contactItems.map((item) => {
              const Icon = item.icon;
              const body = (
                <>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent transition-all duration-300 group-hover:bg-accent group-hover:text-white">
                    <Icon size={18} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-muted">{item.label}</span>
                    <span className="mt-1 block break-words text-sm font-medium text-ink md:text-base">{item.value}</span>
                  </span>
                </>
              );
              return item.href ? (
                <a key={item.label} href={item.href} className="card group flex items-center gap-4 p-5 hover:-translate-y-0.5">
                  {body}
                </a>
              ) : (
                <div key={item.label} className="card group flex items-center gap-4 p-5">
                  {body}
                </div>
              );
            })}

            <div className="card p-5">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-muted">Connect with me</p>
              <div className="flex flex-wrap gap-3">
                <a href={socials.github.url} target="_blank" rel="noreferrer" aria-label="GitHub" className="icon-btn">
                  <FaGithub size={18} />
                </a>
                <a href={socials.linkedin.url} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="icon-btn">
                  <FaLinkedinIn size={18} />
                </a>
                <span className="ml-2 self-center text-sm text-muted">
                  @{socials.github.handle}
                </span>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.1}>
            <form onSubmit={handleSubmit} noValidate className="card space-y-5 p-6 md:p-10">
              {/* Honeypot for bots */}
              <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} aria-hidden="true" />

              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Name" error={errors.name}>
                  <input
                    type="text"
                    name="name"
                    value={values.name}
                    onChange={update}
                    placeholder="Your name"
                    autoComplete="name"
                    className={inputClass(errors.name)}
                  />
                </Field>
                <Field label="Email" error={errors.email}>
                  <input
                    type="email"
                    name="email"
                    value={values.email}
                    onChange={update}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className={inputClass(errors.email)}
                  />
                </Field>
              </div>

              <Field label="Subject" error={errors.subject}>
                <input
                  type="text"
                  name="subject"
                  value={values.subject}
                  onChange={update}
                  placeholder="What would you like to discuss?"
                  className={inputClass(errors.subject)}
                />
              </Field>

              <Field label="Message" error={errors.message}>
                <textarea
                  name="message"
                  rows={6}
                  value={values.message}
                  onChange={update}
                  placeholder="Tell me about your project or idea..."
                  className={`${inputClass(errors.message)} resize-none`}
                />
              </Field>

              <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <button type="submit" disabled={sending} className="btn-primary w-full sm:w-auto disabled:cursor-wait disabled:opacity-70">
                  {sending ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Sending...
                    </>
                  ) : (
                    <>
                      Send Message <Send size={16} />
                    </>
                  )}
                </button>

                <AnimatePresence mode="wait">
                  {status.type === "success" && (
                    <motion.p
                      key="ok"
                      role="status"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2 text-sm text-ink"
                    >
                      <CheckCircle2 size={16} className="text-accent" /> {status.message}
                    </motion.p>
                  )}
                  {status.type === "error" && (
                    <motion.p
                      key="err"
                      role="alert"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2 text-sm text-accent"
                    >
                      <AlertCircle size={16} /> {status.message}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
