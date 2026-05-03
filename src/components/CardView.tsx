import type { DrawnCard } from "../types/tarot";
import { meaningFor } from "../core/reading";

interface Props {
  drawn: DrawnCard;
  revealed: boolean;
  onReveal?: () => void;
}

function suitGlyph(card: DrawnCard["card"]): string {
  if (card.arcana === "major") return "✦";
  switch (card.suit) {
    case "wands": return "🜂";
    case "cups": return "🜄";
    case "swords": return "🜁";
    case "pentacles": return "🜃";
  }
}

export function CardView({ drawn, revealed, onReveal }: Props) {
  const { card, orientation, position } = drawn;
  const reversed = orientation === "reversed";

  return (
    <div className={`card ${revealed ? "revealed" : "facedown"}`}>
      <div className="card-position">
        <span className="position-index">{position.index + 1}</span>
        <span className="position-name">{position.name}</span>
      </div>

      {!revealed ? (
        <button className="card-back" onClick={onReveal} aria-label={`Reveal ${position.name}`}>
          <span className="card-back-mark">✶</span>
        </button>
      ) : (
        <div className={`card-face ${reversed ? "reversed" : ""}`}>
          <div className="card-glyph">{suitGlyph(card)}</div>
          <div className="card-name">{card.name}</div>
          <div className="card-orientation">
            {reversed ? "Reversed" : "Upright"}
          </div>
          <div className="card-meaning">{meaningFor(drawn)}</div>
          <div className="card-keywords">
            {card.meaning.keywords.map((k) => (
              <span className="keyword" key={k}>{k}</span>
            ))}
          </div>
          <div className="card-position-detail">{position.description}</div>
        </div>
      )}
    </div>
  );
}
