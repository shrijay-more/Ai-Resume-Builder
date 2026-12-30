import { useEffect, useRef, useCallback } from "react";
import {
  useNavigate,
  useLocation,
  useBlocker,
} from "react-router-dom";
import useAuth from "../../../context/useAuth";
import { getStoredToken } from "../../../services/api";

function useEditorNavigation({
  hasUnsavedChanges,
  isOperationPending,
  saveError,
  handleSave,
  operationInProgressRef,
  summaryGenerationInProgressRef,
}) {
  const { token } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const saveAndLeaveRequestedRef = useRef(false);

  const shouldBlockNavigation =
    hasUnsavedChanges || isOperationPending;

  const shouldBlock = useCallback(
    () =>
      shouldBlockNavigation &&
      Boolean(token) &&
      getStoredToken() === token,
    [shouldBlockNavigation, token],
  );

  const blocker = useBlocker(shouldBlock);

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
      if (!shouldBlock()) return;

      event.preventDefault();
      event.returnValue = true;
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener(
        "beforeunload",
        handleBeforeUnload,
      );
    };
  }, [shouldBlockNavigation, shouldBlock]);

  const handleBack = () => {
    const returnTo = location.state?.returnTo;

    const isFromWorkspace =
      returnTo === "/dashboard" ||
      returnTo === "/templates";

    if (isFromWorkspace) {
      navigate(-1);
      return;
    }

    // Fallback when the editor was opened directly.
    navigate("/dashboard", {
      replace: true,
    });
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
    if (
      isNavigationActionBlocked() ||
      saveAndLeaveRequestedRef.current
    ) {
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