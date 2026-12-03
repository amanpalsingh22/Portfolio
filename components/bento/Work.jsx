"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Images } from "lucide-react";
import { useCallback, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { projects } from "@/lib/content";
import ProjectModal from "./ProjectModal";
import SectionTitle from "./SectionTitle";
import Tile from "./Tile";

function OpenButton({ project, onOpen, className = "" }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      className={`inline-flex min-h-11 items-center gap-2 rounded-xl bg-soft px-4 text-sm font-semibold text-ink transition hover:bg-accent-soft ${className}`}
    >
      <Images size={16} /> Details
    </button>
  );
}

function LiveLink({ project }) {
  if (!project.demoUrl) {
    return null;
  }
  return (
    <a
      href={project.demoUrl}
      target="_blank"
      rel="noreferrer"
      aria-label={`${project.demoLabel}: ${project.name}`}
      onClick={() => trackEvent("Project Demo Click", { project: project.title })}
      className="group/link inline-flex h-11 w-11 items-center justify-center rounded-xl bg-inverse text-on-inverse transition hover:bg-accent hover:text-white"
    >
      <ArrowUpRight size={18} className="transition-transform duration-300 group-hover/link:rotate-45" />
    </a>
  );
}

function Cover({ project, onOpen, height }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      aria-label={`Open ${project.name} screenshots`}
      className={`group/cover relative block w-full overflow-hidden rounded-2xl bg-soft ${height}`}
    >
      <Image
        src={project.cover}
        alt=""
        fill
        sizes="(min-width: 1024px) 800px, 100vw"
        className="object-cover object-left-top transition-transform duration-700 ease-out group-hover/cover:scale-[1.06]"
      />
      <span className="absolute right-3 top-3 inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-tile/90 px-3 py-1.5 text-xs font-semibold text-ink opacity-0 backdrop-blur transition duration-300 group-hover/cover:translate-y-0 group-hover/cover:opacity-100">
        <Images size={13} /> {project.screenshots.length} screens
      </span>
    </button>
  );
}

function ProjectTile({ project, index, onOpen }) {
  if (project.phone) {
    return (
      <Tile as="article" tilt className={`${project.span} !bg-accent-soft p-6`} delay={index * 0.06}>
        <div className="flex h-full flex-col gap-6">
          <div>
            <p className="text-[13px] font-semibold text-accent-soft-ink">{project.status}</p>
            <h3 className="mt-1.5 font-display text-[28px] font-semibold text-ink">{project.name}</h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{project.tagline}</p>
          </div>
          <button
            type="button"
            onClick={() => onOpen(project)}
            aria-label={`Open ${project.name} screenshots`}
            className="relative mx-auto flex-1"
          >
            <motion.div
              className="relative mx-auto h-[420px] w-[210px] overflow-hidden rounded-[32px] border-[7px] border-[#111318] bg-[#111318] shadow-2xl"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <Image src={project.cover} alt="" fill sizes="210px" className="object-cover object-top" />
            </motion.div>
          </button>
          <div className="flex items-center justify-between gap-3">
            <OpenButton project={project} onOpen={onOpen} className="!bg-tile" />
            <LiveLink project={project} />
          </div>
        </div>
      </Tile>
    );
  }

  const large = project.span.includes("c-4");

  return (
    <Tile as="article" tilt={!large} className={`${project.span} p-3`} delay={index * 0.06}>
      <Cover project={project} onOpen={onOpen} height={large ? "h-[240px] sm:h-[340px]" : "h-[190px]"} />
      <div className={`flex flex-1 flex-col gap-4 ${large ? "p-4 sm:flex-row sm:items-end sm:justify-between" : "p-4"}`}>
        <div className="flex-1">
          <p className="text-[13px] font-semibold text-accent-text">{project.status}</p>
          <h3 className={`mt-1 font-display font-semibold text-ink ${large ? "text-[28px]" : "text-[22px]"}`}>{project.name}</h3>
          <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{project.tagline}</p>
        </div>
        <div className={`flex items-center gap-2 ${large ? "" : "mt-auto justify-between"}`}>
          <OpenButton project={project} onOpen={onOpen} />
          <LiveLink project={project} />
        </div>
      </div>
    </Tile>
  );
}

export default function Work() {
  const [openProject, setOpenProject] = useState(null);
  const closeProject = useCallback(() => setOpenProject(null), []);

  return (
    <section id="projects" className="px-3 py-14 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-[1240px]">
        <SectionTitle eyebrow="Selected work" title="Web apps, mobile apps and games, built end to end.">
          <p className="max-w-xs text-[15px] text-subtle">Tap any project for screenshots, features and links.</p>
        </SectionTitle>
        <div className="bento">
          {projects.map((project, index) => (
            <ProjectTile key={project.id} project={project} index={index} onOpen={setOpenProject} />
          ))}
        </div>
      </div>
      <AnimatePresence>
        {openProject ? <ProjectModal key={openProject.id} project={openProject} onClose={closeProject} /> : null}
      </AnimatePresence>
    </section>
  );
}
