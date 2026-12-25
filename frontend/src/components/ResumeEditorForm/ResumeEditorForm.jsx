import "./ResumeEditorForm.css";
import { useState } from "react";
import { UserRound, ChevronDown, ChevronUp } from "lucide-react";
import PersonalDetails from "./PersonalDetails/PersonalDetails.jsx";

function ResumeEditorForm({
  resume,
  onProfileChange,
  onPictureUpload,
  onPictureRemove,
  isUploadingPicture,
  isRemovingPicture,
  pictureError,
}) {
  const [activeSection, setActiveSection] = useState("personalDetails");

  const toggleSection = (section) => {
    setActiveSection((previousSection) =>
      previousSection === section ? null : section,
    );
  };

  const isPersonalDetailsOpen = activeSection === "personalDetails";

  return (
    <div className="resume-editor-form">
      <div className="editor-form-section">
        <button
          type="button"
          className={`editor-section-header ${isPersonalDetailsOpen ? "section-active" : ""}`}
          onClick={() => toggleSection("personalDetails")}
          aria-expanded={isPersonalDetailsOpen}
          aria-controls="personal-details-content"
        >
          <div className="editor-section-title">
            <UserRound size={20} />
            <span>Personal Details</span>
          </div>
          {isPersonalDetailsOpen ? (
            <ChevronUp size={18} />
          ) : (
            <ChevronDown size={18} />
          )}
        </button>
        <div id="personal-details-content" hidden={!isPersonalDetailsOpen}>
          <PersonalDetails
            profile={resume.profile || {}}
            onChange={onProfileChange}
            onPictureUpload={onPictureUpload}
            onPictureRemove={onPictureRemove}
            isUploadingPicture={isUploadingPicture}
            isRemovingPicture={isRemovingPicture}
            pictureError={pictureError}
          />
        </div>
      </div>
    </div>
  );
}

export default ResumeEditorForm;
