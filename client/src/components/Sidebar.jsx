import React from "react";

// Reusable Sidebar that takes a list of links
// Example links prop: [{ name: "Profile", path: "/profile" }, { name: "Purchase History", path: "/history" }]
const Sidebar = ({ title, links = [] }) => {
  return (
    <aside
      style={{
        width: "250px",
        minHeight: "100vh",
        backgroundColor: "#1f2937",
        color: "white",
        padding: "2rem 1rem",
      }}>
      <h2
        style={{
          fontSize: "1.5rem",
          marginBottom: "2rem",
          borderBottom: "1px solid #374151",
          paddingBottom: "1rem",
        }}>
        {title}
      </h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {links.map((link, index) => (
          <li key={index} style={{ marginBottom: "1rem" }}>
            <a
              href={link.path}
              style={{
                color: "#d1d5db",
                textDecoration: "none",
                display: "block",
                padding: "0.5rem",
                borderRadius: "4px",
                transition: "background 0.3s",
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = "#374151")}
              onMouseOut={(e) =>
                (e.target.style.backgroundColor = "transparent")
              }>
              {link.name}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;
