const accent = "var(--accent, #c9a468)";
const text = "var(--text, #f0ebe0)";
const muted = "var(--muted, #9c8c78)";

export const metadata = { title: "Datenschutz — Zenith Restaurant Berlin" };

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

export default function Datenschutz() {
  return (
    <main style={{ background: "var(--bg, #060402)", minHeight: "100vh", padding: "8rem 2rem 4rem" }}>
      <div style={{ maxWidth: "680px", margin: "0 auto" }}>
        <a href="/" style={{ color: accent, fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", textDecoration: "none", display: "block", marginBottom: "3rem" }}>
          ← Zurück
        </a>
        <h1 style={{ fontFamily: "'Playfair Display', serif", color: text, fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 300, marginBottom: "0.5rem" }}>
          Datenschutzerklärung
        </h1>
        <p style={{ color: muted, fontSize: "0.75rem", marginBottom: "3rem" }}>Gemäß DSGVO & TTDSG</p>

        <H3>1. Verantwortlicher</H3>
        <P>Zenith Restaurant GmbH, Friedrichstraße 42, 10117 Berlin</P>
        <P>E-Mail: reservierung@zenith-berlin.de</P>

        <H3>2. Erhebung und Verarbeitung personenbezogener Daten</H3>
        <P>
          Wir erheben personenbezogene Daten nur, wenn Sie uns diese im Rahmen einer Reservierungsanfrage
          freiwillig übermitteln. Dies umfasst: Name, E-Mail-Adresse, Datum und Personenanzahl.
        </P>
        <P>
          Rechtsgrundlage der Verarbeitung ist Art. 6 Abs. 1 lit. b DSGVO (Vertragsanbahnung)
          sowie Ihre ausdrückliche Einwilligung (Art. 6 Abs. 1 lit. a DSGVO).
        </P>

        <H3>3. Cookies</H3>
        <P>
          Diese Website setzt ausschließlich technisch notwendige Cookies ein, die gemäß
          § 25 Abs. 2 Nr. 2 TTDSG keiner Einwilligung bedürfen. Es werden keine Tracking- oder
          Analyse-Cookies verwendet. Die Cookie-Einwilligung wird in Ihrem Browser (localStorage)
          gespeichert und nicht an Dritte übertragen.
        </P>

        <H3>4. Hosting</H3>
        <P>
          Diese Website wird auf Servern von Vercel Inc., 340 Pine Street, San Francisco, CA 94104,
          USA gehostet. Beim Aufruf der Website werden technische Verbindungsdaten (IP-Adresse,
          Browsertyp, Zeitstempel) kurzfristig in Server-Logs gespeichert. Rechtsgrundlage ist
          Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse am sicheren Betrieb der Website).
        </P>

        <H3>5. Speicherdauer</H3>
        <P>Reservierungsanfragen werden nach 12 Monaten gelöscht, sofern keine gesetzliche Aufbewahrungspflicht besteht.</P>

        <H3>6. Ihre Rechte</H3>
        <P>
          Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17),
          Einschränkung der Verarbeitung (Art. 18) und Datenübertragbarkeit (Art. 20). Wenden Sie sich
          hierzu an: reservierung@zenith-berlin.de
        </P>
        <P>
          Sie haben außerdem das Recht, sich bei der zuständigen Aufsichtsbehörde zu beschweren:
          Berliner Beauftragte für Datenschutz und Informationsfreiheit.
        </P>

        <H3>7. Widerruf</H3>
        <P>
          Sofern die Verarbeitung auf Ihrer Einwilligung beruht, können Sie diese jederzeit mit
          Wirkung für die Zukunft widerrufen (Art. 7 Abs. 3 DSGVO).
        </P>

        <p style={{ color: muted, fontSize: "0.7rem", marginTop: "3rem" }}>Stand: Juni 2024</p>
      </div>
    </main>
  );
}
