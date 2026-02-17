"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MiniGameType, MINI_GAME_LABELS, MINI_GAME_EMOJIS } from "@/types/game";

interface RoundIntroProps {
  roundNumber: number;
  gameType: MiniGameType;
  targetGeneration: string;
  onComplete: () => void;
}

export default function RoundIntro({
  roundNumber,
  gameType,
  targetGeneration,
  onComplete,
}: RoundIntroProps) {
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    if (countdown <= 0) {
      onComplete();
      return;
    }
    const timer = setTimeout(() => setCountdown((c) => c - 1), 800);
    return () => clearTimeout(timer);
  }, [countdown, onComplete]);

  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center gap-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <p className="text-white/50 text-sm mb-2">Round {roundNumber}</p>
        <motion.div
          className="text-5xl mb-3"
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 0.5 }}
        >
          {MINI_GAME_EMOJIS[gameType]}
        </motion.div>
        <h2 className="text-3xl font-heading font-bold mb-2">
          {MINI_GAME_LABELS[gameType]}
        </h2>
        <p className="text-white/50 text-sm">
          About <span className="text-primary font-semibold">{targetGeneration}</span> culture
        </p>
      </motion.div>

      <AnimatePresence mode="wait">
        {countdown > 0 && (
          <motion.div
            key={countdown}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.5, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="text-8xl font-heading font-bold text-secondary"
          >
            {countdown}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
