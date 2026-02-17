"use client";

import { motion } from "framer-motion";
import { ScoreResult } from "@/lib/scoring";
import Button from "@/components/ui/Button";
import ScorePopup from "@/components/ui/ScorePopup";

interface RoundResultProps {
  correct: boolean;
  correctAnswer: string;
  funFact: string;
  scoreResult: ScoreResult;
  streakLabel: string | null;
  onContinue: () => void;
}

export default function RoundResult({
  correct,
  correctAnswer,
  funFact,
  scoreResult,
  streakLabel,
  onContinue,
}: RoundResultProps) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center gap-6">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 15 }}
      >
        <div className="text-7xl mb-2">
          {correct ? "🎉" : "😅"}
        </div>
        <h2
          className={`text-4xl font-heading font-bold ${
            correct ? "text-success" : "text-danger"
          }`}
        >
          {correct ? "Correct!" : "Not quite!"}
        </h2>
      </motion.div>

      {!correct && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-white/70"
        >
          The answer was: <span className="font-semibold text-white">{correctAnswer}</span>
        </motion.p>
      )}

      <ScorePopup
        points={scoreResult.totalPoints}
        show={true}
        breakdown={{
          base: scoreResult.basePoints,
          speed: scoreResult.speedBonus,
          streak: scoreResult.streakBonus,
        }}
      />

      {streakLabel && (
        <motion.p
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-xl font-heading font-bold text-secondary"
        >
          {streakLabel}
        </motion.p>
      )}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="glass-card p-4 w-full"
      >
        <p className="text-xs text-white/40 mb-1">Fun Fact</p>
        <p className="text-sm text-white/70">{funFact}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <Button onClick={onContinue}>
          Continue
        </Button>
      </motion.div>
    </div>
  );
}
