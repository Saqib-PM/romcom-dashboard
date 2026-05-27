import { getAllMovies } from "@/lib/notion";
import Dashboard from "./Dashboard";

export default async function HomePage() {
  const movies = await getAllMovies();

  return (
    <main className="page">

      {/* HEADER */}
      <header style={{ marginBottom: "48px", paddingBottom: "32px", borderBottom: "1px solid #2a1f1c" }}>

        <div className="header-top">
          {/* LEFT: photo + handle */}
          <div className="profile">
            <img src="/saqib.png" alt="Saqib" className="profile-photo" />
            <div className="label crimson" style={{ fontSize: "13px" }}>@saqib_unspokenlove</div>
          </div>

          {/* RIGHT: book cover */}
          <img src="/heartbreaks.png" alt="Heartbreaks book cover" className="book-cover" />
        </div>

        <h1 className="headline">
          Romcom <em>Tracker</em>
        </h1>
        <p className="subtitle">
          A curated record of romantic comedies — their ratings, their platforms,
          and what they say about my taste in love stories.
        </p>
      </header>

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