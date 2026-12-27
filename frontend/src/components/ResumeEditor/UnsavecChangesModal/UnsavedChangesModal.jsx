import "./UnsavedChangesModal.css";
import { useEffect, useRef } from "react";
import { TriangleAlert, Save, LoaderCircle, CheckCircle2 } from "lucide-react";

function UnsavedChangesModal({
  isOpen,
  onSaveAndLeave,
  onDiscard,
  onContinueEditing,
  isSaving = false,
  isUploadingPicture = false,
  isRemovingPicture = false,
  isGeneratingSummary = false,
  hasUnsavedChanges = true,
  saveError = "",
  pictureError = "",
  summaryError = "",
}) {
  const dialogRef = useRef(null);

  const isBusy =
    isSaving || isUploadingPicture || isRemovingPicture || isGeneratingSummary;

  let modalTitle = "Unsaved changes";
  let modalDescription =
    "You have unsaved changes to your resume. Save your changes before leaving to avoid losing your progress.";

  if (isSaving) {
    modalTitle = "Saving changes";
  } else if (isUploadingPicture) {
    modalTitle = "Uploading profile picture";
  } else if (isRemovingPicture) {
    modalTitle = "Removing profile picture";
  } else if (isGeneratingSummary) {
    modalTitle = "Generating professional summary";
  } else if (!hasUnsavedChanges) {
    modalTitle = "Ready to leave";
    modalDescription =
      "You have no unsaved changes. You can safely leave the editor.";
  }
  if (isBusy) {
    modalDescription =
      "Please wait until the current operation is complete before leaving the resume editor.";
  }

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleCancel = (event) => {
    event.preventDefault();
    if (!isBusy) {
      onContinueEditing();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="unsaved-changes-modal"
      aria-labelledby="unsaved-changes-title"
      aria-describedby="unsaved-changes-description"
      onCancel={handleCancel}
    >
      <div
        className={`unsaved-modal-icon ${
          isBusy || !hasUnsavedChanges ? "is-info" : ""
        }`}
        aria-hidden="true"
      >
        {isBusy ? (
          <LoaderCircle size={26} className="unsaved-modal-spinner" />
        ) : !hasUnsavedChanges ? (
          <CheckCircle2 size={26} />
        ) : (
          <TriangleAlert size={26} />
        )}
      </div>

      <div className="unsaved-modal-content">
        <h2 id="unsaved-changes-title">{modalTitle}</h2>

        <p id="unsaved-changes-description">{modalDescription}</p>
      </div>

      {!isBusy && (saveError || pictureError || summaryError) && (
        <div className="unsaved-modal-error" role="alert">
          {saveError || pictureError || summaryError}
        </div>
      )}

      <div className="unsaved-modal-actions">
        <button
          type="button"
          className="unsaved-modal-save"
          onClick={onSaveAndLeave}
          disabled={isBusy || !onSaveAndLeave}
          aria-busy={isBusy}
        >
          {isBusy ? (
            <LoaderCircle
              size={18}
              className="unsaved-modal-spinner"
              aria-hidden="true"
            />
          ) : hasUnsavedChanges ? (
            <Save size={18} aria-hidden="true" />
          ) : null}

          <span>
            {isSaving
              ? "Saving..."
              : isUploadingPicture
                ? "Uploading..."
                : isRemovingPicture
                  ? "Removing..."
                  : isGeneratingSummary
                    ? "Generating..."
                    : hasUnsavedChanges
                      ? "Save & Leave"
                      : "Leave Editor"}
          </span>
        </button>
        {hasUnsavedChanges && (
          <button
            type="button"
            className="unsaved-modal-discard"
            onClick={onDiscard}
            disabled={isBusy || !onDiscard}
          >
            Discard Changes
          </button>
        )}
        <button
          type="button"
          className="unsaved-modal-continue"
          onClick={onContinueEditing}
          disabled={isBusy}
          autoFocus
        >
          Continue Editing
        </button>
      </div>
    </dialog>
  );
}

export default UnsavedChangesModal;
