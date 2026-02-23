import { motion } from "motion/react";

interface AIWaveformProps {
  className?: string;
  color?: string;
}

export function AIWaveform({ className = "", color = "#818cf8" }: AIWaveformProps) {
  return (
    <div className={`flex items-center justify-center gap-1 ${className}`}>
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="w-1 bg-current rounded-full"
          style={{ color }}
          animate={{
            height: ["20px", "40px", "20px"],
          }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            delay: i * 0.1,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
