import React from "react";
import Sidebar from "../../components/Sidebar";
import Card from "../../components/Card";
import { mockPurchaseHistory } from "../../staticData/mockData";

const UserDashboard = () => {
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
            marginBottom: "2rem",
            color: "#1f2937",
            fontWeight: "bold",
          }}>
          User Dashboard
        </h1>

        <div
          style={{
            display: "flex",
            gap: "1.5rem",
            marginBottom: "2rem",
            flexWrap: "wrap",
          }}>
          <Card
            title="Total Pickups"
            value="5"
            description="Total waste recycled so far"
          />
          <Card
            title="Reward Points"
            value="150"
            description="Equivalent to $15.00"
          />
          <Card
            title="Vouchers"
            value="2"
            description="Available to redeem on store"
          />
        </div>

        <h2
          style={{
            fontSize: "1.5rem",
            marginBottom: "1rem",
            color: "#1f2937",
            fontWeight: "bold",
          }}>
          Purchase History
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
                <th style={{ padding: "0.75rem 0", color: "#374151" }}>
                  Order ID
                </th>
                <th style={{ padding: "0.75rem 0", color: "#374151" }}>Date</th>
                <th style={{ padding: "0.75rem 0", color: "#374151" }}>
                  Status
                </th>
                <th style={{ padding: "0.75rem 0", color: "#374151" }}>
                  Total
                </th>
              </tr>
            </thead>
            <tbody>
              {mockPurchaseHistory.map((order, idx) => (
                <tr key={idx} style={{ borderBottom: "1px solid #e5e7eb" }}>
                  <td style={{ padding: "0.75rem 0", color: "#4b5563" }}>
                    {order.orderId}
                  </td>
                  <td style={{ padding: "0.75rem 0", color: "#4b5563" }}>
                    {order.date}
                  </td>
                  <td
                    style={{
                      padding: "0.75rem 0",
                      color: "#10b981",
                      fontWeight: "bold",
                    }}>
                    {order.status}
                  </td>
                  <td style={{ padding: "0.75rem 0", color: "#4b5563" }}>
                    ${order.total.toFixed(2)}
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

export default UserDashboard;
