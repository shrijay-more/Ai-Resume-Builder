import "./HowitWorks.css";
import { UserRound, Sparkles, Download } from "lucide-react";

const steps = [
  {
    id: 1,
    number: "01",
    icon: UserRound,
    title: "Add Your Details",
    description:
      "Enter your personal information, education, skills and professional experience.",
  },
  {
    id: 2,
    number: "02",
    icon: Sparkles,
    title: "Build Your Resume",
    description:
      "Choose your resume layout, enhance summaries and descriptions with AI, and get personalized guidance from your AI Resume Assistant.",
  },
  {
    id: 3,
    number: "03",
    icon: Download,
    title: "Download Your Resume",
    description:
      "Preview your completed resume and download it as a professional PDF.",
  },
];

function HowitWorks() {
  return (
    <section className="how-it-works" id="how-it-works">
      <div className="how-container">
        <div className="how-heading">
          <span className="how-tag">How It Works</span>

          <h2>
            Create Your Resume in
            <span> 3 Simple Steps.</span>
          </h2>

          <p>
            Building a professional resume doesn't have to be complicated.
            Follow these three simple steps to get started.
          </p>
        </div>

        <div className="steps-container">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div className="step-card" key={step.id}>
                <div className="step-icon">
                  <Icon
                    size={26}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </div>

                <span className="step-number">{step.number}</span>

                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default HowitWorks;