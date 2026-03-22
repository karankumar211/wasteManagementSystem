import React from "react";
import Sidebar from "../../components/Sidebar";
import { mockAllOrders } from "../../staticData/mockData";

const AdminOrders = () => {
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
          Order & Payment History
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
                  Order ID
                </th>
                <th style={{ padding: "0.75rem 0", color: "#374151" }}>
                  Customer
                </th>
                <th style={{ padding: "0.75rem 0", color: "#374151" }}>
                  Total Amount
                </th>
                <th style={{ padding: "0.75rem 0", color: "#374151" }}>
                  Payment Info
                </th>
                <th style={{ padding: "0.75rem 0", color: "#374151" }}>
                  Update Status
                </th>
              </tr>
            </thead>
            <tbody>
              {mockAllOrders.map((order, idx) => (
                <tr key={idx} style={{ borderBottom: "1px solid #e5e7eb" }}>
                  <td style={{ padding: "0.75rem 0", color: "#4b5563" }}>
                    {order.orderId}
                  </td>
                  <td style={{ padding: "0.75rem 0", color: "#4b5563" }}>
                    {order.user}
                  </td>
                  <td
                    style={{
                      padding: "0.75rem 0",
                      color: "#10b981",
                      fontWeight: "bold",
                    }}>
                    ${order.total.toFixed(2)}
                  </td>
                  <td style={{ padding: "0.75rem 0", color: "#4b5563" }}>
                    Paid - Credit Card
                  </td>
                  <td style={{ padding: "0.75rem 0" }}>
                    <select
                      defaultValue={order.status}
                      style={{
                        padding: "0.5rem",
                        border: "1px solid #d1d5db",
                        borderRadius: "4px",
                        backgroundColor: "white",
                        cursor: "pointer",
                      }}>
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                    </select>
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

export default AdminOrders;
