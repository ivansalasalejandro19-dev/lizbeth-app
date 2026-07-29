import { siteConfig } from "config/site";
import { useState, useEffect, useCallback } from "react";

export default function Memories() {
  const [selected, setSelected] = useState<number | null>(null);
  const [imgErrors, setImgErrors] = useState<Set<number>>(new Set());

  const closeModal = useCallback(() => setSelected(null), []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [closeModal]);

  const photos = siteConfig.memories.photos;

  return (
    <section
      style={{
        minHeight: "100vh",
        padding: "4rem 2rem",
      }}
    >
      <h2
        style={{
          fontSize: "clamp(1.8rem, 5vw, 2.5rem)",
          fontWeight: 300,
          color: "#fff",
          textAlign: "center",
          marginBottom: "0.3rem",
        }}
      >
        {siteConfig.memories.title} 📸
      </h2>
      <p
        style={{
          color: "rgba(255,255,255,0.5)",
          textAlign: "center",
          fontSize: "0.9rem",
          marginBottom: "2rem",
        }}
      >
        {siteConfig.memories.subtitle}
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
          gap: "0.8rem",
          maxWidth: "900px",
          margin: "0 auto",
        }}
      >
        {photos.map((photo, i) => (
          <div
            key={i}
            onClick={() => setSelected(i)}
            style={{
              aspectRatio: "1",
              borderRadius: "12px",
              overflow: "hidden",
              cursor: "pointer",
              position: "relative",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.06)",
              transition: "all 0.3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.04)";
              e.currentTarget.style.borderColor =
                "rgba(255,107,157,0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.borderColor =
                "rgba(255,255,255,0.06)";
            }}
          >
            {imgErrors.has(i) ? (
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "2.5rem",
                }}
              >
                {["💕", "❤️", "🌹", "💋", "🌟", "🌙", "🎶", "💍"][i % 8]}
              </div>
            ) : (
              <img
                src={photo.src}
                alt={photo.alt}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
                onError={() =>
                  setImgErrors((prev) => new Set(prev).add(i))
                }
              />
            )}
          </div>
        ))}
      </div>

      <div
        style={{
          maxWidth: "550px",
          margin: "3rem auto 0",
          padding: "2rem",
          borderRadius: "16px",
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <h3
          style={{
            textAlign: "center",
            color: "#ff6b9d",
            fontSize: "1.1rem",
            fontWeight: 400,
            margin: "0 0 1.2rem",
          }}
        >
          {siteConfig.memories.poem.title} 💌
        </h3>
        <div
          style={{
            whiteSpace: "pre-line",
            color: "rgba(255,255,255,0.7)",
            lineHeight: 2,
            fontSize: "clamp(0.85rem, 2vw, 0.95rem)",
            fontWeight: 300,
            textAlign: "center",
          }}
        >
          {siteConfig.memories.poem.content}
        </div>
      </div>

      {selected !== null && (
        <div
          onClick={closeModal}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.92)",
            zIndex: 1000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            padding: "2rem",
            animation: "fadeIn 0.2s ease-out",
          }}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              closeModal();
            }}
            style={{
              position: "absolute",
              top: "1rem",
              right: "1.5rem",
              background: "none",
              border: "none",
              color: "#fff",
              fontSize: "1.8rem",
              cursor: "pointer",
              zIndex: 1001,
              opacity: 0.7,
            }}
          >
            ✕
          </button>
          <div style={{ maxWidth: "85vw", maxHeight: "85vh", textAlign: "center" }}>
            {imgErrors.has(selected) ? (
              <div style={{ fontSize: "5rem", padding: "2rem" }}>
                {["💕", "❤️", "🌹", "💋", "🌟", "🌙", "🎶", "💍"][
                  selected % 8
                ]}
              </div>
            ) : (
              <img
                src={photos[selected].src}
                alt={photos[selected].alt}
                style={{
                  maxWidth: "85vw",
                  maxHeight: "75vh",
                  borderRadius: "10px",
                  objectFit: "contain",
                }}
              />
            )}
            <p
              style={{
                color: "rgba(255,255,255,0.6)",
                marginTop: "0.8rem",
                fontSize: "0.9rem",
              }}
            >
              {photos[selected].alt}
            </p>
          </div>
          <style>{`
            @keyframes fadeIn {
              from { opacity: 0; }
              to { opacity: 1; }
            }
          `}</style>
        </div>
      )}
    </section>
  );
}
