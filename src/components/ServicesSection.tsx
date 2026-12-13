"use client";

import { motion } from "framer-motion";
import { SERVICES } from "@/data/reels";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ServicesSection() {
  return (
    <section className="section" id="services">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <div className="eyebrow">03 / Services</div>
          <h2 className="section-title">Everything required to run a serious channel</h2>
          <p className="section-sub">
            One dedicated team handling content planning, editing, publishing, and reporting so your
            staff stays focused on your core work.
          </p>
        </motion.div>

        <div className="services-list">
          {SERVICES.map((svc, idx) => (
            <motion.article
              key={svc.name}
              className="service-row"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
            >
              <h3 className="service-name">{svc.name}</h3>
              <p className="service-desc">
                {svc.desc.includes("50s") ? (
                  <>
                    Turn long recordings, lectures, podcasts, or phone clips into paced 30s and{" "}
                    <strong className="fifty-highlight">50s</strong> vertical reels with clean
                    color, crisp audio mastering, and dignified b-roll cutaways.
                  </>
                ) : (
                  svc.desc
                )}
              </p>
              <ul className="service-deliverables">
                {svc.deliverables.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
