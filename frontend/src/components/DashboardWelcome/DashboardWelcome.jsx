import "./DashboardWelcome.css";
import { Plus, FileText } from "lucide-react";

function DashboardWelcome({ user, onCreateResume }) {
  const firstName = user?.fullName?.trim().split(/\s+/)[0] || "there";

  return (
    <section className="dashboard-welcome">
      <div className="welcome-heading">
        <h1>Welcome back, {firstName}!</h1>

        <p>Create and manage your professional resumes.</p>
      </div>

      <div className="welcome-banner">
        <div className="welcome-banner-content">
          <h2>Build your next opportunity.</h2>

          <p>
            Create a professional resume that showcases your skills, experience
            and achievements.
          </p>

          <button
            type="button"
            className="create-resume-button"
            onClick={onCreateResume}
          >
            <Plus size={20} />
            <span>Create New Resume</span>
          </button>
        </div>

        <div className="welcome-banner-icon" aria-hidden="true">
          <FileText size={76} strokeWidth={1.4} />
        </div>
      </div>
    </section>
  );
}

export default DashboardWelcome;
