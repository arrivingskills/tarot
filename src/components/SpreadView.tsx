import type { Reading } from "../types/tarot";
import { CardView } from "./CardView";

interface Props {
  reading: Reading;
  revealedIndices: Set<number>;
  onRevealAt: (index: number) => void;
  onRevealAll: () => void;
}

export function SpreadView({ reading, revealedIndices, onRevealAt, onRevealAll }: Props) {
  const allRevealed = revealedIndices.size === reading.cards.length;
  return (
    <section className="spread">
      <header className="spread-header">
        <h2>{reading.spread.name}</h2>
        <p className="spread-desc">{reading.spread.description}</p>
        {reading.question && (
          <p className="spread-question">“{reading.question}”</p>
        )}
        {!allRevealed && (
          <button className="reveal-all" onClick={onRevealAll}>
            Reveal all
          </button>
        )}
      </header>
      <div className={`spread-grid layout-${reading.spread.id}`}>
        {reading.cards.map((d, i) => (
          <div key={i} className={`slot slot-${i}`}>
            <CardView
              drawn={d}
              revealed={revealedIndices.has(i)}
              onReveal={() => onRevealAt(i)}
            />
          </div>
        ))}
      </div>
      <footer className="spread-footer">
        <small>
          Reading id: <code>{reading.id}</code> · seed: <code>{reading.seed}</code>
        </small>
      </footer>
    </section>
  );
}
