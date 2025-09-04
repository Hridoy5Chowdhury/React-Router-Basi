import React from "react";

export default function About() {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>ℹ️ About Us</h1>
      <p style={styles.text}>
        This is the About page. Here you can learn more about our mission, vision, and values.
      </p>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "2rem",
  },
  heading: {
    color: "#8e44ad",
    fontSize: "2rem",
  },
  text: {
    color: "#555",
    fontSize: "1.1rem",
    marginTop: "1rem",
  },
};
