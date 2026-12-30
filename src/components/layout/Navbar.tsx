"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Dumbbell } from "lucide-react";
import NeonButton from "@/components/ui/NeonButton";
import ThemeToggle from "./ThemeToggle";
import Link from "next/link";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Trainers", href: "#trainers" },
  { name: "Plans", href: "#plans" },
  { name: "AI Features", href: "#ai-features" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";
  }, [isMobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[var(--bg-primary)]/90 backdrop-blur-xl border-b border-[var(--border-glass)] shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
            : "bg-transparent"
        }`}
      >
        <nav className="container-custom flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative">
              <Dumbbell className="w-8 h-8 text-[var(--neon-cyan)] transition-transform duration-300 group-hover:rotate-12" />
              <div className="absolute inset-0 w-8 h-8 bg-[var(--neon-cyan)] rounded-full opacity-20 blur-lg group-hover:opacity-40 transition-opacity" />
            </div>
            <span
              className="text-xl font-bold tracking-tight"
              style={{ fontFamily: "Outfit, sans-serif" }}
            >
              <span className="text-[var(--neon-cyan)]">NEERAJ</span>
              <span className="text-[var(--text-primary)]"> FITNESS</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--neon-cyan)] transition-colors duration-200 relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[var(--neon-cyan)] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <ThemeToggle />
            <Link href="/login" className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--neon-cyan)] transition-colors">
              Sign In
            </Link>
            <NeonButton size="sm" href="#plans">
              Join Now
            </NeonButton>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-3 lg:hidden">
            <ThemeToggle />
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="p-2 text-[var(--text-primary)]"
            >
              {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 z-40 glass flex flex-col items-center justify-center gap-8 lg:hidden"
            style={{ background: "var(--bg-primary)", backdropFilter: "blur(30px)" }}
          >
            {navLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setIsMobileOpen(false)}
                className="text-2xl font-semibold text-[var(--text-primary)] hover:text-[var(--neon-cyan)] transition-colors"
                style={{ fontFamily: "Outfit, sans-serif" }}
              >
                {link.name}
              </motion.a>
            ))}
            <div className="flex flex-col gap-4 mt-4">
              <Link href="/login" onClick={() => setIsMobileOpen(false)} className="text-center text-lg text-[var(--text-secondary)]">
                Sign In
              </Link>
              <NeonButton size="md" href="#plans" onClick={() => setIsMobileOpen(false)}>
                Join Now
              </NeonButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
