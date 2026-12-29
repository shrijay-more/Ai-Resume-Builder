import { useState, useEffect } from "react";
import API from "../../../services/api.js";
import prepareResumePayload from "../../../utils/prepareResumePayload.js";
import reconcileSavedResume from "../../../utils/reconcileResume.js";
import validateResumeUrls from "../../../utils/validateResumeUrls.js";

function useResumeData({ id, operationInProgressRef }) {
  const [resume, setResume] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);
  const [isSaving, setIsSaving] = useState(false);
  const [apiSaveError, setApiSaveError] = useState("");
  const [showValidationErrors, setShowValidationErrors] = useState(false);
  const [savedSnapshot, setSavedSnapshot] = useState(null);

  const currentSnapshot = resume
    ? JSON.stringify(prepareResumePayload(resume))
    : null;
  const hasUnsavedChanges =
    currentSnapshot !== null &&
    savedSnapshot !== null &&
    currentSnapshot !== savedSnapshot;

  const validationError =
    resume && showValidationErrors ? validateResumeUrls(resume) : "";

  const saveError = hasUnsavedChanges ? validationError || apiSaveError : "";

  useEffect(() => {
    const controller = new AbortController();

    API.get(`/resumes/${id}`, {
      signal: controller.signal,
    })
      .then((response) => {
        if (controller.signal.aborted) return;

        const loadedResume = response.data.resume;
        setResume(loadedResume);
        setSavedSnapshot(JSON.stringify(prepareResumePayload(loadedResume)));
        setError("");
        setApiSaveError("");
        setShowValidationErrors(false);
      })
      .catch((error) => {
        if (controller.signal.aborted) return;

        setResume(null);
        setSavedSnapshot(null);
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
    return () => {
      controller.abort();
    };
  }, [id, retryCount]);

  const handleRetry = () => {
    setIsLoading(true);
    setError("");
    setRetryCount((previousCount) => previousCount + 1);
  };

  const handleSave = async () => {
    if (!resume || !hasUnsavedChanges || operationInProgressRef.current) {
      return false;
    }

    const urlValidationError = validateResumeUrls(resume);
    setApiSaveError("");
    if (urlValidationError) {
      setShowValidationErrors(true);
      return false;
    }

    setShowValidationErrors(false);
    operationInProgressRef.current = true;
    setIsSaving(true);
    try {
      const payload = prepareResumePayload(resume);

      const response = await API.patch(`/resumes/${id}`, payload);

      const savedResume = response.data.resume;

      setResume((previousResume) =>
        reconcileSavedResume(previousResume, resume, savedResume),
      );

      setSavedSnapshot(JSON.stringify(prepareResumePayload(savedResume)));

      return true;
    } catch (error) {
      setApiSaveError(
        error.response?.data?.message ||
          "Failed to save resume. Please try again.",
      );

      return false;
    } finally {
      operationInProgressRef.current = false;
      setIsSaving(false);
    }
  };

  return {
    resume,
    setResume,
    isLoading,
    error,
    isSaving,
    saveError,
    hasUnsavedChanges,
    handleRetry,
    handleSave,
  };
}

export default useResumeData;
