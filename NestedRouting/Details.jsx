import React from "react";
import { Link, Outlet } from "react-router";

export default function Details() {
  return (
      <>
        <nav style={styles.nav}>
            <Link to="overview" style={styles.link}>Overview</Link>
            <Link to="pricing" style={styles.link}>Pricing</Link>
            <Link to="reviews" style={styles.link}>Reviews</Link>
        </nav>
        
        <div style={styles.container}>
        <h1 style={styles.heading}>📌 Details Page</h1>
        <p style={styles.text}>
            Here you can explore more about our services. Select a section below:
        </p>

        {/* This is where nested routes will be rendered */}
        <Outlet />

        </div>
      </>
  );
}

const styles = {
  container: { textAlign: "center", padding: "2rem" },
  heading: { color: "#34495e", fontSize: "2rem" },
  text: { color: "#555", marginBottom: "1rem" },
  nav: { display: "flex", justifyContent: "center", gap: "2rem", marginBottom: "1.5rem" },
  link: { textDecoration: "none", color: "#3498db", fontWeight: "bold" },
};
