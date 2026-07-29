import { siteConfig } from "config/site";
import { useState, useEffect } from "react";

interface NavbarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

export default function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: scrolled ? "0.6rem 1rem" : "1rem 1rem",
          background: scrolled
            ? "rgba(10, 10, 15, 0.92)"
            : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled
            ? "1px solid rgba(255,255,255,0.05)"
            : "1px solid transparent",
          transition: "all 0.4s ease-out",
        }}
      >
        <div
          style={{
            maxWidth: "800px",
            margin: "0 auto",
            display: "flex",
            justifyContent: "center",
            gap: "0.25rem",
          }}
        >
          {siteConfig.nav.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              style={{
                padding: "0.5rem 1rem",
                border: "none",
                borderRadius: "12px",
                background:
                  activeSection === item.id
                    ? "rgba(255,107,157,0.15)"
                    : "transparent",
                color:
                  activeSection === item.id
                    ? "#ff6b9d"
                    : "rgba(255,255,255,0.5)",
                cursor: "pointer",
                fontSize: "0.8rem",
                display: "flex",
                alignItems: "center",
                gap: "0.4rem",
                transition: "all 0.3s ease-out",
                fontWeight: activeSection === item.id ? 500 : 300,
                letterSpacing: "0.5px",
              }}
              onMouseEnter={(e) => {
                if (activeSection !== item.id) {
                  e.currentTarget.style.color = "rgba(255,255,255,0.8)";
                  e.currentTarget.style.background =
                    "rgba(255,255,255,0.05)";
                }
              }}
              onMouseLeave={(e) => {
                if (activeSection !== item.id) {
                  e.currentTarget.style.color = "rgba(255,255,255,0.5)";
                  e.currentTarget.style.background = "transparent";
                }
              }}
            >
              <span>{item.icon}</span>
              <span
                style={{
                  display: "inline",
                }}
              >
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </nav>
      <div style={{ height: "70px" }} />
    </>
  );
}
