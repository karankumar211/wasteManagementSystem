import React from "react";
import Sidebar from "../../components/Sidebar";

const SchedulePickup = () => {
  const userLinks = [
    { name: "Dashboard", path: "/user/dashboard" },
    { name: "Profile", path: "/user/profile" },
    { name: "Schedule Pickup", path: "/user/schedule-pickup" },
    { name: "E-Commerce", path: "/user/ecommerce" },
  ];

  return (
    <div
      style={{
        display: "flex",
        backgroundColor: "#f9fafb",
        minHeight: "100vh",
      }}>
      <Sidebar title="User Panel" links={userLinks} />
      <div style={{ flex: 1, padding: "2rem" }}>
        <h1
          style={{
            fontSize: "2rem",
            marginBottom: "1rem",
            color: "#1f2937",
            fontWeight: "bold",
          }}>
          Schedule a Pickup
        </h1>

        <div
          style={{
            backgroundColor: "white",
            padding: "2rem",
            borderRadius: "8px",
            boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
            maxWidth: "600px",
          }}>
          <p
            style={{
              color: "#6b7280",
              marginBottom: "1.5rem",
              lineHeight: "1.6",
            }}>
            Select a flexible date and time for our pickup person to collect
            your plastic waste. Earn points upon successful pickup!
          </p>
          <form
            style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div>
              <label
                style={{
                  display: "block",
                  marginBottom: "0.5rem",
                  fontWeight: "bold",
                  color: "#374151",
                }}>
                Pickup Address
              </label>
              <input
                type="text"
                placeholder="Enter your full address"
                defaultValue="123 Green Ave, Cityville"
                style={{
                  width: "100%",
                  padding: "0.75rem",
                  border: "1px solid #d1d5db",
                  borderRadius: "4px",
                }}
              />
            </div>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <div style={{ flex: 1 }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "0.5rem",
                    fontWeight: "bold",
                    color: "#374151",
                  }}>
                  Preferred Date
                </label>
                <input
                  type="date"
                  style={{
                    width: "100%",
                    padding: "0.75rem",
                    border: "1px solid #d1d5db",
                    borderRadius: "4px",
                  }}
                />
              </div>
              <div style={{ flex: 1 }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "0.5rem",
                    fontWeight: "bold",
                    color: "#374151",
                  }}>
                  Preferred Time
                </label>
                <select
                  style={{
                    width: "100%",
                    padding: "0.75rem",
                    border: "1px solid #d1d5db",
                    borderRadius: "4px",
                  }}>
                  <option>10:00 AM - 12:00 PM</option>
                  <option>12:00 PM - 02:00 PM</option>
                  <option>02:00 PM - 04:00 PM</option>
                </select>
              </div>
            </div>
            <div>
              <label
                style={{
                  display: "block",
                  marginBottom: "0.5rem",
                  fontWeight: "bold",
                  color: "#374151",
                }}>
                Estimated Weight (in kg)
              </label>
              <input
                type="number"
                placeholder="e.g. 5"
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
                padding: "0.75rem",
                backgroundColor: "#10b981",
                color: "white",
                border: "none",
                borderRadius: "4px",
                fontWeight: "bold",
                cursor: "pointer",
                fontSize: "1rem",
              }}>
              Confirm Pickup
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SchedulePickup;
