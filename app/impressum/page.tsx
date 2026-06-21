const accent = "var(--accent, #c9a468)";
const text = "var(--text, #f0ebe0)";
const muted = "var(--muted, #9c8c78)";

export const metadata = { title: "Impressum — Zenith Restaurant Berlin" };

function H3({ children }: { children: string }) {
  return (
    <h3 style={{ fontFamily: "'Playfair Display', serif", color: accent, fontSize: "1rem", fontWeight: 400, margin: "2rem 0 0.5rem" }}>
      {children}
    </h3>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return <p style={{ color: muted, fontSize: "0.85rem", lineHeight: 1.8, marginBottom: "0.5rem" }}>{children}</p>;
}

export default function Impressum() {
  return (
    <main style={{ background: "var(--bg, #060402)", minHeight: "100vh", padding: "8rem 2rem 4rem" }}>
      <div style={{ maxWidth: "680px", margin: "0 auto" }}>
        <a href="/" style={{ color: accent, fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", textDecoration: "none", display: "block", marginBottom: "3rem" }}>
          ← Zurück
        </a>
        <h1 style={{ fontFamily: "'Playfair Display', serif", color: text, fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 300, marginBottom: "0.5rem" }}>
          Impressum
        </h1>
        <p style={{ color: muted, fontSize: "0.75rem", marginBottom: "3rem" }}>Angaben gemäß § 5 TMG</p>

        <H3>Angaben gemäß § 5 TMG</H3>
        <P>Zenith Restaurant GmbH</P>
        <P>Friedrichstraße 42</P>
        <P>10117 Berlin</P>

        <H3>Kontakt</H3>
        <P>Telefon: +49 30 1234567</P>
        <P>E-Mail: reservierung@zenith-berlin.de</P>

        <H3>Handelsregister</H3>
        <P>Eingetragen im Handelsregister des Amtsgerichts Berlin-Charlottenburg</P>
        <P>HRB 000000 B</P>

        <H3>Umsatzsteuer-ID</H3>
        <P>Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz: DE000000000</P>

        <H3>Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV</H3>
        <P>Lucas Brenner</P>
        <P>Friedrichstraße 42, 10117 Berlin</P>

        <H3>Streitschlichtung</H3>
        <P>
          Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:{" "}
          <span style={{ color: accent }}>https://ec.europa.eu/consumers/odr/</span>
        </P>
        <P>Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</P>
      </div>
    </main>
  );
}
