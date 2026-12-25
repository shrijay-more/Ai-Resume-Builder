import "./Navbar.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../../../context/useAuth.js";

function Navbar() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => {
    setMenuOpen(false);
  };
  const { isAuthenticated } = useAuth();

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
          <a href="#home" onClick={closeMenu}>
            Home
          </a>
          <a href="#features" onClick={closeMenu}>
            Features
          </a>
          <a href="#how-it-works" onClick={closeMenu}>
            How It Works
          </a>
        </div>
        <div className={`navbar-actions ${menuOpen ? "active" : ""}`}>
          {isAuthenticated ? (
            <button
              className="dashboard-button"
              onClick={() => navigate("/dashboard")}
            >
              Dashoboard
            </button>
          ) : (
            <>
              <button
                className="login-button"
                onClick={() => navigate("/login")}
              >
                Login
              </button>
              <button
                className="get-started-button"
                onClick={() => navigate("/register")}
              >
                Get Started
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
