import React from "react";

export default function Home() {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>🏠 Home Page</h1>
      <p style={styles.text}>
        Welcome to our website! Use the navigation bar to explore different pages without refreshing the page.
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
    color: "#2c3e50",
    fontSize: "2rem",
  },
  text: {
    color: "#555",
    fontSize: "1.1rem",
    marginTop: "1rem",
  },
};
