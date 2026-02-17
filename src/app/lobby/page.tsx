"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useGame } from "@/context/GameContext";
import { useGenerateContent } from "@/hooks/useGenerateContent";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import Card from "@/components/ui/Card";

function PlayerCard({ name, age, generation, index }: {
  name: string;
  age: number;
  generation: { name: string; emoji: string; color: string };
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.2 }}
    >
      <Card strong>
        <div className="text-center space-y-2">
          <motion.div
            className="text-4xl"
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ repeat: Infinity, duration: 2, delay: index * 0.5 }}
          >
            {generation.emoji}
          </motion.div>
          <h3 className="text-2xl font-heading font-bold">{name}</h3>
          <p className="text-white/50 text-sm">Age {age}</p>
          <Badge color={generation.color}>{generation.name}</Badge>
        </div>
      </Card>
    </motion.div>
  );
}

export default function LobbyPage() {
  const router = useRouter();
  const { state, dispatch } = useGame();
  const { generate, isLoading, error } = useGenerateContent();
  const { players } = state;

  if (!players[0] || !players[1]) {
    router.push("/setup");
    return null;
  }

  const handleStart = async () => {
    dispatch({ type: "SET_GENERATING", isGenerating: true });

    const rounds = await generate(players[0]!, players[1]!);
    if (rounds) {
      dispatch({ type: "SET_ROUNDS", rounds });
      dispatch({ type: "SET_GENERATING", isGenerating: false });
      router.push("/play");
    } else {
      dispatch({ type: "SET_GENERATING", isGenerating: false });
    }
  };

  if (isLoading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center">
        <LoadingSpinner
          message="Generating your game..."
          subMessage="Creating 12 rounds of generational trivia"
        />
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col justify-center gap-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center"
      >
        <h2 className="text-3xl font-heading font-bold mb-1">Ready to Play?</h2>
        <p className="text-white/50">
          {players[0].generation.name} vs {players[1].generation.name}
        </p>
      </motion.div>

      <div className="flex gap-4">
        <div className="flex-1">
          <PlayerCard
            name={players[0].name}
            age={players[0].age}
            generation={players[0].generation}
            index={0}
          />
        </div>
        <motion.div
          className="flex items-center text-3xl font-heading font-bold text-secondary"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring" }}
        >
          VS
        </motion.div>
        <div className="flex-1">
          <PlayerCard
            name={players[1].name}
            age={players[1].age}
            generation={players[1].generation}
            index={1}
          />
        </div>
      </div>

      {error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass-card p-4 border-danger/30 text-center"
        >
          <p className="text-danger text-sm">{error}</p>
          <p className="text-white/40 text-xs mt-1">Check your API key in .env.local</p>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Button size="lg" fullWidth onClick={handleStart}>
          Let&apos;s Go! 🎉
        </Button>
      </motion.div>
    </div>
  );
}
