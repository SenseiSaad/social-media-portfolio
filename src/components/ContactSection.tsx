"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ContactSection() {
  const [brand, setBrand] = useState("");
  const [service, setService] = useState("Full social media management");
  const [url, setUrl] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hi Saad, I am ${brand.trim()}. I am interested in ${service}.${
      url.trim() ? ` Current page: ${url.trim()}` : ""
    }`;
    window.open(
      `https://wa.me/923490436643?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener"
    );
  };

  return (
    <section className="section" id="contact">
      <motion.div
        className="container contact-grid"
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <div>
          <div className="eyebrow">05 / Start a conversation</div>
          <h2 className="section-title">Ready to hand off your editing and publishing</h2>
          <p className="section-sub" style={{ marginTop: 16 }}>
            Share a raw clip or link to your current page. We will send back a clear content plan
            and a sample edit direction within 48 hours.
          </p>

          <div className="contact-rows">
            <div className="contact-row">
              <span>Saad Waseem (WhatsApp)</span>
              <a href="https://wa.me/923490436643" target="_blank" rel="noopener">
                +92 349 0436643
              </a>
            </div>
            <div className="contact-row">
              <span>Jawwad Arshad (WhatsApp)</span>
              <a href="https://wa.me/923021044751" target="_blank" rel="noopener">
                +92 302 1044751
              </a>
            </div>
            <div className="contact-row">
              <span>LinkedIn</span>
              <a
                href="https://www.linkedin.com/in/saadwaseemcloud/"
                target="_blank"
                rel="noopener"
              >
                linkedin.com/in/saadwaseemcloud
              </a>
            </div>
            <div className="contact-row">
              <span>Team portfolio</span>
              <a href="https://jawwaddev.com/" target="_blank" rel="noopener">
                jawwaddev.com
              </a>
            </div>
          </div>
        </div>

        <form className="brief-form" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="brandName">Your name or brand</label>
            <input
              id="brandName"
              type="text"
              placeholder="e.g. Noor Foundation"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="servicePick">What you need most</label>
            <select
              id="servicePick"
              value={service}
              onChange={(e) => setService(e.target.value)}
            >
              <option value="Full social media management">Full social media management</option>
              <option value="Short-form reel editing package">
                Short-form reel editing package
              </option>
              <option value="Website and automated booking setup">
                Website and automated booking setup
              </option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="channelUrl">Website or current social handle</label>
            <input
              id="channelUrl"
              type="text"
              placeholder="e.g. @yourhandle or domain.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-accent">
            Open brief in WhatsApp
          </button>
        </form>
      </motion.div>
    </section>
  );
}
