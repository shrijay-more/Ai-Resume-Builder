import "./ResumeList.css";
import { Plus } from "lucide-react";
import ResumeCard from "../ResumeCard/ResumeCard.jsx";
import EmptyResumeState from "../EmptyResumeState/EmptyResumeState.jsx";

function ResumeList({
  resumes = [],
  onCreateResume,
  onEdit,
  onDelete,
  deletingResumeId = null,
}) {
  return (
    <section className="resume-list">
      <div className="resume-list-header">
        <div className="resume-list-heading">
          <h2>My Resumes</h2>
          <p>
            {resumes.length} {resumes.length === 1 ? "resume" : "resumes"}
          </p>
        </div>

        {resumes.length === 0 ? (
          <></>
        ) : (
          <button
            type="button"
            className="create-resume-button"
            onClick={onCreateResume}
          >
            <Plus size={18} />
            <span>New Resume</span>
          </button>
        )}
      </div>

      {resumes.length === 0 ? (
        <EmptyResumeState onCreateResume={onCreateResume} />
      ) : (
        <div className="resume-grid">
          {resumes.map((resume) => (
            <ResumeCard
              key={resume._id}
              resume={resume}
              onEdit={onEdit}
              onDelete={onDelete}
              isDeleting={deletingResumeId === resume._id}
              isDeleteInProgress={Boolean(deletingResumeId)}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default ResumeList;
