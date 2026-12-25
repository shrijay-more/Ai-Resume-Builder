import "./ResumeEditorHeader.css";
import { ArrowLeft, Save, Download } from "lucide-react";
function ResumeEditorHeader({ title, onBack }) {
  return (
    <header className="resume-editor-header">
      <div className="editor-header-left">
        <button
          type="button"
          className="editor-header-back"
          onClick={onBack}
          aria-label="Back to Dashboard"
          title="Back to Dashboard"
        >
          <ArrowLeft size={22} />
        </button>
        <div className="editor-header-info">
          <h1>{title || "Untitled Resume"}</h1>
          <p>Resume Editor</p>
        </div>
      </div>
      <div className="editor-header-actions">
        <button type="button" className="editor-save-button" disabled>
          <Save size={18}/>
          <span>Save</span>
        </button>
        <button type="button" className="editor-download-button" disabled>
          <Download size={18} />
          <span>Download PDF</span>
        </button>
      </div>
    </header>
  );
}

export default ResumeEditorHeader;
