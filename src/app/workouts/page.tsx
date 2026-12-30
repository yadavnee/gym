"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Dumbbell, Filter, Clock, Flame, Zap } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import SectionHeading from "@/components/ui/SectionHeading";

const sampleWorkouts = [
  {
    id: 1,
    title: "Full Body Strength",
    category: "strength",
    difficulty: "intermediate",
    duration: 45,
    exercises: 8,
    color: "#00f0ff",
  },
  {
    id: 2,
    title: "HIIT Fat Burner",
    category: "hiit",
    difficulty: "advanced",
    duration: 30,
    exercises: 10,
    color: "#f97316",
  },
  {
    id: 3,
    title: "Yoga Flow",
    category: "flexibility",
    difficulty: "beginner",
    duration: 40,
    exercises: 12,
    color: "#a855f7",
  },
  {
    id: 4,
    title: "Cardio Blast",
    category: "cardio",
    difficulty: "intermediate",
    duration: 35,
    exercises: 6,
    color: "#ec4899",
  },
  {
    id: 5,
    title: "Upper Body Push",
    category: "strength",
    difficulty: "advanced",
    duration: 50,
    exercises: 9,
    color: "#22c55e",
  },
  {
    id: 6,
    title: "Core & Abs",
    category: "strength",
    difficulty: "beginner",
    duration: 25,
    exercises: 7,
    color: "#3b82f6",
  },
];

const difficultyColors: Record<string, string> = {
  beginner: "#22c55e",
  intermediate: "#f97316",
  advanced: "#ef4444",
};

export default function WorkoutsPage() {
  const [filter, setFilter] = useState("all");
  const filtered = filter === "all" ? sampleWorkouts : sampleWorkouts.filter((w) => w.category === filter);

  return (
    <div className="pt-20 section-padding">
      <div className="container-custom">
        <SectionHeading subtitle="Workout Library" title="Explore Workouts" />

        {/* Filters */}
        <div className="flex gap-2 justify-center mb-10 flex-wrap">
          {["all", "strength", "hiit", "cardio", "flexibility"].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                filter === cat
                  ? "bg-[var(--neon-cyan)] text-[#0a0a0f]"
                  : "bg-[var(--bg-glass)] border border-[var(--border-glass)] text-[var(--text-secondary)] hover:text-[var(--neon-cyan)]"
              }`}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        {/* Workout Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((workout, i) => (
            <GlassCard key={workout.id} delay={i * 0.1} glowColor={`${workout.color}44`}>
              <div className="flex items-center justify-between mb-4">
                <span
                  className="px-3 py-1 rounded-full text-xs font-semibold"
                  style={{ background: `${workout.color}20`, color: workout.color }}
                >
                  {workout.category}
                </span>
                <span
                  className="px-2 py-0.5 rounded text-xs font-medium"
                  style={{ color: difficultyColors[workout.difficulty] }}
                >
                  {workout.difficulty}
                </span>
              </div>
              <h3 className="text-lg font-bold text-[var(--text-primary)] mb-3" style={{ fontFamily: "Outfit, sans-serif" }}>
                {workout.title}
              </h3>
              <div className="flex items-center gap-4 text-sm text-[var(--text-secondary)]">
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" /> {workout.duration} min
                </span>
                <span className="flex items-center gap-1">
                  <Dumbbell className="w-4 h-4" /> {workout.exercises} exercises
                </span>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}
