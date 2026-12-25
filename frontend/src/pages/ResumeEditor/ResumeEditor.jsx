import "./ResumeEditor.css";
import { useParams, useNavigate } from "react-router-dom";
import { LoaderCircle, CircleAlert, RefreshCw } from "lucide-react";
import { useState, useEffect } from "react";
import API from "../../services/api.js";
import ResumeEditorHeader from "../../components/ResumeEditor/ResumeEditorHeader/ResumeEditorHeader.jsx";
import ResumeEditorForm from "../../components/ResumeEditor/ResumeEditorForm/ResumeEditorForm.jsx";
import formatResumeDate from "../../utils/formatResumeDate.js";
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

  // Fetch individual resume data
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

    // Cancel the pending request during cleanup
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
    const newEduaction = {
      clientID: crypto.randomUUID(),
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
      education: [...(previousResume.education || []), newEduaction],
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

  const visibleEducation = (resume?.education || []).filter(
    (entry) =>
      entry.degree?.trim() ||
      entry.institution?.trim() ||
      entry.fieldOfStudy?.trim() ||
      entry.startDate ||
      entry.endDate ||
      entry.grade?.trim() ||
      entry.description?.trim(),
  );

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
            />
          </section>
          <section className="editor-preview-panel">
            <div className="editor-preview-heading">
              <h2>Live Preview</h2>
              <span className="editor-template-label">
                {resume.selectedTemplate}
              </span>
            </div>
            <div className="editor-preview-canvas">
              <div className="editor-preview-placeholder">
                <div
                  className={`preview-profile-header ${
                    resume.profile?.profilePicture
                      ? "preview-profile-with-picture"
                      : ""
                  }`}
                >
                  <div className="preview-profile-info">
                    <h2>
                      {[resume.profile?.firstName, resume.profile?.lastName]
                        .filter(Boolean)
                        .join(" ") || "Your Name"}
                    </h2>

                    {resume.profile?.professionalTitle && (
                      <p>{resume.profile.professionalTitle}</p>
                    )}

                    <p>
                      {[resume.profile?.email, resume.profile?.phone]
                        .filter(Boolean)
                        .join(" | ")}
                    </p>

                    <p>
                      {[resume.profile?.city, resume.profile?.country]
                        .filter(Boolean)
                        .join(", ")}
                    </p>

                    {resume.profile?.linkedinUrl && (
                      <p>{resume.profile.linkedinUrl}</p>
                    )}

                    {resume.profile?.githubUrl && (
                      <p>{resume.profile.githubUrl}</p>
                    )}

                    {resume.profile?.portfolioUrl && (
                      <p>{resume.profile.portfolioUrl}</p>
                    )}
                  </div>

                  {resume.profile?.profilePicture && (
                    <img
                      src={resume.profile.profilePicture}
                      alt="Resume profile"
                      className="preview-profile-picture"
                    />
                  )}
                </div>
                {visibleEducation.length > 0 && (
                  <section className="preview-education-section">
                    <h3 className="preview-section-heading">Education</h3>

                    {visibleEducation.map((entry) => {
                      const startDate = formatResumeDate(entry.startDate);

                      const endDate = entry.currentlyStudying
                        ? "Present"
                        : formatResumeDate(entry.endDate);

                      const dateRange = [startDate, endDate]
                        .filter(Boolean)
                        .join(" – ");

                      return (
                        <div
                          className="preview-education-entry"
                          key={entry._id || entry.clientId}
                        >
                          <div className="preview-education-header">
                            <div className="preview-education-info">
                              {entry.degree?.trim() && (
                                <h4>❖ {entry.degree}</h4>
                              )}

                              {entry.institution?.trim() && (
                                <p>{entry.institution}</p>
                              )}

                              {entry.fieldOfStudy?.trim() && (
                                <p className="preview-field-of-study">
                                  {entry.fieldOfStudy}
                                </p>
                              )}
                            </div>

                            <div className="preview-education-meta">
                              {dateRange && <p>{dateRange}</p>}

                              {entry.grade?.trim() && <p>{entry.grade}</p>}
                            </div>
                          </div>

                          {entry.description?.trim() && (
                            <ul className="preview-education-description">
                              {entry.description
                                .split(/\r?\n/)
                                .map((line) => line.trim())
                                .filter(Boolean)
                                .map((line, index) => (
                                  <li key={index}>{line}</li>
                                ))}
                            </ul>
                          )}
                        </div>
                      );
                    })}
                  </section>
                )}
              </div>
            </div>
          </section>
        </main>
      )}
    </div>
  );
}

export default ResumeEditor;
