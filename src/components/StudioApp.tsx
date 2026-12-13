"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import type { ReelItem } from "@/data/reels";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { ReelDeck } from "./ReelDeck";
import { CraftScrubber } from "./CraftScrubber";
import { ServicesSection } from "./ServicesSection";
import { VisualStrip } from "./VisualStrip";
import { ContactSection } from "./ContactSection";
import { VideoModal } from "./VideoModal";

export function StudioApp() {
  const [activeModal, setActiveModal] = useState<ReelItem | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main id="top">
        <Hero onOpenReel={setActiveModal} />
        <ReelDeck onOpenReel={setActiveModal} paused={Boolean(activeModal)} />
        <CraftScrubber />
        <ServicesSection />
        <VisualStrip />
        <ContactSection />
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <span>Zephyr Studio · Saad Waseem &amp; Team</span>
          <span>Instagram Reels · TikTok · YouTube Shorts · Facebook</span>
        </div>
      </footer>
      <VideoModal reel={activeModal} onClose={() => setActiveModal(null)} />
    </MotionConfig>
  );
}
