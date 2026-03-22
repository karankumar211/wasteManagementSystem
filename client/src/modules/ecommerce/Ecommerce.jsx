import React from "react";
import Navbar from "../../components/Navbar";
import { mockProducts } from "../../staticData/mockData";

const Ecommerce = () => {
  return (
    <div style={{ backgroundColor: "#f9fafb", minHeight: "100vh" }}>
      <Navbar />
      <div
        style={{ padding: "3rem 2rem", maxWidth: "1200px", margin: "0 auto" }}>
        <h1
          style={{
            fontSize: "2.5rem",
            marginBottom: "0.5rem",
            color: "#1f2937",
            textAlign: "center",
            fontWeight: "bold",
          }}>
          Eco-Friendly Products
        </h1>
        <p
          style={{
            textAlign: "center",
            color: "#6b7280",
            marginBottom: "3rem",
          }}>
          Purchase goods made entirely from 100% recycled plastic!
        </p>

        <div
          style={{
            display: "flex",
            gap: "2rem",
            flexWrap: "wrap",
            justifyContent: "center",
          }}>
          {mockProducts.map((product) => (
            <div
              key={product.id}
              style={{
                flex: "1 1 300px",
                maxWidth: "350px",
                backgroundColor: "#ffffff",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
                overflow: "hidden",
                boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
              }}>
              <img
                src={product.image}
                alt={product.name}
                style={{ width: "100%", height: "200px", objectFit: "cover" }}
              />
              <div style={{ padding: "1.5rem", textAlign: "center" }}>
                <p
                  style={{
                    fontSize: "0.75rem",
                    color: "#9ca3af",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    fontWeight: "bold",
                  }}>
                  {product.category}
                </p>
                <h3
                  style={{
                    fontSize: "1.25rem",
                    margin: "0.5rem 0",
                    color: "#1f2937",
                  }}>
                  {product.name}
                </h3>
                <p
                  style={{
                    fontSize: "1.5rem",
                    fontWeight: "bold",
                    color: "#10b981",
                    margin: "0.5rem 0",
                  }}>
                  ${product.price.toFixed(2)}
                </p>

                <div
                  style={{ display: "flex", gap: "1rem", marginTop: "1.5rem" }}>
                  <button
                    style={{
                      flex: 1,
                      padding: "0.75rem",
                      backgroundColor: "#f3f4f6",
                      color: "#374151",
                      border: "1px solid #d1d5db",
                      borderRadius: "4px",
                      cursor: "pointer",
                      fontWeight: "bold",
                    }}>
                    Add to Cart
                  </button>
                  <button
                    style={{
                      flex: 1,
                      padding: "0.75rem",
                      backgroundColor: "#10b981",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                      fontWeight: "bold",
                    }}>
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Ecommerce;
