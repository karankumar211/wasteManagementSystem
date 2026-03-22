import React from "react";
import Sidebar from "../../components/Sidebar";
import Card from "../../components/Card";
import { mockUsers } from "../../staticData/mockData";

const AdminDashboard = () => {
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
          Admin Dashboard
        </h1>

        <div
          style={{
            display: "flex",
            gap: "1.5rem",
            marginBottom: "2rem",
            flexWrap: "wrap",
          }}>
          <Card
            title="Total Users"
            value="1,245"
            description="Registered accounts"
          />
          <Card
            title="Total Revenue"
            value="$4,500.00"
            description="From eco-friendly products"
          />
          <Card
            title="Pending Pickups"
            value="12"
            description="To be assigned"
          />
        </div>

        <h2
          style={{
            fontSize: "1.5rem",
            marginBottom: "1rem",
            color: "#1f2937",
            fontWeight: "bold",
          }}>
          User Management
        </h2>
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
                <th style={{ padding: "0.75rem 0", color: "#374151" }}>ID</th>
                <th style={{ padding: "0.75rem 0", color: "#374151" }}>Name</th>
                <th style={{ padding: "0.75rem 0", color: "#374151" }}>
                  Email
                </th>
                <th style={{ padding: "0.75rem 0", color: "#374151" }}>Role</th>
              </tr>
            </thead>
            <tbody>
              {mockUsers.map((user) => (
                <tr key={user.id} style={{ borderBottom: "1px solid #e5e7eb" }}>
                  <td style={{ padding: "0.75rem 0", color: "#4b5563" }}>
                    {user.id}
                  </td>
                  <td style={{ padding: "0.75rem 0", color: "#4b5563" }}>
                    {user.name}
                  </td>
                  <td style={{ padding: "0.75rem 0", color: "#4b5563" }}>
                    {user.email}
                  </td>
                  <td
                    style={{
                      padding: "0.75rem 0",
                      color: "#4b5563",
                      fontWeight: "bold",
                    }}>
                    {user.role}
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

export default AdminDashboard;
