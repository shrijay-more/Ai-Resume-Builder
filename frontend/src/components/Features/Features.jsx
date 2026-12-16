import "./Features.css";

const features = [
  {
    id: 1,
    icon: "✦",
    title: "AI-Powered Summary",
    description:
      "Generate professional summaries tailored to your skills and career goals using Gemini AI.",
  },
  {
    id: 2,
    icon: "✓",
    title: "ATS-Friendly Resumes",
    description:
      "Create clean and professional resumes designed for easy reading and applicant tracking systems.",
  },
  {
    id: 3,
    icon: "▤",
    title: "Multiple Resumes",
    description:
      "Create, manage and organise multiple resumes for different job opportunities.",
  },
  {
    id: 4,
    icon: "◉",
    title: "Live Resume Preview",
    description:
      "See your resume changes instantly while editing your information.",
  },
  {
    id: 5,
    icon: "↓",
    title: "PDF Export",
    description: "Download your completed resume in a professional PDF format.",
  },
  {
    id: 6,
    icon: "♙",
    title: "Profile Management",
    description:
      "Manage your account details and profile picture in one place.",
  },
];

function Features() {
  return (
    <>
      <section className="features-section" id="features">
        <div className="features-container">
          <div className="features-heading">
            <span className="features-tag">Powerful features</span>
            <h2>
              Everything You Need to Build a<span> Better Resume.</span>
            </h2>
            <p>
              Powerful tools to help you create, manage and improve your resume
              with confidence.
            </p>
          </div>
          <div className="feature-grid">
            {features.map((feature) => (
              <div className="feature-card" key={feature.id}>
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Features;
