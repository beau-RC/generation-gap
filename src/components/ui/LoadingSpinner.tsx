"use client";

import { motion } from "framer-motion";

interface LoadingSpinnerProps {
  message?: string;
  subMessage?: string;
}

const loadingMessages = [
  "Digging through the archives...",
  "Rewinding the tapes...",
  "Consulting the cultural experts...",
  "Mixing generations...",
  "Crafting the perfect challenge...",
];

export default function LoadingSpinner({
  message,
  subMessage,
}: LoadingSpinnerProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-6 py-12">
      <div className="relative w-20 h-20">
        <motion.div
          className="absolute inset-0 rounded-full border-4 border-primary/20"
        />
        <motion.div
          className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
        />
        <motion.div
          className="absolute inset-2 rounded-full border-4 border-transparent border-t-accent"
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
        />
      </div>

      <motion.p
        className="text-lg font-heading text-white/80 text-center"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        {message || loadingMessages[Math.floor(Math.random() * loadingMessages.length)]}
      </motion.p>

      {subMessage && (
        <p className="text-sm text-white/40 text-center">{subMessage}</p>
      )}
    </div>
  );
}
