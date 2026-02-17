import { z } from "zod";

export const slangTranslatorSchema = z.object({
  type: z.literal("slang-translator"),
  slangTerm: z.string(),
  correctDefinition: z.string(),
  wrongOptions: z.array(z.string()).length(3),
  era: z.string(),
  funFact: z.string(),
});

export const nameThatReferenceSchema = z.object({
  type: z.literal("name-that-reference"),
  description: z.string(),
  correctAnswer: z.string(),
  wrongOptions: z.array(z.string()).length(3),
  category: z.enum(["song", "show", "movie", "game"]),
  year: z.number(),
  funFact: z.string(),
});

export const finishTheLineSchema = z.object({
  type: z.literal("finish-the-line"),
  partialQuote: z.string(),
  correctEnding: z.string(),
  wrongOptions: z.array(z.string()).length(3),
  source: z.string(),
  year: z.number(),
  funFact: z.string(),
});

export const trendOrCapSchema = z.object({
  type: z.literal("trend-or-cap"),
  statement: z.string(),
  isReal: z.boolean(),
  explanation: z.string(),
  funFact: z.string(),
});

export const whoSaidItSchema = z.object({
  type: z.literal("who-said-it"),
  quote: z.string(),
  correctPerson: z.string(),
  wrongOptions: z.array(z.string()).length(3),
  context: z.string(),
  funFact: z.string(),
});

export const eraSorterSchema = z.object({
  type: z.literal("era-sorter"),
  items: z
    .array(
      z.object({
        name: z.string(),
        correctDecade: z.string(),
      })
    )
    .length(4),
  funFact: z.string(),
});

export const roundContentSchema = z.discriminatedUnion("type", [
  slangTranslatorSchema,
  nameThatReferenceSchema,
  finishTheLineSchema,
  trendOrCapSchema,
  whoSaidItSchema,
  eraSorterSchema,
]);

export const gameContentSchema = z.object({
  rounds: z.array(
    z.object({
      roundNumber: z.number(),
      activePlayerIndex: z.union([z.literal(0), z.literal(1)]),
      gameType: z.enum([
        "slang-translator",
        "name-that-reference",
        "finish-the-line",
        "trend-or-cap",
        "who-said-it",
        "era-sorter",
      ]),
      content: roundContentSchema,
    })
  ),
});

export type GameContentResponse = z.infer<typeof gameContentSchema>;
