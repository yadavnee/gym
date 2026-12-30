"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Dumbbell, Salad, Calculator, Bot, Target, LayoutDashboard, LogOut } from "lucide-react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import AIChatbot from "@/components/ai/AIChatbot";

const sidebarLinks = [
  { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { name: "AI Workouts", href: "/dashboard?tab=workouts", icon: Dumbbell },
  { name: "AI Diet Plan", href: "/dashboard?tab=diet", icon: Salad },
  { name: "BMI Calculator", href: "/dashboard?tab=bmi", icon: Calculator },
  { name: "AI Chatbot", href: "/dashboard?tab=chat", icon: Bot },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const router = useRouter();

  const handleLogout = async () => {
    document.cookie = "auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    router.push("/");
  };

  return (
    <div className="min-h-screen pt-20 flex" style={{ background: "var(--bg-primary)" }}>
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 border-r border-[var(--border-glass)] p-6 sticky top-20 h-[calc(100vh-80px)]" style={{ background: "var(--bg-secondary)" }}>
        <nav className="space-y-1 flex-1">
          {sidebarLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--neon-cyan)] hover:bg-[var(--bg-glass)] transition-all duration-200 group"
            >
              <link.icon className="w-5 h-5 group-hover:text-[var(--neon-cyan)]" />
              {link.name}
            </Link>
          ))}
        </nav>

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-400/10 transition-all duration-200 cursor-pointer"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-10 overflow-auto">
        {children}
      </main>

      <AIChatbot />
    </div>
  );
}
