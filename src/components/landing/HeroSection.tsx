"use client";

import { motion } from "framer-motion";
import { ArrowRight, Zap, Users, Trophy, Clock } from "lucide-react";
import NeonButton from "@/components/ui/NeonButton";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const stats = [
  { icon: Users, value: 500, suffix: "+", label: "Active Members" },
  { icon: Trophy, value: 50, suffix: "+", label: "Expert Trainers" },
  { icon: Clock, value: 10, suffix: "+", label: "Years Experience" },
  { icon: Zap, value: 1000, suffix: "+", label: "Transformations" },
];

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Layers */}
      <div className="absolute inset-0 bg-[var(--gradient-hero)]" />
      <div className="absolute inset-0 bg-grid-pattern opacity-40" />

      {/* Ambient Circles */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[var(--neon-cyan)] rounded-full opacity-[0.07] blur-[120px]" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-[var(--neon-purple)] rounded-full opacity-[0.07] blur-[120px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--neon-cyan)] rounded-full opacity-[0.03] blur-[200px]" />

      {/* Floating orbs */}
      <motion.div
        className="absolute top-20 right-[15%] w-3 h-3 bg-[var(--neon-cyan)] rounded-full"
        animate={{ y: [0, -30, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-40 left-[10%] w-2 h-2 bg-[var(--neon-purple)] rounded-full"
        animate={{ y: [0, -20, 0], opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
      />
      <motion.div
        className="absolute top-[40%] right-[8%] w-4 h-4 bg-[var(--neon-pink)] rounded-full opacity-40"
        animate={{ y: [0, -25, 0], x: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity, delay: 2 }}
      />

      {/* Content */}
      <div className="container-custom relative z-10 pt-32 pb-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--bg-glass)] border border-[var(--border-glass)] mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-[var(--neon-green)] animate-pulse" />
            <span className="text-sm font-medium text-[var(--text-secondary)]">
              AI-Powered Fitness Platform
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight mb-6"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            <span className="text-[var(--text-primary)]">Transform Your </span>
            <br />
            <span className="gradient-text">Body & Mind</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg sm:text-xl text-[var(--text-secondary)] max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Experience the future of fitness with AI-powered workout plans, personalized 
            nutrition, and world-class trainers — all in one premium platform.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <NeonButton size="lg" href="#plans">
              Start Your Journey
              <ArrowRight className="w-5 h-5" />
            </NeonButton>
            <NeonButton variant="secondary" size="lg" href="#about">
              Explore More
            </NeonButton>
          </motion.div>

          {/* Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="glass-card p-6 sm:p-8 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <stat.icon className="w-5 h-5 text-[var(--neon-cyan)] mx-auto mb-2" />
                <div className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]" style={{ fontFamily: "Outfit, sans-serif" }}>
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-xs text-[var(--text-muted)] mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--bg-primary)] to-transparent" />
    </section>
  );
}
