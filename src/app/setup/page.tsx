"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useGame } from "@/context/GameContext";
import { getGenerationByAge, birthYearFromAge } from "@/lib/generations";
import { Player } from "@/types/game";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

function PlayerForm({
  playerNumber,
  onSubmit,
}: {
  playerNumber: 1 | 2;
  onSubmit: (player: Player) => void;
}) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  const parsedAge = parseInt(age);
  const isValid = name.trim().length > 0 && parsedAge >= 5 && parsedAge <= 100;
  const generation = isValid ? getGenerationByAge(parsedAge) : null;

  const handleSubmit = () => {
    if (!isValid || !generation) return;
    onSubmit({
      name: name.trim(),
      age: parsedAge,
      birthYear: birthYearFromAge(parsedAge),
      generation,
      score: 0,
      streak: 0,
      correctAnswers: 0,
      totalAnswers: 0,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      className="flex-1 flex flex-col justify-center gap-6"
    >
      <div className="text-center">
        <p className="text-white/50 text-sm mb-1">Player {playerNumber}</p>
        <h2 className="text-3xl font-heading font-bold">
          {playerNumber === 1 ? "Who's first?" : "And player two?"}
        </h2>
      </div>

      <div className="glass-card p-6 space-y-5">
        <div>
          <label className="block text-sm text-white/60 mb-2">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            className="w-full bg-white/10 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:border-primary transition-colors"
            maxLength={20}
            autoFocus
          />
        </div>

        <div>
          <label className="block text-sm text-white/60 mb-2">Age</label>
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="Enter your age"
            className="w-full bg-white/10 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:border-primary transition-colors"
            min={5}
            max={100}
          />
        </div>

        <AnimatePresence>
          {generation && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="flex items-center justify-center gap-2 pt-2"
            >
              <Badge color={generation.color}>
                {generation.emoji} {generation.name}
              </Badge>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Button
        size="lg"
        fullWidth
        disabled={!isValid}
        onClick={handleSubmit}
      >
        {playerNumber === 1 ? "Next Player →" : "Let's Go! 🎉"}
      </Button>
    </motion.div>
  );
}

export default function SetupPage() {
  const router = useRouter();
  const { dispatch } = useGame();
  const [step, setStep] = useState<1 | 2>(1);

  const handlePlayer1 = (player: Player) => {
    dispatch({ type: "SET_PLAYER", playerIndex: 0, player });
    setStep(2);
  };

  const handlePlayer2 = (player: Player) => {
    dispatch({ type: "SET_PLAYER", playerIndex: 1, player });
    router.push("/lobby");
  };

  return (
    <AnimatePresence mode="wait">
      {step === 1 ? (
        <PlayerForm key="p1" playerNumber={1} onSubmit={handlePlayer1} />
      ) : (
        <PlayerForm key="p2" playerNumber={2} onSubmit={handlePlayer2} />
      )}
    </AnimatePresence>
  );
}
