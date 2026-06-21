import { scenes } from "@/lib/scenes";
import SequenceScene from "@/components/SequenceScene";
import MenuSection from "@/components/MenuSection";
import ChefSection from "@/components/ChefSection";
import ReservationForm from "@/components/ReservationForm";

const accent = "var(--accent, #c9a468)";
const text = "var(--text, #f0ebe0)";
const border = "var(--border, rgba(255,255,255,0.08))";
const borderGold = "var(--border-gold, rgba(201,164,104,0.25))";

function Nav() {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        right: 0,
        zIndex: 50,
        padding: "1.5rem 2rem",
        display: "flex",
        gap: "2rem",
      }}
    >
      {["Menü", "Chef", "Reservierung"].map((item) => (
        <a
          key={item}
          href={`#${item.toLowerCase()}`}
          style={{
            color: accent,
            fontSize: "0.68rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            textDecoration: "none",
            opacity: 0.85,
          }}
        >
          {item}
        </a>
      ))}
    </nav>
  );
}

function HeroOverlay() {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 5,
        width: "100%",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <p
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(4rem, 12vw, 10rem)",
          fontWeight: 300,
          color: text,
          letterSpacing: "0.05em",
          lineHeight: 1,
        }}
      >
        Zenith
      </p>
      <p
        style={{
          fontFamily: "'Playfair Display', serif",
          fontStyle: "italic",
          color: accent,
          fontSize: "clamp(0.9rem, 2vw, 1.25rem)",
          marginTop: "1rem",
          letterSpacing: "0.08em",
        }}
      >
        Wo Geschmack auf Kunst trifft.
      </p>
      <div
        style={{
          position: "absolute",
          bottom: "2rem",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.5rem",
        }}
      >
        <span style={{ color: accent, fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase" }}>
          Scrollen
        </span>
        <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
          <path d="M8 0v20M1 13l7 7 7-7" stroke="#c9a468" strokeWidth="1" strokeOpacity="0.7" />
        </svg>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer
      style={{
        background: "#030201",
        borderTop: `1px solid ${borderGold}`,
        padding: "3rem 2rem",
        textAlign: "center",
      }}
    >
      <p
        style={{
          fontFamily: "'Playfair Display', serif",
          fontStyle: "italic",
          fontSize: "1.5rem",
          color: accent,
          marginBottom: "1.5rem",
        }}
      >
        Zenith
      </p>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "3rem",
          flexWrap: "wrap",
          marginBottom: "2rem",
        }}
      >
        <div>
          <p style={{ color: text, fontSize: "0.8rem", lineHeight: 2 }}>Friedrichstraße 42</p>
          <p style={{ color: text, fontSize: "0.8rem", lineHeight: 2 }}>10117 Berlin</p>
          <p style={{ color: text, fontSize: "0.8rem", lineHeight: 2 }}>+49 30 1234567</p>
          <p style={{ color: text, fontSize: "0.8rem", lineHeight: 2 }}>reservierung@zenith-berlin.de</p>
        </div>
        <div>
          <p style={{ color: accent, fontSize: "0.8rem", lineHeight: 2 }}>Di–So · 18:00–23:00</p>
          <p style={{ color: "rgba(240,235,224,0.4)", fontSize: "0.8rem", lineHeight: 2 }}>Montag geschlossen</p>
          <p style={{ color: accent, fontSize: "0.9rem", marginTop: "0.5rem" }}>✦ Michelin</p>
        </div>
      </div>
      <div
        style={{
          borderTop: `1px solid ${border}`,
          paddingTop: "1.5rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          maxWidth: "600px",
          margin: "0 auto",
        }}
      >
        <p style={{ color: "rgba(240,235,224,0.2)", fontSize: "0.65rem" }}>
          © 2024 Zenith Restaurant GmbH
        </p>
        <div style={{ display: "flex", gap: "1.5rem" }}>
          <a href="/impressum" style={{ color: accent, fontSize: "0.65rem", textDecoration: "none" }}>Impressum</a>
          <a href="/datenschutz" style={{ color: accent, fontSize: "0.65rem", textDecoration: "none" }}>Datenschutz</a>
        </div>
      </div>
    </footer>
  );
}

export default function Page() {
  const firstScene = scenes[0];

  return (
    <main>
      <Nav />
      {firstScene.type === "sequence" && <HeroOverlay />}

      {scenes.map((scene) => {
        if (scene.type === "sequence") return <SequenceScene key={scene.id} scene={scene} />;
        if (scene.id === "menu") return <MenuSection key="menu" />;
        if (scene.id === "chef") return <ChefSection key="chef" />;
        if (scene.id === "reservation") return <ReservationForm key="reservation" />;
        return null;
      })}

      <Footer />
    </main>
  );
}
