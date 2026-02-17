"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { NameThatReferenceContent } from "@/types/game";
import Timer from "@/components/ui/Timer";

interface NameThatReferenceProps {
  content: NameThatReferenceContent;
  timeLimit: number;
  timeLeft: number;
  onAnswer: (answer: string, correct: boolean) => void;
}

const categoryIcons: Record<string, string> = {
  song: "🎵",
  show: "📺",
  movie: "🎬",
  game: "🎮",
};

export default function NameThatReference({
  content,
  timeLimit,
  timeLeft,
  onAnswer,
}: NameThatReferenceProps) {
  const [selected, setSelected] = useState<string | null>(null);

  const options = useMemo(() => {
    const all = [content.correctAnswer, ...content.wrongOptions];
    const seed = content.description.length;
    return all.sort((a, b) => {
      const ha = (a.charCodeAt(0) * 31 + seed) % 100;
      const hb = (b.charCodeAt(0) * 31 + seed) % 100;
      return ha - hb;
    });
  }, [content]);

  const handleSelect = (option: string) => {
    if (selected) return;
    setSelected(option);
    const correct = option === content.correctAnswer;
    setTimeout(() => onAnswer(option, correct), 600);
  };

  return (
    <div className="flex-1 flex flex-col gap-5">
      <Timer timeLeft={timeLeft} totalTime={timeLimit} />

      <div className="text-center">
        <p className="text-white/40 text-xs mb-2">
          {categoryIcons[content.category]} {content.category.charAt(0).toUpperCase() + content.category.slice(1)} &middot; {content.year}
        </p>
        <div className="glass-card-strong p-5">
          <p className="text-lg text-white/90 italic">&ldquo;{content.description}&rdquo;</p>
        </div>
        <p className="text-white/60 mt-3 text-sm">Name that reference!</p>
      </div>

      <div className="space-y-3">
        {options.map((option, i) => {
          const isSelected = selected === option;
          const isCorrect = option === content.correctAnswer;
          const showResult = selected !== null;

          let borderColor = "border-white/15";
          let bg = "bg-white/5";
          if (showResult && isCorrect) {
            borderColor = "border-success";
            bg = "bg-success/20";
          } else if (showResult && isSelected && !isCorrect) {
            borderColor = "border-danger";
            bg = "bg-danger/20";
          }

          return (
            <motion.button
              key={i}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => handleSelect(option)}
              disabled={selected !== null}
              className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer
                ${bg} ${borderColor}
                ${!selected ? "hover:bg-white/10 hover:border-white/30" : ""}
                ${selected ? "cursor-default" : ""}
              `}
            >
              <span className="text-white/80">{option}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
