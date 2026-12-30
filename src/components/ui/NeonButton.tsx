"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface NeonButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
  href?: string;
  type?: "button" | "submit";
}

export default function NeonButton({
  children,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  href,
  type = "button",
}: NeonButtonProps) {
  const sizes = {
    sm: "px-5 py-2.5 text-sm",
    md: "px-7 py-3.5 text-base",
    lg: "px-9 py-4 text-lg",
  };

  const variants = {
    primary: `
      bg-gradient-to-r from-[#00f0ff] to-[#a855f7]
      text-[#0a0a0f] font-bold
      shadow-[0_0_20px_rgba(0,240,255,0.4)]
      hover:shadow-[0_0_40px_rgba(0,240,255,0.6),0_0_80px_rgba(168,85,247,0.3)]
    `,
    secondary: `
      bg-[var(--bg-glass)] backdrop-blur-xl
      border border-[var(--border-glass)]
      text-[var(--text-primary)] font-semibold
      hover:border-[var(--neon-cyan)] hover:shadow-[0_0_20px_rgba(0,240,255,0.3)]
    `,
    outline: `
      bg-transparent
      border-2 border-[var(--neon-cyan)]
      text-[var(--neon-cyan)] font-semibold
      hover:bg-[var(--neon-cyan)] hover:text-[#0a0a0f]
      hover:shadow-[0_0_30px_rgba(0,240,255,0.5)]
    `,
  };

  const baseClasses = `
    inline-flex items-center justify-center gap-2
    rounded-full cursor-pointer
    transition-all duration-300 ease-out
    ${sizes[size]} ${variants[variant]} ${className}
  `;

  const MotionComponent = href ? motion.a : motion.button;

  return (
    <MotionComponent
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      className={baseClasses}
      onClick={onClick}
      href={href || undefined}
      type={href ? undefined : type}
    >
      {children}
    </MotionComponent>
  );
}
