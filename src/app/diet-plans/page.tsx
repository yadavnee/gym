"use client";

import { motion } from "framer-motion";
import { Salad, Flame, TrendingUp, TrendingDown, Minus } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import SectionHeading from "@/components/ui/SectionHeading";

const samplePlans = [
  {
    id: 1,
    title: "Lean Muscle Builder",
    goal: "muscle-gain",
    calories: 2800,
    meals: 5,
    color: "#a855f7",
    icon: TrendingUp,
  },
  {
    id: 2,
    title: "Fat Loss Accelerator",
    goal: "weight-loss",
    calories: 1800,
    meals: 4,
    color: "#f97316",
    icon: TrendingDown,
  },
  {
    id: 3,
    title: "Balanced Maintenance",
    goal: "maintenance",
    calories: 2200,
    meals: 4,
    color: "#22c55e",
    icon: Minus,
  },
  {
    id: 4,
    title: "High Protein Power",
    goal: "muscle-gain",
    calories: 3000,
    meals: 6,
    color: "#00f0ff",
    icon: TrendingUp,
  },
];

export default function DietPlansPage() {
  return (
    <div className="pt-20 section-padding">
      <div className="container-custom">
        <SectionHeading subtitle="Nutrition" title="Diet Plans" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {samplePlans.map((plan, i) => (
            <GlassCard key={plan.id} delay={i * 0.1} glowColor={`${plan.color}44`}>
              <div className="flex items-start justify-between mb-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: `${plan.color}15`, border: `1px solid ${plan.color}25` }}
                >
                  <plan.icon className="w-6 h-6" style={{ color: plan.color }} />
                </div>
                <span
                  className="px-3 py-1 rounded-full text-xs font-semibold"
                  style={{ background: `${plan.color}20`, color: plan.color }}
                >
                  {plan.goal.replace("-", " ")}
                </span>
              </div>
              <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2" style={{ fontFamily: "Outfit, sans-serif" }}>
                {plan.title}
              </h3>
              <div className="flex items-center gap-4 text-sm text-[var(--text-secondary)]">
                <span className="flex items-center gap-1">
                  <Flame className="w-4 h-4 text-[var(--neon-orange)]" /> {plan.calories} kcal
                </span>
                <span className="flex items-center gap-1">
                  <Salad className="w-4 h-4 text-[var(--neon-green)]" /> {plan.meals} meals
                </span>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}
