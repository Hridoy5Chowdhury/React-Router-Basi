import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Link, Route, Routes } from 'react-router';
import Home from './Home';
import About from './About';
import Contact from './Contact';
import Details from './Details';
import Reviews from './Details/Reviews';
import Overview from './Details/Overview';
import Pricing from './Details/Pricing';

function App() {
    return (
        <div>
            <BrowserRouter>
                <nav style={styles.nav}>
                    <ul style={styles.ul}>
                        <li><Link to="/" style={styles.link}>Home</Link></li>
                        <li><Link to="/about" style={styles.link}>About</Link></li>
                        <li><Link to="/details" style={styles.link}>Contact</Link></li>
                        <li><Link to="/details" style={styles.link}>Details</Link></li>
                    </ul>
                </nav>

                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/details" element={<Contact />} />
                    <Route path="/details" element={<Details />}>
                        {/* Default child route (shown when /details is visited) */}
                        <Route index element={<Reviews />} />

                        {/* Other nested routes */}
                        <Route path="overview" element={<Overview />} />
                        <Route path="pricing" element={<Pricing />} />
                        <Route path="reviews" element={<Reviews />} />
                    </Route>
                </Routes>
            </BrowserRouter>
        </div>
    );
}

const styles = {
    nav: {
        backgroundColor: "#2c3e50",
        padding: "1rem",
        textAlign: "center",
    },
    ul: {
        listStyle: "none",
        display: "flex",
        justifyContent: "center",
        gap: "2rem",
        margin: 0,
        padding: 0,
    },
    link: {
        textDecoration: "none",
        color: "#fff",
        fontWeight: "bold",
        fontSize: "1.1rem",
    },
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
