"use client";

import { motion } from "framer-motion";
import { Bot, Dumbbell, Salad, Calculator, Target, Sparkles } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import NeonButton from "@/components/ui/NeonButton";

const aiFeatures = [
  {
    icon: Bot,
    title: "AI Fitness Chatbot",
    description: "24/7 personal fitness assistant that answers questions, gives advice, and keeps you motivated on your journey.",
    color: "#00f0ff",
    link: "/dashboard",
  },
  {
    icon: Dumbbell,
    title: "AI Workout Generator",
    description: "Generate personalized workout plans based on your goals, fitness level, and available equipment.",
    color: "#a855f7",
    link: "/dashboard",
  },
  {
    icon: Salad,
    title: "AI Diet Planner",
    description: "Get custom meal plans tailored to your caloric needs, dietary preferences, and fitness objectives.",
    color: "#22c55e",
    link: "/dashboard",
  },
  {
    icon: Calculator,
    title: "BMI Calculator",
    description: "Instantly calculate your Body Mass Index with visual indicators and personalized health recommendations.",
    color: "#f97316",
    link: "/dashboard",
  },
  {
    icon: Target,
    title: "Goal Tracker",
    description: "Set fitness goals and track your progress with beautiful charts and milestone celebrations.",
    color: "#ec4899",
    link: "/dashboard",
  },
  {
    icon: Sparkles,
    title: "Smart Recommendations",
    description: "AI-powered suggestions for workouts, nutrition, and recovery based on your progress and patterns.",
    color: "#3b82f6",
    link: "/dashboard",
  },
];

export default function AIFeaturesSection() {
  return (
    <section id="ai-features" className="section-padding relative overflow-hidden" style={{ background: "var(--bg-secondary)" }}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--neon-cyan)] to-transparent" />
      <div className="absolute inset-0 bg-dots-pattern opacity-30" />

      {/* Ambient glows */}
      <div className="absolute top-20 right-20 w-[300px] h-[300px] bg-[var(--neon-cyan)] rounded-full opacity-[0.05] blur-[120px]" />
      <div className="absolute bottom-20 left-20 w-[300px] h-[300px] bg-[var(--neon-purple)] rounded-full opacity-[0.05] blur-[120px]" />

      <div className="container-custom relative z-10">
        <SectionHeading
          subtitle="Powered by AI"
          title="Intelligent Fitness Features"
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
