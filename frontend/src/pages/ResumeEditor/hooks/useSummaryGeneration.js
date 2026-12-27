import { useState } from "react";
import API from "../../../services/api.js";

function useSummaryGeneration({
  id,
  resume,
  setResume,
  hasUnsavedChanges,
  handleSave,
  operationInProgressRef,
  summaryGenerationInProgressRef,
}) {
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false);
  const [summaryError, setSummaryError] = useState("");

  const handleGenerateSummary = async () => {
    if (
      !resume ||
      operationInProgressRef.current ||
      summaryGenerationInProgressRef.current
    ) {
      return;
    }

    if (resume.profile?.professionalSummary?.trim()) {
      const shouldReplace = window.confirm(
        "Generating a new summary will replace your existing professional summary. Do you want to continue?",
      );

      if (!shouldReplace) return;
    }

    if (hasUnsavedChanges) {
      const shouldSave = window.confirm(
        "Your resume changes need to be saved before generating a professional summary. Save and continue?",
      );
      if (!shouldSave) return;
    }

    summaryGenerationInProgressRef.current = true;
    setIsGeneratingSummary(true);
    setSummaryError("");

    try {
      if (hasUnsavedChanges) {
        const success = await handleSave();

        if (!success) {
          setSummaryError(
            "Please save your resume successfully before generating a summary.",
          );

          return;
        }
      }
      operationInProgressRef.current = true;

      const response = await API.post(`/resumes/${id}/generate-summary`);

      const generatedSummary = response.data?.data?.generatedSummary;

      if (typeof generatedSummary !== "string" || !generatedSummary.trim()) {
        setSummaryError(
          "No professional summary was generated. Please try again.",
        );

        return;
      }

      setResume((previousResume) => ({
        ...previousResume,
        profile: {
          ...previousResume.profile,
          professionalSummary: generatedSummary.trim(),
        },
      }));
    } catch (error) {
      setSummaryError(
        error.response?.data?.message ||
          "Failed to generate professional summary. Please try again.",
      );
    } finally {
      operationInProgressRef.current = false;
      summaryGenerationInProgressRef.current = false;
      setIsGeneratingSummary(false);
    }
  };
  return {
    isGeneratingSummary,
    summaryError,
    handleGenerateSummary,
  };
}

export default useSummaryGeneration;
