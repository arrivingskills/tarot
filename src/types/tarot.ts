/**
 * Core domain types for the tarot application.
 * Kept separate from rendering to support multiple UIs / extensions.
 */

export type Arcana = "major" | "minor";

export type Suit = "wands" | "cups" | "swords" | "pentacles";

export type MinorRank =
  | "ace" | "two" | "three" | "four" | "five"
  | "six" | "seven" | "eight" | "nine" | "ten"
  | "page" | "knight" | "queen" | "king";

export type Element = "fire" | "water" | "air" | "earth" | "spirit";

export interface CardMeaning {
  upright: string;
  reversed: string;
  keywords: string[];
}

interface BaseCard {
  id: string;
  name: string;
  element?: Element;
  meaning: CardMeaning;
}

export interface MajorCard extends BaseCard {
  arcana: "major";
  number: number; // 0..21
}

export interface MinorCard extends BaseCard {
  arcana: "minor";
  suit: Suit;
  rank: MinorRank;
}

export type TarotCard = MajorCard | MinorCard;

export type Orientation = "upright" | "reversed";

export interface DrawnCard {
  card: TarotCard;
  orientation: Orientation;
  position: SpreadPosition;
}

export interface SpreadPosition {
  index: number;
  name: string;
  description: string;
}

export interface SpreadDefinition {
  id: string;
  name: string;
  description: string;
  positions: SpreadPosition[];
}

export interface Reading {
  id: string;
  spread: SpreadDefinition;
  cards: DrawnCard[];
  question?: string;
  createdAt: string; // ISO timestamp
  seed: number;
}
