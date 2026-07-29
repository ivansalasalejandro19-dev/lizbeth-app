import { siteConfig } from "config/site";
import { useEffect, useState } from "react";
import TimeTogether from "./TimeTogether";

export default function Inicio() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div>
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "2rem",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(255, 107, 157, 0.12) 0%, transparent 70%)",
            transform: "translate(-50%, -50%)",
            animation: "pulse 3s ease-in-out infinite",
          }}
        />

        <style>{`
          @keyframes pulse {
            0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.5; }
            50% { transform: translate(-50%, -50%) scale(1.3); opacity: 0.8; }
          }
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-12px); }
          }
        `}</style>

        <div
          style={{
            position: "relative",
            zIndex: 2,
            textAlign: "center",
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(40px)",
            transition: "all 1s ease-out",
          }}
        >
          <div
            style={{
              fontSize: "1.1rem",
              color: "rgba(255,255,255,0.6)",
              letterSpacing: "4px",
              textTransform: "uppercase",
              marginBottom: "1rem",
            }}
          >
            {siteConfig.coupleName}
          </div>

          <h1
            style={{
              fontSize: "clamp(3rem, 12vw, 7rem)",
              fontWeight: 300,
              background:
                "linear-gradient(135deg, #ff6b9d, #c44dff, #ff6b9d)",
              backgroundSize: "200% 200%",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              animation: "float 4s ease-in-out infinite",
              margin: "0 0 0.5rem",
              lineHeight: 1.2,
            }}
          >
            {siteConfig.inicio.heroName}
          </h1>

          <div
            style={{
              width: "60px",
              height: "2px",
              background:
                "linear-gradient(90deg, transparent, #ff6b9d, transparent)",
              margin: "1.5rem auto",
            }}
          />

          <p
            style={{
              fontSize: "clamp(1rem, 3vw, 1.3rem)",
              color: "rgba(255,255,255,0.8)",
              maxWidth: "500px",
              lineHeight: 1.8,
              margin: "0 auto",
              fontWeight: 300,
              letterSpacing: "1px",
            }}
          >
            {siteConfig.inicio.heroTitle}
          </p>

          <p
            style={{
              fontSize: "clamp(0.8rem, 2vw, 0.95rem)",
              color: "rgba(255,255,255,0.45)",
              marginTop: "0.8rem",
              fontStyle: "italic",
            }}
          >
            {siteConfig.inicio.heroSubtitle}
          </p>
        </div>
      </section>

      <TimeTogether />
    </div>
  );
}
