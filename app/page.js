import { getAllMovies } from "@/lib/notion";
import Dashboard from "./Dashboard";

export default async function HomePage() {
  const movies = await getAllMovies();

  return (
    <main style={{ maxWidth: "1100px", margin: "0 auto", padding: "48px 32px" }}>

      {/* HEADER */}
      <header style={{ marginBottom: "48px", paddingBottom: "32px", borderBottom: "1px solid #2a1f1c" }}>

        {/* Top row: profile (left) + book cover (right) */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>

          {/* LEFT: photo + handle */}
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <img
              src="/saqib.png"
              alt="Saqib"
              style={{
                width: "72px",
                height: "72px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "2px solid #d4536a",
              }}
            />
            <div className="label crimson" style={{ fontSize: "13px" }}>@saqib_unspokenlove</div>
          </div>

          {/* RIGHT: book cover */}
          <img
            src="/heartbreaks.png"
            alt="Heartbreaks — The Weight of One Goodbye, by Saqib Ahmad"
            style={{
              height: "120px",
              width: "auto",
              transform: "rotate(4deg)",
              filter: "drop-shadow(0 12px 24px rgba(0,0,0,0.5))",
            }}
          />
        </div>

        {/* Heading — tighter spacing */}
        <h1 style={{ fontSize: "56px", lineHeight: 1.05, marginTop: "16px" }}>
          Romcom <em>Tracker</em>
        </h1>
        <p style={{ color: "#a89886", marginTop: "16px", fontSize: "15px", maxWidth: "560px", lineHeight: 1.6 }}>
          A curated record of romantic comedies — their ratings, their platforms,
          and what they say about my taste in love stories.
        </p>
      </header>

      {/* Interactive dashboard */}
      <Dashboard movies={movies} />

      {/* FOOTER */}
      <footer style={{ marginTop: "64px", paddingTop: "32px", borderTop: "1px solid #2a1f1c", textAlign: "center" }}>
        <div style={{ color: "#5a3a36", fontSize: "16px", letterSpacing: "8px", marginBottom: "16px" }}>
          ♥ &nbsp; ♥ &nbsp; ♥
        </div>
        <div style={{ color: "#5a4a44", fontSize: "12px" }}>
          Source: personal Notion database · Updated live via the Notion API
        </div>
      </footer>

    </main>
  );
}