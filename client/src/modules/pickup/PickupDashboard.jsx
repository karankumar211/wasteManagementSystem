import React from "react";
import Sidebar from "../../components/Sidebar";
import Card from "../../components/Card";
import { mockPickupRequests } from "../../staticData/mockData";

const PickupDashboard = () => {
  const pickupLinks = [
    { name: "Dashboard (Active)", path: "/pickup/dashboard" },
    { name: "Previous Rides", path: "/pickup/previous-rides" },
  ];

  return (
    <div
      style={{
        display: "flex",
        backgroundColor: "#f9fafb",
        minHeight: "100vh",
      }}>
      <Sidebar title="Pickup Panel" links={pickupLinks} />
      <div style={{ flex: 1, padding: "2rem" }}>
        <h1
          style={{
            fontSize: "2rem",
            marginBottom: "2rem",
            color: "#1f2937",
            fontWeight: "bold",
          }}>
          Pickup Dashboard
        </h1>

        <div
          style={{
            display: "flex",
            gap: "1.5rem",
            marginBottom: "2rem",
            flexWrap: "wrap",
          }}>
          <Card
            title="Total Earnings"
            value="$125.50"
            description="This month"
          />
          <Card title="Completed Rides" value="8" description="This month" />
          <Card
            title="Pending Requests"
            value={mockPickupRequests.length.toString()}
            description="Available to accept"
          />
        </div>

        <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
          {/* Requests List */}
          <div style={{ flex: 1, minWidth: "300px" }}>
            <h2
              style={{
                fontSize: "1.5rem",
                marginBottom: "1rem",
                color: "#1f2937",
                fontWeight: "bold",
              }}>
              Available Requests
            </h2>
            {mockPickupRequests.map((req) => (
              <div
                key={req.id}
                style={{
                  backgroundColor: "white",
                  padding: "1.5rem",
                  borderRadius: "8px",
                  boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
                  marginBottom: "1rem",
                  border: "1px solid #e5e7eb",
                }}>
                <h3 style={{ margin: "0 0 0.5rem 0", color: "#1f2937" }}>
                  {req.user}
                </h3>
                <p style={{ margin: "0 0 0.25rem 0", color: "#4b5563" }}>
                  <strong>Address:</strong> {req.address}
                </p>
                <p style={{ margin: "0 0 0.25rem 0", color: "#4b5563" }}>
                  <strong>Weight:</strong> {req.weight}
                </p>
                <p style={{ margin: "0 0 1rem 0", color: "#4b5563" }}>
                  <strong>Time:</strong> {req.date} | {req.time}
                </p>
                <div style={{ display: "flex", gap: "1rem" }}>
                  <button
                    style={{
                      flex: 1,
                      padding: "0.5rem",
                      backgroundColor: "#10b981",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      fontWeight: "bold",
                      cursor: "pointer",
                    }}>
                    Accept
                  </button>
                  <button
                    style={{
                      flex: 1,
                      padding: "0.5rem",
                      backgroundColor: "#ef4444",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      fontWeight: "bold",
                      cursor: "pointer",
                    }}>
                    Decline
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Map Placeholder */}
          <div
            style={{
              flex: 1,
              minWidth: "300px",
              backgroundColor: "white",
              padding: "1.5rem",
              borderRadius: "8px",
              boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
              display: "flex",
              flexDirection: "column",
            }}>
            <h2
              style={{
                fontSize: "1.5rem",
                marginBottom: "1rem",
                color: "#1f2937",
                fontWeight: "bold",
              }}>
              Map View
            </h2>
            <div
              style={{
                flex: 1,
                backgroundColor: "#e5e7eb",
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "300px",
              }}>
              <p
                style={{
                  color: "#6b7280",
                  fontWeight: "bold",
                  textAlign: "center",
                }}>
                [ Map Integration Placeholder ]<br />
                <br />
                Addresses will be pinned here.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PickupDashboard;
