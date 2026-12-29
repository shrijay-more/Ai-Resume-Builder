import "./ResumeEditorHeader.css";
import { useState, useRef, useEffect } from "react";
import { Pencil, Check, X } from "lucide-react";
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
  onTitleChange,
  isTitleEditDisabled,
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
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [draftTitle, setDraftTitle] = useState("");
  const titleInputRef = useRef(null);

  const displayTitle = title || "Untitled Resume";

  const isUntitledResume =
    displayTitle.trim().toLowerCase() === "untitled resume";

  const isTitleValid =
    draftTitle.trim().length > 0 && draftTitle.trim().length <= 100;

  const handleStartTitleEdit = () => {
    if (isTitleEditDisabled) return;
    setDraftTitle(displayTitle);
    setIsEditingTitle(true);
  };
  useEffect(() => {
    if (isEditingTitle && titleInputRef.current) {
      titleInputRef.current.focus();
      titleInputRef.current.select();
    }
  }, [isEditingTitle]);

  const handleConfirmTitle = () => {
    if (!isTitleValid || isTitleEditDisabled) return;
    const wasUpdated = onTitleChange(draftTitle.trim());
    if (wasUpdated) {
      setIsEditingTitle(false);
      setDraftTitle("");
    }
  };
  const handleCancelTitleEdit = () => {
    setIsEditingTitle(false);
    setDraftTitle("");
  };

  const handleTitleKeyDown = (event) => {
    if (event.nativeEvent.isComposing) return;
    if (event.key === "Enter") {
      event.preventDefault();
      handleConfirmTitle();
    }
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      handleCancelTitleEdit();
    }
  };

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
          <div className="editor-title-row">
            {isEditingTitle ? (
              <div className="editor-title-edit">
                <input
                  ref={titleInputRef}
                  type="text"
                  className="editor-title-input"
                  value={draftTitle}
                  onChange={(event) => setDraftTitle(event.target.value)}
                  onKeyDown={handleTitleKeyDown}
                  maxLength={100}
                  placeholder="Enter resume title"
                  aria-label="Resume title"
                  disabled={isTitleEditDisabled}
                />

                <button
                  type="button"
                  className="editor-title-action editor-title-confirm"
                  onClick={handleConfirmTitle}
                  disabled={!isTitleValid || isTitleEditDisabled}
                  aria-label="Confirm resume title"
                  title="Confirm title"
                >
                  <Check size={18} aria-hidden="true" />
                </button>

                <button
                  type="button"
                  className="editor-title-action editor-title-cancel"
                  onClick={handleCancelTitleEdit}
                  aria-label="Cancel title editing"
                  title="Cancel editing"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>
            ) : (
              <>
                <h1 title={displayTitle}>{displayTitle}</h1>

                <button
                  type="button"
                  className="editor-title-action editor-title-pencil"
                  onClick={handleStartTitleEdit}
                  disabled={isTitleEditDisabled}
                  aria-label="Edit resume title"
                  title="Edit resume title"
                >
                  <Pencil size={16} aria-hidden="true" />
                </button>

                {isResumeReady && isUntitledResume && (
                  <span className="editor-title-reminder">
                    Give your resume a name
                  </span>
                )}
              </>
            )}
          </div>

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
