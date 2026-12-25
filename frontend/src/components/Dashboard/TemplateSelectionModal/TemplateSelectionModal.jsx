import "./TemplateSelectionModal.css";
import { useState, useEffect, useRef } from "react";
import { X, FileText, CheckCircle2, ArrowRight } from "lucide-react";

const templates = [
  {
    id: "professional",
    name: "Professional",
    description: "Clean, structured and professional.",
    available: true,
  },
  {
    id: "modern",
    name: "Modern",
    description: "A contemporary resume design.",
    available: false,
  },
  {
    id: "minimal",
    name: "Minimal",
    description: "A simple and elegant layout.",
    available: false,
  },
];

function TemplateSelectionModal({
  onClose,
  onContinue,
  isCreating = false,
  error = "",
}) {
  const [selectedTemplate, setSelectedTemplate] = useState("");
  const dialogRef = useRef(null);

  const handleContinue = () => {
    if (!selectedTemplate || isCreating) {
      return;
    }
    onContinue(selectedTemplate);
  };

  const handleCancel = (e) => {
    e.preventDefault();
    if (!isCreating) {
      onClose();
    }
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    dialog.showModal();

    return () => {
      dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="template-selection-modal"
      onCancel={handleCancel}
      aria-labelledby="template-modal-title"
    >
      <div className="template-modal-header">
        <div>
          <h2 id="template-modal-title">Choose a Resume template</h2>
          <p>Select a template to start building your resume</p>
        </div>

        <button
          type="button"
          className="template-modal-close"
          onClick={onClose}
          disabled={isCreating}
          aria-label="Close template Selection"
        >
          <X size={22} />
        </button>
      </div>
      <div
        className="template-selection-grid"
        role="group"
        aria-label="Resume templates"
      >
        {templates.map((template) => (
          <button
            key={template.id}
            type="button"
            className={`template-option ${selectedTemplate === template.id ? "template-selected" : ""}`}
            disabled={!template.available || isCreating}
            aria-pressed={selectedTemplate === template.id}
            onClick={() => setSelectedTemplate(template.id)}
          >
            <div className="template-option-preview">
              <FileText size={64} strokeWidth={1.2}></FileText>
            </div>

            <div className="template-option-details">
              <div className="template-option-heading">
                <h3>{template.name}</h3>
                {selectedTemplate === template.id && <CheckCircle2 size={20} />}
              </div>

              <p>{template.description}</p>
              {!template.available && (
                <span className="template-coming-soon">Coming Soon...</span>
              )}
            </div>
          </button>
        ))}
      </div>
      {error && (
        <p className="template-modal-error" role="alert">
          {error}
        </p>
      )}
      <div className="template-modal-footer">
        <button
          type="button"
          className="template-cancel-button"
          onClick={onClose}
          disabled={isCreating}
        >
          Cancel
        </button>

        <button
          type="button"
          className="template-continue-button"
          onClick={handleContinue}
          disabled={!selectedTemplate || isCreating}
        >
          <span>{isCreating ? "Creating..." : "Continue"}</span>

          <ArrowRight size={18} />
        </button>
      </div>
    </dialog>
  );
}

export default TemplateSelectionModal;
