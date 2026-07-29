import { siteConfig } from "config/site";

export default function Footer() {
  const formatDate = (day: number, month: number) => {
    const m = [
      "Enero","Febrero","Marzo","Abril","Mayo","Junio",
      "Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre",
    ];
    return `${day} de ${m[month - 1]}`;
  };

  return (
    <footer
      style={{
        padding: "3rem 2rem 1.5rem",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        textAlign: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "1.5rem",
          flexWrap: "wrap",
          marginBottom: "2rem",
        }}
      >
        <div
          style={{
            padding: "0.6rem 1.2rem",
            background: "rgba(255,107,157,0.05)",
            borderRadius: "10px",
            border: "1px solid rgba(255,107,157,0.12)",
          }}
        >
          <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.8rem" }}>
            {siteConfig.footer.herBirthdayLabel}
          </span>
          <br />
          <span style={{ color: "#ff6b9d", fontSize: "0.7rem" }}>
            {formatDate(siteConfig.herBirthday.day, siteConfig.herBirthday.month)}
          </span>
        </div>
        <div
          style={{
            padding: "0.6rem 1.2rem",
            background: "rgba(196,77,255,0.05)",
            borderRadius: "10px",
            border: "1px solid rgba(196,77,255,0.12)",
          }}
        >
          <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.8rem" }}>
            {siteConfig.footer.hisBirthdayLabel}
          </span>
          <br />
          <span style={{ color: "#c44dff", fontSize: "0.7rem" }}>
            {formatDate(siteConfig.hisBirthday.day, siteConfig.hisBirthday.month)}
          </span>
        </div>
      </div>

      <div
        style={{
          width: "30px",
          height: "1px",
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)",
          margin: "0 auto 1.2rem",
        }}
      />

      <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.75rem", lineHeight: 1.8 }}>
        {siteConfig.footer.message}
      </p>
      <p style={{ color: "rgba(255,255,255,0.15)", fontSize: "0.65rem", marginTop: "0.5rem" }}>
        <span style={{ color: "#ff6b9d" }}>{siteConfig.coupleName}</span> &mdash; el amor no tiene fronteras
      </p>
    </footer>
  );
}
