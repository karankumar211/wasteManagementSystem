import React from "react";
import Sidebar from "../../components/Sidebar";
import { mockPickupRequests } from "../../staticData/mockData";

const AdminTrackPickups = () => {
  const adminLinks = [
    { name: "Dashboard", path: "/admin/dashboard" },
    { name: "Orders & Payments", path: "/admin/orders" },
    { name: "Track Pickups", path: "/admin/track-pickups" },
  ];

  return (
    <div
      style={{
        display: "flex",
        backgroundColor: "#f9fafb",
        minHeight: "100vh",
      }}>
      <Sidebar title="Admin Panel" links={adminLinks} />
      <div style={{ flex: 1, padding: "2rem" }}>
        <h1
          style={{
            fontSize: "2rem",
            marginBottom: "2rem",
            color: "#1f2937",
            fontWeight: "bold",
          }}>
          Track Pickups
        </h1>

        <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
          {/* Active Pickups List */}
          <div
            style={{
              flex: 1,
              minWidth: "300px",
              backgroundColor: "white",
              padding: "1.5rem",
              borderRadius: "8px",
              boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
            }}>
            <h2
              style={{
                fontSize: "1.25rem",
                marginBottom: "1rem",
                color: "#374151",
                fontWeight: "bold",
              }}>
              Active Pickup Requests
            </h2>
            {mockPickupRequests.map((req) => (
              <div
                key={req.id}
                style={{
                  border: "1px solid #e5e7eb",
                  padding: "1rem",
                  borderRadius: "8px",
                  marginBottom: "1rem",
                }}>
                <p
                  style={{
                    margin: "0 0 0.5rem 0",
                    fontWeight: "bold",
                    color: "#1f2937",
                  }}>
                  {req.id} - {req.user}
                </p>
                <p
                  style={{
                    margin: "0 0 0.5rem 0",
                    fontSize: "0.875rem",
                    color: "#6b7280",
                  }}>
                  Address: {req.address}
                </p>
                <p
                  style={{
                    margin: "0",
                    fontSize: "0.875rem",
                    color: "#10b981",
                    fontWeight: "bold",
                  }}>
                  Status: {req.status}
                </p>
              </div>
            ))}
          </div>

          {/* Map Placeholder */}
          <div
            style={{
              flex: 2,
              minWidth: "400px",
              backgroundColor: "white",
              padding: "1.5rem",
              borderRadius: "8px",
              boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
              display: "flex",
              flexDirection: "column",
            }}>
            <h2
              style={{
                fontSize: "1.25rem",
                marginBottom: "1rem",
                color: "#374151",
                fontWeight: "bold",
              }}>
              Live Map View
            </h2>
            <div
              style={{
                flex: 1,
                backgroundColor: "#e5e7eb",
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "400px",
              }}>
              <p
                style={{
                  color: "#6b7280",
                  fontWeight: "bold",
                  textAlign: "center",
                }}>
                [ Map Integration Placeholder ]<br />
                <br />
                Live tracking details will render here via Google Maps API.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminTrackPickups;
