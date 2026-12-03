"use client";

import { motion } from "framer-motion";
import { Bell, BriefcaseBusiness, ClipboardCheck, GitPullRequestArrow, LayoutDashboard } from "lucide-react";
import { experience } from "@/lib/content";
import SectionTitle from "./SectionTitle";
import Tile, { ease } from "./Tile";

const moduleIcons = [LayoutDashboard, ClipboardCheck, GitPullRequestArrow, Bell];

export default function Experience() {
  return (
    <section id="experience" className="px-3 py-14 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-[1240px]">
        <SectionTitle eyebrow="Experience" title="Professional dashboard work." />
        <div className="bento">
          <Tile className="c-4 r-2 p-7 sm:p-9">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-accent-text">{experience.dates}</p>
                <h3 className="mt-2 font-display text-[28px] font-semibold leading-tight text-ink sm:text-[32px]">{experience.role}</h3>
                <p className="mt-1 text-lg text-muted">{experience.company}</p>
              </div>
              <motion.span
                className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent-soft-ink"
                initial={{ rotate: -20, scale: 0.6, opacity: 0 }}
                whileInView={{ rotate: 0, scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.3 }}
              >
                <BriefcaseBusiness size={24} />
              </motion.span>
            </div>
            <p className="mt-6 text-[15px] leading-relaxed text-muted">{experience.summary}</p>
            <ul className="mt-6 grid gap-3.5">
              {experience.points.map((point, index) => (
                <motion.li
                  key={point}
                  className="flex gap-3 text-[15px] leading-relaxed text-ink"
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.8 }}
                  transition={{ delay: 0.1 + index * 0.1, duration: 0.5, ease }}
                >
                  <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {point}
                </motion.li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap gap-2 pt-7">
              {experience.tags.map((tag) => (
                <span key={tag} className="chip">{tag}</span>
              ))}
            </div>
          </Tile>

          <Tile className="tile-inverse c-2 p-7" delay={0.1} spotlight={false}>
            <p className="text-[13px] font-semibold uppercase tracking-[0.1em] opacity-70">Key work</p>
            <div className="mt-5 grid gap-2.5">
              {experience.modules.map((module, index) => {
                const Icon = moduleIcons[index];
                return (
                  <motion.div
                    key={module}
                    className="flex items-center gap-3 rounded-xl bg-white/[0.08] px-3.5 py-3 text-[15px] dark:bg-black/[0.06]"
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + index * 0.08, duration: 0.45, ease }}
                  >
                    <Icon size={17} className="shrink-0 opacity-80" />
                    {module}
                  </motion.div>
                );
              })}
            </div>
          </Tile>

          <Tile className="c-2 p-7" delay={0.18}>
            <div className="grid h-full gap-4">
              {experience.highlights.map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between gap-4 border-b border-line/[0.08] pb-3 last:border-0 last:pb-0">
                  <span className="text-sm text-subtle">{label}</span>
                  <span className="text-right font-display text-lg font-semibold text-ink">{value}</span>
                </div>
              ))}
            </div>
          </Tile>
        </div>
      </div>
    </section>
  );
}
