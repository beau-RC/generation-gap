"use client";

import { useState, useEffect, useCallback, useRef } from "react";

export function useTimer(totalSeconds: number, onExpire?: () => void) {
  const [timeLeft, setTimeLeft] = useState(totalSeconds);
  const [isRunning, setIsRunning] = useState(false);
  const startTimeRef = useRef<number>(0);
  const onExpireRef = useRef(onExpire);
  onExpireRef.current = onExpire;

  const start = useCallback(() => {
    setTimeLeft(totalSeconds);
    setIsRunning(true);
    startTimeRef.current = Date.now();
  }, [totalSeconds]);

  const stop = useCallback(() => {
    setIsRunning(false);
  }, []);

  const getElapsed = useCallback(() => {
    if (startTimeRef.current === 0) return 0;
    return (Date.now() - startTimeRef.current) / 1000;
  }, []);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setIsRunning(false);
          onExpireRef.current?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);

  return { timeLeft, isRunning, start, stop, getElapsed };
}
