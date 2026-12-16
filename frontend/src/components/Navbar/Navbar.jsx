import "./Navbar.css";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <h2>ResumeCraft</h2>
        </div>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>
        <div className={`navbar-links ${menuOpen ? "active" : ""}`}>
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
        </div>
        <div className={`navbar-actions ${menuOpen ? "active":""}`}>
          <button className="login-button">Login</button>
          <button className="get-started-button">Get Started</button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
