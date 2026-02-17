"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

export default function WelcomePage() {
  const router = useRouter();

  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center gap-8">
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          className="text-6xl mb-4"
          animate={{ rotate: [0, -5, 5, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
        >
          🎮
        </motion.div>
        <h1 className="text-5xl font-heading font-bold text-gradient mb-2">
          GenerationGap
        </h1>
        <p className="text-white/60 text-lg">
          The generational trivia showdown
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="glass-card p-6 w-full max-w-sm"
      >
        <div className="space-y-3 text-left text-white/70 text-sm">
          <div className="flex items-start gap-3">
            <span className="text-lg">👥</span>
            <p>Two players, different generations</p>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-lg">🧠</span>
            <p>Answer trivia about each other&apos;s era</p>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-lg">🏆</span>
            <p>6 mini-games, 12 rounds of fun</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <Button
          size="lg"
          onClick={() => router.push("/setup")}
          className="animate-pulse-glow"
        >
          Start Game
        </Button>
      </motion.div>
    </div>
  );
}
