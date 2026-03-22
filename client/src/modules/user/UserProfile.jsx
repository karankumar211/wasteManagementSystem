import React from "react";
import Sidebar from "../../components/Sidebar";

const UserProfile = () => {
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
          My Profile
        </h1>

        <div
          style={{
            backgroundColor: "white",
            padding: "2rem",
            borderRadius: "8px",
            boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
            maxWidth: "600px",
          }}>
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
                Full Name
              </label>
              <input
                type="text"
                defaultValue="John Doe"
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
                  fontWeight: "bold",
                  color: "#374151",
                }}>
                Email Address
              </label>
              <input
                type="email"
                defaultValue="john@example.com"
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
                  fontWeight: "bold",
                  color: "#374151",
                }}>
                Phone Number
              </label>
              <input
                type="text"
                defaultValue="+1 234 567 890"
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
                  fontWeight: "bold",
                  color: "#374151",
                }}>
                Address
              </label>
              <textarea
                defaultValue="123 Green Ave, Cityville"
                style={{
                  width: "100%",
                  padding: "0.75rem",
                  border: "1px solid #d1d5db",
                  borderRadius: "4px",
                  minHeight: "80px",
                }}></textarea>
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
              Update Profile
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
