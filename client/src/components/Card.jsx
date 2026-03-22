import React from "react";

const Card = ({ title, value, description }) => {
  return (
    <div
      style={{
        padding: "1.5rem",
        backgroundColor: "white",
        borderRadius: "8px",
        boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
        border: "1px solid #e5e7eb",
        flex: "1",
      }}>
      <h3
        style={{
          fontSize: "1.125rem",
          color: "#6b7280",
          margin: "0 0 0.5rem 0",
        }}>
        {title}
      </h3>
      <div
        style={{
          fontSize: "2rem",
          fontWeight: "bold",
          color: "#1f2937",
          marginBottom: "0.5rem",
        }}>
        {value}
      </div>
      {description && (
        <p style={{ fontSize: "0.875rem", color: "#9ca3af", margin: 0 }}>
          {description}
        </p>
      )}
    </div>
  );
};

export default Card;
