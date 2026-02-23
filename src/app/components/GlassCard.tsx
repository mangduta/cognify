import { motion } from "motion/react";
import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassCard({ children, className = "", hover = true }: GlassCardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
      className={`backdrop-blur-xl bg-white/70 dark:bg-slate-900/60 border border-indigo-500/20 dark:border-indigo-500/30 rounded-3xl p-6 shadow-xl dark:shadow-indigo-900/20 ${className}`}
    >
      {children}
    </motion.div>
  );
}