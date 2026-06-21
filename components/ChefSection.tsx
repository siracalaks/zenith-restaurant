"use client";

const accent = "var(--accent, #c9a468)";
const text = "var(--text, #f0ebe0)";
const muted = "var(--muted, #9c8c78)";
const borderGold = "var(--border-gold, rgba(201,164,104,0.25))";

export default function ChefSection() {
  return (
    <section
      id="chef"
      style={{
        background: "#050402",
        borderTop: `1px solid ${borderGold}`,
        padding: "8rem 2rem",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "5rem",
          alignItems: "center",
        }}
      >
        <div>
          <p
            style={{
              color: accent,
              fontSize: "0.68rem",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              marginBottom: "1rem",
            }}
          >
            Der Chef
          </p>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              color: text,
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 300,
              marginBottom: "0.5rem",
            }}
          >
            Lucas Brenner
          </h2>
          <p
            style={{
              fontFamily: "'Playfair Display', serif",
              fontStyle: "italic",
              color: accent,
              fontSize: "1rem",
              marginBottom: "2rem",
            }}
          >
            Executive Chef & Patron
          </p>
          <p
            style={{
              color: muted,
              fontSize: "0.9rem",
              lineHeight: 1.8,
              marginBottom: "1.5rem",
            }}
          >
            Lucas Brenner steht seit über 15 Jahren am Herd der europäischen Spitzengastronomie.
            Ausgebildet bei Alain Ducasse in Paris und später Küchenchef im Drei-Sterne-Restaurant
            &quot;Aubergine&quot; in München, verfolgt er in Zenith eine klare Philosophie:
            ehrliche Produkte, präzise Technik, emotionaler Genuss.
          </p>
          <p
            style={{
              color: muted,
              fontSize: "0.9rem",
              lineHeight: 1.8,
            }}
          >
            Seit der Eröffnung 2019 hält Zenith seinen Michelin-Stern — eine Anerkennung, die
            Brenner nicht als Ziel, sondern als Versprechen an seine Gäste versteht.
          </p>

          <div
            style={{
              marginTop: "2.5rem",
              paddingTop: "2rem",
              borderTop: `1px solid ${borderGold}`,
              display: "flex",
              gap: "3rem",
            }}
          >
            {[
              { label: "Jahre Erfahrung", value: "15+" },
              { label: "Michelin-Sterne", value: "✦ 1" },
              { label: "Plätze", value: "64" },
            ].map((stat) => (
              <div key={stat.label}>
                <p style={{ color: text, fontFamily: "'Playfair Display', serif", fontSize: "1.75rem", fontWeight: 300 }}>
                  {stat.value}
                </p>
                <p style={{ color: muted, fontSize: "0.65rem", letterSpacing: "0.12em", textTransform: "uppercase", marginTop: "0.25rem" }}>
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            aspectRatio: "3/4",
            background: "rgba(201,164,104,0.06)",
            border: `1px solid ${borderGold}`,
            borderRadius: "2px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <p style={{ color: accent, fontFamily: "'Playfair Display', serif", fontStyle: "italic", fontSize: "1.1rem" }}>
              Lucas Brenner
            </p>
            <p style={{ color: muted, fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", marginTop: "0.5rem" }}>
              Foto folgt
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
