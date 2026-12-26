import "./ResumePreview.css";
import Professional from "../ResumeTemplates/Professional/Professional.jsx";

function renderTemplate(resume) {
  switch (resume.selectedTemplate) {
    case "professional":
      return <Professional resume={resume} />;

    default:
      return <Professional resume={resume} />;
  }
}

function ResumePreview({ resume, onTemplateChange }) {
  if (!resume) return null;

  return (
    <section className="resume-preview-panel">
      <div className="resume-preview-toolbar">
        <h2>Live Preview</h2>
        <select
          className="resume-template-select"
          value={resume.selectedTemplate || "professional"}
          onChange={(e) => onTemplateChange(e.target.value)}
          aria-label="Select Resume template"
        >
          <option value="professional">Professional</option>
          <option value="modern" disabled>
            Modern (Coming Soon)
          </option>
          <option value="minimal" disabled>
            Minimal (Coming Soon)
          </option>
        </select>
      </div>

      <div className="resume-preview-canvas">
        <div className="resume-preview-document">{renderTemplate(resume)}</div>
      </div>
    </section>
  );
}

export default ResumePreview;
