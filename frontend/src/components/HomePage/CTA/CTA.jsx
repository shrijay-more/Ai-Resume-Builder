import "./CTA.css";
import { useNavigate } from "react-router-dom";
import useAuth from "../../../context/useAuth.js";

function CTA() {
  const {isAuthenticated} = useAuth();

  const navigate = useNavigate();

  return (
    <section className="cta-section">
      <div className="cta-container">
        <span className="cta-tag">Get Started Today</span>
        <h2>
          Your Next Opportunity Starts
          <span> With a Great Resume.</span>
        </h2>
        <p>
          Create a professional resume that showcases your skills and helps you
          take the next step in your career.
        </p>
        <button className="cta-button" onClick={() => navigate(isAuthenticated? "/dashboard":"/register")}>
          Build My Resume 
          <span>→</span>
        </button>
        <div className="cta-note">
          Simple <span>•</span> Professional <span>•</span> AI-powered
        </div>
      </div>
    </section>
  );
}

export default CTA;
