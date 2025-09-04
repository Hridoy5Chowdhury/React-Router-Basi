import React from "react";

export default function Contact() {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>📩 Contact Us</h1>
      <p style={styles.text}>
        Have questions? We'd love to hear from you! Reach out via email or phone.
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
    color: "#e67e22",
    fontSize: "2rem",
  },
  text: {
    color: "#555",
    fontSize: "1.1rem",
    marginTop: "1rem",
  },
};
