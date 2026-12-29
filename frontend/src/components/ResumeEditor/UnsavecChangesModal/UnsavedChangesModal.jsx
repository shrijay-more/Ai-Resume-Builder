import "./UnsavedChangesModal.css";
import { useEffect, useRef } from "react";
import {
  TriangleAlert,
  Save,
  LoaderCircle,
  CheckCircle2,
} from "lucide-react";

function UnsavedChangesModal({
  isOpen,
  onSaveAndLeave,
  onDiscard,
  onContinueEditing,
  isSaving = false,
  isUploadingPicture = false,
  isRemovingPicture = false,
  isGeneratingSummary = false,
  isPreparingPDF = false,
  hasUnsavedChanges = true,
  hasUnconfirmedTitleChanges = false,
  isTitleDraftInvalid = false,
  saveError = "",
  pictureError = "",
  summaryError = "",
}) {
  const dialogRef = useRef(null);

  const isBusy =
    isSaving ||
    isUploadingPicture ||
    isRemovingPicture ||
    isGeneratingSummary ||
    isPreparingPDF;

  let modalTitle = "Unsaved changes";

  let modalDescription =
    "You have unsaved changes to your resume. Save your changes before leaving to avoid losing your progress.";

  let actionText = hasUnsavedChanges
    ? "Save & Leave"
    : "Leave Editor";

  if (isSaving) {
    modalTitle = "Saving changes";
    actionText = "Saving...";
  } else if (isUploadingPicture) {
    modalTitle = "Uploading profile picture";
    actionText = "Uploading...";
  } else if (isRemovingPicture) {
    modalTitle = "Removing profile picture";
    actionText = "Removing...";
  } else if (isGeneratingSummary) {
    modalTitle = "Generating professional summary";
    actionText = "Generating...";
  } else if (isPreparingPDF) {
    modalTitle = "Preparing PDF";
    actionText = "Preparing...";
  } else if (hasUnconfirmedTitleChanges) {
    modalDescription =
      "You have unconfirmed changes to your resume title. Save & Leave will save your new title along with any other unsaved changes.";
  } else if (!hasUnsavedChanges) {
    modalTitle = "Ready to leave";
    modalDescription =
      "You have no unsaved changes. You can safely leave the editor.";
  }

  if (isBusy) {
    modalDescription =
      "Please wait until the current operation is complete before leaving the resume editor.";
  } else if (isTitleDraftInvalid) {
    modalDescription =
      "Your resume title is invalid. Continue editing to correct it, or discard your changes to leave the editor.";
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
          <LoaderCircle
            size={26}
            className="unsaved-modal-spinner"
          />
        ) : !hasUnsavedChanges ? (
          <CheckCircle2 size={26} />
        ) : (
          <TriangleAlert size={26} />
        )}
      </div>

      <div className="unsaved-modal-content">
        <h2 id="unsaved-changes-title">{modalTitle}</h2>

        <p id="unsaved-changes-description">
          {modalDescription}
        </p>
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
          disabled={
            isBusy || isTitleDraftInvalid || !onSaveAndLeave
          }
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

          <span>{actionText}</span>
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