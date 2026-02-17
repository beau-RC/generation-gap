export type GenerationName =
  | "Gen Alpha"
  | "Gen Z"
  | "Millennial"
  | "Gen X"
  | "Boomer"
  | "Silent Generation";

export interface GenerationInfo {
  name: GenerationName;
  yearRange: [number, number];
  emoji: string;
  color: string;
}

export interface Player {
  name: string;
  age: number;
  birthYear: number;
  generation: GenerationInfo;
  score: number;
  streak: number;
  correctAnswers: number;
  totalAnswers: number;
}

export type MiniGameType =
  | "slang-translator"
  | "name-that-reference"
  | "finish-the-line"
  | "trend-or-cap"
  | "who-said-it"
  | "era-sorter";

export interface SlangTranslatorContent {
  type: "slang-translator";
  slangTerm: string;
  correctDefinition: string;
  wrongOptions: string[];
  era: string;
  funFact: string;
}

export interface NameThatReferenceContent {
  type: "name-that-reference";
  description: string;
  correctAnswer: string;
  wrongOptions: string[];
  category: "song" | "show" | "movie" | "game";
  year: number;
  funFact: string;
}

export interface FinishTheLineContent {
  type: "finish-the-line";
  partialQuote: string;
  correctEnding: string;
  wrongOptions: string[];
  source: string;
  year: number;
  funFact: string;
}

export interface TrendOrCapContent {
  type: "trend-or-cap";
  statement: string;
  isReal: boolean;
  explanation: string;
  funFact: string;
}

export interface WhoSaidItContent {
  type: "who-said-it";
  quote: string;
  correctPerson: string;
  wrongOptions: string[];
  context: string;
  funFact: string;
}

export interface EraSorterContent {
  type: "era-sorter";
  items: Array<{
    name: string;
    correctDecade: string;
  }>;
  funFact: string;
}

export type RoundContent =
  | SlangTranslatorContent
  | NameThatReferenceContent
  | FinishTheLineContent
  | TrendOrCapContent
  | WhoSaidItContent
  | EraSorterContent;

export interface Round {
  roundNumber: number;
  activePlayerIndex: 0 | 1;
  targetGeneration: GenerationInfo;
  gameType: MiniGameType;
  content: RoundContent;
  timeLimit: number;
  basePoints: number;
}

export type GamePhase =
  | "welcome"
  | "setup"
  | "lobby"
  | "loading"
  | "pass-device"
  | "round-intro"
  | "playing"
  | "result"
  | "final-results";

export interface RoundResult {
  roundNumber: number;
  playerIndex: 0 | 1;
  correct: boolean;
  pointsEarned: number;
  timeElapsed: number;
  answer: string | string[] | Record<string, string>;
}

export interface GameState {
  phase: GamePhase;
  players: [Player | null, Player | null];
  rounds: Round[];
  currentRoundIndex: number;
  roundResults: RoundResult[];
  isGenerating: boolean;
  error: string | null;
}

export type GameAction =
  | { type: "SET_PLAYER"; playerIndex: 0 | 1; player: Player }
  | { type: "SET_ROUNDS"; rounds: Round[] }
  | { type: "SET_PHASE"; phase: GamePhase }
  | { type: "SET_GENERATING"; isGenerating: boolean }
  | { type: "SET_ERROR"; error: string | null }
  | { type: "RECORD_RESULT"; result: RoundResult }
  | { type: "NEXT_ROUND" }
  | { type: "UPDATE_SCORE"; playerIndex: 0 | 1; points: number; correct: boolean }
  | { type: "RESET_GAME" };

export const MINI_GAME_ORDER: MiniGameType[] = [
  "slang-translator",
  "name-that-reference",
  "finish-the-line",
  "trend-or-cap",
  "who-said-it",
  "era-sorter",
  "slang-translator",
  "name-that-reference",
  "finish-the-line",
  "trend-or-cap",
  "who-said-it",
  "era-sorter",
];

export const MINI_GAME_LABELS: Record<MiniGameType, string> = {
  "slang-translator": "Slang Translator",
  "name-that-reference": "Name That Reference",
  "finish-the-line": "Finish the Line",
  "trend-or-cap": "Trend or Cap?",
  "who-said-it": "Who Said It?",
  "era-sorter": "Era Sorter",
};

export const MINI_GAME_EMOJIS: Record<MiniGameType, string> = {
  "slang-translator": "🗣️",
  "name-that-reference": "🎬",
  "finish-the-line": "🎤",
  "trend-or-cap": "🧢",
  "who-said-it": "💬",
  "era-sorter": "📅",
};

export const MINI_GAME_TIME_LIMITS: Record<MiniGameType, number> = {
  "slang-translator": 15,
  "name-that-reference": 20,
  "finish-the-line": 15,
  "trend-or-cap": 15,
  "who-said-it": 20,
  "era-sorter": 30,
};

export const MINI_GAME_BASE_POINTS: Record<MiniGameType, number> = {
  "slang-translator": 100,
  "name-that-reference": 125,
  "finish-the-line": 100,
  "trend-or-cap": 75,
  "who-said-it": 125,
  "era-sorter": 150,
};
