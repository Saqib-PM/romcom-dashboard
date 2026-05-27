"use client";

import { useState } from "react";

export default function Dashboard({ movies }) {
  const [activeFilter, setActiveFilter] = useState(null);

  const platformCount = (platformName) => {
    if (platformName === "Amazon Prime") {
      return movies.filter(m => m.platform === "Amazon Prime" || m.platform === "Amazon Prime - Rent").length;
    }
    return movies.filter(m => m.platform === platformName).length;
  };

  const favouriteCount = movies.filter(m => m.isFavourite).length;

  const filteredMovies = activeFilter
    ? movies.filter(m => {
        if (activeFilter === "Favourite") return m.isFavourite;
        if (activeFilter === "Amazon Prime") {
          return m.platform === "Amazon Prime" || m.platform === "Amazon Prime - Rent";
        }
        return m.platform === activeFilter;
      })
    : movies;

  const sortedMovies = [...filteredMovies].sort((a, b) => (b.imdbRating || 0) - (a.imdbRating || 0));

  const handleFilterClick = (filterName) => {
    setActiveFilter(activeFilter === filterName ? null : filterName);
  };

  return (
    <>
      {/* ROW 1: Total movies (full width strip) */}
      <section style={{ marginBottom: "16px" }}>
        <div style={{
          background: "#15100e",
          padding: "28px 32px",
          borderRadius: "12px",
          border: "1px solid #2a1f1c",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}>
          <div>
            <div className="label" style={{ fontSize: "14px" }}>Total movies</div>
            <div style={{ color: "#a89886", fontSize: "15px", marginTop: "6px" }}>in collection</div>
          </div>
          <div style={{
            fontFamily: "var(--font-cormorant)",
            fontSize: "56px",
            fontWeight: 600,
            lineHeight: 1,
            color: "#f5ebd9",
          }}>
            {movies.length}
          </div>
        </div>
      </section>

      {/* ROW 2: Filter cards */}
      <section className="filter-grid">
        <FilterCard
          logo="/netflix.png"
          platformName="Netflix"
          count={platformCount("Netflix")}
          isActive={activeFilter === "Netflix"}
          onClick={() => handleFilterClick("Netflix")}
        />
        <FilterCard
          logo="/prime.png"
          platformName="Amazon Prime"
          count={platformCount("Amazon Prime")}
          isActive={activeFilter === "Amazon Prime"}
          onClick={() => handleFilterClick("Amazon Prime")}
        />
        <FilterCard
          logo="/hotstar.png"
          platformName="JioHotstar"
          count={platformCount("JioHotstar")}
          isActive={activeFilter === "JioHotstar"}
          onClick={() => handleFilterClick("JioHotstar")}
        />
        <FavouriteCard
          count={favouriteCount}
          isActive={activeFilter === "Favourite"}
          onClick={() => handleFilterClick("Favourite")}
        />
      </section>

      {/* MOVIE TABLE / CARD LIST */}
      <section style={{
        background: "#15100e",
        borderRadius: "12px",
        padding: "24px",
        border: "1px solid #2a1f1c",
      }}>
        <div className="label">The collection</div>
        <h2 style={{ fontSize: "28px", marginTop: "8px", marginBottom: "8px" }}>
          Movies, <em>ranked</em>
        </h2>
        <p style={{ color: "#8a7e6e", fontSize: "13px", marginBottom: "24px" }}>
          {activeFilter ? `Filtered by ${activeFilter === "Favourite" ? "Saqib's Favourites" : activeFilter} · ` : ""}
          {sortedMovies.length} {sortedMovies.length === 1 ? "title" : "titles"} · sorted by IMDb rating
        </p>

         {/* DESKTOP TABLE HEADER */}
        <div className="movie-table-header">
          <div className="label">#</div>
          <div className="label">Movie</div>
          <div className="label" style={{ textAlign: "right" }}>Year</div>
          <div className="label">Platform</div>
          <div className="label" style={{ textAlign: "right" }}>IMDb</div>
          <div className="label" style={{ textAlign: "right" }}>Mine</div>
        </div>

        {/* DESKTOP TABLE ROWS + MOBILE CARDS (both rendered; CSS shows the right one) */}
        {sortedMovies.map((movie, index) => (
          <div key={movie.id}>
            {/* DESKTOP ROW */}
            <div className={`movie-table-row ${movie.isFavourite ? "is-favourite" : ""}`}>
              <div className="crimson" style={{ fontFamily: "var(--font-cormorant)", fontSize: "18px" }}>{index + 1}</div>
              <div style={{
                fontWeight: movie.isFavourite ? 700 : 500,
                fontSize: "15px",
                color: "#f5ebd9",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}>
                {movie.isFavourite && <span style={{ color: "#d4536a", fontSize: "18px" }}>♥</span>}
                {movie.name}
              </div>
              <div style={{ textAlign: "right", color: "#a89886", fontFamily: "var(--font-cormorant)", fontSize: "18px" }}>
                {movie.year || "—"}
              </div>
              <div style={{ color: "#c9b9a6", fontSize: "15px" }}>{movie.platform}</div>
              <div style={{ textAlign: "right", fontFamily: "var(--font-cormorant)", fontSize: "20px", fontWeight: 500 }}>
                {movie.imdbRating != null ? (
                  <>
                    {movie.imdbRating.toFixed(1)}
                    <span style={{ color: "#d4536a", marginLeft: "4px" }}>★</span>
                  </>
                ) : "—"}
              </div>
              <div style={{
                textAlign: "right",
                fontFamily: movie.isFavourite || movie.myRating != null ? "var(--font-cormorant)" : "var(--font-inter)",
                fontSize: movie.isFavourite ? "18px" : (movie.myRating != null ? "20px" : "13px"),
                fontWeight: movie.isFavourite ? 600 : 500,
                fontStyle: (movie.isFavourite || movie.myRating == null) ? "italic" : "normal",
                color: movie.isFavourite ? "#d4536a" : (movie.myRating != null ? "#f5ebd9" : "#6b5a52"),
              }}>
                {movie.isFavourite ? (
                  <span>♥ Favourite</span>
                ) : movie.myRating != null ? (
                  <>
                    {movie.myRating.toFixed(1)}
                    <span style={{ color: "#d4536a", marginLeft: "4px" }}>★</span>
                  </>
                ) : movie.isYetToWatch ? "Yet to Watch" : "—"}
              </div>
            </div>

            {/* MOBILE CARD */}
            <div className={`movie-card-mobile ${movie.isFavourite ? "is-favourite" : ""}`}>
              <div style={{ display: "flex", alignItems: "baseline", gap: "10px", marginBottom: "8px" }}>
                <span className="crimson" style={{ fontFamily: "var(--font-cormorant)", fontSize: "18px", minWidth: "24px" }}>
                  {index + 1}
                </span>
                {movie.isFavourite && <span style={{ color: "#d4536a", fontSize: "16px" }}>♥</span>}
                <span style={{
                  fontWeight: movie.isFavourite ? 700 : 600,
                  fontSize: "16px",
                  color: "#f5ebd9",
                  lineHeight: 1.3,
                }}>
                  {movie.name}
                </span>
              </div>

              <div style={{ color: "#a89886", fontSize: "13px", marginLeft: "34px", marginBottom: "10px" }}>
                {movie.year || "—"} · {movie.platform}
              </div>

              <div style={{ display: "flex", gap: "20px", marginLeft: "34px", alignItems: "center" }}>
                <div>
                  <div className="label" style={{ fontSize: "10px", marginBottom: "2px" }}>IMDb</div>
                  <div style={{ fontFamily: "var(--font-cormorant)", fontSize: "18px", fontWeight: 500 }}>
                    {movie.imdbRating != null ? (
                      <>{movie.imdbRating.toFixed(1)}<span style={{ color: "#d4536a", marginLeft: "3px" }}>★</span></>
                    ) : "—"}
                  </div>
                </div>
                <div>
                  <div className="label" style={{ fontSize: "10px", marginBottom: "2px" }}>Mine</div>
                  <div style={{
                    fontFamily: (movie.isFavourite || movie.myRating != null) ? "var(--font-cormorant)" : "var(--font-inter)",
                    fontSize: movie.isFavourite ? "15px" : (movie.myRating != null ? "18px" : "12px"),
                    fontWeight: 500,
                    fontStyle: (movie.isFavourite || movie.myRating == null) ? "italic" : "normal",
                    color: movie.isFavourite ? "#d4536a" : (movie.myRating != null ? "#f5ebd9" : "#6b5a52"),
                  }}>
                    {movie.isFavourite ? (
                      <span>♥ Favourite</span>
                    ) : movie.myRating != null ? (
                      <>{movie.myRating.toFixed(1)}<span style={{ color: "#d4536a", marginLeft: "3px" }}>★</span></>
                    ) : movie.isYetToWatch ? "Yet to Watch" : "—"}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {sortedMovies.length === 0 && (
          <div style={{ padding: "32px", textAlign: "center", color: "#8a7e6e" }}>
            No movies found for this filter.
          </div>
        )}
      </section>
    </>
  );
}

function FilterCard({ logo, platformName, count, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: isActive ? "#1f1411" : "#15100e",
        padding: "20px",
        borderRadius: "12px",
        border: isActive ? "1px solid #d4536a" : "1px solid #2a1f1c",
        textAlign: "left",
        cursor: "pointer",
        fontFamily: "inherit",
        color: "inherit",
        transition: "all 0.2s ease",
        minHeight: "180px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div style={{
        height: "50px",
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}>
        <img
          src={logo}
          alt={platformName}
          style={{
            width: "100%",
            maxHeight: "50px",
            objectFit: "contain",
            opacity: isActive ? 1 : 0.9,
          }}
        />
      </div>
      <div>
        <div style={{
          fontFamily: "var(--font-cormorant)",
          fontSize: "40px",
          fontWeight: 600,
          lineHeight: 1,
          color: isActive ? "#d4536a" : "#f5ebd9",
        }}>
          {count}
        </div>
        <div style={{ color: isActive ? "#d4536a" : "#8a7e6e", fontSize: "12px", marginTop: "6px" }}>
          {isActive ? "click to clear" : "click to filter"}
        </div>
      </div>
    </button>
  );
}

function FavouriteCard({ count, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: isActive ? "#1f1411" : "#15100e",
        padding: "20px",
        borderRadius: "12px",
        border: isActive ? "1px solid #d4536a" : "1px solid #2a1f1c",
        textAlign: "left",
        cursor: "pointer",
        fontFamily: "inherit",
        color: "inherit",
        transition: "all 0.2s ease",
        minHeight: "180px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div style={{
        height: "50px",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "4px",
      }}>
        <div style={{ color: "#d4536a", fontSize: "24px", lineHeight: 1 }}>♥</div>
        <div style={{
          fontFamily: "var(--font-cormorant)",
          fontStyle: "italic",
          fontSize: "14px",
          color: isActive ? "#d4536a" : "#a89886",
        }}>
          Saqib's Favourite
        </div>
      </div>
      <div>
        <div style={{
          fontFamily: "var(--font-cormorant)",
          fontSize: "40px",
          fontWeight: 600,
          lineHeight: 1,
          color: isActive ? "#d4536a" : "#f5ebd9",
        }}>
          {count}
        </div>
        <div style={{ color: isActive ? "#d4536a" : "#8a7e6e", fontSize: "12px", marginTop: "6px" }}>
          {isActive ? "click to clear" : "click to filter"}
        </div>
      </div>
    </button>
  );
}