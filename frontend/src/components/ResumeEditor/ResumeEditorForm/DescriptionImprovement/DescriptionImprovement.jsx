import "./DescriptionImprovement.css";
import {
  Sparkles,
  LoaderCircle,
  RefreshCw,
  Check,
  X,
} from "lucide-react";
import useDescriptionImprovement from "./useDescriptionImprovement.js";

function DescriptionImprovement({
  resumeId,
  section,
  description = "",
  onAccept,
  disabled = false,
}) {
  const {
    suggestion,
    error,
    isImproving,
    improveDescription,
    clearSuggestion,
  } = useDescriptionImprovement({
    resumeId,
    section,
    description,
  });

  const canImprove =
    Boolean(resumeId) &&
    Boolean(description.trim()) &&
    description.length <= 5000 &&
    !disabled;

  const handleAccept = () => {
    if (!suggestion || isImproving || disabled) return;

    onAccept(suggestion);
    clearSuggestion();
  };

  return (
    <div className="description-improvement">
      {!suggestion ? (
        <div className="description-improvement-actions">
          <button
            type="button"
            className="description-improve-button"
            onClick={() => improveDescription()}
            disabled={!canImprove || isImproving}
            aria-busy={isImproving}
          >
            {isImproving ? (
              <LoaderCircle
                size={16}
                className="description-improvement-spinner"
                aria-hidden="true"
              />
            ) : (
              <Sparkles size={16} aria-hidden="true" />
            )}

            <span>
              {isImproving ? "Improving..." : "Improve with AI"}
            </span>
          </button>

          {isImproving && (
            <button
              type="button"
              className="description-keep-button"
              onClick={clearSuggestion}
            >
              Cancel
            </button>
          )}
        </div>
      ) : (
        <div className="description-suggestion">
          <div className="description-suggestion-heading">
            <Sparkles size={18} aria-hidden="true" />
            <h4>AI-improved description</h4>
          </div>

          <p
            className="description-suggestion-text"
            aria-live="polite"
          >
            {suggestion}
          </p>

          <p className="description-suggestion-hint">
            Review the suggestion and make sure it accurately describes
            your information.
          </p>

          <div className="description-suggestion-actions">
            <button
              type="button"
              className="description-refine-button"
              onClick={() => improveDescription(true)}
              disabled={!canImprove || isImproving}
              aria-busy={isImproving}
            >
              {isImproving ? (
                <LoaderCircle
                  size={16}
                  className="description-improvement-spinner"
                  aria-hidden="true"
                />
              ) : (
                <RefreshCw size={16} aria-hidden="true" />
              )}

              <span>
                {isImproving ? "Improving..." : "Improve Further"}
              </span>
            </button>

            <button
              type="button"
              className="description-keep-button"
              onClick={clearSuggestion}
            >
              <X size={16} aria-hidden="true" />
              <span>Keep Original</span>
            </button>

            <button
              type="button"
              className="description-accept-button"
              onClick={handleAccept}
              disabled={isImproving || disabled}
            >
              <Check size={16} aria-hidden="true" />
              <span>Accept Improvement</span>
            </button>
          </div>
        </div>
      )}

      {error && (
        <p className="description-improvement-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default DescriptionImprovement;