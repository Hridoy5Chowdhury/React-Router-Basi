import React from "react";

export default function Overview() {
  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>📄 Overview</h2>
      <p style={styles.text}>
        This is the overview section of the details page. Here you can find a summary of our product or service.
      </p>
    </div>
  );
}

const styles = {
  container: { padding: "1rem" },
  heading: { color: "#2c3e50" },
  text: { color: "#555", fontSize: "1.1rem" },
};
