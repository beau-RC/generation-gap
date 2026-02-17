"use client";

import React, { createContext, useContext, useReducer } from "react";
import { GameState, GameAction, GamePhase } from "@/types/game";

const initialState: GameState = {
  phase: "welcome",
  players: [null, null],
  rounds: [],
  currentRoundIndex: 0,
  roundResults: [],
  isGenerating: false,
  error: null,
};

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "SET_PLAYER":
      const newPlayers = [...state.players] as GameState["players"];
      newPlayers[action.playerIndex] = action.player;
      return { ...state, players: newPlayers };

    case "SET_ROUNDS":
      return { ...state, rounds: action.rounds };

    case "SET_PHASE":
      return { ...state, phase: action.phase };

    case "SET_GENERATING":
      return { ...state, isGenerating: action.isGenerating };

    case "SET_ERROR":
      return { ...state, error: action.error };

    case "RECORD_RESULT":
      return {
        ...state,
        roundResults: [...state.roundResults, action.result],
      };

    case "NEXT_ROUND":
      return {
        ...state,
        currentRoundIndex: state.currentRoundIndex + 1,
      };

    case "UPDATE_SCORE": {
      const players = [...state.players] as GameState["players"];
      const player = players[action.playerIndex];
      if (player) {
        players[action.playerIndex] = {
          ...player,
          score: player.score + action.points,
          correctAnswers: player.correctAnswers + (action.correct ? 1 : 0),
          totalAnswers: player.totalAnswers + 1,
          streak: action.correct ? player.streak + 1 : 0,
        };
      }
      return { ...state, players };
    }

    case "RESET_GAME":
      return initialState;

    default:
      return state;
  }
}

interface GameContextType {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
  setPhase: (phase: GamePhase) => void;
}

const GameContext = createContext<GameContextType | null>(null);

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  const setPhase = (phase: GamePhase) => {
    dispatch({ type: "SET_PHASE", phase });
  };

  return (
    <GameContext.Provider value={{ state, dispatch, setPhase }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error("useGame must be used within a GameProvider");
  }
  return context;
}
