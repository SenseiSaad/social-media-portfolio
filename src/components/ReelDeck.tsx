"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { REELS, type ReelItem } from "@/data/reels";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ReelDeck({
  onOpenReel,
  paused,
}: {
  onOpenReel: (reel: ReelItem) => void;
  paused: boolean;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [spread, setSpread] = useState(280);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    const updateSpread = () => setSpread(window.innerWidth < 680 ? 210 : 280);
    updateSpread();
    window.addEventListener("resize", updateSpread);
    return () => window.removeEventListener("resize", updateSpread);
  }, []);

  useEffect(() => {
    videoRefs.current.forEach((v, i) => {
      if (!v) return;
      if (i === activeIdx && !paused) {
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    });
  }, [activeIdx, paused]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (paused) return;
      if (e.key === "ArrowRight") setActiveIdx((i) => (i + 1) % REELS.length);
      if (e.key === "ArrowLeft") setActiveIdx((i) => (i - 1 + REELS.length) % REELS.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [paused]);

  const step = (delta: number) =>
    setActiveIdx((i) => (i + delta + REELS.length) % REELS.length);

  return (
    <section className="section" id="work">
      <div className="container">
        <motion.div
          className="section-head section-head-split"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <div>
            <div className="eyebrow">01 / Selected reels</div>
            <h2 className="section-title">Real cuts from the editing desk</h2>
          </div>
          <div className="deck-controls">
            <button
              type="button"
              className="icon-circle"
              aria-label="Previous reel"
              onClick={() => step(-1)}
            >
              <ChevronLeft size={18} strokeWidth={1.5} />
            </button>
            <button
              type="button"
              className="icon-circle"
              aria-label="Next reel"
              onClick={() => step(1)}
            >
              <ChevronRight size={18} strokeWidth={1.5} />
            </button>
          </div>
        </motion.div>

        <div
          className="deck-stage"
          aria-roledescription="carousel"
          aria-label="Short-form video showcase"
          onTouchStart={(e) => {
            touchX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          {REELS.map((item, i) => {
            let off = i - activeIdx;
            if (off > REELS.length / 2) off -= REELS.length;
            if (off < -REELS.length / 2) off += REELS.length;
            const abs = Math.abs(off);
            const scale = abs === 0 ? 1 : Math.max(0.76, 1 - abs * 0.12);
            const opacity = abs > 2 ? 0 : abs === 0 ? 1 : abs === 1 ? 0.84 : 0.45;

            return (
              <motion.article
                key={item.id}
                className="reel-card"
                style={{
                  zIndex: 10 - abs,
                  pointerEvents: abs > 2 ? "none" : "auto",
                }}
                initial={false}
                animate={{
                  x: `calc(-50% + ${off * spread}px)`,
                  y: "-50%",
                  z: -abs * 140,
                  rotateY: off * -12,
                  scale,
                  opacity,
                }}
                transition={{ type: "spring", stiffness: 210, damping: 26 }}
                onClick={() => {
                  if (i === activeIdx) onOpenReel(item);
                  else setActiveIdx(i);
                }}
              >
                <video
                  ref={(el) => {
                    videoRefs.current[i] = el;
                  }}
                  src={item.src}
                  poster={item.poster}
                  muted
                  loop
                  playsInline
                  preload="none"
                />
                <div className="reel-card-overlay">
                  <div className="reel-top-row">
                    {item.isFiftySec ? (
                      <span className="fifty-badge">
                        {item.duration} · {item.ratio}
                      </span>
                    ) : (
                      <span className="reel-tag">
                        {item.duration} · {item.ratio}
                      </span>
                    )}
                  </div>
                  <div className="reel-bottom">
                    <h3>{item.title}</h3>
                    <p>{item.subtitle}</p>
                    <button
                      type="button"
                      className="reel-play-pill"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenReel(item);
                      }}
                    >
                      <Play size={13} fill="currentColor" strokeWidth={1.5} />
                      <span>Watch with audio</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="deck-timeline" aria-label="Select reel">
          {REELS.map((item, i) => (
            <button
              key={item.id}
              type="button"
              className={`deck-dot${i === activeIdx ? " active" : ""}`}
              aria-label={`Show ${item.title}`}
              onClick={() => setActiveIdx(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
