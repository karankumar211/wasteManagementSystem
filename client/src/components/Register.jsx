import React from "react";

const Register = () => {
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
          maxWidth: "450px",
        }}>
        <h2
          style={{
            fontSize: "1.75rem",
            marginBottom: "1.5rem",
            textAlign: "center",
            color: "#1f2937",
            fontWeight: "bold",
          }}>
          Create an Account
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
              Full Name
            </label>
            <input
              type="text"
              placeholder="John Doe"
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
              Email Address
            </label>
            <input
              type="email"
              placeholder="john@example.com"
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
              Role
            </label>
            <select
              style={{
                width: "100%",
                padding: "0.75rem",
                border: "1px solid #d1d5db",
                borderRadius: "4px",
                backgroundColor: "white",
              }}>
              <option value="user">User (Recycler / Customer)</option>
              <option value="pickup">Pickup Person</option>
            </select>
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
              placeholder="Create a password"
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
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
