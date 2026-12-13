"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { ReelItem } from "@/data/reels";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function VideoModal({
  reel,
  onClose,
}: {
  reel: ReelItem | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!reel) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [reel, onClose]);

  return (
    <AnimatePresence>
      {reel && (
        <motion.div
          className="modal"
          role="dialog"
          aria-modal="true"
          aria-label={reel.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: EASE }}
          onClick={onClose}
        >
          <motion.div
            className="modal-dialog"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-bar">
              <span className="modal-title">{reel.title}</span>
              <button
                type="button"
                className="modal-close"
                aria-label="Close video"
                onClick={onClose}
              >
                <X size={18} strokeWidth={1.5} />
              </button>
            </div>
            <div className="modal-video-wrap">
              <video src={reel.src} poster={reel.poster} controls autoPlay playsInline />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
