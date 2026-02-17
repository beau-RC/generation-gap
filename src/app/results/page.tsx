"use client";

import { useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useGame } from "@/context/GameContext";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import ConfettiEffect from "@/components/ui/ConfettiEffect";

export default function ResultsPage() {
  const router = useRouter();
  const { state, dispatch } = useGame();
  const { players, roundResults } = state;

  useEffect(() => {
    if (!players[0] || !players[1]) {
      router.push("/");
    }
  }, [players, router]);

  const stats = useMemo(() => {
    if (!players[0] || !players[1]) return null;

    const p1 = players[0];
    const p2 = players[1];
    const winner =
      p1.score > p2.score ? p1 : p2.score > p1.score ? p2 : null;
    const isTie = p1.score === p2.score;

    // Find best streak
    let maxStreak = 0;
    let streaker = "";
    let currentStreak = 0;
    let currentPlayer = -1;
    for (const result of roundResults) {
      if (result.correct && result.playerIndex === currentPlayer) {
        currentStreak++;
      } else if (result.correct) {
        currentStreak = 1;
        currentPlayer = result.playerIndex;
      } else {
        currentStreak = 0;
        currentPlayer = -1;
      }
      if (currentStreak > maxStreak) {
        maxStreak = currentStreak;
        streaker = players[result.playerIndex]?.name ?? "";
      }
    }

    // Fastest answer
    const correctResults = roundResults.filter((r) => r.correct);
    const fastest = correctResults.length
      ? correctResults.reduce((a, b) => (a.timeElapsed < b.timeElapsed ? a : b))
      : null;

    // Highest single round
    const highest = roundResults.length
      ? roundResults.reduce((a, b) =>
          a.pointsEarned > b.pointsEarned ? a : b
        )
      : null;

    return {
      winner,
      isTie,
      maxStreak,
      streaker,
      fastest,
      highest,
      p1Accuracy: p1.totalAnswers
        ? Math.round((p1.correctAnswers / p1.totalAnswers) * 100)
        : 0,
      p2Accuracy: p2.totalAnswers
        ? Math.round((p2.correctAnswers / p2.totalAnswers) * 100)
        : 0,
    };
  }, [players, roundResults]);

  if (!players[0] || !players[1] || !stats) return null;

  const handlePlayAgain = () => {
    dispatch({ type: "RESET_GAME" });
    router.push("/");
  };

  return (
    <div className="flex-1 flex flex-col gap-6 py-4">
      <ConfettiEffect />

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <motion.div
          className="text-6xl mb-3"
          animate={{ rotate: [0, -10, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          🏆
        </motion.div>
        {stats.isTie ? (
          <h1 className="text-4xl font-heading font-bold text-gradient">
            It&apos;s a Tie!
          </h1>
        ) : (
          <>
            <h1 className="text-4xl font-heading font-bold text-gradient">
              {stats.winner?.name} Wins!
            </h1>
            <p className="text-white/50 mt-1">
              The {stats.winner?.generation.name} takes the crown!
            </p>
          </>
        )}
      </motion.div>

      {/* Score cards */}
      <div className="flex gap-4">
        {[0, 1].map((i) => {
          const player = players[i as 0 | 1]!;
          const isWinner = stats.winner?.name === player.name;
          const accuracy = i === 0 ? stats.p1Accuracy : stats.p2Accuracy;

          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.15 }}
              className={`flex-1 glass-card p-4 text-center ${
                isWinner ? "border border-secondary/50" : ""
              }`}
            >
              {isWinner && (
                <span className="text-xl block mb-1">👑</span>
              )}
              <p className="font-heading font-bold text-lg">{player.name}</p>
              <Badge color={player.generation.color}>
                {player.generation.emoji} {player.generation.name}
              </Badge>
              <p className="text-3xl font-heading font-bold mt-3 text-secondary">
                {player.score}
              </p>
              <p className="text-xs text-white/40 mt-1">points</p>
              <div className="mt-3 text-xs text-white/50 space-y-1">
                <p>
                  {player.correctAnswers}/{player.totalAnswers} correct ({accuracy}%)
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Fun Stats */}
      <Card>
        <h3 className="font-heading font-bold mb-3 text-white/80">Fun Stats</h3>
        <div className="space-y-3 text-sm">
          {stats.maxStreak > 1 && (
            <div className="flex justify-between">
              <span className="text-white/50">Best Streak</span>
              <span>
                {stats.maxStreak} in a row by {stats.streaker} 🔥
              </span>
            </div>
          )}
          {stats.fastest && (
            <div className="flex justify-between">
              <span className="text-white/50">Fastest Answer</span>
              <span>
                {stats.fastest.timeElapsed.toFixed(1)}s by{" "}
                {players[stats.fastest.playerIndex as 0 | 1]?.name} ⚡
              </span>
            </div>
          )}
          {stats.highest && stats.highest.pointsEarned > 0 && (
            <div className="flex justify-between">
              <span className="text-white/50">Biggest Round</span>
              <span>
                {stats.highest.pointsEarned} pts by{" "}
                {players[stats.highest.playerIndex as 0 | 1]?.name} 💥
              </span>
            </div>
          )}
        </div>
      </Card>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <Button size="lg" fullWidth onClick={handlePlayAgain}>
          Play Again 🎮
        </Button>
      </motion.div>
    </div>
  );
}
