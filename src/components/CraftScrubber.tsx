"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PIPELINE_STEPS } from "@/data/reels";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function CraftScrubber() {
  const [split, setSplit] = useState(50);
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="section" id="craft">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <div className="eyebrow">02 / Editing craft</div>
          <h2 className="section-title">From raw camera take to retention-ready reel</h2>
          <p className="section-sub">
            Drag the divider to compare an ungraded studio take with the finished{" "}
            <strong className="fifty-highlight">50s</strong> bilingual captioned cut. Every pause,
            cutaway, and subtitle beat is timed by hand.
          </p>
        </motion.div>

        <div className="craft-layout">
          <div className="compare-wrap">
            <img src="/media/raw_frame.jpg" alt="Raw ungraded camera footage" />
            <img
              src="/media/edited_frame.jpg"
              alt="Finished captioned edit"
              style={{ clipPath: `inset(0 0 0 ${split}%)` }}
            />
            <div className="compare-divider" style={{ left: `${split}%` }} />
            <div className="compare-handle" style={{ left: `${split}%` }} aria-hidden="true">
              <ChevronLeft size={14} strokeWidth={1.8} />
              <ChevronRight size={14} strokeWidth={1.8} />
            </div>
            <span className="compare-label left">Raw camera</span>
            <span className="compare-label right">Final edit</span>
            <input
              type="range"
              min={5}
              max={95}
              value={split}
              className="compare-range"
              aria-label="Compare raw footage and final edit"
              onChange={(e) => setSplit(Number(e.target.value))}
            />
          </div>

          <div className="pipeline-list">
            {PIPELINE_STEPS.map((step, i) => {
              const isOpen = i === activeStep;
              const isFinal = step.time.includes("00:50");
              return (
                <div
                  key={step.num}
                  className={`pipeline-item${isOpen ? " active" : ""}`}
                  onClick={() => {
                    setActiveStep(i);
                    setSplit(step.split);
                  }}
                >
                  <div className="pipeline-top">
                    <span className="pipeline-num">{step.num}</span>
                    <span className="pipeline-title">{step.title}</span>
                    <span className="pipeline-time">
                      {isFinal ? (
                        <>
                          00:40 to <strong className="fifty-highlight">00:50</strong>
                        </>
                      ) : (
                        step.time
                      )}
                    </span>
                  </div>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        className="pipeline-body"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        style={{ overflow: "hidden" }}
                      >
                        {step.body}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
