import { GenerationInfo, MINI_GAME_ORDER } from "@/types/game";

export function buildGamePrompt(
  player1: { name: string; age: number; generation: GenerationInfo },
  player2: { name: string; age: number; generation: GenerationInfo }
): string {
  const roundDescriptions = MINI_GAME_ORDER.map((gameType, i) => {
    const activePlayerIndex = i % 2;
    const activePlayer = activePlayerIndex === 0 ? player1 : player2;
    const targetPlayer = activePlayerIndex === 0 ? player2 : player1;

    return `Round ${i + 1}: "${gameType}" - ${activePlayer.name} (${activePlayer.generation.name}, age ${activePlayer.age}) answers about ${targetPlayer.generation.name} culture`;
  }).join("\n");

  return `You are generating content for a generational trivia game called "GenerationGap". Two players of different ages will answer questions about each other's generational culture.

PLAYERS:
- Player 1: ${player1.name}, age ${player1.age}, ${player1.generation.name} (born ~${new Date().getFullYear() - player1.age})
- Player 2: ${player2.name}, age ${player2.age}, ${player2.generation.name} (born ~${new Date().getFullYear() - player2.age})

Generate content for 12 rounds. Each round's content should be about the TARGET player's generation (not the active player's). The active player is the one answering, trying to guess things from the OTHER generation.

ROUND ASSIGNMENTS:
${roundDescriptions}

GAME TYPE FORMATS:

1. "slang-translator" - Give a slang term from the target generation. Provide the correct definition and 3 plausible but wrong definitions. Include what era it's from and a fun fact.

2. "name-that-reference" - Describe a famous song, TV show, movie, or game from the target generation WITHOUT naming it. Give the correct answer and 3 wrong options from the same era. Include the category, year, and fun fact.

3. "finish-the-line" - Give the first part of a famous lyric, quote, or catchphrase from the target generation. Provide the correct ending and 3 wrong endings. Include the source, year, and fun fact.

4. "trend-or-cap" - Make a statement about a trend from the target generation. It should either be TRUE (a real trend) or FALSE (made up but plausible). Include an explanation and fun fact. Mix real and fake roughly evenly across all trend-or-cap rounds.

5. "who-said-it" - Give a famous quote from a celebrity/figure popular in the target generation. Provide the correct person and 3 wrong options who are also from that era. Include context and fun fact.

6. "era-sorter" - Give 4 items (songs, products, shows, events) that each belong to a specific decade relevant to the target generation. Each item should have a name and its correct decade (like "1990s", "2000s", "2010s"). Include a fun fact.

IMPORTANT GUIDELINES:
- Make content genuinely from each target generation's era and culture
- Wrong options should be plausible but clearly wrong to someone from that generation
- Fun facts should be surprising and educational
- Keep language family-friendly
- Make it fun and nostalgic, not condescending
- Vary difficulty: some easy, some medium, some hard
- For era-sorter, use 2-3 different decades relevant to the target generation

Return ONLY valid JSON matching this exact structure:
{
  "rounds": [
    {
      "roundNumber": 1,
      "activePlayerIndex": 0,
      "gameType": "slang-translator",
      "content": { ... content matching the game type format ... }
    },
    ... (12 total rounds)
  ]
}`;
}
