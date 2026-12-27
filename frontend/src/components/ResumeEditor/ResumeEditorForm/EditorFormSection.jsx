import { ChevronDown, ChevronUp } from "lucide-react";

function EditorFormSection({
  title,
  icon: Icon,
  isOpen,
  onToggle,
  contentId,
  children,
}) {
  return (
    <div className="editor-form-section">
      <button
        type="button"
        className={`editor-section-header ${isOpen ? "section-active" : ""}`}
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={contentId}
      >
        <span className="editor-section-title">
          <Icon size={20} aria-hidden="true" />
          <span>{title}</span>
        </span>

        {isOpen ? (
          <ChevronUp size={18} aria-hidden="true" />
        ) : (
          <ChevronDown size={18} aria-hidden="true" />
        )}
      </button>

      <div id={contentId} hidden={!isOpen}>
        {children}
      </div>
    </div>
  );
}

export default EditorFormSection;
