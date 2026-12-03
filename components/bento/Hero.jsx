"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight, Download, Github, Linkedin, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import BrandLogo from "@/components/ui/BrandLogo";
import { trackEvent } from "@/lib/analytics";
import { profile, projects, stack } from "@/lib/content";
import CountUp from "./CountUp";
import Magnetic from "./Magnetic";
import Tile, { ease } from "./Tile";

const headline = ["I", "build", "web", "apps,", "mobile", "apps", "and", "multiplayer", "games", "that", "ship."];
const rotatingWords = ["web", "Android", "game", "React Native"];

const numbers = [
  { value: 50, label: "players per Wildroot race" },
  { value: 115, label: "creatures in Wildroot" },
  { value: 276, label: "automated tests in One Body" },
  { value: projects.length, label: "projects on this site" }
];

function RotatingWord() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % rotatingWords.length), 2200);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span className="relative inline-flex overflow-hidden align-bottom">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={rotatingWords[index]}
          className="rotating-word inline-block"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.4, ease }}
        >
          {rotatingWords[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function StackRow({ items, reverse = false }) {
  return (
    <div className={`marquee ${reverse ? "marquee-reverse" : ""}`}>
      {[0, 1].map((copy) => (
        <div key={copy} className="marquee-track" aria-hidden={copy === 1 ? "true" : undefined}>
          {items.map((item) => (
            <span key={item} className="chip">{item}</span>
          ))}
        </div>
      ))}
    </div>
  );
}

export default function Hero() {
  const half = Math.ceil(stack.length / 2);

  return (
    <section id="home" className="px-3 pb-4 pt-24 sm:px-6 sm:pt-28">
      <div className="bento mx-auto max-w-[1240px]">
        <Tile className="c-4 r-2 p-7 sm:p-10" delay={0}>
          <div className="flex h-full flex-col justify-between gap-8">
            <motion.p
              className="text-[13px] font-semibold uppercase tracking-[0.12em] text-accent-text"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6, ease }}
            >
              Full-stack · Android · Games
            </motion.p>
            <h1 className="font-display text-[40px] font-semibold leading-[1.02] tracking-[-0.035em] text-ink sm:text-6xl lg:text-[68px]">
              {headline.map((word, index) => (
                <motion.span
                  key={`${word}-${index}`}
                  className={`mr-[0.22em] inline-block ${word === "ship." ? "text-accent-text" : ""}`}
                  initial={{ opacity: 0, y: "0.5em", filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ delay: 0.25 + index * 0.06, duration: 0.7, ease }}
                >
                  {word}
                </motion.span>
              ))}
            </h1>
            <motion.div
              className="flex flex-col gap-6"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.95, duration: 0.7, ease }}
            >
              <p className="max-w-[580px] text-base leading-relaxed text-muted sm:text-lg">
                CS Engineering student at Lovely Professional University. React and Next.js on the web, Kotlin and React Native on
                mobile, Phaser and Unity for games, built end to end.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Magnetic>
                  <a
                    href="#projects"
                    className="group inline-flex min-h-12 items-center gap-2 rounded-2xl bg-accent px-6 font-semibold text-white shadow-[0_12px_30px_-12px_rgb(47_91_255/0.7)]"
                  >
                    See my work
                    <ArrowDownRight size={18} className="transition-transform duration-300 group-hover:rotate-[-45deg]" />
                  </a>
                </Magnetic>
                <a
                  href={profile.cv}
                  download
                  onClick={() => trackEvent("CV Download")}
                  className="inline-flex min-h-12 items-center gap-2 rounded-2xl bg-soft px-6 font-semibold text-ink transition hover:bg-accent-soft"
                >
                  Download CV <Download size={17} />
                </a>
                <a aria-label="GitHub" href={profile.github} target="_blank" rel="noreferrer" className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-soft text-ink transition hover:-translate-y-0.5 hover:bg-accent-soft">
                  <Github size={19} />
                </a>
                <a aria-label="LinkedIn" href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-soft text-ink transition hover:-translate-y-0.5 hover:bg-accent-soft">
                  <Linkedin size={19} />
                </a>
              </div>
            </motion.div>
          </div>
        </Tile>

        <Tile className="tile-inverse c-2 min-h-[210px] p-7" delay={0.12} spotlight={false}>
          <div className="flex h-full flex-col justify-between gap-6">
            <p className="flex items-center gap-3 text-sm font-medium">
              <span className="pulse-dot" /> Available for freelance
            </p>
            <p className="font-display text-[26px] font-medium leading-[1.2]">
              Open to <RotatingWord /> projects.
            </p>
          </div>
        </Tile>

        <Tile className="c-2 p-7" delay={0.2}>
          <p className="mb-4 text-[13px] font-semibold uppercase tracking-[0.1em] text-subtle">Stack</p>
          <div className="flex flex-col gap-2">
            <StackRow items={stack.slice(0, half)} />
            <StackRow items={stack.slice(half)} reverse />
          </div>
          <p className="sr-only">{stack.join(", ")}</p>
        </Tile>

        <Tile className="c-4 p-7" delay={0.1}>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {numbers.map(({ value, label }) => (
              <div key={label}>
                <p className="font-display text-[44px] font-semibold leading-none tracking-[-0.03em] text-ink">
                  <CountUp to={value} />
                </p>
                <p className="mt-2 text-sm leading-snug text-subtle">{label}</p>
              </div>
            ))}
          </div>
        </Tile>

        <Tile className="c-2 p-7" delay={0.18}>
          <div className="flex h-full items-center gap-4">
            <motion.div
              animate={{ rotate: [0, -6, 6, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <BrandLogo decorative sizes="56px" className="h-14 w-14" />
            </motion.div>
            <div>
              <p className="font-display text-xl font-semibold text-ink">{profile.name}</p>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-subtle">
                <MapPin size={14} /> {profile.location}
              </p>
            </div>
          </div>
        </Tile>
      </div>
    </section>
  );
}
