import "./EmptyResumeState.css";
import { FileText, Plus } from "lucide-react";

function EmptyResumeState({ onCreateResume }) {
  return (
    <div className="empty-resume-state">
      <div className="empty-resume-icon" aria-hidden="true">
        <FileText size={32} strokeWidth={1.6} />
      </div>

      <h3>No resumes yet</h3>

      <p>
        Create your first professional resume and take the next step in your
        career.
      </p>
      <button
        type="button"
        className="create-resume-button"
        onClick={onCreateResume}
      >
        <Plus size={20} />
        <span>Create Your First Resume</span>
      </button>
    </div>
  );
}

export default EmptyResumeState;
