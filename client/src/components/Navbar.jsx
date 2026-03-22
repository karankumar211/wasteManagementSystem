import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "1rem 2rem",
        backgroundColor: "#10b981",
        color: "white",
      }}>
      <div style={{ fontSize: "1.5rem", fontWeight: "bold" }}>Plastic+</div>
      <ul
        style={{
          display: "flex",
          listStyle: "none",
          gap: "1.5rem",
          margin: 0,
          alignItems: "center",
        }}>
        <li style={{ cursor: "pointer" }}>
          <Link to="/" style={{ color: "white", textDecoration: "none" }}>
            Home
          </Link>
        </li>
        <li style={{ cursor: "pointer" }}>
          <Link
            to="/products"
            style={{ color: "white", textDecoration: "none" }}>
            Products
          </Link>
        </li>
        <li style={{ cursor: "pointer" }}>
          <Link
            to="/user/dashboard"
            style={{ color: "white", textDecoration: "none" }}>
            Dashboard
          </Link>
        </li>
        <li>
          <Link to="/login">
            <button
              style={{
                padding: "0.5rem 1rem",
                backgroundColor: "white",
                color: "#10b981",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
                fontWeight: "bold",
              }}>
              Login
            </button>
          </Link>
        </li>
        <li>
          <Link to="/register">
            <button
              style={{
                padding: "0.5rem 1rem",
                backgroundColor: "transparent",
                color: "white",
                border: "1px solid white",
                borderRadius: "4px",
                cursor: "pointer",
                fontWeight: "bold",
              }}>
              Register
            </button>
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
