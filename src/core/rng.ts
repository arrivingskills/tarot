/**
 * Mulberry32 — small, fast, deterministic 32-bit PRNG.
 * Determinism is important: a reading can be reproduced from its seed.
 */
export interface Rng {
  /** Returns a float in [0, 1). */
  next(): number;
  /** Returns an integer in [min, max] inclusive. */
  nextInt(min: number, max: number): number;
  /** The seed used to construct this RNG (constant for the life of the instance). */
  readonly seed: number;
}

export function createRng(seed: number): Rng {
  let state = seed >>> 0;
  const next = (): number => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return {
    seed,
    next,
    nextInt(min, max) {
      return Math.floor(next() * (max - min + 1)) + min;
    },
  };
}

/** Generate a fresh seed from the host CSPRNG when available. */
export function freshSeed(): number {
  const buf = new Uint32Array(1);
  if (typeof crypto !== "undefined" && "getRandomValues" in crypto) {
    crypto.getRandomValues(buf);
    return buf[0];
  }
  return (Math.random() * 0x100000000) >>> 0;
}
