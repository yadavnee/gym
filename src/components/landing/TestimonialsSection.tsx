"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { testimonials } from "@/data/testimonials";

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);

  const next = () => setActive((p) => (p + 1) % testimonials.length);
  const prev = () => setActive((p) => (p - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] bg-[var(--neon-cyan)] rounded-full opacity-[0.03] blur-[120px]" />

      <div className="container-custom">
        <SectionHeading
          subtitle="Testimonials"
          title="What Members Say"
        />

        <div className="max-w-3xl mx-auto">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="glass-card p-8 sm:p-10 text-center"
              >
                {/* Quote Icon */}
                <Quote className="w-10 h-10 text-[var(--neon-cyan)] opacity-30 mx-auto mb-6" />

                {/* Stars */}
                <div className="flex justify-center gap-1 mb-6">
                  {Array.from({ length: testimonials[active].rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[var(--neon-orange)] text-[var(--neon-orange)]" />
                  ))}
                </div>

                {/* Text */}
                <p className="text-lg sm:text-xl text-[var(--text-primary)] leading-relaxed mb-8 italic">
                  &ldquo;{testimonials[active].text}&rdquo;
                </p>

                {/* Result Badge */}
                <div className="inline-block px-4 py-1.5 rounded-full bg-[var(--neon-green)]/10 border border-[var(--neon-green)]/20 text-[var(--neon-green)] text-sm font-medium mb-6">
                  ✨ {testimonials[active].result}
                </div>

                {/* Avatar + Info */}
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[var(--neon-cyan)] to-[var(--neon-purple)] flex items-center justify-center text-white font-bold text-lg mb-3">
                    {testimonials[active].avatar}
                  </div>
                  <h4 className="font-bold text-[var(--text-primary)]">{testimonials[active].name}</h4>
                  <p className="text-sm text-[var(--text-muted)]">{testimonials[active].role}</p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex justify-center items-center gap-4 mt-8">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full bg-[var(--bg-glass)] border border-[var(--border-glass)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--neon-cyan)] hover:border-[rgba(0,240,255,0.3)] transition-all duration-300"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      i === active
                        ? "w-8 bg-[var(--neon-cyan)]"
                        : "bg-[var(--text-muted)] opacity-40"
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className="w-10 h-10 rounded-full bg-[var(--bg-glass)] border border-[var(--border-glass)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--neon-cyan)] hover:border-[rgba(0,240,255,0.3)] transition-all duration-300"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
