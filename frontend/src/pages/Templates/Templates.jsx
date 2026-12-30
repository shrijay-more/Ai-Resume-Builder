import "./Templates.css";
import { FileText, ArrowRight, LoaderCircle } from "lucide-react";
import { templates } from "../../constants/resumeTemplates.js";
import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api.js";

function Templates() {
  const navigate = useNavigate();
  const [creatingTemplateId, setCreatingTemplateId] = useState(null);
  const [createError, setCreateError] = useState("");
  const creationInProgressRef = useRef(false);
  const handleUseTemplate = async (template) => {
    if (!template.available || creationInProgressRef.current) return;

    try {
      creationInProgressRef.current = true;
      setCreatingTemplateId(template.id);
      setCreateError("");

      const response = await API.post("/resumes", {
        selectedTemplate: template.id,
      });

      const newResume = response.data.resume;

      navigate(`/resume/${newResume._id}/edit`, {
        state: {
          returnTo: "/templates",
        },
      });
    } catch (error) {
      setCreateError(
        error.response?.data?.message ||
          "Failed to create resume. Please try again.",
      );
    } finally {
      creationInProgressRef.current = false;
      setCreatingTemplateId(null);
    }
  };
  return (
    <section className="templates-page">
      <div className="templates-page-heading">
        <h2>Resume Templates</h2>
        <p>Choose a resume template that best suits your professional style.</p>
      </div>
      {createError && (
        <p className="templates-create-error" role="alert">
          {createError}
        </p>
      )}
      <div className="templates-gallery">
        {templates.map((template) => (
          <article key={template.id} className="template-gallery-card">
            <div className="template-gallery-preview">
              {template.preview ? (
                <img
                  src={template.preview}
                  alt={`${template.name} resume template preview`}
                  className="template-gallery-image"
                />
              ) : (
                <FileText size={72} strokeWidth={1.2} aria-hidden="true" />
              )}
            </div>

            <div className="template-gallery-details">
              <div className="template-gallery-heading">
                <h3>{template.name}</h3>

                <span
                  className={`template-availability ${
                    template.available ? "is-available" : "is-unavailable"
                  }`}
                >
                  {template.available ? "Available" : "Coming Soon"}
                </span>
              </div>

              <p>{template.description}</p>

              <button
                type="button"
                className="template-use-button"
                disabled={!template.available || creatingTemplateId !== null}
                onClick={() => handleUseTemplate(template)}
              >
                {creatingTemplateId === template.id ? (
                  <>
                    <LoaderCircle
                      size={18}
                      className="template-use-spinner"
                      aria-hidden="true"
                    />
                    <span>Creating Resume...</span>
                  </>
                ) : (
                  <>
                    <span>
                      {template.available ? "Use Template" : "Coming Soon"}
                    </span>

                    {template.available && (
                      <ArrowRight size={18} aria-hidden="true" />
                    )}
                  </>
                )}
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Templates;
