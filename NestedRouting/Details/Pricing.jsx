import React from "react";

export default function Pricing() {
  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>💰 Pricing</h2>
      <p style={styles.text}>
        Our pricing plans are designed to be flexible and affordable. Choose the one that best suits your needs.
      </p>
    </div>
  );
}

const styles = {
  container: { padding: "1rem" },
  heading: { color: "#27ae60" },
  text: { color: "#555", fontSize: "1.1rem" },
};
