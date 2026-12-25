import "./ResumeEditor.css";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, LoaderCircle, CircleAlert, RefreshCw } from "lucide-react";
import { useState, useEffect } from "react";
import API from "../../services/api.js";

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

  return (
    <div className="resume-editor">
      <button
        type="button"
        className="editor-back-button"
        onClick={() => navigate("/dashboard")}
      >
        <ArrowLeft size={20} />
        <span>Back to Dashboard</span>
      </button>

      <h1>Resume Editor</h1>

      {isLoading ? (
        <div className="editor-loading">
          <LoaderCircle
            size={36}
            className="editor-spinner"
            aria-hidden="true"
          />
          <h3>Loading your resume...</h3>
          <p>Please wait a moment.</p>
        </div>
      ) : error ? (
        <div className="editor-error">
          <CircleAlert
            size={36}
            className="editor-error-icon"
            aria-hidden="true"
          />
          <h3>Unable to load resume</h3>
          <p role="alert">{error}</p>
          <button
            type="button"
            className="editor-retry-button"
            onClick={handleRetry}
          >
            <RefreshCw size={16}/>
              <span>Try Again</span>
          </button>
        </div>
      ) : resume ? (
        <div>
          <h2>{resume.title}</h2>

          <p>Resume ID: {resume._id}</p>

          <p>Template: {resume.selectedTemplate}</p>

          <p>First Name: {resume.profile?.firstName}</p>

          <p>Last Name: {resume.profile?.lastName}</p>

          <p>Email: {resume.profile?.email}</p>
        </div>
      ) : (
        <p>No resume data available.</p>
      )}
    </div>
  );
}

export default ResumeEditor;
