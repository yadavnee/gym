"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Dumbbell, Loader2, Clock, Flame, RotateCcw } from "lucide-react";
import NeonButton from "@/components/ui/NeonButton";
import GlassCard from "@/components/ui/GlassCard";

interface Exercise {
  name: string;
  sets: number;
  reps: string;
  rest: string;
  notes?: string;
}

interface DaySchedule {
  day: string;
  exercises: Exercise[];
}

interface WorkoutPlan {
  title: string;
  description: string;
  schedule: DaySchedule[];
  tips: string[];
}

export default function WorkoutGenerator() {
  const [form, setForm] = useState({
    goal: "Muscle Building",
    fitnessLevel: "intermediate",
    duration: "45",
    equipment: "Full gym",
    daysPerWeek: "5",
  });
  const [plan, setPlan] = useState<WorkoutPlan | null>(null);
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/ai/workout-generator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      setPlan(data.plan);
    } catch {
      alert("Failed to generate workout plan");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {!plan ? (
        <GlassCard hover={false} className="max-w-2xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-[var(--neon-purple)]/15 border border-[var(--neon-purple)]/25 flex items-center justify-center">
              <Dumbbell className="w-5 h-5 text-[var(--neon-purple)]" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[var(--text-primary)]" style={{ fontFamily: "Outfit, sans-serif" }}>
                AI Workout Generator
              </h3>
              <p className="text-sm text-[var(--text-muted)]">Generate a personalized plan</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">Goal</label>
              <select
                value={form.goal}
                onChange={(e) => setForm((p) => ({ ...p, goal: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-glass)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--neon-cyan)] text-sm"
              >
                <option value="Muscle Building">Muscle Building</option>
                <option value="Fat Loss">Fat Loss</option>
                <option value="Strength">Strength</option>
                <option value="Endurance">Endurance</option>
                <option value="General Fitness">General Fitness</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">Level</label>
                <select
                  value={form.fitnessLevel}
                  onChange={(e) => setForm((p) => ({ ...p, fitnessLevel: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-glass)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--neon-cyan)] text-sm"
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">Days/Week</label>
                <select
                  value={form.daysPerWeek}
                  onChange={(e) => setForm((p) => ({ ...p, daysPerWeek: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-glass)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--neon-cyan)] text-sm"
                >
                  {[3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>{n} days</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">Duration (min)</label>
              <input
                type="number"
                value={form.duration}
                onChange={(e) => setForm((p) => ({ ...p, duration: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-glass)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--neon-cyan)] text-sm"
              />
            </div>

            <NeonButton onClick={generate} className="w-full" variant="primary">
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Generate Workout Plan"}
            </NeonButton>
          </div>
        </GlassCard>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto space-y-6"
        >
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="text-2xl font-bold text-[var(--text-primary)]" style={{ fontFamily: "Outfit, sans-serif" }}>
                {plan.title}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] mt-1">{plan.description}</p>
            </div>
            <NeonButton variant="secondary" size="sm" onClick={() => setPlan(null)}>
              <RotateCcw className="w-4 h-4" /> New Plan
            </NeonButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {plan.schedule.map((day, i) => (
              <GlassCard key={i} delay={i * 0.1} hover={false}>
                <h4 className="text-lg font-bold text-[var(--neon-cyan)] mb-4" style={{ fontFamily: "Outfit, sans-serif" }}>
                  {day.day}
                </h4>
                <div className="space-y-3">
                  {day.exercises.map((ex, j) => (
                    <div key={j} className="flex items-start justify-between p-3 rounded-lg bg-[var(--bg-glass)]">
                      <div>
                        <p className="text-sm font-semibold text-[var(--text-primary)]">{ex.name}</p>
                        {ex.notes && <p className="text-xs text-[var(--text-muted)] mt-0.5">{ex.notes}</p>}
                      </div>
                      <div className="text-right text-xs text-[var(--text-secondary)]">
                        <p>{ex.sets} × {ex.reps}</p>
                        <p className="flex items-center gap-1 mt-0.5"><Clock className="w-3 h-3" />{ex.rest}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            ))}
          </div>

          {plan.tips && plan.tips.length > 0 && (
            <GlassCard hover={false}>
              <h4 className="text-lg font-bold text-[var(--text-primary)] mb-3 flex items-center gap-2">
                <Flame className="w-5 h-5 text-[var(--neon-orange)]" /> Pro Tips
              </h4>
              <ul className="space-y-2">
                {plan.tips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                    <span className="text-[var(--neon-cyan)]">•</span> {tip}
                  </li>
                ))}
              </ul>
            </GlassCard>
          )}
        </motion.div>
      )}
    </div>
  );
}
