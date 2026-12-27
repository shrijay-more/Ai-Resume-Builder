import "./ProfessionalSummary.css";
import { Sparkles, LoaderCircle } from "lucide-react";

function ProfessionalSummary({
  summary = "",
  onChange,
  onGenerateSummary,
  isGenerating = false,
  error = "",
  isGenerateDisabled = false,
}) {
  const hasSummary = Boolean(summary.trim());
  const wordCount = hasSummary ? summary.trim().split(/\s+/).length : 0;

  return (
    <div className="professional-summary-form">
      <p className="professional-summary-intro">
        Write a brief overview of your professional background, key skills and
        career goals.
      </p>
      <div className="professional-summary-field">
        <label htmlFor="professional-summary">Professional Summary</label>

        <textarea
          id="professional-summary"
          rows={6}
          placeholder="Write a concise summary highlighting your experience, skills and career objectives..."
          value={summary}
          onChange={(event) => onChange(event.target.value)}
          disabled={isGenerating}
        />

        <div className="professional-summary-meta">
          <span className="professional-summary-hint">
            Recommended: 3–5 concise sentences
          </span>

          <span className="professional-summary-word-count">
            {wordCount} {wordCount === 1 ? "word" : "words"}
          </span>
        </div>
      </div>
      <div className="professional-summary-ai">
        <button
          type="button"
          className="generate-summary-button"
          onClick={onGenerateSummary}
          disabled={isGenerating || isGenerateDisabled || !onGenerateSummary}
          aria-busy={isGenerating}
        >
          {isGenerating ? (
            <LoaderCircle
              size={18}
              className="generate-summary-spinner"
              aria-hidden="true"
            />
          ) : (
            <Sparkles size={18} aria-hidden="true" />
          )}

          <span>
            {isGenerating
              ? "Generating..."
              : hasSummary
                ? "Regenerate with AI"
                : "Generate with AI"}
          </span>
        </button>
        <p className="professional-summary-ai-hint" role="status">
          {isGenerating
            ? "Preparing your resume information and generating your professional summary..."
            : "Generate a personalized professional summary based on your resume details. Review and edit the generated content before saving."}
        </p>
        {error && (
          <p className="professional-summary-ai-error" role="alert">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}

export default ProfessionalSummary;
