"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  align = "center",
  className = "",
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className={`mb-16 ${align === "center" ? "text-center" : "text-left"} ${className}`}
    >
      {subtitle && (
        <span className="inline-block mb-3 px-4 py-1.5 rounded-full text-sm font-semibold tracking-wider uppercase bg-[var(--neon-cyan-dim)] text-[var(--neon-cyan)] border border-[var(--neon-cyan)]" style={{ borderColor: 'rgba(0,240,255,0.3)' }}>
          {subtitle}
        </span>
      )}
      <h2
        className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[var(--font-display)]"
        style={{ fontFamily: "Outfit, sans-serif" }}
      >
        <span className="gradient-text">{title}</span>
      </h2>
      <div
        className={`inline-block mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-[#00f0ff] to-[#a855f7]`}
      />
    </motion.div>
  );
}
