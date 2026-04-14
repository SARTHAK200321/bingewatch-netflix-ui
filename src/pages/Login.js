import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (email && password) {
      navigate("/home");
    } else {
      alert("Please enter email & password");
    }
  };

  const handleGuest = () => {
    navigate("/home");
  };

  return (
    <div
      style={{
        height: "100vh",
        background:
          "linear-gradient(to right, #000000, #1c1c1c, #000000)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        color: "#fff",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          width: "350px",
          padding: "40px",
          borderRadius: "15px",
          background: "rgba(0,0,0,0.8)",
          boxShadow: "0 0 20px rgba(255,0,0,0.3)",
          textAlign: "center",
        }}
      >
        {/* LOGO */}
        <h1
          style={{
            color: "red",
            marginBottom: "20px",
            fontSize: "32px",
            letterSpacing: "2px",
          }}
        >
          BingeWatch
        </h1>

        <h3 style={{ marginBottom: "20px" }}>Sign In</h3>

        {/* EMAIL */}
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "15px",
            borderRadius: "5px",
            border: "none",
            outline: "none",
            background: "#222",
            color: "#fff",
          }}
        />

        {/* PASSWORD */}
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "20px",
            borderRadius: "5px",
            border: "none",
            outline: "none",
            background: "#222",
            color: "#fff",
          }}
        />

        {/* SIGN IN BUTTON */}
        <button
          onClick={handleLogin}
          style={{
            width: "100%",
            padding: "12px",
            background: "linear-gradient(to right, red, darkred)",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            fontWeight: "bold",
            cursor: "pointer",
            marginBottom: "10px",
            transition: "0.3s",
          }}
        >
          Sign In
        </button>

        {/* GUEST BUTTON */}
        <button
          onClick={handleGuest}
          style={{
            width: "100%",
            padding: "12px",
            background: "#444",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Continue as Guest
        </button>

        {/* FOOTER */}
        <p style={{ marginTop: "15px", fontSize: "12px", color: "#aaa" }}>
          © 2026 BingeWatch
        </p>
      </div>
    </div>
  );
};

export default Login;