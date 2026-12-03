"use client";

import { motion } from "framer-motion";
import { skillGroups } from "@/lib/content";
import SectionTitle from "./SectionTitle";
import Tile, { ease } from "./Tile";

export default function Skills() {
  return (
    <section id="skills" className="px-3 py-14 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-[1240px]">
        <SectionTitle eyebrow="Skills" title="A stack shaped for shipping products." />
        <div className="bento">
          {skillGroups.map((group, groupIndex) => (
            <Tile key={group.name} className={`${group.span} p-6 sm:p-7`} delay={(groupIndex % 3) * 0.08}>
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-display text-xl font-semibold text-ink">{group.name}</h3>
                <span className="text-sm tabular-nums text-subtle">{String(group.items.length).padStart(2, "0")}</span>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((skill, index) => (
                  <motion.span
                    key={skill}
                    className="chip cursor-default transition-colors hover:bg-accent-soft"
                    initial={{ opacity: 0, scale: 0.7 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ delay: 0.15 + index * 0.035, duration: 0.4, ease }}
                    whileHover={{ y: -3 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </Tile>
          ))}
        </div>
      </div>
    </section>
  );
}
