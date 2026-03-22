import React from "react";
import { Link } from "react-router-dom";
const Login = () => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        backgroundColor: "#f3f4f6",
        padding: "1rem",
      }}>
      <div
        style={{
          backgroundColor: "white",
          padding: "2.5rem",
          borderRadius: "8px",
          boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
          width: "100%",
          maxWidth: "400px",
        }}>
        <h2
          style={{
            fontSize: "1.75rem",
            marginBottom: "1.5rem",
            textAlign: "center",
            color: "#1f2937",
            fontWeight: "bold",
          }}>
          Welcome Back
        </h2>
        <form
          style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          <div>
            <label
              style={{
                display: "block",
                marginBottom: "0.5rem",
                color: "#374151",
                fontWeight: "bold",
              }}>
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              style={{
                width: "100%",
                padding: "0.75rem",
                border: "1px solid #d1d5db",
                borderRadius: "4px",
              }}
            />
          </div>
          <div>
            <label
              style={{
                display: "block",
                marginBottom: "0.5rem",
                color: "#374151",
                fontWeight: "bold",
              }}>
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              style={{
                width: "100%",
                padding: "0.75rem",
                border: "1px solid #d1d5db",
                borderRadius: "4px",
              }}
            />
          </div>
          <button
            type="button"
            style={{
              marginTop: "1rem",
              padding: "0.75rem",
              backgroundColor: "#10b981",
              color: "white",
              border: "none",
              borderRadius: "4px",
              fontSize: "1rem",
              fontWeight: "bold",
              cursor: "pointer",
            }}>
            Login
          </button>
        </form>
        <p
          style={{
            marginTop: "1.5rem",
            textAlign: "center",
            color: "#6b7280",
            fontSize: "0.875rem",
          }}>
          Don't have an account?{" "}
         <Link to={'/register'}>
          <span
            style={{ color: "#10b981", cursor: "pointer", fontWeight: "bold" }}
            >
            Register here
          </span>
         </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
