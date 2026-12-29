import "./ResumeEditor.css";
import { useParams } from "react-router-dom";
import { RefreshCw, LoaderCircle, CircleAlert } from "lucide-react";
import { useRef, useState } from "react";
import ResumeEditorHeader from "../../components/ResumeEditor/ResumeEditorHeader/ResumeEditorHeader.jsx";
import ResumeEditorForm from "../../components/ResumeEditor/ResumeEditorForm/ResumeEditorForm.jsx";
import ResumePreview from "../../components/ResumeEditor/ResumePreview/ResumePreview.jsx";
import UnsavedChangesModal from "../../components/ResumeEditor/UnsavecChangesModal/UnsavedChangesModal.jsx";
import useResumeSections from "./hooks/useResumeSections.js";
import useResumeData from "./hooks/useResumeData.js";
import useProfilePicture from "./hooks/useProfilePicture.js";
import useSummaryGeneration from "./hooks/useSummaryGeneration.js";
import useEditorNavigation from "./hooks/useEditorNavigation.js";
import getResumeFileName from "../../utils/getResumeFileName.js";

function ResumeEditor() {
  const { id } = useParams();

  return <ResumeEditorContent key={id} id={id} />;
}

function ResumeEditorContent({ id }) {
  const operationInProgressRef = useRef(false);
  const summaryGenerationInProgressRef = useRef(false);
  const editorRef = useRef(null);

  const [isPreparingPDF, setIsPreparingPDF] = useState(false);
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [draftTitle, setDraftTitle] = useState("");

  const {
    resume,
    setResume,
    isLoading,
    error,
    isSaving,
    saveError,
    hasUnsavedChanges,
    handleRetry,
    handleSave,
  } = useResumeData({
    id,
    operationInProgressRef,
  });

  const hasUnconfirmedTitleChanges =
    isEditingTitle &&
    draftTitle.trim() !== (resume?.title || "Untitled Resume").trim();

  const { addSectionEntry, updateSectionEntry, removeSectionEntry } =
    useResumeSections(setResume);

  const {
    isUploadingPicture,
    isRemovingPicture,
    pictureError,
    handlePictureUpload,
    handlePictureRemove,
  } = useProfilePicture({
    id,
    resume,
    setResume,
    operationInProgressRef,
    summaryGenerationInProgressRef,
  });

  const { isGeneratingSummary, summaryError, handleGenerateSummary } =
    useSummaryGeneration({
      id,
      resume,
      setResume,
      hasUnsavedChanges,
      handleSave,
      operationInProgressRef,
      summaryGenerationInProgressRef,
    });

  const isOperationPending =
    isSaving ||
    isUploadingPicture ||
    isRemovingPicture ||
    isGeneratingSummary ||
    isPreparingPDF;

  const {
    isNavigationBlocked,
    handleBack,
    handleContinueEditing,
    handleDiscardChanges,
    handleSaveAndLeave,
  } = useEditorNavigation({
    hasUnsavedChanges,
    isOperationPending,
    saveError,
    handleSave,
    operationInProgressRef,
    summaryGenerationInProgressRef,
  });

  const handleManualSave = () => {
    if (
      isEditingTitle ||
      operationInProgressRef.current ||
      summaryGenerationInProgressRef.current
    ) {
      return;
    }

    return handleSave();
  };

  const handleDownloadPDF = async () => {
    if (
      isEditingTitle ||
      isLoading ||
      error ||
      !resume ||
      !editorRef.current ||
      operationInProgressRef.current ||
      summaryGenerationInProgressRef.current
    ) {
      return;
    }

    operationInProgressRef.current = true;
    setIsPreparingPDF(true);

    const originalTitle = document.title;
    let timeoutId;

    try {
      const images = Array.from(
        editorRef.current.querySelectorAll(".resume-preview-document img"),
      );

      try {
        await Promise.race([
          Promise.all(images.map((image) => image.decode())),
          new Promise((_, reject) => {
            timeoutId = setTimeout(() => {
              reject(new Error("Image loading timed out"));
            }, 5000);
          }),
        ]);
      } catch {
        const shouldContinue = window.confirm(
          "Some resume images could not be loaded. Do you want to continue exporting the PDF?",
        );

        if (!shouldContinue) {
          return;
        }
      } finally {
        clearTimeout(timeoutId);
      }

      document.title = getResumeFileName(resume.title);

      window.print();
    } catch (error) {
      console.error("PDF export failed:", error);

      window.alert("Unable to export your resume. Please try again.");
    } finally {
      document.title = originalTitle;
      operationInProgressRef.current = false;
      setIsPreparingPDF(false);
    }
  };

  const handleTemplateChange = (selectedTemplate) => {
    if (
      isEditingTitle ||
      summaryGenerationInProgressRef.current ||
      operationInProgressRef.current
    ) {
      return;
    }

    const supportedTemplates = ["professional"];

    if (!supportedTemplates.includes(selectedTemplate)) {
      return;
    }

    setResume((previousResume) => ({
      ...previousResume,
      selectedTemplate,
    }));
  };

  const handleTitleChange = (title) => {
    if (
      !resume ||
      operationInProgressRef.current ||
      summaryGenerationInProgressRef.current
    ) {
      return false;
    }

    if (typeof title !== "string") {
      return false;
    }

    const trimmedTitle = title.trim();

    if (!trimmedTitle || trimmedTitle.length > 100) {
      return false;
    }

    setResume((previousResume) => ({
      ...previousResume,
      title: trimmedTitle,
    }));

    return true;
  };

  const handleProfileChange = (field, value) => {
    setResume((previousResume) => ({
      ...previousResume,
      profile: {
        ...previousResume.profile,
        [field]: value,
      },
    }));
  };

  return (
    <div className="resume-editor" ref={editorRef}>
      <ResumeEditorHeader
        title={resume?.title}
        onTitleChange={handleTitleChange}
        isEditingTitle={isEditingTitle}
        setIsEditingTitle={setIsEditingTitle}
        draftTitle={draftTitle}
        setDraftTitle={setDraftTitle}
        hasUnconfirmedTitleChanges={hasUnconfirmedTitleChanges}
        isTitleEditDisabled={
          isLoading || Boolean(error) || !resume || isOperationPending
        }
        onBack={handleBack}
        onSave={handleManualSave}
        onDownload={handleDownloadPDF}
        isSaving={isSaving}
        isPreparingPDF={isPreparingPDF}
        hasUnsavedChanges={hasUnsavedChanges}
        saveError={saveError}
        isSaveDisabled={
          isLoading ||
          Boolean(error) ||
          !resume ||
          isOperationPending ||
          isEditingTitle
        }
        isDownloadDisabled={
          isLoading ||
          Boolean(error) ||
          !resume ||
          isOperationPending ||
          isEditingTitle
        }
        isResumeReady={!isLoading && !error && Boolean(resume)}
      />

      {isLoading ? (
        <div className="editor-status-wrapper">
          <div className="editor-loading" role="status">
            <LoaderCircle
              size={36}
              className="editor-spinner"
              aria-hidden="true"
            />

            <h3>Loading your resume...</h3>
            <p>Please wait a moment</p>
          </div>
        </div>
      ) : error || !resume ? (
        <div className="editor-status-wrapper">
          <div className="editor-error">
            <CircleAlert
              size={36}
              className="editor-error-icon"
              aria-hidden="true"
            />

            <h3>Unable to load resume</h3>
            <p role="alert">{error || "No resume data available"}</p>

            <button
              type="button"
              className="editor-retry-button"
              onClick={handleRetry}
            >
              <RefreshCw size={16} />
              <span>Try Again</span>
            </button>
          </div>
        </div>
      ) : (
        <main className="editor-workspace">
          <section className="editor-form-panel">
            <div className="editor-panel-heading">
              <h2>Resume Details</h2>
              <p>Build your professional resume.</p>
            </div>

            <fieldset
              className="editor-form-fieldset"
              disabled={
                isGeneratingSummary ||
                isPreparingPDF ||
                isEditingTitle
              }
            >
              <ResumeEditorForm
                resume={resume}
                onProfileChange={handleProfileChange}
                onPictureUpload={handlePictureUpload}
                onPictureRemove={handlePictureRemove}
                isUploadingPicture={isUploadingPicture}
                isRemovingPicture={isRemovingPicture}
                isSaving={isSaving}
                pictureError={pictureError}
                onGenerateSummary={handleGenerateSummary}
                isGeneratingSummary={isGeneratingSummary}
                summaryError={summaryError}
                isSummaryGenerationDisabled={
                  isOperationPending || isEditingTitle
                }
                onAddSectionEntry={addSectionEntry}
                onUpdateSectionEntry={updateSectionEntry}
                onRemoveSectionEntry={removeSectionEntry}
              />
            </fieldset>
          </section>

          <ResumePreview
            resume={resume}
            onTemplateChange={handleTemplateChange}
          />
        </main>
      )}

      <UnsavedChangesModal
        isOpen={isNavigationBlocked}
        onSaveAndLeave={handleSaveAndLeave}
        onDiscard={handleDiscardChanges}
        onContinueEditing={handleContinueEditing}
        isSaving={isSaving}
        isUploadingPicture={isUploadingPicture}
        isRemovingPicture={isRemovingPicture}
        isGeneratingSummary={isGeneratingSummary}
        hasUnsavedChanges={hasUnsavedChanges}
        saveError={hasUnsavedChanges ? saveError : ""}
        pictureError={pictureError}
        summaryError={summaryError}
      />
    </div>
  );
}

export default ResumeEditor;