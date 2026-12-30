import "./Features.css";
import {
  Sparkles,
  WandSparkles,
  Bot,
  FileCheck,
  Eye,
  Download,
} from "lucide-react";

const features = [
  {
    id: 1,
    icon: Sparkles,
    isAI: true,
    title: "AI-Powered Summary",
    description:
      "Generate professional summaries tailored to your skills, experience and career goals using Gemini AI.",
  },
  {
    id: 2,
    icon: WandSparkles,
    isAI: true,
    title: "AI-Enhanced Descriptions",
    description:
      "Transform your work experience, projects and achievements into concise, impactful and professional descriptions.",
  },
  {
    id: 3,
    icon: Bot,
    isAI: true,
    title: "AI Resume Assistant",
    description:
      "Chat with an AI assistant that understands your saved resume and provides personalized feedback, suggestions and guidance.",
  },
  {
    id: 4,
    icon: FileCheck,
    title: "ATS-Friendly Resumes",
    description:
      "Create clean and professional resumes designed for easy reading and applicant tracking systems.",
  },
  {
    id: 5,
    icon: Eye,
    title: "Live Resume Preview",
    description:
      "See your resume changes instantly while editing your information.",
  },
  {
    id: 6,
    icon: Download,
    title: "PDF Export",
    description:
      "Download your completed resume in a professional PDF format.",
  },
];

function Features() {
  return (
    <section className="features-section" id="features">
      <div className="features-container">
        <div className="features-heading">
          <span className="features-tag">Powerful Features</span>

          <h2>
            Everything You Need to Build a<span> Better Resume.</span>
          </h2>

          <p>
            Intelligent AI tools and professional resume-building features
            to help you create, manage and improve your resume with
            confidence.
          </p>
        </div>

        <div className="feature-grid">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                className={`feature-card ${
                  feature.isAI ? "feature-card-ai" : ""
                }`}
                key={feature.id}
              >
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