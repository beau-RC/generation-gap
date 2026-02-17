"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TrendOrCapContent } from "@/types/game";
import Timer from "@/components/ui/Timer";

interface TrendOrCapProps {
  content: TrendOrCapContent;
  timeLimit: number;
  timeLeft: number;
  onAnswer: (answer: string, correct: boolean) => void;
}

export default function TrendOrCap({
  content,
  timeLimit,
  timeLeft,
  onAnswer,
}: TrendOrCapProps) {
  const [answered, setAnswered] = useState(false);

  const handleChoice = (choice: "trend" | "cap") => {
    if (answered) return;
    setAnswered(true);
    const correct =
      (choice === "trend" && content.isReal) ||
      (choice === "cap" && !content.isReal);
    setTimeout(() => onAnswer(choice, correct), 600);
  };

  return (
    <div className="flex-1 flex flex-col gap-5">
      <Timer timeLeft={timeLeft} totalTime={timeLimit} />

      <div className="text-center">
        <p className="text-white/40 text-xs mb-3">Was this a real trend?</p>
        <div className="glass-card-strong p-6">
          <p className="text-xl text-white/90 leading-relaxed">
            {content.statement}
          </p>
        </div>
      </div>

      <div className="flex gap-4 mt-4">
        <motion.button
          whileHover={answered ? {} : { scale: 1.03 }}
          whileTap={answered ? {} : { scale: 0.97 }}
          onClick={() => handleChoice("trend")}
          disabled={answered}
          className={`flex-1 p-5 rounded-xl border text-center transition-all cursor-pointer
            ${
              answered
                ? content.isReal
                  ? "border-success bg-success/20"
                  : "border-danger/50 bg-danger/10"
                : "border-white/15 bg-white/5 hover:bg-white/10 hover:border-success/50"
            }
          `}
        >
          <span className="text-3xl block mb-2">✅</span>
          <span className="font-heading font-bold text-lg">Trend</span>
          <span className="block text-xs text-white/50 mt-1">Totally real</span>
        </motion.button>

        <motion.button
          whileHover={answered ? {} : { scale: 1.03 }}
          whileTap={answered ? {} : { scale: 0.97 }}
          onClick={() => handleChoice("cap")}
          disabled={answered}
          className={`flex-1 p-5 rounded-xl border text-center transition-all cursor-pointer
            ${
              answered
                ? !content.isReal
                  ? "border-success bg-success/20"
                  : "border-danger/50 bg-danger/10"
                : "border-white/15 bg-white/5 hover:bg-white/10 hover:border-danger/50"
            }
          `}
        >
          <span className="text-3xl block mb-2">🧢</span>
          <span className="font-heading font-bold text-lg">Cap</span>
          <span className="block text-xs text-white/50 mt-1">Made up!</span>
        </motion.button>
      </div>

      <AnimatePresence>
        {answered && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-4 text-center"
          >
            <p className="text-sm text-white/70">{content.explanation}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
