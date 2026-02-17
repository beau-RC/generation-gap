export interface ScoreResult {
  basePoints: number;
  speedBonus: number;
  streakBonus: number;
  totalPoints: number;
}

export function calculateScore(
  basePoints: number,
  timeElapsed: number,
  timeLimit: number,
  currentStreak: number,
  correct: boolean
): ScoreResult {
  if (!correct) {
    return { basePoints: 0, speedBonus: 0, streakBonus: 0, totalPoints: 0 };
  }

  const timeRatio = Math.max(0, 1 - timeElapsed / timeLimit);
  const speedBonus = Math.round(basePoints * 0.5 * timeRatio);

  let streakBonus = 0;
  const newStreak = currentStreak + 1;
  if (newStreak >= 5) {
    streakBonus = 100;
  } else if (newStreak >= 3) {
    streakBonus = 50;
  }

  return {
    basePoints,
    speedBonus,
    streakBonus,
    totalPoints: basePoints + speedBonus + streakBonus,
  };
}

export function getStreakLabel(streak: number): string | null {
  if (streak >= 5) return "ON FIRE! 🔥";
  if (streak >= 3) return "Hot Streak! ⚡";
  return null;
}
