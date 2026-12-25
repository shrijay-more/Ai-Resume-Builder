import "./ResumeEditor.css";
import { useParams, useNavigate } from "react-router-dom";
import { LoaderCircle, CircleAlert, RefreshCw } from "lucide-react";
import { useState, useEffect } from "react";
import API from "../../services/api.js";
import ResumeEditorHeader from "../../components/ResumeEditorHeader/ResumeEditorHeader.jsx";
import ResumeEditorForm from "../../components/ResumeEditorForm/ResumeEditorForm.jsx";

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

  const handleProfileChange = async (field, value) => {
    setResume((previousResume) => ({
      ...previousResume,
      profile: {
        ...previousResume.profile,
        [field]: value,
      },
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

                {resume.profile?.githubUrl && <p>{resume.profile.githubUrl}</p>}

                {resume.profile?.portfolioUrl && (
                  <p>{resume.profile.portfolioUrl}</p>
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
