import { useMemo, useState } from "react";
import { SPREADS, findSpreadById } from "./data/spreads";
import { createReading } from "./core/reading";
import type { Reading } from "./types/tarot";
import { SpreadView } from "./components/SpreadView";

export default function App() {
  const [spreadId, setSpreadId] = useState<string>(SPREADS[1].id); // three-card default
  const [question, setQuestion] = useState<string>("");
  const [allowReversals, setAllowReversals] = useState<boolean>(true);
  const [reading, setReading] = useState<Reading | null>(null);
  const [revealed, setRevealed] = useState<Set<number>>(new Set());

  const spread = useMemo(() => findSpreadById(spreadId) ?? SPREADS[0], [spreadId]);

  const drawReading = () => {
    const r = createReading({
      spread,
      question: question.trim() || undefined,
      reversalChance: allowReversals ? 0.5 : 0,
    });
    setReading(r);
    setRevealed(new Set());
  };

  const revealAt = (i: number) =>
    setRevealed((prev) => {
      const next = new Set(prev);
      next.add(i);
      return next;
    });

  const revealAll = () => {
    if (!reading) return;
    setRevealed(new Set(reading.cards.map((_, i) => i)));
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>✶ Tarot</h1>
        <p className="tagline">A modular deck for reflection and reading.</p>
      </header>

      <section className="controls">
        <label className="field">
          <span>Spread</span>
          <select value={spreadId} onChange={(e) => setSpreadId(e.target.value)}>
            {SPREADS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.positions.length} card{s.positions.length === 1 ? "" : "s"})
              </option>
            ))}
          </select>
        </label>

        <label className="field field-grow">
          <span>Question (optional)</span>
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="What should I focus on today?"
          />
        </label>

        <label className="field field-check">
          <input
            type="checkbox"
            checked={allowReversals}
            onChange={(e) => setAllowReversals(e.target.checked)}
          />
          <span>Allow reversals</span>
        </label>

        <button className="primary" onClick={drawReading}>
          {reading ? "Draw again" : "Draw"}
        </button>
      </section>

      {reading ? (
        <SpreadView
          reading={reading}
          revealedIndices={revealed}
          onRevealAt={revealAt}
          onRevealAll={revealAll}
        />
      ) : (
        <section className="empty">
          <p>Select a spread, optionally ask a question, then draw to begin.</p>
        </section>
      )}

      <footer className="app-footer">
        <small>78-card Rider-Waite-Smith deck · deterministic seedable readings</small>
      </footer>
    </div>
  );
}
