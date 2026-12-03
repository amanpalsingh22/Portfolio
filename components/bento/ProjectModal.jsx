"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink, Github, Lock, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { trackEvent } from "@/lib/analytics";
import { ease } from "./Tile";

const slide = {
  enter: (direction) => ({ x: direction > 0 ? 60 : -60, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction) => ({ x: direction > 0 ? -60 : 60, opacity: 0 })
};

export default function ProjectModal({ project, onClose }) {
  const [[index, direction], setSlide] = useState([0, 0]);
  const closeRef = useRef(null);
  const touchStart = useRef(null);
  const shots = project.screenshots;
  const shot = shots[index];

  const go = useCallback(
    (step) => setSlide(([current]) => [(current + step + shots.length) % shots.length, step]),
    [shots.length]
  );

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function handleKey(event) {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") go(-1);
      if (event.key === "ArrowRight") go(1);
    }

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [go, onClose]);

  function handleTouchEnd(event) {
    if (touchStart.current === null) return;
    const delta = event.changedTouches[0].clientX - touchStart.current;
    touchStart.current = null;
    if (Math.abs(delta) > 48) go(delta > 0 ? -1 : 1);
  }

  return createPortal(
    <motion.div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-black/50 p-0 backdrop-blur-md sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${project.id}-title`}
        className="tile grid max-h-[94svh] w-full max-w-[1120px] overflow-y-auto !rounded-b-none sm:!rounded-[28px] lg:grid-cols-[1.35fr_1fr] lg:overflow-hidden"
        initial={{ opacity: 0, y: 60, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.97 }}
        transition={{ duration: 0.45, ease }}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex flex-col gap-3 bg-soft p-3 sm:p-4">
          <div
            className="relative aspect-[16/11] overflow-hidden rounded-2xl bg-tile lg:aspect-auto lg:flex-1"
            onTouchStart={(event) => { touchStart.current = event.changedTouches[0].clientX; }}
            onTouchEnd={handleTouchEnd}
          >
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.div
                key={shot.src}
                className="absolute inset-0"
                custom={direction}
                variants={slide}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease }}
              >
                <Image
                  src={shot.src}
                  alt={`${project.name}: ${shot.label}`}
                  fill
                  sizes="(min-width: 1024px) 640px, 100vw"
                  className="object-contain"
                  priority
                />
              </motion.div>
            </AnimatePresence>
            <button type="button" onClick={() => go(-1)} aria-label="Previous screenshot" className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-tile/90 text-ink shadow-lg backdrop-blur transition hover:scale-105">
              <ChevronLeft size={20} />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next screenshot" className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-tile/90 text-ink shadow-lg backdrop-blur transition hover:scale-105">
              <ChevronRight size={20} />
            </button>
            <span className="absolute bottom-3 left-3 rounded-full bg-tile/90 px-3 py-1.5 text-xs font-semibold text-ink backdrop-blur">
              {shot.label} · {index + 1}/{shots.length}
            </span>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {shots.map((item, itemIndex) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setSlide([itemIndex, itemIndex > index ? 1 : -1])}
                aria-label={`Show ${item.label}`}
                aria-current={itemIndex === index ? "true" : undefined}
                className={`relative h-16 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition ${itemIndex === index ? "border-accent" : "border-transparent opacity-60 hover:opacity-100"}`}
              >
                <Image src={item.src} alt="" fill sizes="80px" className="object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-5 p-6 sm:p-8 lg:overflow-y-auto">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[13px] font-semibold text-accent-text">{project.status}</p>
              <h3 id={`${project.id}-title`} className="mt-1 font-display text-3xl font-semibold tracking-[-0.02em] text-ink">
                {project.title}
              </h3>
              <p className="mt-1 text-sm text-subtle">{project.duration}</p>
            </div>
            <button ref={closeRef} type="button" onClick={onClose} aria-label="Close project details" className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-soft text-ink transition hover:rotate-90 hover:bg-accent-soft">
              <X size={20} />
            </button>
          </div>
          <p className="text-[15px] leading-relaxed text-muted">{project.description}</p>
          <ul className="grid gap-2.5">
            {project.features.map((feature, featureIndex) => (
              <motion.li
                key={feature}
                className="flex gap-3 text-[15px] leading-snug text-ink"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + featureIndex * 0.06, duration: 0.4, ease }}
              >
                <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {feature}
              </motion.li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="chip">{tag}</span>
            ))}
          </div>
          <div className="mt-auto flex flex-wrap gap-3 pt-2">
            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackEvent("Project Demo Click", { project: project.title })}
                className="inline-flex min-h-12 items-center gap-2 rounded-2xl bg-accent px-5 font-semibold text-white transition hover:-translate-y-0.5"
              >
                {project.demoLabel} <ExternalLink size={16} />
              </a>
            ) : (
              <span className="inline-flex min-h-12 items-center rounded-2xl bg-soft px-5 text-sm font-semibold text-subtle">
                {project.status}
              </span>
            )}
            {project.githubUrl ? (
              <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-2xl bg-soft px-5 font-semibold text-ink transition hover:bg-accent-soft">
                <Github size={17} /> GitHub
              </a>
            ) : project.privateRepo ? (
              <span title="Source code is in a private repository" className="inline-flex min-h-12 items-center gap-2 rounded-2xl bg-soft px-5 text-sm font-semibold text-subtle">
                <Lock size={15} /> Private repo
              </span>
            ) : null}
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}
