"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";

export const ease = [0.22, 1, 0.36, 1];

const elements = {
  div: motion.div,
  article: motion.article,
  section: motion.section,
  aside: motion.aside
};

/**
 * A bento tile that rises into view, lifts on hover and shows a soft
 * spotlight that follows the cursor. `tilt` adds a small 3D tilt.
 */
export default function Tile({
  as = "div",
  className = "",
  children,
  delay = 0,
  tilt = false,
  spotlight = true,
  ...rest
}) {
  const Element = elements[as] ?? motion.div;
  const pointerX = useMotionValue(-400);
  const pointerY = useMotionValue(-400);
  const rotateX = useSpring(0, { stiffness: 220, damping: 22 });
  const rotateY = useSpring(0, { stiffness: 220, damping: 22 });
  const glow = useMotionTemplate`radial-gradient(360px circle at ${pointerX}px ${pointerY}px, rgb(var(--accent) / 0.09), transparent 70%)`;

  function handlePointerMove(event) {
    if (event.pointerType !== "mouse") {
      return;
    }
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    pointerX.set(x);
    pointerY.set(y);
    if (tilt) {
      rotateY.set(((x / bounds.width) - 0.5) * 6);
      rotateX.set(((y / bounds.height) - 0.5) * -6);
    }
  }

  function handlePointerLeave() {
    pointerX.set(-400);
    pointerY.set(-400);
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <Element
      className={`tile ${className}`}
      initial={{ opacity: 0, y: 36, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay, ease }}
      whileHover={{ y: -4 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={tilt ? { rotateX, rotateY, transformPerspective: 1000 } : undefined}
      {...rest}
    >
      {spotlight ? (
        <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0" style={{ background: glow }} />
      ) : null}
      <div className="relative z-[1] flex h-full flex-col">{children}</div>
    </Element>
  );
}
