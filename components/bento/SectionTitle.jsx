"use client";

import { motion } from "framer-motion";
import { ease } from "./Tile";

export default function SectionTitle({ eyebrow, title, children }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-4 px-1 sm:mb-6">
      <div className="max-w-3xl">
        <motion.p
          className="text-[13px] font-semibold uppercase tracking-[0.12em] text-accent-text"
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, ease }}
        >
          {eyebrow}
        </motion.p>
        <motion.h2
          className="mt-2 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-4xl md:text-[44px]"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, delay: 0.06, ease }}
        >
          {title}
        </motion.h2>
      </div>
      {children}
    </div>
  );
}
