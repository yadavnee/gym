"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Users, Dumbbell, Salad, Mail, Shield, Plus } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import NeonButton from "@/components/ui/NeonButton";

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("overview");

  const adminStats = [
    { icon: Users, label: "Total Users", value: "1,247", color: "#00f0ff" },
    { icon: Dumbbell, label: "Workouts", value: "85", color: "#a855f7" },
    { icon: Salad, label: "Diet Plans", value: "42", color: "#22c55e" },
    { icon: Mail, label: "Messages", value: "18", color: "#f97316" },
  ];

  return (
    <div className="min-h-screen pt-24 px-4 lg:px-10" style={{ background: "var(--bg-primary)" }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 mb-8"
        >
          <Shield className="w-8 h-8 text-[var(--neon-purple)]" />
          <div>
            <h1 className="text-3xl font-bold text-[var(--text-primary)]" style={{ fontFamily: "Outfit, sans-serif" }}>
              Admin Panel
            </h1>
            <p className="text-sm text-[var(--text-muted)]">Manage your fitness platform</p>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {adminStats.map((stat, i) => (
            <GlassCard key={stat.label} delay={i * 0.1}>
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: `${stat.color}15`, border: `1px solid ${stat.color}25` }}
                >
                  <stat.icon className="w-6 h-6" style={{ color: stat.color }} />
                </div>
                <div>
                  <p className="text-sm text-[var(--text-muted)]">{stat.label}</p>
                  <p className="text-2xl font-bold" style={{ color: stat.color, fontFamily: "Outfit, sans-serif" }}>
                    {stat.value}
                  </p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {["overview", "users", "workouts", "diet-plans", "messages"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                activeTab === tab
                  ? "bg-[var(--neon-cyan)] text-[#0a0a0f]"
                  : "bg-[var(--bg-glass)] text-[var(--text-secondary)] hover:text-[var(--neon-cyan)] border border-[var(--border-glass)]"
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1).replace("-", " ")}
            </button>
          ))}
        </div>

        {/* Content placeholder */}
        <GlassCard hover={false}>
          <div className="text-center py-12">
            <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">
              {activeTab.charAt(0).toUpperCase() + activeTab.slice(1).replace("-", " ")} Management
            </h3>
            <p className="text-sm text-[var(--text-muted)] mb-6">
              Manage {activeTab} from this panel. Content loads from your MongoDB database.
            </p>
            <NeonButton size="sm">
              <Plus className="w-4 h-4" /> Add New
            </NeonButton>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
