import type { TarotCard } from "../types/tarot";
import { MAJOR_ARCANA } from "./majorArcana";
import { MINOR_ARCANA } from "./minorArcana";

/**
 * Standard 78-card tarot deck. Order is canonical (Majors 0-21, then
 * Wands, Cups, Swords, Pentacles each Ace through King).
 */
export const STANDARD_DECK: readonly TarotCard[] = Object.freeze([
  ...MAJOR_ARCANA,
  ...MINOR_ARCANA,
]);

export function findCardById(id: string): TarotCard | undefined {
  return STANDARD_DECK.find((c) => c.id === id);
}
