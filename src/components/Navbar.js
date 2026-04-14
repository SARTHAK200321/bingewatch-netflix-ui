import React from "react";

const Navbar = ({ setCategory }) => {
  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        padding: "20px",
        background: "#111",
        color: "#fff",
      }}
    >
      <button onClick={() => setCategory("all")}>Home</button>
      <button onClick={() => setCategory("tv")}>TV Shows</button>
      <button onClick={() => setCategory("movie")}>Movies</button>
      <button onClick={() => setCategory("game")}>Video Games</button>
    </div>
  );
};

export default Navbar;