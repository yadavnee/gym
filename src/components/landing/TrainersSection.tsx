"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Globe, ExternalLink } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { trainers } from "@/data/trainers";

export default function TrainersSection() {
  return (
    <section id="trainers" className="section-padding relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-[var(--neon-purple)] rounded-full opacity-[0.04] blur-[150px]" />

      <div className="container-custom">
        <SectionHeading
          subtitle="Our Team"
          title="World-Class Trainers"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {trainers.map((trainer, index) => (
            <motion.div
              key={trainer.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group"
            >
              <div className="glass-card overflow-hidden">
                {/* Image */}
                <div className="relative h-80 overflow-hidden">
                  <Image
                    src={trainer.image}
                    alt={trainer.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] via-transparent to-transparent opacity-80" />

                  {/* Social overlay */}
                  <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                    <a href={trainer.social.instagram} className="w-9 h-9 rounded-full bg-[var(--bg-primary)]/80 backdrop-blur flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--neon-cyan)] transition-colors">
                      <Globe className="w-4 h-4" />
                    </a>
                    <a href={trainer.social.twitter} className="w-9 h-9 rounded-full bg-[var(--bg-primary)]/80 backdrop-blur flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--neon-cyan)] transition-colors">
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>

                  {/* Experience badge */}
                  <div className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-[var(--neon-cyan)]/20 border border-[var(--neon-cyan)]/30 text-[var(--neon-cyan)] text-xs font-semibold backdrop-blur">
                    {trainer.experience}
                  </div>
                </div>

                {/* Info */}
                <div className="p-6">
                  <h3
                    className="text-xl font-bold text-[var(--text-primary)] mb-1"
                    style={{ fontFamily: "Outfit, sans-serif" }}
                  >
                    {trainer.name}
                  </h3>
                  <p className="text-sm text-[var(--neon-cyan)] font-medium mb-3">
                    {trainer.specialty}
                  </p>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4 line-clamp-2">
                    {trainer.bio}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {trainer.certifications.slice(0, 2).map((cert) => (
                      <span
                        key={cert}
                        className="px-2 py-1 text-xs rounded-md bg-[var(--bg-glass)] border border-[var(--border-glass)] text-[var(--text-muted)]"
                      >
                        {cert}
                      </span>
                    ))}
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
