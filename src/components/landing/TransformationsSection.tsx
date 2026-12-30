"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import BeforeAfterSlider from "@/components/ui/BeforeAfterSlider";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { transformations } from "@/data/transformations";

export default function TransformationsSection() {
  return (
    <section id="transformations" className="section-padding relative overflow-hidden" style={{ background: "var(--bg-secondary)" }}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--neon-purple)] to-transparent" />

      <div className="container-custom">
        <SectionHeading
          subtitle="Results"
          title="Real Transformations"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {transformations.map((t, index) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="glass-card overflow-hidden">
                <BeforeAfterSlider
                  beforeImage={t.beforeImage}
                  afterImage={t.afterImage}
                />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3
                      className="text-lg font-bold text-[var(--text-primary)]"
                      style={{ fontFamily: "Outfit, sans-serif" }}
                    >
                      {t.name}, {t.age}
                    </h3>
                    <span className="px-3 py-1 rounded-full bg-[var(--neon-green)]/20 text-[var(--neon-green)] text-xs font-semibold">
                      {t.duration}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
                    {t.story}
                  </p>
                  <div className="flex gap-6">
                    <div>
                      <div className="text-xs text-[var(--text-muted)] mb-1">Weight Lost</div>
                      <div className="text-lg font-bold text-[var(--neon-cyan)]" style={{ fontFamily: "Outfit, sans-serif" }}>
                        {t.weightLost}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-[var(--text-muted)] mb-1">Body Fat</div>
                      <div className="text-lg font-bold text-[var(--neon-purple)]" style={{ fontFamily: "Outfit, sans-serif" }}>
                        {t.bodyFatChange}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
