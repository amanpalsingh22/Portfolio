"use client";

import { motion } from "framer-motion";
import { Award, Brain, Gauge, GraduationCap, HeartHandshake, Layers, MicVocal, Rocket, Sparkles, Users } from "lucide-react";
import { about, certificates, education, extracurriculars, strengths } from "@/lib/content";
import SectionTitle from "./SectionTitle";
import Tile, { ease } from "./Tile";

const strengthIcons = [Brain, Users, Layers, Gauge, Rocket, Sparkles];
const extraIcons = [HeartHandshake, MicVocal];

export default function About() {
  return (
    <section id="about" className="px-3 py-14 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-[1240px]">
        <SectionTitle eyebrow="About" title="Practical engineering with a polished interface." />
        <div className="bento">
          <Tile className="c-4 p-7 sm:p-9">
            <p className="font-display text-xl font-medium leading-[1.5] text-ink sm:text-[22px]">{about}</p>
          </Tile>

          <Tile className="c-2 p-5" delay={0.1}>
            <div className="grid h-full grid-cols-2 gap-2">
              {strengths.map((label, index) => {
                const Icon = strengthIcons[index];
                return (
                  <motion.div
                    key={label}
                    className="flex flex-col justify-between gap-3 rounded-2xl bg-soft p-3.5"
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15 + index * 0.06, duration: 0.45, ease }}
                    whileHover={{ scale: 1.04 }}
                  >
                    <Icon size={18} className="text-accent-text" />
                    <span className="text-[13px] font-semibold leading-tight text-ink">{label}</span>
                  </motion.div>
                );
              })}
            </div>
          </Tile>

          <Tile className="c-3 p-7" delay={0.05}>
            <div className="flex items-center gap-3">
              <GraduationCap size={20} className="text-accent-text" />
              <h3 className="font-display text-xl font-semibold text-ink">Education</h3>
            </div>
            <ol className="relative mt-6 grid gap-6 border-l-2 border-line/[0.08] pl-6">
              {education.map((item, index) => (
                <motion.li
                  key={item.school}
                  className="relative"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ delay: index * 0.1, duration: 0.5, ease }}
                >
                  <span className={`absolute -left-[31px] top-1.5 h-3 w-3 rounded-full ring-4 ring-tile ${index === 0 ? "bg-accent" : "bg-subtle/50"}`} />
                  <p className="text-[13px] font-semibold text-accent-text">{item.detail}</p>
                  <p className="mt-1 font-semibold text-ink">{item.degree}</p>
                  <p className="mt-0.5 text-sm text-muted">{item.school}</p>
                </motion.li>
              ))}
            </ol>
          </Tile>

          <Tile className="c-3 p-7" delay={0.12}>
            <div className="flex items-center gap-3">
              <Award size={20} className="text-accent-text" />
              <h3 className="font-display text-xl font-semibold text-ink">Certificates</h3>
            </div>
            <ul className="mt-5 grid gap-1">
              {certificates.map(([name, date], index) => (
                <motion.li
                  key={name}
                  className="flex items-baseline justify-between gap-4 rounded-xl px-3 py-2.5 transition-colors hover:bg-soft"
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ delay: index * 0.07, duration: 0.45, ease }}
                >
                  <span className="text-[15px] text-ink">{name}</span>
                  <span className="shrink-0 text-sm tabular-nums text-subtle">{date}</span>
                </motion.li>
              ))}
            </ul>
          </Tile>

          {extracurriculars.map((item, index) => {
            const Icon = extraIcons[index];
            return (
              <Tile key={item.title} className="c-3 p-7" delay={index * 0.08}>
                <div className="flex gap-4">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent-soft-ink">
                    <Icon size={22} />
                  </span>
                  <div>
                    <p className="text-[13px] font-semibold text-accent-text">Beyond code · {item.date}</p>
                    <h3 className="mt-1 font-display text-xl font-semibold text-ink">{item.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{item.description}</p>
                  </div>
                </div>
              </Tile>
            );
          })}
        </div>
      </div>
    </section>
  );
}
