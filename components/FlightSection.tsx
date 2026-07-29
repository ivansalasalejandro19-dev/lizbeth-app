import { siteConfig } from "config/site";
import { useEffect, useState } from "react";

export default function FlightSection() {
  const [animProgress, setAnimProgress] = useState(0);
  const [checklist, setChecklist] = useState(siteConfig.flight.checklist.items);

  useEffect(() => {
    const handleScroll = () => {
      const el = document.getElementById("flight-section");
      if (el) {
        const rect = el.getBoundingClientRect();
        const progress = Math.min(
          Math.max((window.innerHeight - rect.top) / window.innerHeight, 0),
          1
        );
        setAnimProgress(progress);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleItem = (id: number) => {
    setChecklist((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      )
    );
  };

  const { origin, layover, destination } = siteConfig.flight;
  const cities = [origin, layover, destination];
  const colors = ["#ff6b9d", "#c44dff", "#ff9a56"];

  return (
    <section
      id="flight-section"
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
          fontSize: "clamp(1.8rem, 5vw, 2.5rem)",
          fontWeight: 300,
          color: "#fff",
          marginBottom: "0.3rem",
          textAlign: "center",
        }}
      >
        {siteConfig.flight.title} ✈️
      </h2>
      <p
        style={{
          color: "rgba(255,255,255,0.5)",
          fontSize: "0.9rem",
          marginBottom: "2rem",
          textAlign: "center",
        }}
      >
        {siteConfig.flight.subtitle}
      </p>

      <div
        style={{
          width: "100%",
          maxWidth: "700px",
          height: "250px",
        }}
      >
        <svg viewBox="0 0 700 250" style={{ width: "100%", height: "100%" }}>
          <defs>
            <linearGradient id="flGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#ff6b9d" />
              <stop offset="50%" stopColor="#c44dff" />
              <stop offset="100%" stopColor="#ff9a56" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <line
            x1="80"
            y1="125"
            x2="620"
            y2="125"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="2"
            strokeDasharray="6, 6"
          />
          <line
            x1="80"
            y1="125"
            x2={80 + 540 * animProgress}
            y2="125"
            stroke="url(#flGrad)"
            strokeWidth="3"
            strokeLinecap="round"
            filter="url(#glow)"
          />

          {cities.map((city, i) => {
            const x = 80 + i * 270;
            return (
              <g key={i}>
                <circle
                  cx={x}
                  cy={125}
                  r={animProgress >= i / 2 ? 9 : 5}
                  fill={
                    animProgress >= i / 2
                      ? colors[i]
                      : "rgba(255,255,255,0.2)"
                  }
                  stroke={colors[i]}
                  strokeWidth="2"
                  style={{ transition: "all 0.5s" }}
                >
                  <animate
                    attributeName="r"
                    values="5;9;5"
                    dur="2s"
                    repeatCount="indefinite"
                  />
                </circle>
                <text
                  x={x}
                  y={100}
                  textAnchor="middle"
                  fill={
                    animProgress >= i / 2
                      ? colors[i]
                      : "rgba(255,255,255,0.4)"
                  }
                  fontSize="13"
                  fontWeight="bold"
                >
                  {city.code}
                </text>
                <text
                  x={x}
                  y={150}
                  textAnchor="middle"
                  fill="rgba(255,255,255,0.5)"
                  fontSize="11"
                >
                  {city.city}
                </text>
              </g>
            );
          })}

          {animProgress > 0.1 && (
            <text
              x={80 + 540 * animProgress}
              y={115}
              textAnchor="middle"
              fill="#ff6b9d"
              fontSize="18"
              filter="url(#glow)"
            >
              ✈️
            </text>
          )}
        </svg>
      </div>

      <div
        style={{
          maxWidth: "600px",
          textAlign: "center",
          marginTop: "1.5rem",
          marginBottom: "2.5rem",
        }}
      >
        <div
          style={{
            width: "30px",
            height: "1px",
            background:
              "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
            margin: "0 auto 1rem",
          }}
        />
        <p
          style={{
            color: "rgba(255,255,255,0.6)",
            fontSize: "clamp(0.85rem, 2vw, 1rem)",
            lineHeight: 1.8,
            fontStyle: "italic",
          }}
        >
          {siteConfig.flight.message}
        </p>
      </div>

      <div
        style={{
          width: "100%",
          maxWidth: "500px",
          background: "rgba(255,255,255,0.03)",
          borderRadius: "16px",
          border: "1px solid rgba(255,255,255,0.06)",
          padding: "1.5rem",
        }}
      >
        <h3
          style={{
            textAlign: "center",
            color: "rgba(255,255,255,0.7)",
            fontSize: "1rem",
            fontWeight: 400,
            margin: "0 0 1.2rem",
          }}
        >
          📋 {siteConfig.flight.checklist.title}
        </h3>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "0.5rem",
          }}
        >
          {checklist.map((item) => (
            <div
              key={item.id}
              onClick={() => toggleItem(item.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                padding: "0.6rem 0.75rem",
                borderRadius: "10px",
                cursor: "pointer",
                background: item.done
                  ? "rgba(255,107,157,0.06)"
                  : "transparent",
                transition: "all 0.3s",
                opacity: item.done ? 0.6 : 1,
              }}
              onMouseEnter={(e) => {
                if (!item.done)
                  e.currentTarget.style.background =
                    "rgba(255,255,255,0.04)";
              }}
              onMouseLeave={(e) => {
                if (!item.done)
                  e.currentTarget.style.background = "transparent";
              }}
            >
              <div
                style={{
                  width: "20px",
                  height: "20px",
                  borderRadius: "50%",
                  border: `2px solid ${
                    item.done ? "#ff6b9d" : "rgba(255,255,255,0.2)"
                  }`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  transition: "all 0.3s",
                  background: item.done
                    ? "rgba(255,107,157,0.2)"
                    : "transparent",
                }}
              >
                {item.done && (
                  <span style={{ fontSize: "0.6rem", color: "#ff6b9d" }}>
                    ✓
                  </span>
                )}
              </div>
              <span
                style={{
                  color: item.done
                    ? "rgba(255,255,255,0.5)"
                    : "rgba(255,255,255,0.75)",
                  fontSize: "0.85rem",
                  textDecoration: item.done ? "line-through" : "none",
                  transition: "all 0.3s",
                }}
              >
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
