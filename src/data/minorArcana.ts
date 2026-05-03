import type { MinorCard, Suit, MinorRank, Element } from "../types/tarot";

const SUIT_ELEMENT: Record<Suit, Element> = {
  wands: "fire",
  cups: "water",
  swords: "air",
  pentacles: "earth",
};

const RANK_LABEL: Record<MinorRank, string> = {
  ace: "Ace",
  two: "Two",
  three: "Three",
  four: "Four",
  five: "Five",
  six: "Six",
  seven: "Seven",
  eight: "Eight",
  nine: "Nine",
  ten: "Ten",
  page: "Page",
  knight: "Knight",
  queen: "Queen",
  king: "King",
};

const SUIT_LABEL: Record<Suit, string> = {
  wands: "Wands",
  cups: "Cups",
  swords: "Swords",
  pentacles: "Pentacles",
};

/**
 * Per-rank/per-suit meanings (Rider-Waite-Smith tradition).
 * Tables are dense but kept declarative so they're easy to audit and extend.
 */
type RankMeaning = { upright: string; reversed: string; keywords: string[] };

const WANDS: Record<MinorRank, RankMeaning> = {
  ace: { upright: "Inspiration, new opportunities, growth, potential.", reversed: "Lack of energy, lack of passion, delays, hesitation.", keywords: ["inspiration", "spark", "potential"] },
  two: { upright: "Future planning, progress, decisions, discovery.", reversed: "Fear of change, playing it safe, bad planning.", keywords: ["planning", "decisions", "future"] },
  three: { upright: "Expansion, foresight, overseas opportunities.", reversed: "Obstacles, delays, frustration, lack of foresight.", keywords: ["expansion", "foresight", "leadership"] },
  four: { upright: "Celebration, harmony, marriage, home, community.", reversed: "Personal celebration, inner harmony, transition.", keywords: ["celebration", "home", "harmony"] },
  five: { upright: "Conflict, disagreements, competition, tension.", reversed: "Inner conflict, conflict avoidance, tension release.", keywords: ["conflict", "competition", "tension"] },
  six: { upright: "Public recognition, victory, progress, self-confidence.", reversed: "Private achievement, fall from grace, egotism.", keywords: ["victory", "recognition", "success"] },
  seven: { upright: "Challenge, perseverance, defensive stance.", reversed: "Exhaustion, giving up, overwhelmed.", keywords: ["defence", "perseverance", "challenge"] },
  eight: { upright: "Movement, swift action, progress, air travel.", reversed: "Delays, frustration, holding off, internal alignment.", keywords: ["speed", "movement", "action"] },
  nine: { upright: "Resilience, courage, persistence, last stand.", reversed: "Inner resources, struggle, overwhelm, defensive.", keywords: ["resilience", "persistence", "boundaries"] },
  ten: { upright: "Burden, responsibility, hard work, completion.", reversed: "Doing it all, carrying the burden, delegation.", keywords: ["burden", "responsibility", "load"] },
  page: { upright: "Inspiration, ideas, discovery, free spirit.", reversed: "Lack of direction, procrastination, creative blocks.", keywords: ["news", "ideas", "discovery"] },
  knight: { upright: "Energy, passion, adventure, impulsiveness.", reversed: "Anger, impulsiveness, recklessness, frustration.", keywords: ["adventure", "passion", "impulse"] },
  queen: { upright: "Courage, confidence, independence, social butterfly.", reversed: "Selfishness, jealousy, insecurity.", keywords: ["confidence", "warmth", "vivacity"] },
  king: { upright: "Natural leader, vision, entrepreneur, honour.", reversed: "Impulsiveness, overbearing, unachievable expectations.", keywords: ["leadership", "vision", "honour"] },
};

const CUPS: Record<MinorRank, RankMeaning> = {
  ace: { upright: "Love, new relationships, compassion, creativity.", reversed: "Self-love, intuition, repressed emotions.", keywords: ["love", "creativity", "intuition"] },
  two: { upright: "Unified love, partnership, mutual attraction.", reversed: "Self-love, break-ups, disharmony, distrust.", keywords: ["partnership", "union", "attraction"] },
  three: { upright: "Celebration, friendship, creativity, community.", reversed: "Independence, alone time, hardcore partying, three's a crowd.", keywords: ["celebration", "friendship", "community"] },
  four: { upright: "Meditation, contemplation, apathy, reevaluation.", reversed: "Retreat, withdrawal, checking in for alignment.", keywords: ["apathy", "contemplation", "boredom"] },
  five: { upright: "Regret, failure, disappointment, pessimism.", reversed: "Personal setbacks, self-forgiveness, moving on.", keywords: ["loss", "grief", "regret"] },
  six: { upright: "Revisiting the past, childhood memories, innocence, joy.", reversed: "Living in the past, forgiveness, lacking playfulness.", keywords: ["nostalgia", "memories", "innocence"] },
  seven: { upright: "Opportunities, choices, wishful thinking, illusion.", reversed: "Alignment, personal values, overwhelmed by choices.", keywords: ["choices", "fantasy", "illusion"] },
  eight: { upright: "Disappointment, abandonment, withdrawal, escapism.", reversed: "Trying one more time, indecision, aimless drifting.", keywords: ["walking-away", "disillusion", "search"] },
  nine: { upright: "Contentment, satisfaction, gratitude, wish come true.", reversed: "Inner happiness, materialism, dissatisfaction.", keywords: ["wishes", "satisfaction", "contentment"] },
  ten: { upright: "Divine love, blissful relationships, harmony, alignment.", reversed: "Disconnection, misaligned values, struggling relationships.", keywords: ["family", "harmony", "joy"] },
  page: { upright: "Creative opportunities, intuitive messages, curiosity.", reversed: "New ideas, doubting intuition, creative blocks.", keywords: ["dreaming", "sensitivity", "messages"] },
  knight: { upright: "Creativity, romance, charm, imagination, beauty.", reversed: "Overactive imagination, unrealistic, jealous, moodiness.", keywords: ["romance", "charm", "imagination"] },
  queen: { upright: "Compassionate, caring, emotionally stable, intuitive.", reversed: "Inner feelings, self-care, self-love, codependency.", keywords: ["compassion", "calm", "comfort"] },
  king: { upright: "Emotionally balanced, compassionate, diplomatic.", reversed: "Self-compassion, inner feelings, moodiness, emotionally manipulative.", keywords: ["balance", "diplomacy", "emotional-mastery"] },
};

const SWORDS: Record<MinorRank, RankMeaning> = {
  ace: { upright: "Breakthroughs, new ideas, mental clarity, success.", reversed: "Inner clarity, re-thinking an idea, clouded judgement.", keywords: ["clarity", "breakthrough", "truth"] },
  two: { upright: "Difficult choices, indecision, stalemate, blocked emotions.", reversed: "Indecision, confusion, information overload, stalemate.", keywords: ["stalemate", "indecision", "balance"] },
  three: { upright: "Heartbreak, emotional pain, sorrow, grief.", reversed: "Negative self-talk, releasing pain, optimism, forgiveness.", keywords: ["heartbreak", "sorrow", "grief"] },
  four: { upright: "Rest, relaxation, meditation, contemplation, recuperation.", reversed: "Exhaustion, burn-out, deep contemplation, stagnation.", keywords: ["rest", "recovery", "contemplation"] },
  five: { upright: "Conflict, disagreements, competition, defeat, winning at all costs.", reversed: "Reconciliation, making amends, past resentment.", keywords: ["conflict", "tension", "defeat"] },
  six: { upright: "Transition, change, rite of passage, releasing baggage.", reversed: "Personal transition, resistance to change, unfinished business.", keywords: ["transition", "moving-on", "release"] },
  seven: { upright: "Betrayal, deception, getting away with something, strategy.", reversed: "Imposter syndrome, self-deceit, keeping secrets.", keywords: ["deception", "strategy", "stealth"] },
  eight: { upright: "Negative thoughts, self-imposed restriction, imprisonment.", reversed: "Self-limiting beliefs, inner critic, releasing negative thoughts.", keywords: ["restriction", "limitation", "victim"] },
  nine: { upright: "Anxiety, worry, fear, depression, nightmares.", reversed: "Inner turmoil, deep-seated fears, secrets, releasing worry.", keywords: ["anxiety", "fear", "worry"] },
  ten: { upright: "Painful endings, deep wounds, betrayal, loss, crisis.", reversed: "Recovery, regeneration, resisting an inevitable end.", keywords: ["endings", "ruin", "rock-bottom"] },
  page: { upright: "New ideas, curiosity, thirst for knowledge, new ways of communicating.", reversed: "Self-expression, all talk and no action, haphazard action.", keywords: ["curiosity", "vigilance", "communication"] },
  knight: { upright: "Ambitious, action-oriented, driven to succeed, fast-thinking.", reversed: "Restless, unfocused, impulsive, burn-out.", keywords: ["action", "ambition", "haste"] },
  queen: { upright: "Independent, unbiased judgement, clear boundaries, direct communication.", reversed: "Overly-emotional, easily influenced, bitchy, cold-hearted.", keywords: ["intellect", "independence", "honesty"] },
  king: { upright: "Mental clarity, intellectual power, authority, truth.", reversed: "Quiet power, inner truth, misuse of power, manipulation.", keywords: ["authority", "truth", "intellect"] },
};

const PENTACLES: Record<MinorRank, RankMeaning> = {
  ace: { upright: "A new financial or career opportunity, manifestation, abundance.", reversed: "Lost opportunity, lack of planning, foresight.", keywords: ["opportunity", "prosperity", "manifestation"] },
  two: { upright: "Multiple priorities, time management, prioritisation, adaptability.", reversed: "Over-committed, disorganisation, reprioritisation.", keywords: ["balance", "adaptability", "priorities"] },
  three: { upright: "Teamwork, collaboration, learning, implementation.", reversed: "Disharmony, misalignment, working alone.", keywords: ["teamwork", "collaboration", "skill"] },
  four: { upright: "Saving money, security, conservatism, scarcity, control.", reversed: "Over-spending, greed, self-protection.", keywords: ["security", "control", "conservation"] },
  five: { upright: "Financial loss, poverty, lack mindset, isolation, worry.", reversed: "Recovery from financial loss, spiritual poverty.", keywords: ["hardship", "loss", "isolation"] },
  six: { upright: "Giving, receiving, sharing wealth, generosity, charity.", reversed: "Self-care, unpaid debts, one-sided charity.", keywords: ["generosity", "fairness", "charity"] },
  seven: { upright: "Long-term view, sustainable results, perseverance, investment.", reversed: "Lack of long-term vision, limited success or reward.", keywords: ["patience", "investment", "perseverance"] },
  eight: { upright: "Apprenticeship, repetitive tasks, mastery, skill development.", reversed: "Self-development, perfectionism, misdirected activity.", keywords: ["mastery", "skill", "diligence"] },
  nine: { upright: "Abundance, luxury, self-sufficiency, financial independence.", reversed: "Self-worth, over-investment in work, hustling.", keywords: ["luxury", "self-sufficiency", "abundance"] },
  ten: { upright: "Wealth, financial security, family, long-term success, contribution.", reversed: "The dark side of wealth, financial failure or loss.", keywords: ["legacy", "wealth", "family"] },
  page: { upright: "Manifestation, financial opportunity, skill development.", reversed: "Lack of progress, procrastination, learn from failure.", keywords: ["opportunity", "study", "ambition"] },
  knight: { upright: "Hard work, productivity, routine, conservatism.", reversed: "Self-discipline, boredom, feeling stuck, perfectionism.", keywords: ["routine", "diligence", "responsibility"] },
  queen: { upright: "Nurturing, practical, providing financially, a working parent.", reversed: "Financial independence, self-care, work-home conflict.", keywords: ["nurture", "practicality", "comfort"] },
  king: { upright: "Wealth, business, leadership, security, discipline, abundance.", reversed: "Financially inept, obsessed with wealth and status, stubborn.", keywords: ["wealth", "leadership", "security"] },
};

const RANK_NUMBER: Record<MinorRank, number> = {
  ace: 1, two: 2, three: 3, four: 4, five: 5,
  six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
  page: 11, knight: 12, queen: 13, king: 14,
};

const SUIT_TABLES: Record<Suit, Record<MinorRank, RankMeaning>> = {
  wands: WANDS,
  cups: CUPS,
  swords: SWORDS,
  pentacles: PENTACLES,
};

const RANKS: MinorRank[] = [
  "ace", "two", "three", "four", "five",
  "six", "seven", "eight", "nine", "ten",
  "page", "knight", "queen", "king",
];

const SUITS: Suit[] = ["wands", "cups", "swords", "pentacles"];

function buildMinor(): MinorCard[] {
  const cards: MinorCard[] = [];
  for (const suit of SUITS) {
    for (const rank of RANKS) {
      const meaning = SUIT_TABLES[suit][rank];
      cards.push({
        id: `minor-${suit}-${String(RANK_NUMBER[rank]).padStart(2, "0")}-${rank}`,
        arcana: "minor",
        suit,
        rank,
        name: `${RANK_LABEL[rank]} of ${SUIT_LABEL[suit]}`,
        element: SUIT_ELEMENT[suit],
        meaning,
      });
    }
  }
  return cards;
}

export const MINOR_ARCANA: MinorCard[] = buildMinor();
