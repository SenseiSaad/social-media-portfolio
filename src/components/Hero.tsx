"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Play, Volume2, VolumeX } from "lucide-react";
import { REELS, type ReelItem } from "@/data/reels";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function fmtSec(s: number) {
  const m = Math.floor(s / 60);
  const r = Math.floor(s % 60);
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}

export function Hero({ onOpenReel }: { onOpenReel: (reel: ReelItem) => void }) {
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [curTime, setCurTime] = useState(0);
  const [duration, setDuration] = useState(50);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const backdropY = useTransform(scrollYProgress, [0, 1], ["-50%", "-38%"]);
  const featured = REELS[0];

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setMuted(videoRef.current.muted);
  };

  return (
    <section className="hero" ref={heroRef}>
      <div className="container hero-grid">
        <div>
          <motion.div
            className="hero-meta"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <span className="hero-meta-line" aria-hidden="true" />
            <span>Social media management and vertical cinema</span>
          </motion.div>

          <h1 className="hero-title">
            {["Short-form video", "and social channels,", "run with restraint"].map((line, i) => (
              <span className="reveal-line" key={line}>
                <motion.span
                  style={{ display: "block" }}
                  initial={{ y: "105%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{ duration: 0.7, delay: i * 0.08, ease: EASE }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="hero-lead"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease: EASE }}
          >
            We turn raw talks, founder interviews, and institutional stories into paced{" "}
            <strong className="fifty-highlight">50s</strong> vertical reels with bilingual motion
            captions, clean sound design, and consistent publishing across Instagram, TikTok,
            YouTube Shorts, and Facebook.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28, ease: EASE }}
          >
            <a href="#work" className="btn btn-primary">
              <span>Watch recent edits</span>
              <Play size={16} strokeWidth={1.5} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Book a 15-minute review
            </a>
          </motion.div>

          <motion.div
            className="hero-metrics"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.34, ease: EASE }}
          >
            <div>
              <div className="metric-val-50">50s</div>
              <div className="metric-lbl">Flagship vertical cuts</div>
            </div>
            <div>
              <div className="metric-val">4 platforms</div>
              <div className="metric-lbl">Reels, TikTok, Shorts, FB</div>
            </div>
            <div>
              <div className="metric-val">End to end</div>
              <div className="metric-lbl">Cut, caption, schedule</div>
            </div>
          </motion.div>
        </div>

        <div className="hero-stage">
          <motion.div className="hero-backdrop-photo" style={{ y: backdropY }}>
            <img src="/media/mosque_faisal.jpg" alt="Architectural twilight study" />
          </motion.div>

          <motion.div
            className="hero-reel-shell"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.16, ease: EASE }}
          >
            <div className="hero-reel-inner" onClick={() => onOpenReel(featured)}>
              <div className="hero-top-badge">
                <span className="fifty-badge">50s · 9:16</span>
              </div>
              <video
                ref={videoRef}
                src={featured.src}
                poster={featured.poster}
                muted
                loop
                playsInline
                autoPlay
                preload="metadata"
                onTimeUpdate={(e) => {
                  const v = e.currentTarget;
                  setCurTime(v.currentTime || 0);
                  if (v.duration) setDuration(v.duration);
                }}
              />
              <div className="reel-hud">
                <div className="reel-hud-meta">
                  <div className="reel-hud-title">{featured.title}</div>
                  <div className="reel-hud-time">
                    {fmtSec(curTime)} / {fmtSec(duration)}
                  </div>
                </div>
                <button
                  type="button"
                  className="hud-btn"
                  aria-label="Toggle sound"
                  onClick={toggleMute}
                >
                  {muted ? (
                    <VolumeX size={16} strokeWidth={1.5} />
                  ) : (
                    <Volume2 size={16} strokeWidth={1.5} />
                  )}
                </button>
              </div>
              <div className="hero-progress-bar">
                <div
                  className="hero-progress-fill"
                  style={{ transform: `scaleX(${Math.min(1, curTime / Math.max(1, duration))})` }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
