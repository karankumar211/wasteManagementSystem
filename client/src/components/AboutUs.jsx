import React from "react";

const AboutUs = () => {
  return (
    <section style={{ padding: "5rem 2rem", backgroundColor: "#f9fafb" }}>
      <div
        style={{ maxWidth: "1000px", margin: "0 auto", textAlign: "center" }}>
        <h2
          style={{
            fontSize: "2.5rem",
            marginBottom: "1.5rem",
            color: "#1f2937",
            fontWeight: "bold",
          }}>
          About Us
        </h2>
        <p
          style={{ fontSize: "1.125rem", color: "#4b5563", lineHeight: "1.8" }}>
          Welcome to <strong>Plastic+</strong>. We are dedicated to
          revolutionizing plastic waste management by providing a seamless
          platform for users to recycle their plastic waste, earn rewards, and
          purchase eco-friendly products made from recycled materials. Join us
          in making the planet greener and cleaner!
        </p>
      </div>
    </section>
  );
};

export default AboutUs;
