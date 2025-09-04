import React from "react";

export default function Reviews() {
  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>⭐ Reviews</h2>
      <p style={styles.text}>
        Here's what our customers are saying! We value your feedback and strive to improve every day.
      </p>
    </div>
  );
}

const styles = {
  container: { padding: "1rem" },
  heading: { color: "#f39c12" },
  text: { color: "#555", fontSize: "1.1rem" },
};
