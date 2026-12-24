import "./ResumeCard.css";
import { FileText, Pencil, Trash2, Clock } from "lucide-react";

function ResumeCard({ resume, onEdit, onDelete }) {
  const templateName = resume.selectedTemplate || "professional";

  const updatedDate = resume.updatedAt
    ? new Date(resume.updatedAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "Not available";
  return (
    <article className="resume-card">
      <div className="resume-card-preview" aria-hidden="true">
        <div className="resume-card-document">
          <FileText size={64} strokeWidth={1.3} />
        </div>
      </div>
      <div className="resume-card-content">
        <h3 title={resume.title}>{resume.title || "Untitled Resume"}</h3>

        <span className="resume-card-template">{templateName}</span>

        <div className="resume-card-date">
          <Clock size={14} />
          <span>Updated {updatedDate}</span>
        </div>

        <div className="resume-card-actions">
          <button
            type="button"
            className="resume-edit-button"
            onClick={() => onEdit(resume._id)}
          >
            <Pencil size={16} />
            <span>Edit Resume</span>
          </button>

          <button
            type="button"
            className="resume-delete-button"
            onClick={() => onDelete(resume._id)}
            aria-label={`Delete ${resume.title || "resume"}`}
            title="Delete Resume"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}

export default ResumeCard;
