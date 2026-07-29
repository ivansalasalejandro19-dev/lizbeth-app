import { siteConfig } from "config/site";
import { useState, useEffect } from "react";

interface TimeDiff {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function TimeTogether() {
  const [diff, setDiff] = useState<TimeDiff>({
    years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0,
  });

  useEffect(() => {
    const start = new Date(
      siteConfig.togetherSince.year,
      siteConfig.togetherSince.month - 1,
      siteConfig.togetherSince.day
    ).getTime();

    const calc = () => {
      const now = new Date().getTime();
      let totalSeconds = Math.floor((now - start) / 1000);

      const years = Math.floor(totalSeconds / (365.25 * 24 * 3600));
      totalSeconds -= years * 365.25 * 24 * 3600;
      const months = Math.floor(totalSeconds / (30.44 * 24 * 3600));
      totalSeconds -= months * 30.44 * 24 * 3600;
      const days = Math.floor(totalSeconds / (24 * 3600));
      totalSeconds -= days * 24 * 3600;
      const hours = Math.floor(totalSeconds / 3600);
      totalSeconds -= hours * 3600;
      const minutes = Math.floor(totalSeconds / 60);
      const seconds = totalSeconds % 60;

      setDiff({ years, months, days, hours, minutes, seconds });
    };

    calc();
    const interval = setInterval(calc, 1000);
    return () => clearInterval(interval);
  }, []);

  const units = [
    { label: "Años", value: diff.years },
    { label: "Meses", value: diff.months },
    { label: "Días", value: diff.days },
    { label: "Horas", value: diff.hours },
    { label: "Min", value: diff.minutes },
    { label: "Seg", value: diff.seconds },
  ];

  return (
    <section
      style={{
        minHeight: "60vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "4rem 2rem",
        position: "relative",
      }}
    >
      <h2
        style={{
          fontSize: "clamp(1.5rem, 4vw, 2.2rem)",
          fontWeight: 300,
          color: "#fff",
          textAlign: "center",
          marginBottom: "0.5rem",
        }}
      >
        {siteConfig.inicio.togetherTitle}
      </h2>
      <p
        style={{
          color: "rgba(255,255,255,0.5)",
          textAlign: "center",
          fontSize: "0.9rem",
          marginBottom: "3rem",
        }}
      >
        {siteConfig.inicio.togetherMessage}
      </p>

      <div
        style={{
          display: "flex",
          gap: "0.75rem",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        {units.map((unit, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "0.4rem",
            }}
          >
            <div
              style={{
                width: "75px",
                height: "85px",
                background: "rgba(255,255,255,0.04)",
                borderRadius: "14px",
                border: "1px solid rgba(255,255,255,0.06)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <span
                style={{
                  fontSize: "clamp(1.6rem, 4vw, 2.2rem)",
                  fontWeight: 300,
                  color: "#fff",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {String(unit.value).padStart(2, "0")}
              </span>
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: "2px",
                  background:
                    i % 2 === 0
                      ? "linear-gradient(90deg, #ff6b9d, #c44dff)"
                      : "linear-gradient(90deg, #c44dff, #ff6b9d)",
                }}
              />
            </div>
            <span
              style={{
                color: "rgba(255,255,255,0.35)",
                fontSize: "0.65rem",
                textTransform: "uppercase",
                letterSpacing: "1.5px",
              }}
            >
              {unit.label}
            </span>
          </div>
        ))}
      </div>

      <p
        style={{
          color: "rgba(255,255,255,0.2)",
          fontSize: "0.75rem",
          marginTop: "2rem",
          fontStyle: "italic",
        }}
      >
        Desde el {siteConfig.togetherSince.day}/{siteConfig.togetherSince.month}/{siteConfig.togetherSince.year}
      </p>
    </section>
  );
}
