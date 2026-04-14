import React, { useEffect, useState } from "react";
import { fetchMovies } from "../services/api";
import MovieCard from "../components/MovieCard";
import Navbar from "../components/Navbar";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [visibleCount, setVisibleCount] = useState(20);

  // FETCH MOVIES
  useEffect(() => {
    const loadMovies = async () => {
      const data = await fetchMovies();
      setMovies(data);
    };

    loadMovies();
  }, []);

  // INFINITE SCROLL
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop >=
        document.documentElement.offsetHeight - 100
      ) {
        setVisibleCount((prev) => prev + 20);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // SEARCH (DEBOUNCE)
  let timeout;
  const handleSearch = (value) => {
    clearTimeout(timeout);

    timeout = setTimeout(() => {
      setSearch(value);
      setVisibleCount(20);
    }, 500);
  };

  // FILTER LOGIC
  const filteredMovies = movies
    .filter((movie) =>
      (movie.originalTitle || movie.title || "")
        .toLowerCase()
        .includes(search.toLowerCase())
    )
    .filter((movie) => {
      if (category === "all") return true;

      const type = movie.type || "";

      if (category === "tv") return type.includes("tv");
      if (category === "movie") return type.includes("movie");
      if (category === "game") return type.includes("game");

      return true;
    });

  return (
    <div style={{ background: "#000", minHeight: "100vh", color: "#fff" }}>
      
      {/* NAVBAR */}
      <Navbar setCategory={setCategory} />

      {/* ⭐ TOP SHOW BANNER */}
      {movies.length > 0 && (
        <div
          style={{
            position: "relative",
            height: "400px",
            margin: "20px",
            borderRadius: "10px",
            overflow: "hidden",
          }}
        >
          {/* IMAGE + FIXED ALIGNMENT */}
          <div style={{ position: "relative", height: "100%" }}>
            <img
              src={
                movies[0].primaryImage?.url ||
                movies[0].primaryImage ||
                "https://via.placeholder.com/1200x400"
              }
              alt="Top Show"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center",
              }}
            />

            {/* GRADIENT OVERLAY */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.9), rgba(0,0,0,0.2))",
              }}
            />
          </div>

          {/* TEXT CONTENT */}
          <div
            style={{
              position: "absolute",
              bottom: "20px",
              left: "20px",
              color: "#fff",
            }}
          >
            <h1>
              {movies[0].originalTitle || movies[0].title || "Top Show"}
            </h1>

            <p style={{ maxWidth: "500px" }}>
              Watch the top trending show now on BingeWatch!
            </p>

            <button
              style={{
                padding: "10px 20px",
                background: "red",
                border: "none",
                color: "#fff",
                cursor: "pointer",
                borderRadius: "5px",
              }}
            >
              ▶ Play
            </button>
          </div>
        </div>
      )}

      <h2 style={{ padding: "20px" }}>Home</h2>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search movies..."
        onChange={(e) => handleSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "300px",
          margin: "20px",
          borderRadius: "5px",
          border: "none",
        }}
      />

      {/* MOVIES GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "20px",
          padding: "20px",
        }}
      >
        {filteredMovies.slice(0, visibleCount).map((movie, index) => (
          <MovieCard key={index} movie={movie} />
        ))}
      </div>

      {/* LOADING */}
      {visibleCount < filteredMovies.length && (
        <p style={{ textAlign: "center", padding: "20px" }}>
          Loading more...
        </p>
      )}
    </div>
  );
};

export default Home;