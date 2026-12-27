import { useEffect, useRef } from "react";
import { useNavigate, useBlocker } from "react-router-dom";

function useEditorNavigation({
  hasUnsavedChanges,
  isOperationPending,
  saveError,
  handleSave,
  operationInProgressRef,
  summaryGenerationInProgressRef,
}) {
  const navigate = useNavigate();
  const saveAndLeaveRequestedRef = useRef(false);
  const shouldBlockNavigation = hasUnsavedChanges || isOperationPending;

  const blocker = useBlocker(shouldBlockNavigation);

  useEffect(() => {
    if (!saveAndLeaveRequestedRef.current || isOperationPending) {
      return;
    }

    saveAndLeaveRequestedRef.current = false;

    if (
      blocker.state === "blocked" &&
      !hasUnsavedChanges &&
      !saveError &&
      !operationInProgressRef.current
    ) {
      blocker.proceed();
    }
  }, [
    isOperationPending,
    hasUnsavedChanges,
    saveError,
    blocker,
    operationInProgressRef,
  ]);

  useEffect(() => {
    if (!shouldBlockNavigation) return;

    const handleBeforeUnload = (event) => {
      event.preventDefault();
      event.returnValue = true;
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [shouldBlockNavigation]);

  const handleBack = () => {
    navigate("/dashboard");
  };

  const isNavigationActionBlocked = () =>
    blocker.state !== "blocked" ||
    isOperationPending ||
    operationInProgressRef.current ||
    summaryGenerationInProgressRef.current;

  const handleContinueEditing = () => {
    if (isNavigationActionBlocked()) return;
    saveAndLeaveRequestedRef.current = false;
    blocker.reset();
  };

  const handleDiscardChanges = () => {
    if (isNavigationActionBlocked()) return;
    saveAndLeaveRequestedRef.current = false;
    blocker.proceed();
  };

  const handleSaveAndLeave = async () => {
    if (isNavigationActionBlocked() || saveAndLeaveRequestedRef.current) {
      return;
    }
    if (!hasUnsavedChanges) {
      blocker.proceed();
      return;
    }
    saveAndLeaveRequestedRef.current = true;
    const success = await handleSave();
    if (!success) {
      saveAndLeaveRequestedRef.current = false;
    }
  };

  return {
    isNavigationBlocked: blocker.state === "blocked",
    handleBack,
    handleContinueEditing,
    handleDiscardChanges,
    handleSaveAndLeave,
  };
}

export default useEditorNavigation;
