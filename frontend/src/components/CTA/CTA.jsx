import "./CTA.css";

function CTA() {
  return (
    <section className="cta-section">
      <div className="cta-container">
        <span className="cta-tag">Get Started Tpday</span>
        <h2>
          Your Next Opportunity Starts
          <span> With a Great Resume.</span>
        </h2>
        <p>
          Create a professional resume that showcases your skills and helps you
          take the next step in your career.
        </p>
        <button className="cta-button">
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
