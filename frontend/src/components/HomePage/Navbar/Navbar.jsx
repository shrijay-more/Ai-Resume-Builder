import "./Navbar.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FileText, Menu, X } from "lucide-react";
import useAuth from "../../../context/useAuth.js";

function Navbar() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const { isAuthenticated } = useAuth();

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <div className="navbar-logo-icon">
            <FileText size={22} aria-hidden="true" />
          </div>

          <h2>ResumeCraft</h2>
        </div>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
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
              type="button"
              className="dashboard-button"
              onClick={() => navigate("/dashboard")}
            >
              Dashboard
            </button>
          ) : (
            <>
              <button
                type="button"
                className="login-button"
                onClick={() => navigate("/login")}
              >
                Login
              </button>

              <button
                type="button"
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