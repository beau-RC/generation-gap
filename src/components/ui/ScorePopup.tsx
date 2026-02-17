"use client";

import { motion, AnimatePresence } from "framer-motion";

interface ScorePopupProps {
  points: number;
  show: boolean;
  breakdown?: {
    base: number;
    speed: number;
    streak: number;
  };
}

export default function ScorePopup({ points, show, breakdown }: ScorePopupProps) {
  return (
    <AnimatePresence>
      {show && points > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.5 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -30, scale: 0.8 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="text-center"
        >
          <motion.div
            className="text-5xl font-heading font-bold text-secondary"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            +{points}
          </motion.div>
          {breakdown && (
            <div className="flex gap-3 justify-center mt-2 text-sm text-white/60">
              {breakdown.base > 0 && <span>Base: {breakdown.base}</span>}
              {breakdown.speed > 0 && (
                <span className="text-primary">Speed: +{breakdown.speed}</span>
              )}
              {breakdown.streak > 0 && (
                <span className="text-accent">Streak: +{breakdown.streak}</span>
              )}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
