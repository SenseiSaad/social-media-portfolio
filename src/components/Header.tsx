"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { href: "#work", label: "Selected reels" },
  { href: "#craft", label: "Editing craft" },
  { href: "#services", label: "Services" },
  { href: "#visuals", label: "Visual direction" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [sec, setSec] = useState(0);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => {
      setSec(Math.round(Math.min(1, Math.max(0, v)) * 50));
      setScrolled(window.scrollY > 16);
    });
    return () => unsub();
  }, [scrollYProgress]);

  return (
    <>
      <header className={`site-header${scrolled ? " scrolled" : ""}`}>
        <div className="container header-inner">
          <a href="#top" className="brand">
            <span className="brand-dot" aria-hidden="true" />
            <span>Zephyr Studio</span>
          </a>

          <nav className="nav-links" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-right">
            <span className="timecode-pill" aria-hidden="true">
              <span>00:{String(sec).padStart(2, "0")} /</span>
              <strong className="fifty-highlight">00:50</strong>
            </span>
            <a href="#contact" className="btn btn-primary btn-sm">
              Start a project
            </a>
            <button
              type="button"
              className="menu-toggle"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
        <div className="scroll-track">
          <motion.div className="scroll-fill" style={{ scaleX: smoothProgress }} />
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
