import "./ResumeEditorHeader.css";
import {
  ArrowLeft,
  Save,
  Download,
  LoaderCircle,
  CheckCircle2,
  CircleDot,
  CircleAlert,
} from "lucide-react";
function ResumeEditorHeader({
  title,
  onBack,
  onSave,
  onDownload,
  isSaving,
  isPreparingPDF,
  hasUnsavedChanges,
  saveError,
  isSaveDisabled,
  isDownloadDisabled,
  isResumeReady,
}) {
  let statusText = "Resume Editor";
  let statusClass = "";
  let StatusIcon = null;

  if (isResumeReady) {
    if (isSaving) {
      statusText = "Saving changes...";
      statusClass = "is-saving";
      StatusIcon = LoaderCircle;
    } else if (saveError) {
      statusText = saveError;
      statusClass = "is-error";
      StatusIcon = CircleAlert;
    } else if (hasUnsavedChanges) {
      statusText = "Unsaved changes";
      statusClass = "is-unsaved";
      StatusIcon = CircleDot;
    } else {
      statusText = "All changes saved";
      statusClass = "is-saved";
      StatusIcon = CheckCircle2;
    }
  }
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

          <p
            className={`editor-save-status ${statusClass}`}
            role="status"
            aria-live="polite"
          >
            {StatusIcon && (
              <StatusIcon
                size={14}
                className={isSaving ? "editor-save-spinner" : undefined}
                aria-hidden="true"
              />
            )}

            <span>{statusText}</span>
          </p>
        </div>
      </div>
      <div className="editor-header-actions">
        <button
          type="button"
          className="editor-save-button"
          onClick={onSave}
          disabled={isSaveDisabled || isSaving || !hasUnsavedChanges}
          aria-busy={isSaving}
        >
          {isSaving ? (
            <LoaderCircle
              size={18}
              className="editor-save-spinner"
              aria-hidden="true"
            />
          ) : (
            <Save size={18} aria-hidden="true" />
          )}
          <span>{isSaving ? "Saving..." : "Save"}</span>
        </button>
        <button
          type="button"
          className="editor-download-button"
          onClick={onDownload}
          disabled={isDownloadDisabled || isPreparingPDF}
          aria-busy={isPreparingPDF}
        >
          {isPreparingPDF ? (
            <LoaderCircle
              size={18}
              className="editor-save-spinner"
              aria-hidden="true"
            />
          ) : (
            <Download size={18} aria-hidden="true" />
          )}
          <span>{isPreparingPDF ? "Preparing PDF..." : "Download PDF"}</span>
        </button>
      </div>
    </header>
  );
}

export default ResumeEditorHeader;
