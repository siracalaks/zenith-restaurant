"use client";
import { useEffect, useState } from "react";

const accent = "var(--accent, #c9a468)";
const text = "var(--text, #f0ebe0)";
const muted = "var(--muted, #9c8c78)";
const borderGold = "var(--border-gold, rgba(201,164,104,0.25))";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("zenith-cookie-consent")) {
      setVisible(true);
    }
  }, []);

  function accept() {
    localStorage.setItem("zenith-cookie-consent", "accepted");
    setVisible(false);
  }

  function decline() {
    localStorage.setItem("zenith-cookie-consent", "declined");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: "1.5rem",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 100,
        maxWidth: "560px",
        width: "calc(100% - 2rem)",
        background: "#0f0b07",
        border: `1px solid ${borderGold}`,
        borderRadius: "4px",
        padding: "1.5rem",
        display: "flex",
        alignItems: "center",
        gap: "1.5rem",
        flexWrap: "wrap",
      }}
    >
      <p style={{ color: muted, fontSize: "0.78rem", lineHeight: 1.6, flex: 1, minWidth: "200px" }}>
        Diese Website verwendet ausschließlich technisch notwendige Cookies gemäß{" "}
        <strong style={{ color: text }}>TTDSG § 25 Abs. 2</strong>.{" "}
        <a href="/datenschutz" style={{ color: accent, textDecoration: "none" }}>
          Datenschutz
        </a>
      </p>
      <div style={{ display: "flex", gap: "0.75rem" }}>
        <button
          onClick={decline}
          style={{
            background: "transparent",
            border: `1px solid rgba(255,255,255,0.12)`,
            borderRadius: "4px",
            color: muted,
            fontSize: "0.7rem",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            padding: "0.5rem 1rem",
            cursor: "pointer",
          }}
        >
          Ablehnen
        </button>
        <button
          onClick={accept}
          style={{
            background: "transparent",
            border: `1px solid ${accent}`,
            borderRadius: "4px",
            color: accent,
            fontSize: "0.7rem",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            padding: "0.5rem 1rem",
            cursor: "pointer",
          }}
        >
          Akzeptieren
        </button>
      </div>
    </div>
  );
}
