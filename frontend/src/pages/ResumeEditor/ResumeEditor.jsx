import "./ResumeEditor.css";
import { useParams, useNavigate } from "react-router-dom";
import { LoaderCircle, CircleAlert, RefreshCw } from "lucide-react";
import { useState, useEffect } from "react";
import API from "../../services/api.js";
import ResumeEditorHeader from "../../components/ResumeEditor/ResumeEditorHeader/ResumeEditorHeader.jsx";
import ResumeEditorForm from "../../components/ResumeEditor/ResumeEditorForm/ResumeEditorForm.jsx";
import ResumePreview from "../../components/ResumeEditor/ResumePreview/ResumePreview.jsx";

function ResumeEditor() {
  const { id } = useParams();

  return <ResumeEditorContent key={id} id={id} />;
}

function ResumeEditorContent({ id }) {
  const navigate = useNavigate();

  const [resume, setResume] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);
  const [isUploadingPicture, setIsUploadingPicture] = useState(false);
  const [isRemovingPicture, setIsRemovingPicture] = useState(false);
  const [pictureError, setPictureError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    API.get(`/resumes/${id}`, {
      signal: controller.signal,
    })
      .then((response) => {
        if (controller.signal.aborted) return;

        setResume(response.data.resume);
        setError("");
      })
      .catch((error) => {
        if (controller.signal.aborted) return;

        setResume(null);
        setError(
          error.response?.data?.message ||
            "Failed to load resume. Please try again.",
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      });

    return () => {
      controller.abort();
    };
  }, [id, retryCount]);

  const handleRetry = () => {
    setIsLoading(true);
    setError("");
    setRetryCount((previousCount) => previousCount + 1);
  };

  const handleBack = () => {
    navigate("/dashboard");
  };

  const handleTemplateChange = (selectedTemplate) => {
    const supportedTemplates = ["professional"];

    if (!supportedTemplates.includes(selectedTemplate)) {
      return;
    }

    setResume((previousResume) => ({
      ...previousResume,
      selectedTemplate,
    }));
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

  const handlePictureUpload = async (file) => {
    if (!file || isUploadingPicture || isRemovingPicture) {
      return;
    }

    setPictureError("");

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setPictureError("Only JPEG, PNG and WebP images are allowed.");
      return;
    }

    const maxSize = 5 * 1024 * 1024;

    if (file.size > maxSize) {
      setPictureError("Image size must not exceed 5 MB.");
      return;
    }

    try {
      setIsUploadingPicture(true);

      const formData = new FormData();
      formData.append("profilePicture", file);

      const response = await API.post(
        `/resumes/${id}/profile-picture`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      handleProfileChange("profilePicture", response.data.profilePicture);
    } catch (error) {
      setPictureError(
        error.response?.data?.message || "Failed to upload profile picture",
      );
    } finally {
      setIsUploadingPicture(false);
    }
  };

  const handlePictureRemove = async () => {
    if (
      !resume?.profile?.profilePicture ||
      isUploadingPicture ||
      isRemovingPicture
    ) {
      return;
    }

    try {
      setIsRemovingPicture(true);
      setPictureError("");

      await API.delete(`/resumes/${id}/profile-picture`);

      setResume((previousResume) => ({
        ...previousResume,
        profile: {
          ...previousResume.profile,
          profilePicture: null,
          profilePicturePublicId: null,
        },
      }));
    } catch (error) {
      setPictureError(
        error.response?.data?.message || "Failed to delete the profile picture",
      );
    } finally {
      setIsRemovingPicture(false);
    }
  };

  const handleAddEducation = () => {
    const newEducation = {
      clientId: crypto.randomUUID(),
      degree: "",
      institution: "",
      fieldOfStudy: "",
      startDate: "",
      endDate: "",
      currentlyStudying: false,
      grade: "",
      description: "",
    };

    setResume((previousResume) => ({
      ...previousResume,
      education: [...(previousResume.education || []), newEducation],
    }));
  };

  const handleEducationChange = (index, field, value) => {
    setResume((previousResume) => ({
      ...previousResume,
      education: previousResume.education.map((education, educationIndex) =>
        educationIndex === index
          ? {
              ...education,
              [field]: value,
              ...(field === "currentlyStudying" && value
                ? { endDate: "" }
                : {}),
            }
          : education,
      ),
    }));
  };

  const handleRemoveEducation = (index) => {
    setResume((previousResume) => ({
      ...previousResume,
      education: previousResume.education.filter(
        (_, educationIndex) => educationIndex !== index,
      ),
    }));
  };

  const handleAddWorkExperience = () => {
    const newExperience = {
      clientId: crypto.randomUUID(),
      jobTitle: "",
      companyName: "",
      employmentType: "",
      location: "",
      startDate: "",
      endDate: "",
      currentlyWorking: false,
      description: "",
    };

    setResume((previousResume) => ({
      ...previousResume,
      workExperience: [...(previousResume.workExperience || []), newExperience],
    }));
  };

  const handleWorkExperienceChange = (index, field, value) => {
    setResume((previousResume) => ({
      ...previousResume,
      workExperience: previousResume.workExperience.map(
        (experience, experienceIndex) =>
          experienceIndex === index
            ? {
                ...experience,
                [field]: value,
                ...(field === "currentlyWorking" && value
                  ? { endDate: "" }
                  : {}),
              }
            : experience,
      ),
    }));
  };

  const handleRemoveWorkExperience = (index) => {
    setResume((previousResume) => ({
      ...previousResume,
      workExperience: previousResume.workExperience.filter(
        (_, experienceIndex) => experienceIndex !== index,
      ),
    }));
  };

  const handleAddProject = () => {
    const newProject = {
      clientId: crypto.randomUUID(),
      projectName: "",
      description: "",
      technologies: [],
      githubUrl: "",
      liveProjectUrl: "",
      startDate: "",
      endDate: "",
    };
    setResume((previousResume) => ({
      ...previousResume,
      projects: [...(previousResume.projects || []), newProject],
    }));
  };

  const handleProjectChange = (index, field, value) => {
    setResume((previousResume) => ({
      ...previousResume,
      projects: previousResume.projects.map((project, projectIndex) =>
        projectIndex === index ? { ...project, [field]: value } : project,
      ),
    }));
  };

  const handleRemoveProject = (index) => {
    setResume((previousResume) => ({
      ...previousResume,
      projects: previousResume.projects.filter(
        (_, projectIndex) => projectIndex !== index,
      ),
    }));
  };

  const handleAddSkillCategory = () => {
    const newSkillCategory = {
      clientId: crypto.randomUUID(),
      category: "",
      items: [],
    };

    setResume((previousResume) => ({
      ...previousResume,
      skills: [...(previousResume.skills || []), newSkillCategory],
    }));
  };

  const handleSkillCategoryChange = (index, field, value) => {
    setResume((previousResume) => ({
      ...previousResume,
      skills: previousResume.skills.map((skill, skillIndex) =>
        skillIndex === index ? { ...skill, [field]: value } : skill,
      ),
    }));
  };

  const handleRemoveSkillCategory = (index) => {
    setResume((previousResume) => ({
      ...previousResume,
      skills: previousResume.skills.filter(
        (_, skillIndex) => skillIndex !== index,
      ),
    }));
  };

  const handleAddCertification = () => {
    const newCertification = {
      clientId: crypto.randomUUID(),
      certificationName: "",
      issuingOrganization: "",
      issueDate: "",
      expirationDate: "",
      credentialId: "",
      credentialUrl: "",
    };

    setResume((previousResume) => ({
      ...previousResume,
      certifications: [
        ...(previousResume.certifications || []),
        newCertification,
      ],
    }));
  };

  const handleCertificationChange = (index, field, value) => {
    setResume((previousResume) => ({
      ...previousResume,
      certifications: previousResume.certifications.map(
        (certification, certificationIndex) =>
          certificationIndex === index
            ? { ...certification, [field]: value }
            : certification,
      ),
    }));
  };

  const handleRemoveCertification = (index) => {
    setResume((previousResume) => ({
      ...previousResume,
      certifications: previousResume.certifications.filter(
        (_, certificationIndex) => certificationIndex !== index,
      ),
    }));
  };

  const handleAddAchievement = () => {
    const newAchievement = {
      clientId: crypto.randomUUID(),
      title: "",
      description: "",
      date: "",
    };

    setResume((previousResume) => ({
      ...previousResume,
      achievements: [...(previousResume.achievements || []), newAchievement],
    }));
  };

  const handleAchievementChange = (index, field, value) => {
    setResume((previousResume) => ({
      ...previousResume,
      achievements: previousResume.achievements.map(
        (achievement, achievementIndex) =>
          achievementIndex === index
            ? { ...achievement, [field]: value }
            : achievement,
      ),
    }));
  };

  const handleRemoveAchievement = (index) => {
    setResume((previousResume) => ({
      ...previousResume,
      achievements: previousResume.achievements.filter(
        (_, achievementIndex) => achievementIndex !== index,
      ),
    }));
  };

  return (
    <div className="resume-editor">
      <ResumeEditorHeader title={resume?.title} onBack={handleBack} />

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

            <ResumeEditorForm
              resume={resume}
              onProfileChange={handleProfileChange}
              onPictureUpload={handlePictureUpload}
              onPictureRemove={handlePictureRemove}
              isUploadingPicture={isUploadingPicture}
              isRemovingPicture={isRemovingPicture}
              pictureError={pictureError}
              onAddEducation={handleAddEducation}
              onEducationChange={handleEducationChange}
              onRemoveEducation={handleRemoveEducation}
              onAddWorkExperience={handleAddWorkExperience}
              onWorkExperienceChange={handleWorkExperienceChange}
              onRemoveWorkExperience={handleRemoveWorkExperience}
              onAddProject={handleAddProject}
              onProjectChange={handleProjectChange}
              onRemoveProject={handleRemoveProject}
              onAddSkillCategory={handleAddSkillCategory}
              onSkillCategoryChange={handleSkillCategoryChange}
              onRemoveSkillCategory={handleRemoveSkillCategory}
              onAddCertification={handleAddCertification}
              onCertificationChange={handleCertificationChange}
              onRemoveCertification={handleRemoveCertification}
              onAddAchievement={handleAddAchievement}
              onAchievementChange={handleAchievementChange}
              onRemoveAchievement={handleRemoveAchievement}
            />
          </section>

          <ResumePreview
            resume={resume}
            onTemplateChange={handleTemplateChange}
          />
        </main>
      )}
    </div>
  );
}
export default ResumeEditor;
