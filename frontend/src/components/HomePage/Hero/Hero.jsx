import { useNavigate } from "react-router-dom";
import "./Hero.css";
import useAuth from "../../../context/useAuth.js";
import professional from "../../../assets/templates/professional.png"
function Hero() {
  const navigate = useNavigate();
  const {isAuthenticated} = useAuth()

  const handleExploreFeatures = () => {
    const featuresSection = document.getElementById("features");

    if (featuresSection) {
      featuresSection.scrollIntoView({
        behavior: "smooth",
      });
    }
  };
  return (
    <section className="hero" id="home">
      <div className="hero-container">
        {/* Left side: Hero content */}
        <div className="hero-content">
          <span className="hero-tag">AI-Powered Resume Builder</span>

          <h1>
            Build a Resume That
            <span> Gets You Noticed.</span>
          </h1>

          <p className="hero-description">
            Create professional, ATS-friendly resumes with the power of AI.
            Showcase your skills, highlight your achievements, and take the next
            step in your career.
          </p>

          <div className="hero-buttons">
            <button
              className="hero-primary-btn"
              onClick={() => navigate(isAuthenticated ? "/dashboard":"/register")}
            >
              Build My Resume
            </button>

            <button
              className="hero-secondary-btn"
              onClick={handleExploreFeatures}
            >
              Explore Features
            </button>
          </div>
        </div>

        {/* Right side: Resume preview and AI card */}
        <div className="hero-visual">
          <img
            src={professional}
            alt="ResumeCraft professional resume preview"
            className="resume-image"
          />

          <div className="ai-suggestion-card">
            <div className="ai-card-header">
              <span>✦</span>
              <h3>AI Professional Summary</h3>
            </div>

            <p>
              Create a professional summary tailored to your skills, experience
              and career goals.
            </p>

            <span className="ai-card-label">Powered by Gemini AI</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
