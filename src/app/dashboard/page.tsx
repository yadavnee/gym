"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Dumbbell, Salad, Activity, Target, TrendingUp, Flame } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import SectionHeading from "@/components/ui/SectionHeading";
import WorkoutGenerator from "@/components/ai/WorkoutGenerator";
import DietPlanner from "@/components/ai/DietPlanner";
import BMICalculator from "@/components/ai/BMICalculator";

const statsCards = [
  { icon: Flame, label: "Calories Burned", value: "12,450", change: "+8%", color: "#f97316" },
  { icon: Dumbbell, label: "Workouts Done", value: "24", change: "+3", color: "#a855f7" },
  { icon: TrendingUp, label: "Progress", value: "78%", change: "+12%", color: "#22c55e" },
  { icon: Target, label: "Goals Active", value: "3", change: "On track", color: "#00f0ff" },
];

function DashboardContent() {
  const searchParams = useSearchParams();
  const tab = searchParams.get("tab");

  if (tab === "workouts") {
    return (
      <div>
        <SectionHeading title="AI Workout Generator" subtitle="Powered by AI" align="left" />
        <WorkoutGenerator />
      </div>
    );
  }

  if (tab === "diet") {
    return (
      <div>
        <SectionHeading title="AI Diet Planner" subtitle="Powered by AI" align="left" />
        <DietPlanner />
      </div>
    );
  }

  if (tab === "bmi") {
    return (
      <div>
        <SectionHeading title="BMI Calculator" subtitle="Health Check" align="left" />
        <BMICalculator />
      </div>
    );
  }

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1
          className="text-3xl font-bold text-[var(--text-primary)] mb-2"
          style={{ fontFamily: "Outfit, sans-serif" }}
        >
          Welcome Back! 💪
        </h1>
        <p className="text-[var(--text-secondary)] mb-8">
          Here&apos;s your fitness dashboard overview
        </p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {statsCards.map((stat, index) => (
          <GlassCard key={stat.label} delay={index * 0.1} hover={true}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-[var(--text-muted)] mb-1">{stat.label}</p>
                <p
                  className="text-2xl font-bold text-[var(--text-primary)]"
                  style={{ fontFamily: "Outfit, sans-serif" }}
                >
                  {stat.value}
                </p>
                <p className="text-xs mt-1" style={{ color: stat.color }}>
                  {stat.change}
                </p>
              </div>
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: `${stat.color}15`, border: `1px solid ${stat.color}25` }}
              >
                <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Quick Actions */}
      <h2 className="text-xl font-bold text-[var(--text-primary)] mb-4" style={{ fontFamily: "Outfit, sans-serif" }}>
        Quick Actions
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { name: "Generate Workout", desc: "AI-powered workout plan", icon: Dumbbell, color: "#a855f7", tab: "workouts" },
          { name: "Plan Diet", desc: "Smart meal planning", icon: Salad, color: "#22c55e", tab: "diet" },
          { name: "Check BMI", desc: "Calculate your BMI", icon: Activity, color: "#f97316", tab: "bmi" },
        ].map((action, i) => (
          <a key={i} href={`/dashboard?tab=${action.tab}`}>
            <GlassCard className="cursor-pointer group" delay={i * 0.1}>
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${action.color}15`, border: `1px solid ${action.color}25` }}
                >
                  <action.icon className="w-6 h-6" style={{ color: action.color }} />
                </div>
                <div>
                  <p className="font-semibold text-[var(--text-primary)]">{action.name}</p>
                  <p className="text-xs text-[var(--text-muted)]">{action.desc}</p>
                </div>
              </div>
            </GlassCard>
          </a>
        ))}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="w-8 h-8 rounded-full border-2 border-[var(--neon-cyan)] border-t-transparent animate-spin" />
      </div>
    }>
      <DashboardContent />
    </Suspense>
  );
}
