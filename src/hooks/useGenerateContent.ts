"use client";

import { useState } from "react";
import { Player, Round } from "@/types/game";

export function useGenerateContent() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generate = async (
    player1: Player,
    player2: Player
  ): Promise<Round[] | null> => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          player1: {
            name: player1.name,
            age: player1.age,
            generation: player1.generation,
          },
          player2: {
            name: player2.name,
            age: player2.age,
            generation: player2.generation,
          },
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to generate content");
      }

      const data = await response.json();
      return data.rounds as Round[];
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to generate content";
      setError(message);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  return { generate, isLoading, error };
}
