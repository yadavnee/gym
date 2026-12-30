"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calculator, Activity } from "lucide-react";
import NeonButton from "@/components/ui/NeonButton";
import GlassCard from "@/components/ui/GlassCard";

interface BMIResult {
  bmi: number;
  category: string;
  color: string;
  advice: string;
}

function calculateBMI(weight: number, height: number): BMIResult {
  const heightM = height / 100;
  const bmi = parseFloat((weight / (heightM * heightM)).toFixed(1));

  if (bmi < 18.5) return { bmi, category: "Underweight", color: "#3b82f6", advice: "Focus on nutrient-rich foods and strength training to build healthy mass." };
  if (bmi < 25) return { bmi, category: "Normal", color: "#22c55e", advice: "Great job! Maintain your healthy lifestyle with balanced nutrition and regular exercise." };
  if (bmi < 30) return { bmi, category: "Overweight", color: "#f97316", advice: "Consider increasing cardio activity and monitoring caloric intake for gradual improvement." };
  return { bmi, category: "Obese", color: "#ef4444", advice: "Consult with a fitness professional for a structured program. Small consistent changes make a big impact." };
}

export default function BMICalculator() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [result, setResult] = useState<BMIResult | null>(null);

  const compute = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    if (w > 0 && h > 0) {
      setResult(calculateBMI(w, h));
    }
  };

  const gaugeAngle = result ? Math.min(Math.max((result.bmi - 10) / 35 * 180, 0), 180) : 0;

  return (
    <GlassCard hover={false} className="max-w-lg mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-[var(--neon-orange)]/15 border border-[var(--neon-orange)]/25 flex items-center justify-center">
          <Calculator className="w-5 h-5 text-[var(--neon-orange)]" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-[var(--text-primary)]" style={{ fontFamily: "Outfit, sans-serif" }}>
            BMI Calculator
          </h3>
          <p className="text-sm text-[var(--text-muted)]">Check your Body Mass Index</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">Weight (kg)</label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="70"
            className="w-full px-4 py-3 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-glass)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--neon-cyan)] text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">Height (cm)</label>
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            placeholder="175"
            className="w-full px-4 py-3 rounded-xl bg-[var(--bg-glass)] border border-[var(--border-glass)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--neon-cyan)] text-sm"
          />
        </div>
      </div>

      <NeonButton onClick={compute} className="w-full mb-6" variant="primary">
        Calculate BMI
      </NeonButton>

      {result && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          {/* Gauge */}
          <div className="relative w-48 h-24 mx-auto mb-4">
            <svg viewBox="0 0 200 100" className="w-full">
              <path d="M 10 95 A 85 85 0 0 1 190 95" fill="none" stroke="var(--border-glass)" strokeWidth="12" strokeLinecap="round" />
              <path
                d="M 10 95 A 85 85 0 0 1 190 95"
                fill="none"
                stroke={result.color}
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={`${(gaugeAngle / 180) * 267} 267`}
                style={{ filter: `drop-shadow(0 0 8px ${result.color})` }}
              />
            </svg>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2">
              <span className="text-3xl font-bold" style={{ color: result.color, fontFamily: "Outfit, sans-serif" }}>
                {result.bmi}
              </span>
            </div>
          </div>

          <div
            className="inline-block px-4 py-1.5 rounded-full text-sm font-bold mb-3"
            style={{ background: `${result.color}20`, color: result.color, border: `1px solid ${result.color}40` }}
          >
            {result.category}
          </div>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{result.advice}</p>
        </motion.div>
      )}
    </GlassCard>
  );
}
