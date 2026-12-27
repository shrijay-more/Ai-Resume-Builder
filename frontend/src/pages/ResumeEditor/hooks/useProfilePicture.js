import { useState } from "react";
import API from "../../../services/api.js";

const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

function useProfilePicture({
  id,
  resume,
  setResume,
  operationInProgressRef,
  summaryGenerationInProgressRef,
}) {
  const [isUploadingPicture, setIsUploadingPicture] = useState(false);
  const [isRemovingPicture, setIsRemovingPicture] = useState(false);
  const [pictureError, setPictureError] = useState("");

  const isPictureOperationBlocked = () =>
    operationInProgressRef.current ||
    summaryGenerationInProgressRef.current ||
    isUploadingPicture ||
    isRemovingPicture;

  const handlePictureUpload = async (file) => {
    if (!file || isPictureOperationBlocked()) {
      return;
    }

    setPictureError("");

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setPictureError("Only JPEG, PNG and WebP images are allowed.");
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      setPictureError("Image size must not exceed 5 MB.");
      return;
    }

    operationInProgressRef.current = true;
    setIsUploadingPicture(true);

    try {
      const formData = new FormData();

      formData.append("profilePicture", file);
      const response = await API.post(
        `/resumes/${id}/profile-picture`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      setResume((previousResume) => ({
        ...previousResume,
        profile: {
          ...previousResume.profile,
          profilePicture: response.data.profilePicture,
        },
      }));
    } catch (error) {
      setPictureError(
        error.response?.data?.message || "Failed to upload profile picture",
      );
    } finally {
      operationInProgressRef.current = false;
      setIsUploadingPicture(false);
    }
  };

  const handlePictureRemove = async () => {
    if (!resume?.profile?.profilePicture || isPictureOperationBlocked()) {
      return;
    }

    operationInProgressRef.current = true;
    setIsRemovingPicture(true);
    setPictureError("");

    try {
      await API.delete(`/resumes/${id}/profile-picture`);

      setResume((previousResume) => ({
        ...previousResume,
        profile: {
          ...previousResume.profile,
          profilePicture: null,
          profilePicturePublicId: null,
        },
      }));
    } catch (error) {
      setPictureError(
        error.response?.data?.message || "Failed to delete the profile picture",
      );
    } finally {
      operationInProgressRef.current = false;
      setIsRemovingPicture(false);
    }
  };

  return {
    isUploadingPicture,
    isRemovingPicture,
    pictureError,
    handlePictureUpload,
    handlePictureRemove,
  };
}

export default useProfilePicture;
