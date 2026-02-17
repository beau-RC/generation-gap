"use client";

import { motion } from "framer-motion";

interface TimerProps {
  timeLeft: number;
  totalTime: number;
}

export default function Timer({ timeLeft, totalTime }: TimerProps) {
  const progress = timeLeft / totalTime;
  const isLow = timeLeft <= 5;

  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{
            backgroundColor: isLow ? "#ef4444" : "#8b5cf6",
          }}
          animate={{
            width: `${progress * 100}%`,
            ...(isLow ? { opacity: [1, 0.5, 1] } : {}),
          }}
          transition={{
            width: { duration: 0.5 },
            ...(isLow ? { opacity: { repeat: Infinity, duration: 0.5 } } : {}),
          }}
        />
      </div>
      <motion.span
        className={`text-lg font-bold font-heading min-w-[2.5rem] text-right ${
          isLow ? "text-danger" : "text-white"
        }`}
        animate={isLow ? { scale: [1, 1.15, 1] } : {}}
        transition={isLow ? { repeat: Infinity, duration: 0.5 } : {}}
      >
        {timeLeft}s
      </motion.span>
    </div>
  );
}
