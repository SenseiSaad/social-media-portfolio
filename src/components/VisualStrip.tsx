"use client";

import { motion } from "framer-motion";
import { VISUAL_FRAMES } from "@/data/reels";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function VisualStrip() {
  return (
    <section className="section" id="visuals">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <div className="eyebrow">04 / Visual direction</div>
          <h2 className="section-title">Calm imagery that respects your audience</h2>
          <p className="section-sub">
            Selected archival and architectural frames from our recent production library, composed
            to support spoken storytelling rather than overpower it.
          </p>
        </motion.div>

        <div className="visual-strip">
          {VISUAL_FRAMES.map((frame, i) => (
            <motion.figure
              key={frame.code}
              className="visual-frame"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: EASE }}
            >
              <div className="visual-crop">
                <img src={frame.src} alt={frame.alt} loading="lazy" />
              </div>
              <figcaption>
                <span>{frame.caption}</span>
                <span>{frame.code}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
