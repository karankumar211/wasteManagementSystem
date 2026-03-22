import React from "react";
import Sidebar from "../../components/Sidebar";
import { mockPreviousRides } from "../../staticData/mockData";

const PreviousRides = () => {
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
          Previous Rides
        </h1>

        <div
          style={{
            backgroundColor: "white",
            padding: "1.5rem",
            borderRadius: "8px",
            boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
            overflowX: "auto",
          }}>
          <table
            style={{
              width: "100%",
              textAlign: "left",
              borderCollapse: "collapse",
            }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #e5e7eb" }}>
                <th style={{ padding: "0.75rem 0", color: "#374151" }}>
                  Ride ID
                </th>
                <th style={{ padding: "0.75rem 0", color: "#374151" }}>Date</th>
                <th style={{ padding: "0.75rem 0", color: "#374151" }}>
                  Status
                </th>
                <th style={{ padding: "0.75rem 0", color: "#374151" }}>
                  Amount Earned
                </th>
              </tr>
            </thead>
            <tbody>
              {mockPreviousRides.map((ride, idx) => (
                <tr key={idx} style={{ borderBottom: "1px solid #e5e7eb" }}>
                  <td style={{ padding: "0.75rem 0", color: "#4b5563" }}>
                    {ride.id}
                  </td>
                  <td style={{ padding: "0.75rem 0", color: "#4b5563" }}>
                    {ride.date}
                  </td>
                  <td
                    style={{
                      padding: "0.75rem 0",
                      color: "#10b981",
                      fontWeight: "bold",
                    }}>
                    {ride.status}
                  </td>
                  <td style={{ padding: "0.75rem 0", color: "#4b5563" }}>
                    ${ride.earned.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PreviousRides;
