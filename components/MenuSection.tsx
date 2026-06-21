"use client";

const accent = "var(--accent, #c9a468)";
const text = "var(--text, #f0ebe0)";
const muted = "var(--muted, #9c8c78)";
const border = "var(--border, rgba(255,255,255,0.08))";
const borderGold = "var(--border-gold, rgba(201,164,104,0.25))";

const MENU = [
  {
    category: "Vorspeisen",
    items: [
      { name: "Tatar vom Rinderfilet", desc: "Kapern, Eigelb, Brioche", price: "€ 22" },
      { name: "Burrata mit Trüffelöl", desc: "Heirloom-Tomaten, Basilikumöl", price: "€ 19" },
      { name: "Jakobsmuscheln", desc: "Erbsenpüree, Pancetta, Zitrone", price: "€ 28" },
    ],
  },
  {
    category: "Hauptspeisen",
    items: [
      { name: "Dry Aged Entrecôte", desc: "250g, Sauce Béarnaise, Pommes frites", price: "€ 58" },
      { name: "Kabeljau auf Safranrisotto", desc: "Chorizo, Muscheln, Petersilienöl", price: "€ 46" },
      { name: "Lammrücken Provençal", desc: "Ratatouille, Thymian-Jus", price: "€ 52" },
      { name: "Pilzravioli", desc: "Steinpilze, Parmesan, Salbei-Butter", price: "€ 38" },
    ],
  },
  {
    category: "Desserts",
    items: [
      { name: "Soufflé au Chocolat", desc: "Valrhona 70%, Vanilleeis", price: "€ 16" },
      { name: "Crème Brûlée", desc: "Madagaskar-Vanille, Himbeersorbet", price: "€ 14" },
      { name: "Käseauswahl", desc: "Affinage, Feigensenf, Walnussbrot", price: "€ 22" },
    ],
  },
];

export default function MenuSection() {
  return (
    <section
      id="menü"
      style={{
        background: "#080604",
        borderTop: `1px solid ${borderGold}`,
        padding: "8rem 2rem",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <p
          style={{
            color: accent,
            fontSize: "0.68rem",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            marginBottom: "1rem",
          }}
        >
          Unsere Küche
        </p>
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            color: text,
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            fontWeight: 300,
            marginBottom: "4rem",
          }}
        >
          Moderne Europäische Küche
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "4rem",
          }}
        >
          {MENU.map((col) => (
            <div key={col.category}>
              <h3
                style={{
                  fontFamily: "'Playfair Display', serif",
                  color: accent,
                  fontSize: "1.1rem",
                  fontWeight: 400,
                  marginBottom: "2rem",
                  paddingBottom: "0.75rem",
                  borderBottom: `1px solid ${borderGold}`,
                }}
              >
                {col.category}
              </h3>
              {col.items.map((item, i) => (
                <div
                  key={item.name}
                  style={{
                    paddingBottom: "1.25rem",
                    marginBottom: "1.25rem",
                    borderBottom: i < col.items.length - 1 ? `1px solid ${border}` : "none",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "1rem" }}>
                    <span style={{ color: text, fontSize: "0.95rem" }}>{item.name}</span>
                    <span style={{ color: accent, fontSize: "0.85rem", whiteSpace: "nowrap", opacity: 0.8 }}>
                      {item.price}
                    </span>
                  </div>
                  <p style={{ color: muted, fontSize: "0.75rem", marginTop: "0.3rem", letterSpacing: "0.02em" }}>
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          ))}
        </div>

        <p style={{ color: muted, fontSize: "0.7rem", marginTop: "3rem", letterSpacing: "0.05em" }}>
          ✦ Alle Gerichte werden mit saisonalen Zutaten aus regionalem Anbau zubereitet.
        </p>
      </div>
    </section>
  );
}
