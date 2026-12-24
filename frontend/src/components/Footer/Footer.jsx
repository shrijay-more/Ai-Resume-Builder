import "./Footer.css";
import { useNavigate } from "react-router-dom";
function Footer() {
  const navigate = useNavigate()
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h2>ResumeCraft</h2>
          <p>
            Build professional resumes, showcase your skills, and take the next
            step in your career.
          </p>
        </div>
        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
        </div>
        <div className="footer-links">
          <h3>Account</h3>
          <a onClick={()=> navigate("/login")}>Login</a>
          <a onClick={()=> navigate("/register")}>Register</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} ResumeCraft. All rights reserved.</p>
      </div>
    </footer>
  );
}
export default Footer;
