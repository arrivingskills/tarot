import type {
  DrawnCard,
  Reading,
  SpreadDefinition,
  TarotCard,
} from "../types/tarot";
import { STANDARD_DECK } from "../data/deck";
import { createRng, freshSeed } from "./rng";
import { draw, rollOrientation, shuffle } from "./deck";

export interface ReadingOptions {
  spread: SpreadDefinition;
  question?: string;
  /** Override RNG seed for reproducibility. */
  seed?: number;
  /** Override deck (e.g., custom or filtered). Defaults to the standard 78-card deck. */
  deck?: readonly TarotCard[];
  /** Probability of a reversed card. Defaults to 0.5. Set to 0 to disable. */
  reversalChance?: number;
}

/**
 * Create a fresh reading: shuffle, draw, assign orientations, and
 * map each drawn card to a spread position. Pure & deterministic given a seed.
 */
export function createReading(opts: ReadingOptions): Reading {
  const seed = opts.seed ?? freshSeed();
  const rng = createRng(seed);
  const sourceDeck = opts.deck ?? STANDARD_DECK;
  const positionCount = opts.spread.positions.length;

  if (positionCount > sourceDeck.length) {
    throw new Error(
      `Spread "${opts.spread.name}" requires ${positionCount} cards but deck has only ${sourceDeck.length}.`,
    );
  }

  const shuffled = shuffle(sourceDeck, rng);
  const { drawn } = draw(shuffled, positionCount);

  const cards: DrawnCard[] = drawn.map((card, i) => ({
    card,
    orientation: rollOrientation(rng, { reversalChance: opts.reversalChance }),
    position: opts.spread.positions[i],
  }));

  return {
    id: `reading-${seed.toString(36)}-${Date.now().toString(36)}`,
    spread: opts.spread,
    cards,
    question: opts.question,
    createdAt: new Date().toISOString(),
    seed,
  };
}

/** Produce the meaning text for a drawn card based on its orientation. */
export function meaningFor(drawn: DrawnCard): string {
  return drawn.orientation === "reversed"
    ? drawn.card.meaning.reversed
    : drawn.card.meaning.upright;
}
