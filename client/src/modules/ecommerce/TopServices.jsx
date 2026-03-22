import React from "react";

const TopServices = () => {
  const services = [
    {
      id: 1,
      title: "Schedule Pickups",
      description:
        "Easily schedule a pickup for your plastic waste from your doorstep at your convenience.",
    },
    {
      id: 2,
      title: "Earn Rewards",
      description:
        "Get reward points for every kilogram of plastic you recycle with us. Redeem them for exciting offers.",
    },
    {
      id: 3,
      title: "Recycling Insights",
      description:
        "Track your recycling impact and see how much carbon footprint you've reduced over time.",
    },
  ];

  return (
    <section style={{ padding: "5rem 2rem", backgroundColor: "#ffffff" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <h2
          style={{
            fontSize: "2.5rem",
            marginBottom: "3rem",
            textAlign: "center",
            color: "#1f2937",
            fontWeight: "bold",
          }}>
          Our Top Services
        </h2>
        <div
          style={{
            display: "flex",
            gap: "2rem",
            flexWrap: "wrap",
            justifyContent: "center",
          }}>
          {services.map((service) => (
            <div
              key={service.id}
              style={{
                flex: "1 1 300px",
                padding: "2rem",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
                textAlign: "center",
                boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
              }}>
              <h3
                style={{
                  fontSize: "1.5rem",
                  marginBottom: "1rem",
                  color: "#10b981",
                }}>
                {service.title}
              </h3>
              <p style={{ color: "#6b7280", lineHeight: "1.6" }}>
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopServices;
