"use client";

import { useGame } from "@/context/GameContext";
import ProgressBar from "@/components/ui/ProgressBar";

export default function GameHeader() {
  const { state } = useGame();
  const { players, currentRoundIndex, rounds } = state;

  if (!players[0] || !players[1] || rounds.length === 0) return null;

  return (
    <div className="mb-4 space-y-3">
      <div className="flex justify-between items-center">
        <div className="text-center">
          <p className="text-xs text-white/50">{players[0].name}</p>
          <p className="text-lg font-heading font-bold text-primary">
            {players[0].score}
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs text-white/40">
            Round {Math.min(currentRoundIndex + 1, rounds.length)}/{rounds.length}
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs text-white/50">{players[1].name}</p>
          <p className="text-lg font-heading font-bold text-accent">
            {players[1].score}
          </p>
        </div>
      </div>
      <ProgressBar current={currentRoundIndex} total={rounds.length} />
    </div>
  );
}
