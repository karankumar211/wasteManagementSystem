import React from "react";

const TopProducts = () => {
  const products = [
    {
      id: 1,
      name: "Recycled Plastic Chair",
      price: "$25.00",
      image: "https://via.placeholder.com/300x200?text=Recycled+Chair",
    },
    {
      id: 2,
      name: "Eco-Friendly Plant Pot",
      price: "$10.00",
      image: "https://via.placeholder.com/300x200?text=Plant+Pot",
    },
    {
      id: 3,
      name: "Recycled Park Bench",
      price: "$150.00",
      image: "https://via.placeholder.com/300x200?text=Park+Bench",
    },
  ];

  return (
    <section style={{ padding: "5rem 2rem", backgroundColor: "#f9fafb" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <h2
          style={{
            fontSize: "2.5rem",
            marginBottom: "3rem",
            textAlign: "center",
            color: "#1f2937",
            fontWeight: "bold",
          }}>
          Our Top Products
        </h2>
        <div
          style={{
            display: "flex",
            gap: "2rem",
            flexWrap: "wrap",
            justifyContent: "center",
          }}>
          {products.map((product) => (
            <div
              key={product.id}
              style={{
                flex: "1 1 300px",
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
                <h3
                  style={{
                    fontSize: "1.25rem",
                    marginBottom: "0.5rem",
                    color: "#1f2937",
                  }}>
                  {product.name}
                </h3>
                <p
                  style={{
                    fontSize: "1.125rem",
                    fontWeight: "bold",
                    color: "#10b981",
                  }}>
                  {product.price}
                </p>
                <button
                  style={{
                    marginTop: "1rem",
                    padding: "0.75rem 1.5rem",
                    backgroundColor: "#10b981",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontSize: "1rem",
                    fontWeight: "bold",
                  }}>
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopProducts;
