"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { EraSorterContent } from "@/types/game";
import Timer from "@/components/ui/Timer";
import Button from "@/components/ui/Button";

interface EraSorterProps {
  content: EraSorterContent;
  timeLimit: number;
  timeLeft: number;
  onAnswer: (answer: string, correct: boolean) => void;
}

export default function EraSorter({
  content,
  timeLimit,
  timeLeft,
  onAnswer,
}: EraSorterProps) {
  const decades = useMemo(() => {
    const unique = [...new Set(content.items.map((item) => item.correctDecade))];
    return unique.sort();
  }, [content]);

  const [assignments, setAssignments] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const allAssigned = content.items.every((item) => assignments[item.name]);

  const handleAssign = (itemName: string, decade: string) => {
    if (submitted) return;
    setAssignments((prev) => ({ ...prev, [itemName]: decade }));
  };

  const handleSubmit = () => {
    if (submitted || !allAssigned) return;
    setSubmitted(true);

    const correctCount = content.items.filter(
      (item) => assignments[item.name] === item.correctDecade
    ).length;
    const allCorrect = correctCount === content.items.length;

    setTimeout(() => {
      onAnswer(JSON.stringify(assignments), allCorrect);
    }, 1000);
  };

  return (
    <div className="flex-1 flex flex-col gap-4">
      <Timer timeLeft={timeLeft} totalTime={timeLimit} />

      <div className="text-center">
        <p className="text-white/40 text-xs mb-1">Sort each item into its decade</p>
      </div>

      <div className="space-y-3">
        {content.items.map((item, i) => {
          const assigned = assignments[item.name];
          const isCorrect = submitted && assigned === item.correctDecade;
          const isWrong = submitted && assigned && assigned !== item.correctDecade;

          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`glass-card p-3 ${
                isCorrect ? "border-success !border" : isWrong ? "border-danger !border" : ""
              }`}
            >
              <p className="text-sm font-semibold text-white/90 mb-2">{item.name}</p>
              <div className="flex gap-2 flex-wrap">
                {decades.map((decade) => (
                  <button
                    key={decade}
                    onClick={() => handleAssign(item.name, decade)}
                    disabled={submitted}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer
                      ${
                        assigned === decade
                          ? submitted
                            ? decade === item.correctDecade
                              ? "bg-success/30 border-success text-success border"
                              : "bg-danger/30 border-danger text-danger border"
                            : "bg-primary/30 border-primary text-primary border"
                          : "bg-white/5 border border-white/15 text-white/60 hover:bg-white/10"
                      }
                    `}
                  >
                    {decade}
                  </button>
                ))}
              </div>
              {isWrong && (
                <p className="text-xs text-success/70 mt-1">
                  Correct: {item.correctDecade}
                </p>
              )}
            </motion.div>
          );
        })}
      </div>

      {!submitted && (
        <Button
          fullWidth
          disabled={!allAssigned}
          onClick={handleSubmit}
          variant="success"
        >
          Lock In Answers
        </Button>
      )}
    </div>
  );
}
