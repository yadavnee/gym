"use client";

import { motion } from "framer-motion";
import { Bot, Dumbbell, Salad, Calculator, Target, Sparkles } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import NeonButton from "@/components/ui/NeonButton";

const aiFeatures = [
  {
    icon: Bot,
    title: "Training Assistant",
    description: "Quick answers on exercise form, progressive overload pacing, and session scheduling from the studio floor.",
    color: "#38bdf8",
    link: "/dashboard",
  },
  {
    icon: Dumbbell,
    title: "Workout Split Builder",
    description: "Generate structured weekly training routines matched to your goals, experience level, and equipment.",
    color: "#f59e0b",
    link: "/dashboard",
  },
  {
    icon: Salad,
    title: "Diet & Macro Planner",
    description: "Build daily meal targets tailored to calorie budgets, protein intake, and bodyweight goals.",
    color: "#10b981",
    link: "/dashboard",
  },
  {
    icon: Calculator,
    title: "BMI Calculator",
    description: "Calculate Body Mass Index with clear category ranges and tracking targets.",
    color: "#f97316",
    link: "/dashboard",
  },
  {
    icon: Target,
    title: "Goal Tracker",
    description: "Track weekly attendance, lift progression, and body measurement checkpoints.",
    color: "#e11d48",
    link: "/dashboard",
  },
  {
    icon: Sparkles,
    title: "Recovery & Recommendations",
    description: "Practical workload adjustments for workouts, hydration, and rest days based on your recent logs.",
    color: "#38bdf8",
    link: "/dashboard",
  },
];

export default function AIFeaturesSection() {
  return (
    <section id="ai-features" className="section-padding relative overflow-hidden" style={{ background: "var(--bg-secondary)" }}>
      <div className="container-custom relative z-10">
        <SectionHeading
          subtitle="Member Tools"
          title="Training & Nutrition Tools"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {aiFeatures.map((feature, index) => (
            <GlassCard
              key={feature.title}
              delay={index * 0.1}
              glowColor={`${feature.color}44`}
              className="group relative"
            >
              {/* Shimmer line */}
              <div
                className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
                style={{ background: `linear-gradient(90deg, transparent, ${feature.color}, transparent)` }}
              />

              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                style={{ background: `${feature.color}15`, border: `1px solid ${feature.color}25` }}
              >
                <feature.icon className="w-6 h-6" style={{ color: feature.color }} />
              </div>

              <h3
                className="text-lg font-bold text-[var(--text-primary)] mb-2"
                style={{ fontFamily: "Outfit, sans-serif" }}
              >
                {feature.title}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {feature.description}
              </p>
            </GlassCard>
          ))}
        </div>

        <div className="text-center">
          <NeonButton size="lg" href="/dashboard">
            <Sparkles className="w-5 h-5" />
            Try AI Features Now
          </NeonButton>
        </div>
      </div>
    </section>
  );
}
