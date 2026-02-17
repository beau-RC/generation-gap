"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

interface PassDeviceProps {
  playerName: string;
  onReady: () => void;
}

export default function PassDevice({ playerName, onReady }: PassDeviceProps) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center gap-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 200 }}
      >
        <motion.div
          className="text-7xl mb-4"
          animate={{ y: [0, -15, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          📱
        </motion.div>
        <h2 className="text-3xl font-heading font-bold mb-2">
          Pass the device to
        </h2>
        <motion.h1
          className="text-5xl font-heading font-bold text-gradient"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          {playerName}!
        </motion.h1>
      </motion.div>

      <motion.p
        className="text-white/40 text-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        No peeking! 👀
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <Button size="lg" variant="success" onClick={onReady}>
          I&apos;m {playerName} - I&apos;m Ready!
        </Button>
      </motion.div>
    </div>
  );
}
