import { NextResponse } from "next/server";
import { getAnthropicClient } from "@/lib/anthropic";
import { GenerationInfo, MiniGameType, MINI_GAME_TIME_LIMITS, MINI_GAME_BASE_POINTS, MINI_GAME_ORDER, Round, RoundContent } from "@/types/game";

interface PlayerInput {
  name: string;
  age: number;
  generation: GenerationInfo;
}

function buildPrompt(
  player1: PlayerInput,
  player2: PlayerInput
): string {
  const rounds = MINI_GAME_ORDER.map((gameType, i) => {
    const activeIdx = i % 2;
    const active = activeIdx === 0 ? player1 : player2;
    const target = activeIdx === 0 ? player2 : player1;
    return `Round ${i + 1}: "${gameType}" - ${active.name} answers about ${target.generation.name}`;
  }).join("\n");

  return `Generate JSON for a generational trivia game between:
- Player 1: ${player1.name}, age ${player1.age} (${player1.generation.name})
- Player 2: ${player2.name}, age ${player2.age} (${player2.generation.name})

${rounds}

Return a JSON object with a "rounds" array of 12 objects. Each round object must have EXACTLY these top-level fields AND the content fields merged together (NOT nested inside a "content" object):

For "slang-translator" rounds:
{"roundNumber":N, "activePlayerIndex":0or1, "gameType":"slang-translator", "slangTerm":"...", "correctDefinition":"...", "wrongOptions":["a","b","c"], "era":"...", "funFact":"..."}

For "name-that-reference" rounds:
{"roundNumber":N, "activePlayerIndex":0or1, "gameType":"name-that-reference", "description":"...", "correctAnswer":"...", "wrongOptions":["a","b","c"], "category":"song|show|movie|game", "year":NNNN, "funFact":"..."}

For "finish-the-line" rounds:
{"roundNumber":N, "activePlayerIndex":0or1, "gameType":"finish-the-line", "partialQuote":"...", "correctEnding":"...", "wrongOptions":["a","b","c"], "source":"...", "year":NNNN, "funFact":"..."}

For "trend-or-cap" rounds:
{"roundNumber":N, "activePlayerIndex":0or1, "gameType":"trend-or-cap", "statement":"...", "isReal":true/false, "explanation":"...", "funFact":"..."}

For "who-said-it" rounds:
{"roundNumber":N, "activePlayerIndex":0or1, "gameType":"who-said-it", "quote":"...", "correctPerson":"...", "wrongOptions":["a","b","c"], "context":"...", "funFact":"..."}

For "era-sorter" rounds:
{"roundNumber":N, "activePlayerIndex":0or1, "gameType":"era-sorter", "items":[{"name":"...","correctDecade":"1990s"},{"name":"...","correctDecade":"2000s"},{"name":"...","correctDecade":"1990s"},{"name":"...","correctDecade":"2010s"}], "funFact":"..."}

IMPORTANT: All content fields go directly on the round object. Do NOT nest them inside a "content" property.
Make content genuinely from each target generation's era. Wrong options should be plausible. Fun facts should be surprising. Keep it family-friendly and fun.
Return ONLY the JSON, no markdown code fences.`;
}

function normalizeRound(
  raw: Record<string, unknown>,
  player1Gen: GenerationInfo,
  player2Gen: GenerationInfo
): Round | null {
  const gameType = raw.gameType as MiniGameType;
  if (!gameType || !MINI_GAME_TIME_LIMITS[gameType]) return null;

  const activePlayerIndex = (raw.activePlayerIndex === 1 ? 1 : 0) as 0 | 1;
  const roundNumber = (raw.roundNumber as number) || 1;

  // Content might be nested in a "content" object or flat on the round
  const src = (raw.content && typeof raw.content === "object")
    ? { ...(raw.content as Record<string, unknown>) }
    : raw;

  let content: RoundContent;

  switch (gameType) {
    case "slang-translator":
      content = {
        type: "slang-translator",
        slangTerm: String(src.slangTerm || src.slang_term || ""),
        correctDefinition: String(src.correctDefinition || src.correct_definition || src.definition || ""),
        wrongOptions: toStringArray(src.wrongOptions || src.wrong_options || src.options || []),
        era: String(src.era || ""),
        funFact: String(src.funFact || src.fun_fact || ""),
      };
      break;
    case "name-that-reference":
      content = {
        type: "name-that-reference",
        description: String(src.description || src.clue || ""),
        correctAnswer: String(src.correctAnswer || src.correct_answer || src.answer || ""),
        wrongOptions: toStringArray(src.wrongOptions || src.wrong_options || src.options || []),
        category: normalizeCategory(src.category),
        year: Number(src.year) || 2000,
        funFact: String(src.funFact || src.fun_fact || ""),
      };
      break;
    case "finish-the-line":
      content = {
        type: "finish-the-line",
        partialQuote: String(src.partialQuote || src.partial_quote || src.quote || ""),
        correctEnding: String(src.correctEnding || src.correct_ending || src.ending || ""),
        wrongOptions: toStringArray(src.wrongOptions || src.wrong_options || src.options || []),
        source: String(src.source || ""),
        year: Number(src.year) || 2000,
        funFact: String(src.funFact || src.fun_fact || ""),
      };
      break;
    case "trend-or-cap":
      content = {
        type: "trend-or-cap",
        statement: String(src.statement || src.trend || ""),
        isReal: Boolean(src.isReal ?? src.is_real ?? true),
        explanation: String(src.explanation || ""),
        funFact: String(src.funFact || src.fun_fact || ""),
      };
      break;
    case "who-said-it":
      content = {
        type: "who-said-it",
        quote: String(src.quote || ""),
        correctPerson: String(src.correctPerson || src.correct_person || src.person || ""),
        wrongOptions: toStringArray(src.wrongOptions || src.wrong_options || src.options || []),
        context: String(src.context || ""),
        funFact: String(src.funFact || src.fun_fact || ""),
      };
      break;
    case "era-sorter":
      content = {
        type: "era-sorter",
        items: normalizeItems(src.items),
        funFact: String(src.funFact || src.fun_fact || ""),
      };
      break;
    default:
      return null;
  }

  return {
    roundNumber,
    activePlayerIndex,
    targetGeneration: activePlayerIndex === 0 ? player2Gen : player1Gen,
    gameType,
    content,
    timeLimit: MINI_GAME_TIME_LIMITS[gameType],
    basePoints: MINI_GAME_BASE_POINTS[gameType],
  };
}

function toStringArray(val: unknown): string[] {
  if (Array.isArray(val)) return val.map(String).slice(0, 3);
  return ["Option A", "Option B", "Option C"];
}

function normalizeCategory(val: unknown): "song" | "show" | "movie" | "game" {
  const s = String(val || "").toLowerCase();
  if (["song", "show", "movie", "game"].includes(s)) return s as "song" | "show" | "movie" | "game";
  return "show";
}

function normalizeItems(val: unknown): Array<{ name: string; correctDecade: string }> {
  if (!Array.isArray(val)) return [
    { name: "Item 1", correctDecade: "1990s" },
    { name: "Item 2", correctDecade: "2000s" },
    { name: "Item 3", correctDecade: "1990s" },
    { name: "Item 4", correctDecade: "2010s" },
  ];
  return val.slice(0, 4).map((item: Record<string, unknown>) => ({
    name: String(item.name || item.item || ""),
    correctDecade: String(item.correctDecade || item.correct_decade || item.decade || "2000s"),
  }));
}

export async function POST(request: Request) {
  try {
    const { player1, player2 } = (await request.json()) as {
      player1: PlayerInput;
      player2: PlayerInput;
    };

    if (!player1?.name || !player2?.name || !player1?.age || !player2?.age) {
      return NextResponse.json(
        { error: "Both players must have name and age" },
        { status: 400 }
      );
    }

    const client = getAnthropicClient();
    const prompt = buildPrompt(player1, player2);

    const message = await client.messages.create({
      model: "claude-sonnet-4-5-20250929",
      max_tokens: 8000,
      messages: [{ role: "user", content: prompt }],
    });

    const textBlock = message.content.find((block) => block.type === "text");
    if (!textBlock || textBlock.type !== "text") {
      throw new Error("No text response from Claude");
    }

    let jsonStr = textBlock.text;
    const jsonMatch = jsonStr.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      jsonStr = jsonMatch[0];
    }

    const parsed = JSON.parse(jsonStr);

    if (!parsed.rounds || !Array.isArray(parsed.rounds)) {
      throw new Error("Response missing rounds array");
    }

    const rounds: Round[] = [];
    for (const raw of parsed.rounds) {
      const round = normalizeRound(raw, player1.generation, player2.generation);
      if (round) rounds.push(round);
    }

    if (rounds.length < 10) {
      throw new Error(`Only got ${rounds.length} valid rounds, expected 12`);
    }

    return NextResponse.json({ rounds });
  } catch (error) {
    console.error("Content generation error:", error);
    const message =
      error instanceof Error ? error.message : "Failed to generate content";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
