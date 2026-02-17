import { GenerationInfo, GenerationName } from "@/types/game";

const GENERATIONS: GenerationInfo[] = [
  { name: "Gen Alpha", yearRange: [2013, 2025], emoji: "🧒", color: "#a855f7" },
  { name: "Gen Z", yearRange: [1997, 2012], emoji: "📱", color: "#3b82f6" },
  { name: "Millennial", yearRange: [1981, 1996], emoji: "🥑", color: "#10b981" },
  { name: "Gen X", yearRange: [1965, 1980], emoji: "🎸", color: "#f59e0b" },
  { name: "Boomer", yearRange: [1946, 1964], emoji: "📺", color: "#ef4444" },
  { name: "Silent Generation", yearRange: [1928, 1945], emoji: "📻", color: "#6b7280" },
];

export function getGenerationByBirthYear(birthYear: number): GenerationInfo {
  const gen = GENERATIONS.find(
    (g) => birthYear >= g.yearRange[0] && birthYear <= g.yearRange[1]
  );
  if (gen) return gen;

  if (birthYear > 2025) return GENERATIONS[0]; // Gen Alpha
  return GENERATIONS[GENERATIONS.length - 1]; // Silent Generation
}

export function birthYearFromAge(age: number): number {
  const currentYear = new Date().getFullYear();
  return currentYear - age;
}

export function getGenerationByAge(age: number): GenerationInfo {
  return getGenerationByBirthYear(birthYearFromAge(age));
}

export function getGenerationLabel(name: GenerationName): string {
  const labels: Record<GenerationName, string> = {
    "Gen Alpha": "Gen Alpha",
    "Gen Z": "Gen Z",
    Millennial: "Millennial",
    "Gen X": "Gen X",
    Boomer: "Boomer",
    "Silent Generation": "Silent Gen",
  };
  return labels[name];
}

export function getDecadeLabel(birthYear: number): string {
  const decade = Math.floor(birthYear / 10) * 10;
  return `${decade}s`;
}

export { GENERATIONS };
