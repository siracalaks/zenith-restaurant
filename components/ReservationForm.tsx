"use client";
import { useState } from "react";

const accent = "var(--accent, #c9a468)";
const text = "var(--text, #f0ebe0)";
const muted = "var(--muted, #9c8c78)";
const card = "var(--card, rgba(255,255,255,0.04))";
const borderGold = "var(--border-gold, rgba(201,164,104,0.25))";

const inputStyle: React.CSSProperties = {
  width: "100%",
  background: card,
  border: `1px solid ${borderGold}`,
  borderRadius: "4px",
  padding: "0.85rem 1rem",
  color: text,
  fontSize: "0.9rem",
  fontFamily: "Inter, sans-serif",
  outline: "none",
};

export default function ReservationForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [consent, setConsent] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!consent) return;
    setStatus("sending");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch("/api/reservation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="reservierung"
      style={{
        background: "#080604",
        borderTop: `1px solid ${borderGold}`,
        padding: "8rem 2rem",
      }}
    >
      <div style={{ maxWidth: "560px", margin: "0 auto" }}>
        <p
          style={{
            color: accent,
            fontSize: "0.68rem",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            marginBottom: "1rem",
          }}
        >
          Tisch Reservieren
        </p>
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            color: text,
            fontSize: "clamp(2rem, 5vw, 3rem)",
            fontWeight: 300,
            marginBottom: "0.75rem",
          }}
        >
          Reservierung
        </h2>
        <p style={{ color: muted, fontSize: "0.85rem", lineHeight: 1.7, marginBottom: "3rem" }}>
          Unser Team meldet sich innerhalb von 24 Stunden zur Bestätigung.
        </p>

        {status === "sent" ? (
          <div
            style={{
              padding: "2rem",
              border: `1px solid ${borderGold}`,
              borderRadius: "4px",
              textAlign: "center",
            }}
          >
            <p style={{ color: accent, fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", fontWeight: 300 }}>
              Vielen Dank!
            </p>
            <p style={{ color: muted, fontSize: "0.85rem", marginTop: "0.75rem" }}>
              Wir bestätigen Ihre Reservierung in Kürze.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
              <div>
                <label style={{ color: muted, fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", display: "block", marginBottom: "0.5rem" }}>
                  Name
                </label>
                <input name="name" required style={inputStyle} placeholder="Ihr Name" />
              </div>
              <div>
                <label style={{ color: muted, fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", display: "block", marginBottom: "0.5rem" }}>
                  E-Mail
                </label>
                <input name="email" type="email" required style={inputStyle} placeholder="name@beispiel.de" />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
              <div>
                <label style={{ color: muted, fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", display: "block", marginBottom: "0.5rem" }}>
                  Datum
                </label>
                <input name="date" type="date" required style={inputStyle} />
              </div>
              <div>
                <label style={{ color: muted, fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", display: "block", marginBottom: "0.5rem" }}>
                  Personen
                </label>
                <select name="guests" required style={{ ...inputStyle, cursor: "pointer" }}>
                  {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n} style={{ background: "#060402" }}>
                      {n} {n === 1 ? "Person" : "Personen"}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label style={{ color: muted, fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", display: "block", marginBottom: "0.5rem" }}>
                Nachricht (optional)
              </label>
              <textarea
                name="message"
                rows={3}
                style={{ ...inputStyle, resize: "vertical" }}
                placeholder="Besondere Wünsche, Allergien..."
              />
            </div>

            <label style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem", cursor: "pointer" }}>
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                style={{ marginTop: "2px", accentColor: "#c9a468" }}
              />
              <span style={{ color: muted, fontSize: "0.75rem", lineHeight: 1.6 }}>
                Ich stimme der Verarbeitung meiner Daten zur Bearbeitung der Reservierungsanfrage
                gemäß unserer{" "}
                <a href="/datenschutz" style={{ color: accent, textDecoration: "none" }}>
                  Datenschutzerklärung
                </a>{" "}
                zu.
              </span>
            </label>

            <button
              type="submit"
              disabled={!consent || status === "sending"}
              style={{
                background: "transparent",
                border: `1px solid ${accent}`,
                borderRadius: "4px",
                color: accent,
                fontFamily: "Inter, sans-serif",
                fontSize: "0.75rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                padding: "1rem 2rem",
                cursor: consent && status !== "sending" ? "pointer" : "not-allowed",
                opacity: consent ? 1 : 0.4,
                transition: "background 0.2s, color 0.2s",
              }}
              onMouseEnter={(e) => {
                if (!consent) return;
                (e.target as HTMLButtonElement).style.background = "#c9a468";
                (e.target as HTMLButtonElement).style.color = "#060402";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLButtonElement).style.background = "transparent";
                (e.target as HTMLButtonElement).style.color = accent;
              }}
            >
              {status === "sending" ? "Wird gesendet..." : "Tisch reservieren"}
            </button>

            {status === "error" && (
              <p style={{ color: "#e57373", fontSize: "0.8rem" }}>
                Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut oder rufen Sie uns an.
              </p>
            )}
          </form>
        )}

        <p style={{ color: muted, fontSize: "0.7rem", marginTop: "2rem", textAlign: "center" }}>
          Di–So · 18:00–23:00 · +49 30 1234567
        </p>
      </div>
    </section>
  );
}
