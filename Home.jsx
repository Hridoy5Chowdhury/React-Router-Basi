function Home() {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Welcome to the Home Page 🏠</h1>
      <p style={styles.text}>
        This is the landing page of our React app. Use the navigation bar above
        to explore other pages without refreshing the page.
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

export default Home;