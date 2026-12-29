import "./Features.css";
import {
  Sparkles,
  FileCheck,
  Files,
  Eye,
  Download,
  UserRound,
} from "lucide-react";

const features = [
  {
    id: 1,
    icon: Sparkles,
    title: "AI-Powered Summary",
    description:
      "Generate professional summaries tailored to your skills and career goals using Gemini AI.",
  },
  {
    id: 2,
    icon: FileCheck,
    title: "ATS-Friendly Resumes",
    description:
      "Create clean and professional resumes designed for easy reading and applicant tracking systems.",
  },
  {
    id: 3,
    icon: Files,
    title: "Multiple Resumes",
    description:
      "Create, manage and organise multiple resumes for different job opportunities.",
  },
  {
    id: 4,
    icon: Eye,
    title: "Live Resume Preview",
    description:
      "See your resume changes instantly while editing your information.",
  },
  {
    id: 5,
    icon: Download,
    title: "PDF Export",
    description:
      "Download your completed resume in a professional PDF format.",
  },
  {
    id: 6,
    icon: UserRound,
    title: "Profile Management",
    description:
      "Manage your account details and profile picture in one place.",
  },
];

function Features() {
  return (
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
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div className="feature-card" key={feature.id}>
                <div className="feature-icon">
                  <Icon
                    size={26}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Features;