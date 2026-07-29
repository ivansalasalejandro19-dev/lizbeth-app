import { siteConfig } from "config/site";
import { useState, useEffect, useCallback } from "react";

interface Card {
  uid: number;
  emoji: string;
  label: string;
  matched: boolean;
  flipped: boolean;
}

export default function GamePuzzle() {
  const [cards, setCards] = useState<Card[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState(0);
  const [moves, setMoves] = useState(0);
  const [complete, setComplete] = useState(false);
  const [checking, setChecking] = useState(false);

  const init = useCallback(() => {
    const pairs = siteConfig.puzzle.cards;
    const deck: Card[] = [];
    pairs.forEach((c) => {
      deck.push({
        uid: deck.length,
        emoji: c.emoji,
        label: c.label,
        matched: false,
        flipped: false,
      });
      deck.push({
        uid: deck.length,
        emoji: c.emoji,
        label: c.label,
        matched: false,
        flipped: false,
      });
    });
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    setCards(deck);
    setFlipped([]);
    setMatched(0);
    setMoves(0);
    setComplete(false);
    setChecking(false);
  }, []);

  useEffect(() => {
    init();
  }, [init]);

  const handleFlip = (index: number) => {
    if (checking) return;
    if (cards[index].matched || cards[index].flipped) return;
    if (flipped.length >= 2) return;

    const next = [...cards];
    next[index] = { ...next[index], flipped: true };
    setCards(next);
    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setChecking(true);
      setMoves((m) => m + 1);
      const [a, b] = newFlipped;
      if (cards[a].label === cards[b].label) {
        setTimeout(() => {
          setCards((prev) => {
            const c = [...prev];
            c[a] = { ...c[a], matched: true };
            c[b] = { ...c[b], matched: true };
            return c;
          });
          setMatched((m) => {
            const total = m + 2;
            if (total === cards.length) setComplete(true);
            return total;
          });
          setFlipped([]);
          setChecking(false);
        }, 400);
      } else {
        setTimeout(() => {
          setCards((prev) => {
            const c = [...prev];
            c[a] = { ...c[a], flipped: false };
            c[b] = { ...c[b], flipped: false };
            return c;
          });
          setFlipped([]);
          setChecking(false);
        }, 800);
      }
    }
  };

  const cols = Math.min(4, Math.ceil(Math.sqrt(cards.length)));

  return (
    <section
      style={{
        minHeight: "100vh",
        padding: "4rem 2rem",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <h2
        style={{
          fontSize: "clamp(1.5rem, 4vw, 2.2rem)",
          fontWeight: 300,
          color: "#fff",
          textAlign: "center",
          marginBottom: "0.3rem",
        }}
      >
        {siteConfig.puzzle.title} 🧩
      </h2>
      <p
        style={{
          color: "rgba(255,255,255,0.5)",
          textAlign: "center",
          fontSize: "0.85rem",
          marginBottom: "0.5rem",
        }}
      >
        {siteConfig.puzzle.subtitle}
      </p>
      <p
        style={{
          color: "rgba(255,255,255,0.3)",
          fontSize: "0.75rem",
          marginBottom: "1.5rem",
        }}
      >
        Movimientos: {moves} | {matched}/{cards.length}
      </p>

      {complete && (
        <div
          style={{
            textAlign: "center",
            marginBottom: "1.5rem",
            padding: "1.2rem 2rem",
            background: "rgba(255,107,157,0.08)",
            borderRadius: "14px",
            border: "1px solid rgba(255,107,157,0.25)",
          }}
        >
          <p style={{ color: "#ff6b9d", fontSize: "1.3rem", margin: 0 }}>
            🎉 ¡Completaste el juego! 🎉
          </p>
          <p
            style={{
              color: "rgba(255,255,255,0.5)",
              fontSize: "0.8rem",
              marginTop: "0.4rem",
            }}
          >
            Como nuestro amor, cada par perfecto
          </p>
          <button
            onClick={init}
            style={{
              marginTop: "0.8rem",
              padding: "0.5rem 1.5rem",
              border: "1px solid rgba(255,107,157,0.3)",
              borderRadius: "8px",
              background: "transparent",
              color: "#ff6b9d",
              cursor: "pointer",
              fontSize: "0.85rem",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background =
                "rgba(255,107,157,0.12)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "transparent")
            }
          >
            Jugar de nuevo
          </button>
        </div>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gap: "0.6rem",
          maxWidth: "450px",
          width: "100%",
        }}
      >
        {cards.map((card, i) => (
          <button
            key={card.uid}
            onClick={() => handleFlip(i)}
            disabled={card.matched || card.flipped || checking}
            style={{
              aspectRatio: "1",
              borderRadius: "12px",
              border: `1px solid ${
                card.matched
                  ? "rgba(255,107,157,0.3)"
                  : card.flipped
                  ? "rgba(196,77,255,0.3)"
                  : "rgba(255,255,255,0.08)"
              }`,
              background: card.matched
                ? "rgba(255,107,157,0.08)"
                : card.flipped
                ? "rgba(196,77,255,0.08)"
                : "rgba(255,255,255,0.03)",
              cursor: card.matched ? "default" : "pointer",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.3s ease-out",
              fontSize: card.flipped || card.matched ? "1.8rem" : "1.2rem",
              color: "rgba(255,255,255,0.25)",
              padding: "0.25rem",
            }}
            onMouseEnter={(e) => {
              if (!card.matched && !card.flipped) {
                e.currentTarget.style.borderColor =
                  "rgba(255,107,157,0.25)";
                e.currentTarget.style.transform = "scale(1.05)";
              }
            }}
            onMouseLeave={(e) => {
              if (!card.matched && !card.flipped) {
                e.currentTarget.style.borderColor =
                  "rgba(255,255,255,0.08)";
                e.currentTarget.style.transform = "scale(1)";
              }
            }}
          >
            {card.flipped || card.matched ? (
              <>
                <span>{card.emoji}</span>
                <span
                  style={{
                    fontSize: "0.45rem",
                    marginTop: "2px",
                    color: "rgba(255,255,255,0.35)",
                  }}
                >
                  {card.label}
                </span>
              </>
            ) : (
              <span>?</span>
            )}
          </button>
        ))}
      </div>
    </section>
  );
}
