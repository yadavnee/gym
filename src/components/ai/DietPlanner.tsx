"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Salad, Loader2, RotateCcw, Droplets } from "lucide-react";
import NeonButton from "@/components/ui/NeonButton";
import GlassCard from "@/components/ui/GlassCard";

interface Food {
  name: string;
  portion: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

interface Meal {
  name: string;
  time: string;
  calories: number;
  foods: Food[];
}

interface DietPlanResult {
  title: string;
  totalCalories: number;
  macros: { protein: number; carbs: number; fat: number };
  meals: Meal[];
  tips: string[];
  hydration?: string;
}

export default function DietPlanner() {
  const [form, setForm] = useState({
    goal: "Muscle Gain",
    weight: "70",
    height: "175",
    age: "25",
    dietaryPreferences: "No restrictions",
    mealsPerDay: "4",
  });
  const [plan, setPlan] = useState<DietPlanResult | null>(null);
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/ai/diet-planner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      setPlan(data.plan);
    } catch {
      alert("Failed to generate diet plan");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {!plan ? (
        <GlassCard hover={false} className="max-w-2xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-[var(--neon-green)]/15 border border-[var(--neon-green)]/25 flex items-center justify-center">
              <Salad className="w-5 h-5 text-[var(--neon-green)]" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[var(--text-primary)]" style={{ fontFamily: "Outfit, sans-serif" }}>
                AI Diet Planner
              </h3>
              <p className="text-sm text-[var(--text-muted)]">Generate a personalized meal plan</p>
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
                <option value="Weight Loss">Weight Loss</option>
                <option value="Muscle Gain">Muscle Gain</option>
                <option value="Maintenance">Maintenance</option>
                <option value="Lean Bulk">Lean Bulk</option>
              </select>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">Weight (kg)</label>
                <input
                  type="number"
                  value={form.weight}
                  onChange={(e) => setForm((p) => ({ ...p, weight: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-glass)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--neon-cyan)] text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">Height (cm)</label>
                <input
                  type="number"
                  value={form.height}
                  onChange={(e) => setForm((p) => ({ ...p, height: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-glass)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--neon-cyan)] text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">Age</label>
                <input
                  type="number"
                  value={form.age}
                  onChange={(e) => setForm((p) => ({ ...p, age: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-glass)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--neon-cyan)] text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">Dietary Preferences</label>
              <select
                value={form.dietaryPreferences}
                onChange={(e) => setForm((p) => ({ ...p, dietaryPreferences: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-glass)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--neon-cyan)] text-sm"
              >
                <option value="No restrictions">No restrictions</option>
                <option value="Vegetarian">Vegetarian</option>
                <option value="Vegan">Vegan</option>
                <option value="Keto">Keto</option>
                <option value="High Protein">High Protein</option>
              </select>
            </div>

            <NeonButton onClick={generate} className="w-full" variant="primary">
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Generate Diet Plan"}
            </NeonButton>
          </div>
        </GlassCard>
      ) : (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="text-2xl font-bold text-[var(--text-primary)]" style={{ fontFamily: "Outfit, sans-serif" }}>
                {plan.title}
              </h3>
              <div className="flex gap-4 mt-2">
                <span className="text-sm text-[var(--neon-cyan)]">🔥 {plan.totalCalories} kcal</span>
                {plan.macros && (
                  <>
                    <span className="text-sm text-[var(--neon-green)]">P: {plan.macros.protein}g</span>
                    <span className="text-sm text-[var(--neon-orange)]">C: {plan.macros.carbs}g</span>
                    <span className="text-sm text-[var(--neon-pink)]">F: {plan.macros.fat}g</span>
                  </>
                )}
              </div>
            </div>
            <NeonButton variant="secondary" size="sm" onClick={() => setPlan(null)}>
              <RotateCcw className="w-4 h-4" /> New Plan
            </NeonButton>
          </div>

          <div className="space-y-4">
            {plan.meals.map((meal, i) => (
              <GlassCard key={i} delay={i * 0.1} hover={false}>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-lg font-bold text-[var(--neon-green)]">{meal.name}</h4>
                  <span className="text-sm text-[var(--text-muted)]">{meal.time} · {meal.calories} kcal</span>
                </div>
                <div className="space-y-2">
                  {meal.foods.map((food, j) => (
                    <div key={j} className="flex items-center justify-between p-3 rounded-lg bg-[var(--bg-glass)]">
                      <div>
                        <p className="text-sm font-medium text-[var(--text-primary)]">{food.name}</p>
                        <p className="text-xs text-[var(--text-muted)]">{food.portion}</p>
                      </div>
                      <div className="flex gap-3 text-xs text-[var(--text-secondary)]">
                        <span>{food.calories}cal</span>
                        <span className="text-[var(--neon-green)]">P:{food.protein}g</span>
                        <span className="text-[var(--neon-orange)]">C:{food.carbs}g</span>
                        <span className="text-[var(--neon-pink)]">F:{food.fat}g</span>
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            ))}
          </div>

          {plan.hydration && (
            <GlassCard hover={false}>
              <div className="flex items-center gap-2 text-[var(--neon-cyan)]">
                <Droplets className="w-5 h-5" />
                <p className="text-sm font-medium">{plan.hydration}</p>
              </div>
            </GlassCard>
          )}
        </motion.div>
      )}
    </div>
  );
}
