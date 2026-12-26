import "./ProfessionalSummary.css";
import { Sparkles } from "lucide-react";

function ProfessionalSummary({ summary = "", onChange }) {
  const wordCount = summary.trim() ? summary.trim().split(/\s+/).length : 0;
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
        <button type="button" className="generate-summary-button" disabled>
          <Sparkles size={18} />
          <span>Generate with AI</span>
        </button>
        
        <p className="professional-summary-ai-hint">
          Generate a personalized professional summary based on your resume
          details.
        </p>
      </div>
    </div>
  );
}

export default ProfessionalSummary;
