"use client";

import { useCallback } from "react";
import { useGame } from "@/context/GameContext";
import { calculateScore, getStreakLabel, ScoreResult } from "@/lib/scoring";

export type PlayPhase = "pass-device" | "round-intro" | "playing" | "result";

export interface RoundOutcome {
  correct: boolean;
  answer: string;
  scoreResult: ScoreResult;
  streakLabel: string | null;
  correctAnswer: string;
  funFact: string;
}

export function useGameFlow() {
  const { state, dispatch } = useGame();
  const { players, rounds, currentRoundIndex } = state;

  const currentRound = rounds[currentRoundIndex] ?? null;
  const activePlayer = currentRound
    ? players[currentRound.activePlayerIndex]
    : null;

  const handleAnswer = useCallback(
    (answer: string, correct: boolean, timeElapsed: number): RoundOutcome => {
      if (!currentRound || !activePlayer) {
        return {
          correct: false,
          answer: "",
          scoreResult: { basePoints: 0, speedBonus: 0, streakBonus: 0, totalPoints: 0 },
          streakLabel: null,
          correctAnswer: "",
          funFact: "",
        };
      }

      const scoreResult = calculateScore(
        currentRound.basePoints,
        timeElapsed,
        currentRound.timeLimit,
        activePlayer.streak,
        correct
      );

      dispatch({
        type: "UPDATE_SCORE",
        playerIndex: currentRound.activePlayerIndex,
        points: scoreResult.totalPoints,
        correct,
      });

      dispatch({
        type: "RECORD_RESULT",
        result: {
          roundNumber: currentRound.roundNumber,
          playerIndex: currentRound.activePlayerIndex,
          correct,
          pointsEarned: scoreResult.totalPoints,
          timeElapsed,
          answer,
        },
      });

      const newStreak = correct ? activePlayer.streak + 1 : 0;
      const streakLabel = getStreakLabel(newStreak);

      // Determine correct answer for display
      let correctAnswer = "";
      let funFact = "";
      const c = currentRound.content;
      switch (c.type) {
        case "slang-translator":
          correctAnswer = c.correctDefinition;
          funFact = c.funFact;
          break;
        case "name-that-reference":
          correctAnswer = c.correctAnswer;
          funFact = c.funFact;
          break;
        case "finish-the-line":
          correctAnswer = c.correctEnding;
          funFact = c.funFact;
          break;
        case "trend-or-cap":
          correctAnswer = c.isReal ? "Trend (Real!)" : "Cap (Made up!)";
          funFact = c.funFact;
          break;
        case "who-said-it":
          correctAnswer = c.correctPerson;
          funFact = c.funFact;
          break;
        case "era-sorter":
          correctAnswer = c.items
            .map((item) => `${item.name} → ${item.correctDecade}`)
            .join(", ");
          funFact = c.funFact;
          break;
      }

      return { correct, answer, scoreResult, streakLabel, correctAnswer, funFact };
    },
    [currentRound, activePlayer, dispatch]
  );

  const advanceRound = useCallback(() => {
    if (currentRoundIndex >= rounds.length - 1) {
      dispatch({ type: "SET_PHASE", phase: "final-results" });
    } else {
      dispatch({ type: "NEXT_ROUND" });
    }
  }, [currentRoundIndex, rounds.length, dispatch]);

  return {
    currentRound,
    activePlayer,
    handleAnswer,
    advanceRound,
    isLastRound: currentRoundIndex >= rounds.length - 1,
  };
}
