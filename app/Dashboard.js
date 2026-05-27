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

  // Sort strictly by IMDb rating
  const sortedMovies = [...filteredMovies].sort((a, b) => (b.imdbRating || 0) - (a.imdbRating || 0));

  const handleFilterClick = (filterName) => {
    setActiveFilter(activeFilter === filterName ? null : filterName);
  };

  return (
    <>
      {/* ROW 1: Total movies (full width, shorter) */}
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

      {/* ROW 2: Four filter cards */}
      <section style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "48px" }}>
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

      {/* MOVIE TABLE */}
      <section style={{
        background: "#15100e",
        borderRadius: "12px",
        padding: "32px",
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

        {/* TABLE HEADER */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "40px 1fr 90px 160px 110px 140px",
          gap: "16px",
          padding: "12px 0",
          borderBottom: "1px solid #2a1f1c",
        }}>
          <div className="label">#</div>
          <div className="label">Movie</div>
          <div className="label" style={{ textAlign: "right" }}>Year</div>
          <div className="label">Platform</div>
          <div className="label" style={{ textAlign: "right" }}>IMDb</div>
          <div className="label" style={{ textAlign: "right" }}>Mine</div>
        </div>

        {/* TABLE ROWS */}
        {sortedMovies.map((movie, index) => (
          <div key={movie.id} style={{
            display: "grid",
            gridTemplateColumns: "40px 1fr 90px 160px 110px 140px",
            gap: "16px",
            padding: "16px 0",
            borderBottom: "1px solid #1a1311",
            alignItems: "center",
            background: movie.isFavourite ? "linear-gradient(90deg, rgba(212, 83, 106, 0.08) 0%, rgba(212, 83, 106, 0) 100%)" : "transparent",
            borderLeft: movie.isFavourite ? "3px solid #d4536a" : "3px solid transparent",
            paddingLeft: movie.isFavourite ? "16px" : "0",
            marginLeft: movie.isFavourite ? "-19px" : "0",
            borderRadius: movie.isFavourite ? "4px" : "0",
          }}>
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
              fontFamily: "var(--font-cormorant)",
              fontSize: movie.isFavourite ? "18px" : (movie.myRating != null ? "20px" : "13px"),
              fontWeight: movie.isFavourite ? 600 : 500,
              fontStyle: movie.isFavourite ? "italic" : (movie.myRating == null && !movie.isFavourite ? "italic" : "normal"),
              color: movie.isFavourite ? "#d4536a" : (movie.myRating != null ? "#f5ebd9" : "#6b5a52"),
              fontFamily: movie.isFavourite || movie.myRating != null ? "var(--font-cormorant)" : "var(--font-inter)",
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

// Filter card with stretched logo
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
        height: "180px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div style={{
        height: "60px",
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
            maxHeight: "60px",
            objectFit: "contain",
            opacity: isActive ? 1 : 0.9,
          }}
        />
      </div>
      <div>
        <div style={{
          fontFamily: "var(--font-cormorant)",
          fontSize: "44px",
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

// Favourite card — crimson heart instead of logo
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
        height: "180px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div style={{
        height: "60px",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "4px",
      }}>
        <div style={{ color: "#d4536a", fontSize: "28px", lineHeight: 1 }}>♥</div>
        <div style={{
          fontFamily: "var(--font-cormorant)",
          fontStyle: "italic",
          fontSize: "16px",
          color: isActive ? "#d4536a" : "#a89886",
        }}>
          Saqib's Favourite
        </div>
      </div>
      <div>
        <div style={{
          fontFamily: "var(--font-cormorant)",
          fontSize: "44px",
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