import "./ResumeEditorForm.css";
import { useState } from "react";
import {
  UserRound,
  ChevronDown,
  ChevronUp,
  GraduationCap,
} from "lucide-react";
import PersonalDetails from "./PersonalDetails/PersonalDetails.jsx";
import Education from "./Education/Education.jsx";

function ResumeEditorForm({
  resume,
  onProfileChange,
  onPictureUpload,
  onPictureRemove,
  isUploadingPicture,
  isRemovingPicture,
  pictureError,
  onAddEducation,
  onEducationChange,
  onRemoveEducation,
}) {
  const [activeSection, setActiveSection] = useState("personalDetails");

  const toggleSection = (section) => {
    setActiveSection((previousSection) =>
      previousSection === section ? null : section,
    );
  };

  const isPersonalDetailsOpen = activeSection === "personalDetails";
  const isEducationOpen = activeSection === "education";

  return (
    <div className="resume-editor-form">
      {/* Personal Details Section */}
      <div className="editor-form-section">
        <button
          type="button"
          className={`editor-section-header ${isPersonalDetailsOpen ? "section-active" : ""}`}
          onClick={() => toggleSection("personalDetails")}
          aria-expanded={isPersonalDetailsOpen}
          aria-controls="personal-details-content"
        >
          <span className="editor-section-title">
            <UserRound size={20} />
            <span>Personal Details</span>
          </span>

          {isPersonalDetailsOpen ? (
            <ChevronUp size={18} />
          ) : (
            <ChevronDown size={18} />
          )}
        </button>

        <div
          id="personal-details-content"
          hidden={!isPersonalDetailsOpen}
        >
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

      {/* Education Section */}
      <div className="editor-form-section">
        <button
          type="button"
          className={`editor-section-header ${isEducationOpen ? "section-active" : ""}`}
          onClick={() => toggleSection("education")}
          aria-expanded={isEducationOpen}
          aria-controls="education-content"
        >
          <span className="editor-section-title">
            <GraduationCap size={20} />
            <span>Education</span>
          </span>

          {isEducationOpen ? (
            <ChevronUp size={18} />
          ) : (
            <ChevronDown size={18} />
          )}
        </button>

        <div id="education-content" hidden={!isEducationOpen}>
          <Education
            education={resume.education || []}
            onAdd={onAddEducation}
            onChange={onEducationChange}
            onRemove={onRemoveEducation}
          />
        </div>
      </div>
    </div>
  );
}

export default ResumeEditorForm;