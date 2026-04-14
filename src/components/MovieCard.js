import React from "react";
import { useNavigate } from "react-router-dom";

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate("/movie", { state: { movie } })}
      style={{
        background: "#111",
        color: "#fff",
        borderRadius: "10px",
        overflow: "hidden",
        cursor: "pointer",
        transition: "0.3s",
      }}
    >
      <img
        src={
          movie.primaryImage?.url ||
          movie.primaryImage ||
          movie.poster ||
          "https://via.placeholder.com/200"
        }
        alt={movie.originalTitle || movie.title}
        style={{
          width: "100%",
          height: "300px",
          objectFit: "cover",
        }}
      />

      <h4 style={{ padding: "10px" }}>
        {movie.originalTitle || movie.title || "No Title"}
      </h4>
    </div>
  );
};

export default MovieCard;