import type { SpreadDefinition } from "../types/tarot";

export const SPREAD_SINGLE: SpreadDefinition = {
  id: "single",
  name: "Single Card",
  description: "A focused, one-card draw — quick guidance for the moment.",
  positions: [
    { index: 0, name: "Insight", description: "The energy or guidance most relevant to your question right now." },
  ],
};

export const SPREAD_THREE_CARD: SpreadDefinition = {
  id: "three-card",
  name: "Past, Present, Future",
  description: "A classic three-card spread tracing influence over time.",
  positions: [
    { index: 0, name: "Past", description: "Influences and events that have shaped the situation." },
    { index: 1, name: "Present", description: "The current state and forces at play." },
    { index: 2, name: "Future", description: "The likely trajectory if the current course is maintained." },
  ],
};

export const SPREAD_CELTIC_CROSS: SpreadDefinition = {
  id: "celtic-cross",
  name: "Celtic Cross",
  description: "The classic ten-card spread for in-depth situational analysis.",
  positions: [
    { index: 0, name: "Present", description: "The heart of the matter — your current situation." },
    { index: 1, name: "Challenge", description: "The crossing influence — what helps or hinders." },
    { index: 2, name: "Foundation", description: "The basis of the situation, often subconscious." },
    { index: 3, name: "Recent Past", description: "Events just passed, still influencing the now." },
    { index: 4, name: "Crown", description: "Goal, conscious aim, or the best you can hope for." },
    { index: 5, name: "Near Future", description: "What is coming next." },
    { index: 6, name: "Self", description: "Your attitude and approach to the situation." },
    { index: 7, name: "Environment", description: "External influences — people, places, circumstances." },
    { index: 8, name: "Hopes & Fears", description: "Inner emotions — what you hope for and fear." },
    { index: 9, name: "Outcome", description: "The probable result of the unfolding situation." },
  ],
};

export const SPREADS: readonly SpreadDefinition[] = Object.freeze([
  SPREAD_SINGLE,
  SPREAD_THREE_CARD,
  SPREAD_CELTIC_CROSS,
]);

export function findSpreadById(id: string): SpreadDefinition | undefined {
  return SPREADS.find((s) => s.id === id);
}
