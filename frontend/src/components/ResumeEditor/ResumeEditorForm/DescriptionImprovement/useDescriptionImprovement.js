import { useState, useRef, useEffect } from "react";
import API from "../../../../services/api.js";

function useDescriptionImprovement({
  resumeId,
  section,
  description,
}) {
  const [result, setResult] = useState(null);
  const [isImproving, setIsImproving] = useState(false);

  const requestRef = useRef(null);

  const isCurrentResult =
    result?.originalDescription === description &&
    result?.resumeId === resumeId &&
    result?.section === section;

  const suggestion = isCurrentResult ? result.suggestion : "";
  const error = isCurrentResult ? result.error : "";

  useEffect(() => {
    return () => {
      requestRef.current?.abort();
      requestRef.current = null;
    };
  }, []);

  const clearSuggestion = () => {
    requestRef.current?.abort();
    requestRef.current = null;

    setResult(null);
    setIsImproving(false);
  };

  const improveDescription = async (refine = false) => {
    if (
      !resumeId ||
      typeof description !== "string" ||
      !description.trim() ||
      requestRef.current
    ) {
      return;
    }

    const previousSuggestion = refine ? suggestion : "";

    const controller = new AbortController();
    requestRef.current = controller;

    const context = {
      resumeId,
      section,
      originalDescription: description,
    };

    setIsImproving(true);

    setResult({
      ...context,
      suggestion: previousSuggestion,
      error: "",
    });

    try {
      const response = await API.post(
        `/resumes/${resumeId}/improve-description`,
        {
          section,
          description,
          previousSuggestion,
        },
        {
          signal: controller.signal,
        },
      );

      if (controller.signal.aborted) return;

      const improvedDescription =
        response.data?.data?.improvedDescription;

      if (
        typeof improvedDescription !== "string" ||
        !improvedDescription.trim()
      ) {
        throw new Error("No improved description was generated.");
      }

      setResult({
        ...context,
        suggestion: improvedDescription.trim(),
        error: "",
      });
    } catch (error) {
      if (controller.signal.aborted) return;

      setResult({
        ...context,
        suggestion: previousSuggestion,
        error:
          error.response?.data?.message ||
          "Failed to improve description. Please try again.",
      });
    } finally {
      if (requestRef.current === controller) {
        requestRef.current = null;
        setIsImproving(false);
      }
    }
  };

  return {
    suggestion,
    error,
    isImproving,
    improveDescription,
    clearSuggestion,
  };
}

export default useDescriptionImprovement;