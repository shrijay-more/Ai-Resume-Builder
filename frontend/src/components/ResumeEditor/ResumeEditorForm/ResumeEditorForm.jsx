import "./ResumeEditorForm.css";
import { useState } from "react";
import {
  UserRound,
  ChevronDown,
  ChevronUp,
  GraduationCap,
  BriefcaseBusiness,
  FolderCode,
  Trophy,
  Lightbulb,
  Award,
  FileText,
} from "lucide-react";
import PersonalDetails from "./PersonalDetails/PersonalDetails.jsx";
import Education from "./Education/Education.jsx";
import WorkExperience from "./WorkExperience/WorkExperience.jsx";
import Projects from "./Projects/Projects.jsx";
import Skills from "./Skills/Skills.jsx";
import Certifications from "./Certifications/Certifications";
import Achievements from "./Achievements/Achievements.jsx";
import ProfessionalSummary from "./ProfessionalSummary/ProfessionalSummary.jsx";

function ResumeEditorForm({
  resume,
  onProfileChange,
  onPictureUpload,
  onPictureRemove,
  isUploadingPicture,
  isRemovingPicture,
  isSaving,
  pictureError,
  onAddEducation,
  onEducationChange,
  onRemoveEducation,
  onAddWorkExperience,
  onWorkExperienceChange,
  onRemoveWorkExperience,
  onAddProject,
  onProjectChange,
  onRemoveProject,
  onAddSkillCategory,
  onSkillCategoryChange,
  onRemoveSkillCategory,
  onAddCertification,
  onCertificationChange,
  onRemoveCertification,
  onAddAchievement,
  onAchievementChange,
  onRemoveAchievement,
}) {
  const [activeSection, setActiveSection] = useState(null);

  const toggleSection = (section) => {
    setActiveSection((previousSection) =>
      previousSection === section ? null : section,
    );
  };

  const isPersonalDetailsOpen = activeSection === "personalDetails";
  const isEducationOpen = activeSection === "education";
  const isWorkExperienceOpen = activeSection === "workExperience";
  const isProjectsOpen = activeSection === "projects";
  const isSkillsOpen = activeSection === "skills";
  const isCertificationsOpen = activeSection === "certifications";
  const isAchievementsOpen = activeSection === "achievements";
  const isProfessionalSummaryOpen = activeSection === "professionalSummary";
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

        <div id="personal-details-content" hidden={!isPersonalDetailsOpen}>
          <PersonalDetails
            profile={resume.profile || {}}
            onChange={onProfileChange}
            onPictureUpload={onPictureUpload}
            onPictureRemove={onPictureRemove}
            isUploadingPicture={isUploadingPicture}
            isRemovingPicture={isRemovingPicture}
            isSaving={isSaving}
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

      {/*Work Experience*/}
      <div className="editor-form-section">
        <button
          type="button"
          className={`editor-section-header ${
            isWorkExperienceOpen ? "section-active" : ""
          }`}
          onClick={() => toggleSection("workExperience")}
          aria-expanded={isWorkExperienceOpen}
          aria-controls="work-experience-content"
        >
          <span className="editor-section-title">
            <BriefcaseBusiness size={20} />
            <span>Work Experience</span>
          </span>

          {isWorkExperienceOpen ? (
            <ChevronUp size={18} />
          ) : (
            <ChevronDown size={18} />
          )}
        </button>

        <div id="work-experience-content" hidden={!isWorkExperienceOpen}>
          <WorkExperience
            workExperience={resume.workExperience || []}
            onAdd={onAddWorkExperience}
            onChange={onWorkExperienceChange}
            onRemove={onRemoveWorkExperience}
          />
        </div>
      </div>

      {/*Projects*/}
      <div className="editor-form-section">
        <button
          type="button"
          className={`editor-section-header ${
            isProjectsOpen ? "section-active" : ""
          }`}
          onClick={() => toggleSection("projects")}
          aria-expanded={isProjectsOpen}
          aria-controls="projects-content"
        >
          <span className="editor-section-title">
            <FolderCode size={20} />
            <span>Projects</span>
          </span>

          {isProjectsOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>

        <div id="projects-content" hidden={!isProjectsOpen}>
          <Projects
            projects={resume.projects || []}
            onAdd={onAddProject}
            onChange={onProjectChange}
            onRemove={onRemoveProject}
          />
        </div>
      </div>

      {/*Skills*/}
      <div className="editor-form-section">
        <button
          type="button"
          className={`editor-section-header ${
            isSkillsOpen ? "section-active" : ""
          }`}
          onClick={() => toggleSection("skills")}
          aria-expanded={isSkillsOpen}
          aria-controls="skills-content"
        >
          <span className="editor-section-title">
            <Lightbulb size={20} />
            <span>Skills</span>
          </span>

          {isSkillsOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>

        <div id="skills-content" hidden={!isSkillsOpen}>
          <Skills
            skills={resume.skills || []}
            onAdd={onAddSkillCategory}
            onChange={onSkillCategoryChange}
            onRemove={onRemoveSkillCategory}
          />
        </div>
      </div>

      {/*Certifications*/}
      <div className="editor-form-section">
        <button
          type="button"
          className={`editor-section-header ${
            isCertificationsOpen ? "section-active" : ""
          }`}
          onClick={() => toggleSection("certifications")}
          aria-expanded={isCertificationsOpen}
          aria-controls="certifications-content"
        >
          <span className="editor-section-title">
            <Award size={20} />
            <span>Certifications</span>
          </span>

          {isCertificationsOpen ? (
            <ChevronUp size={20} />
          ) : (
            <ChevronDown size={20} />
          )}
        </button>

        <div id="certifications-content" hidden={!isCertificationsOpen}>
          <Certifications
            certifications={resume.certifications || []}
            onAdd={onAddCertification}
            onChange={onCertificationChange}
            onRemove={onRemoveCertification}
          />
        </div>
      </div>

      {/*Achievements*/}
      <div className="editor-form-section">
        <button
          type="button"
          className={`editor-section-header ${
            isAchievementsOpen ? "section-active" : ""
          }`}
          onClick={() => toggleSection("achievements")}
          aria-expanded={isAchievementsOpen}
          aria-controls="achievements-content"
        >
          <span className="editor-section-title">
            <Trophy size={20} />
            <span>Achievements</span>
          </span>

          {isAchievementsOpen ? (
            <ChevronUp size={20} />
          ) : (
            <ChevronDown size={20} />
          )}
        </button>

        <div id="achievements-content" hidden={!isAchievementsOpen}>
          <Achievements
            achievements={resume.achievements || []}
            onAdd={onAddAchievement}
            onChange={onAchievementChange}
            onRemove={onRemoveAchievement}
          />
        </div>
      </div>

      {/*Professional Summary*/}
      <div className="editor-form-section">
        <button
          type="button"
          className={`editor-section-header ${
            isProfessionalSummaryOpen ? "section-active" : ""
          }`}
          onClick={() => toggleSection("professionalSummary")}
          aria-expanded={isProfessionalSummaryOpen}
          aria-controls="professional-summary-content"
        >
          <span className="editor-section-title">
            <FileText size={20} />
            <span>Professional Summary</span>
          </span>

          {isProfessionalSummaryOpen ? (
            <ChevronUp size={20} />
          ) : (
            <ChevronDown size={20} />
          )}
        </button>

        <div
          id="professional-summary-content"
          hidden={!isProfessionalSummaryOpen}
        >
          <ProfessionalSummary
            summary={resume.profile?.professionalSummary || ""}
            onChange={(value) => onProfileChange("professionalSummary", value)}
          />
        </div>
      </div>
    </div>
  );
}

export default ResumeEditorForm;
