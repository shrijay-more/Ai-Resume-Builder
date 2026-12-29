import "./ResumeEditorForm.css";
import { useState } from "react";
import {
  UserRound,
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
import Certifications from "./Certifications/Certifications.jsx";
import Achievements from "./Achievements/Achievements.jsx";
import ProfessionalSummary from "./ProfessionalSummary/ProfessionalSummary.jsx";
import EditorFormSection from "./EditorFormSection.jsx";

function ResumeEditorForm({
  resume,
  onProfileChange,
  onPictureUpload,
  onPictureRemove,
  isUploadingPicture,
  isRemovingPicture,
  isSaving,
  pictureError,
  onGenerateSummary,
  isGeneratingSummary,
  summaryError,
  isSummaryGenerationDisabled,
  onAddSectionEntry,
  onUpdateSectionEntry,
  onRemoveSectionEntry,
}) {
  const [activeSection, setActiveSection] = useState(null);

  const toggleSection = (section) => {
    setActiveSection((previousSection) =>
      previousSection === section ? null : section,
    );
  };

  const getSectionHandlers = (section) => ({
    onAdd: () => onAddSectionEntry(section),

    onChange: (index, field, value) =>
      onUpdateSectionEntry(section, index, field, value),

    onRemove: (index) => onRemoveSectionEntry(section, index),
  });

  return (
    <div className="resume-editor-form">
      {/* Personal Details Section */}
      <EditorFormSection
        title="Personal Details"
        icon={UserRound}
        isOpen={activeSection === "personalDetails"}
        onToggle={() => toggleSection("personalDetails")}
        contentId="personal-details-content"
      >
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
      </EditorFormSection>

      {/* Education Section */}
      <EditorFormSection
        title="Education"
        icon={GraduationCap}
        isOpen={activeSection === "education"}
        onToggle={() => toggleSection("education")}
        contentId="education-content"
      >
        <Education
          education={resume.education || []}
          {...getSectionHandlers("education")}
        />
      </EditorFormSection>

      {/*Work Experience*/}
      <EditorFormSection
        title="Work Experience"
        icon={BriefcaseBusiness}
        isOpen={activeSection === "workExperience"}
        onToggle={() => toggleSection("workExperience")}
        contentId="work-experience-content"
      >
        <WorkExperience
          resumeId={resume._id}
          workExperience={resume.workExperience || []}
          isImprovementDisabled={isSummaryGenerationDisabled}
          {...getSectionHandlers("workExperience")}
        />
      </EditorFormSection>

      {/*Projects*/}
      <EditorFormSection
        title="Projects"
        icon={FolderCode}
        isOpen={activeSection === "projects"}
        onToggle={() => toggleSection("projects")}
        contentId="projects-content"
      >
        <Projects
          resumeId={resume._id}
          projects={resume.projects || []}
          isImprovementDisabled={isSummaryGenerationDisabled}
          {...getSectionHandlers("projects")}
        />
      </EditorFormSection>

      {/*Skills*/}
      <EditorFormSection
        title="Skills"
        icon={Lightbulb}
        isOpen={activeSection === "skills"}
        onToggle={() => toggleSection("skills")}
        contentId="skills-content"
      >
        <Skills
          skills={resume.skills || []}
          {...getSectionHandlers("skills")}
        />
      </EditorFormSection>

      {/*Certifications*/}
      <EditorFormSection
        title="Certifications"
        icon={Award}
        isOpen={activeSection === "certifications"}
        onToggle={() => toggleSection("certifications")}
        contentId="certifications-content"
      >
        <Certifications
          certifications={resume.certifications || []}
          {...getSectionHandlers("certifications")}
        />
      </EditorFormSection>

      {/*Achievements*/}
      <EditorFormSection
        title="Achievements"
        icon={Trophy}
        isOpen={activeSection === "achievements"}
        onToggle={() => toggleSection("achievements")}
        contentId="achievements-content"
      >
        <Achievements
          resumeId={resume._id}
          achievements={resume.achievements || []}
          isImprovementDisabled={isSummaryGenerationDisabled}
          {...getSectionHandlers("achievements")}
        />
      </EditorFormSection>

      {/*Professional Summary*/}
      <EditorFormSection
        title="Professional Summary"
        icon={FileText}
        isOpen={activeSection === "professionalSummary"}
        onToggle={() => toggleSection("professionalSummary")}
        contentId="professional-summary-content"
      >
        <ProfessionalSummary
          summary={resume.profile?.professionalSummary || ""}
          onChange={(value) => onProfileChange("professionalSummary", value)}
          onGenerateSummary={onGenerateSummary}
          isGenerating={isGeneratingSummary}
          error={summaryError}
          isGenerateDisabled={isSummaryGenerationDisabled}
        />
      </EditorFormSection>
    </div>
  );
}

export default ResumeEditorForm;
