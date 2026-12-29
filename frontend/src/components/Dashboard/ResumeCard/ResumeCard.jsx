import "./ResumeCard.css";
import {
  Pencil,
  Trash2,
  Clock,
  LoaderCircle,
} from "lucide-react";
import ResumeThumbnail from "../ResumeThumbnail/ResumeThumbnail.jsx"

function ResumeCard({
  resume,
  onEdit,
  onDelete,
  isDeleting = false,
  isDeleteInProgress = false,
}) {
  const templateName =
    resume.selectedTemplate || "professional";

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
        <ResumeThumbnail resume={resume} />
      </div>

      <div className="resume-card-content">
        <h3 title={resume.title}>
          {resume.title || "Untitled Resume"}
        </h3>

        <span className="resume-card-template">
          {templateName}
        </span>

        <div className="resume-card-date">
          <Clock size={14} />
          <span>Updated {updatedDate}</span>
        </div>

        <div className="resume-card-actions">
          <button
            type="button"
            className="resume-edit-button"
            onClick={() => onEdit(resume._id)}
            disabled={isDeleting}
          >
            <Pencil size={16} />
            <span>Edit Resume</span>
          </button>

          <button
            type="button"
            className="resume-delete-button"
            onClick={() => onDelete(resume._id)}
            disabled={isDeleteInProgress}
            aria-label={
              isDeleting
                ? "Deleting resume"
                : `Delete ${resume.title || "resume"}`
            }
            title={isDeleting ? "Deleting..." : "Delete Resume"}
          >
            {isDeleting ? (
              <LoaderCircle
                size={18}
                className="resume-delete-spinner"
              />
            ) : (
              <Trash2 size={18} />
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

export default ResumeCard;