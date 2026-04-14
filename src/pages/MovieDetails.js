import React from "react";
import { useLocation } from "react-router-dom";

const MovieDetails = () => {
  const { state } = useLocation();
  const movie = state?.movie;

  if (!movie) return <h2>No Movie Selected</h2>;

  return (
    <div style={{ background: "#000", color: "#fff", minHeight: "100vh", padding: "20px" }}>
      
      <img
        src={
          movie.primaryImage?.url ||
          movie.primaryImage ||
          "https://via.placeholder.com/300"
        }
        alt={movie.originalTitle}
        style={{ width: "300px" }}
      />

      <h1>{movie.originalTitle || movie.title}</h1>

      <p>Type: {movie.type || "N/A"}</p>

      <button style={{ margin: "10px" }}>❤️ Add to Watchlist</button>
      <button style={{ margin: "10px" }}>👁️ Add to History</button>
    </div>
  );
};

export default MovieDetails;