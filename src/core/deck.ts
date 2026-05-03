import type { TarotCard, Orientation } from "../types/tarot";
import type { Rng } from "./rng";

/**
 * Pure deck operations. The deck object is immutable from the caller's
 * perspective: every operation returns a new array.
 */

/** Fisher-Yates shuffle using the supplied RNG. Returns a new array. */
export function shuffle<T>(items: readonly T[], rng: Rng): T[] {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = rng.nextInt(0, i);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Draw `count` cards from the top of the deck. Throws if not enough cards remain. */
export function draw(
  deck: readonly TarotCard[],
  count: number,
): { drawn: TarotCard[]; remaining: TarotCard[] } {
  if (count < 0) throw new Error("count must be non-negative");
  if (count > deck.length) {
    throw new Error(`Cannot draw ${count} cards from a deck of ${deck.length}`);
  }
  return {
    drawn: deck.slice(0, count),
    remaining: deck.slice(count),
  };
}

export interface OrientationOptions {
  /** Probability a drawn card is reversed. 0 disables reversals. Default 0.5. */
  reversalChance?: number;
}

export function rollOrientation(rng: Rng, opts: OrientationOptions = {}): Orientation {
  const p = opts.reversalChance ?? 0.5;
  if (p <= 0) return "upright";
  if (p >= 1) return "reversed";
  return rng.next() < p ? "reversed" : "upright";
}
