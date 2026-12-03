"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import BrandLogo from "@/components/ui/BrandLogo";
import { ease } from "./Tile";

// The theme lives on <html> (set before paint by the script in layout.jsx).
// Reading it as an external store avoids a server/client hydration mismatch.
function subscribeTheme(callback) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

const getTheme = () => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");
const getServerTheme = () => "light";

const navItems = [
  ["Work", "projects"],
  ["Experience", "experience"],
  ["Skills", "skills"],
  ["About", "about"],
  ["Contact", "contact"]
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("");
  const theme = useSyncExternalStore(subscribeTheme, getTheme, getServerTheme);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });

  useMotionValueEvent(scrollY, "change", (latest) => setScrolled(latest > 24));

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.classList.toggle("dark", next === "dark");
    document.documentElement.dataset.theme = next;
    try {
      window.localStorage.setItem("theme", next);
    } catch {
      // Storage can be blocked; the theme still applies for this visit.
    }
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ["home", ...navItems.map(([, id]) => id)].forEach((id) => {
      const section = document.getElementById(id);
      if (section) {
        observer.observe(section);
      }
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <motion.nav
        aria-label="Main"
        className="tile mx-auto flex max-w-[1240px] items-center justify-between gap-3 !overflow-visible !rounded-[20px] px-3 sm:px-4"
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1, paddingTop: scrolled ? 8 : 12, paddingBottom: scrolled ? 8 : 12 }}
        transition={{ duration: 0.6, ease }}
      >
        <a href="#home" className="flex min-h-11 items-center gap-3 rounded-xl pr-2">
          <BrandLogo decorative priority sizes="40px" className="h-9 w-9 shrink-0" />
          <span className="font-display text-[17px] font-semibold tracking-[-0.01em] text-ink">
            Amanpal Singh<span className="text-accent-text">.</span>
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map(([label, id]) => {
            const isActive = activeId === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={isActive ? "page" : undefined}
                className={`relative rounded-xl px-4 py-3 text-[15px] font-medium transition-colors ${isActive ? "text-ink" : "text-muted hover:text-ink"}`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-xl bg-soft"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : null}
                <span className="relative">{label}</span>
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={theme === "dark"}
            className="relative inline-flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl bg-soft text-ink transition hover:bg-accent-soft"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ y: 18, rotate: -90, opacity: 0 }}
                animate={{ y: 0, rotate: 0, opacity: 1 }}
                exit={{ y: -18, rotate: 90, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="inline-flex"
              >
                {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
              </motion.span>
            </AnimatePresence>
          </button>
          <a
            href="#contact"
            className="hidden min-h-11 items-center rounded-xl bg-inverse px-5 text-[15px] font-semibold text-on-inverse transition hover:bg-accent hover:text-white sm:inline-flex"
          >
            Hire me
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-soft text-ink lg:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <motion.span
          aria-hidden="true"
          className="absolute inset-x-5 bottom-0 h-[2px] origin-left rounded-full bg-accent"
          style={{ scaleX: progress }}
        />
      </motion.nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="tile mx-auto mt-2 grid max-w-[1240px] gap-1 p-2 lg:hidden"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25, ease }}
          >
            {navItems.map(([label, id], index) => (
              <motion.a
                key={id}
                href={`#${id}`}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.04 * index }}
                className={`rounded-xl px-4 py-3.5 text-base font-medium ${activeId === id ? "bg-soft text-ink" : "text-muted"}`}
              >
                {label}
              </motion.a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="mt-1 rounded-xl bg-accent px-4 py-3.5 text-center text-base font-semibold text-white">
              Hire me
            </a>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
