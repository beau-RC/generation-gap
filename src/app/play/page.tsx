"use client";

import { useState, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import { useGame } from "@/context/GameContext";
import { useGameFlow, PlayPhase, RoundOutcome } from "@/hooks/useGameFlow";
import { useTimer } from "@/hooks/useTimer";
import GameHeader from "@/components/layout/GameHeader";
import PageTransition from "@/components/layout/PageTransition";
import PassDevice from "@/components/screens/PassDevice";
import RoundIntro from "@/components/screens/RoundIntro";
import RoundResult from "@/components/screens/RoundResult";
import SlangTranslator from "@/components/games/SlangTranslator";
import NameThatReference from "@/components/games/NameThatReference";
import FinishTheLine from "@/components/games/FinishTheLine";
import TrendOrCap from "@/components/games/TrendOrCap";
import WhoSaidIt from "@/components/games/WhoSaidIt";
import EraSorter from "@/components/games/EraSorter";

export default function PlayPage() {
  const router = useRouter();
  const { state } = useGame();
  const { currentRound, activePlayer, handleAnswer, advanceRound } = useGameFlow();
  const [playPhase, setPlayPhase] = useState<PlayPhase>("pass-device");
  const [outcome, setOutcome] = useState<RoundOutcome | null>(null);

  const timerDuration = currentRound?.timeLimit ?? 15;
  const timer = useTimer(timerDuration, () => {
    if (playPhase === "playing") {
      handleTimerExpire();
    }
  });

  // Redirect if no game data
  useEffect(() => {
    if (state.rounds.length === 0) {
      router.push("/");
    }
  }, [state.rounds.length, router]);

  // Navigate to results when game ends
  useEffect(() => {
    if (state.phase === "final-results") {
      router.push("/results");
    }
  }, [state.phase, router]);

  // Reset phase when round changes
  useEffect(() => {
    setPlayPhase("pass-device");
    setOutcome(null);
  }, [state.currentRoundIndex]);

  const handleTimerExpire = useCallback(() => {
    if (!currentRound) return;
    const result = handleAnswer("", false, currentRound.timeLimit);
    setOutcome(result);
    setPlayPhase("result");
  }, [currentRound, handleAnswer]);

  const onAnswer = useCallback(
    (answer: string, correct: boolean) => {
      timer.stop();
      const elapsed = timer.getElapsed();
      const result = handleAnswer(answer, correct, elapsed);
      setOutcome(result);
      setPlayPhase("result");
    },
    [timer, handleAnswer]
  );

  const handleContinue = useCallback(() => {
    advanceRound();
  }, [advanceRound]);

  if (!currentRound || !activePlayer || state.rounds.length === 0) {
    return null;
  }

  const renderGame = () => {
    const { content } = currentRound;
    const props = {
      timeLimit: currentRound.timeLimit,
      timeLeft: timer.timeLeft,
      onAnswer,
    };

    switch (content.type) {
      case "slang-translator":
        return <SlangTranslator content={content} {...props} />;
      case "name-that-reference":
        return <NameThatReference content={content} {...props} />;
      case "finish-the-line":
        return <FinishTheLine content={content} {...props} />;
      case "trend-or-cap":
        return <TrendOrCap content={content} {...props} />;
      case "who-said-it":
        return <WhoSaidIt content={content} {...props} />;
      case "era-sorter":
        return <EraSorter content={content} {...props} />;
    }
  };

  return (
    <div className="flex-1 flex flex-col">
      <GameHeader />
      <AnimatePresence mode="wait">
        {playPhase === "pass-device" && (
          <PageTransition keyProp={`pass-${state.currentRoundIndex}`}>
            <PassDevice
              playerName={activePlayer.name}
              onReady={() => setPlayPhase("round-intro")}
            />
          </PageTransition>
        )}

        {playPhase === "round-intro" && (
          <PageTransition keyProp={`intro-${state.currentRoundIndex}`}>
            <RoundIntro
              roundNumber={currentRound.roundNumber}
              gameType={currentRound.gameType}
              targetGeneration={currentRound.targetGeneration.name}
              onComplete={() => {
                setPlayPhase("playing");
                timer.start();
              }}
            />
          </PageTransition>
        )}

        {playPhase === "playing" && (
          <PageTransition keyProp={`play-${state.currentRoundIndex}`}>
            {renderGame()}
          </PageTransition>
        )}

        {playPhase === "result" && outcome && (
          <PageTransition keyProp={`result-${state.currentRoundIndex}`}>
            <RoundResult
              correct={outcome.correct}
              correctAnswer={outcome.correctAnswer}
              funFact={outcome.funFact}
              scoreResult={outcome.scoreResult}
              streakLabel={outcome.streakLabel}
              onContinue={handleContinue}
            />
          </PageTransition>
        )}
      </AnimatePresence>
    </div>
  );
}
