import './ResumePreview.css'
import Professional from '../ResumeTemplates/Professional/Professional.jsx'

function renderTemplate(resume) {
  switch (resume.selectedTemplate) {
    case "professional":
      return <Professional resume={resume} />;

    default:
      return <Professional resume={resume} />;
  }
}

function ResumePreview({ resume }) {
  if (!resume) return null;

  return (
    <section className="resume-preview-panel">
      <div className="resume-preview-toolbar">
        <h2>Live Preview</h2>

        <span className="resume-preview-template-label">
          {resume.selectedTemplate || "professional"}
        </span>
      </div>

      <div className="resume-preview-canvas">
        <div className="resume-preview-document">
          {renderTemplate(resume)}
        </div>
      </div>
    </section>
  );
}

export default ResumePreview;