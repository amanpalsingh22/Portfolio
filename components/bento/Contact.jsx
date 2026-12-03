"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Github, Linkedin, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { profile } from "@/lib/content";
import Magnetic from "./Magnetic";
import Tile, { ease } from "./Tile";

const links = [
  ["Email", profile.email, `mailto:${profile.email}`, Mail],
  ["Phone", profile.phone, profile.phoneHref, Phone],
  ["LinkedIn", "Amanpal Singh", profile.linkedin, Linkedin],
  ["GitHub", "amanpalsingh22", profile.github, Github]
];

const emptyForm = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [sending, setSending] = useState(false);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSending(true);
    setStatus({ type: "idle", message: "" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Unable to send message.");
      }
      trackEvent("Contact Form Submitted");
      setStatus({ type: "success", message: "Message sent. I'll get back to you soon." });
      setForm(emptyForm);
    } catch (error) {
      setStatus({ type: "error", message: error.message || "Unable to send message right now." });
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="px-3 pb-6 pt-14 sm:px-6 sm:pt-20">
      <div className="bento mx-auto max-w-[1240px]">
        <Tile className="tile-accent c-6 p-8 sm:p-12" spotlight={false}>
          <div className="flex flex-wrap items-center justify-between gap-8">
            <div className="max-w-[720px]">
              <p className="flex items-center gap-3 text-sm font-medium text-white/85">
                <span className="pulse-dot !bg-white" /> Available for freelance, internships and developer roles
              </p>
              <motion.h2
                className="mt-4 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl md:text-[56px]"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.8, ease }}
              >
                Have an app or game in mind? Let&apos;s build it.
              </motion.h2>
            </div>
            <Magnetic strength={0.3}>
              <a
                href={`mailto:${profile.email}`}
                className="group inline-flex min-h-14 items-center gap-2 rounded-2xl bg-white px-7 text-base font-semibold text-[#111318] shadow-xl"
              >
                Email me
                <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:rotate-45" />
              </a>
            </Magnetic>
          </div>
        </Tile>

        <Tile className="c-4 p-7 sm:p-9" delay={0.08}>
          <h3 className="font-display text-2xl font-semibold text-ink">Send a message</h3>
          <p className="mt-1 text-[15px] text-subtle">Tell me what you want to build and I&apos;ll reply with a plan.</p>
          <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium text-muted">
                Name
                <input name="name" value={form.name} onChange={updateField} required autoComplete="name" className="input-field" placeholder="Your name" />
              </label>
              <label className="grid gap-2 text-sm font-medium text-muted">
                Email
                <input name="email" type="email" value={form.email} onChange={updateField} required autoComplete="email" className="input-field" placeholder="you@example.com" />
              </label>
            </div>
            <label className="grid gap-2 text-sm font-medium text-muted">
              Subject
              <input name="subject" value={form.subject} onChange={updateField} required className="input-field" placeholder="Project, internship, or role" />
            </label>
            <label className="grid gap-2 text-sm font-medium text-muted">
              Message
              <textarea name="message" value={form.message} onChange={updateField} required rows={5} className="input-field resize-none" placeholder="Tell me what you want to build." />
            </label>
            <AnimatePresence>
              {status.message ? (
                <motion.p
                  role="status"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className={`overflow-hidden rounded-xl px-4 py-3 text-sm font-medium ${status.type === "success" ? "bg-live/10 text-ink" : "bg-red-500/10 text-red-700 dark:text-red-300"}`}
                >
                  {status.message}
                </motion.p>
              ) : null}
            </AnimatePresence>
            <motion.button
              type="submit"
              disabled={sending}
              whileTap={{ scale: 0.97 }}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-inverse px-6 font-semibold text-on-inverse transition-colors hover:bg-accent hover:text-white disabled:cursor-not-allowed disabled:opacity-60 sm:w-fit"
            >
              {sending ? <Loader2 size={18} className="animate-spin" /> : status.type === "success" ? <Check size={18} /> : <Send size={17} />}
              {sending ? "Sending..." : "Send message"}
            </motion.button>
          </form>
        </Tile>

        <Tile className="c-2 p-4" delay={0.16}>
          <div className="grid h-full content-start gap-2">
            {links.map(([label, value, href, Icon], index) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                className="group flex min-h-[64px] items-center gap-3.5 rounded-2xl bg-soft p-3.5 transition-colors hover:bg-accent-soft"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + index * 0.07, duration: 0.45, ease }}
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-tile text-accent-text transition-transform duration-300 group-hover:scale-110">
                  <Icon size={18} />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-subtle">{label}</span>
                  <span className="block truncate text-[15px] font-semibold text-ink">{value}</span>
                </span>
              </motion.a>
            ))}
            <div className="flex items-center gap-3.5 p-3.5 text-sm text-subtle">
              <MapPin size={16} /> {profile.location}
            </div>
          </div>
        </Tile>
      </div>
    </section>
  );
}
