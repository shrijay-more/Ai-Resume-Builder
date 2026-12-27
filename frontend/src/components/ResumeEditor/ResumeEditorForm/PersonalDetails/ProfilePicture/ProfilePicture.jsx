import "./ProfilePicture.css";
import { useRef } from "react";
import { UserRound, Upload, Trash2, LoaderCircle } from "lucide-react";

function ProfilePicture({
  picture,
  onUpload,
  onRemove,
  isUploading = false,
  isRemoving = false,
  isSaving = false,
  error = "",
}) {
  const fileInputRef = useRef(null);
  const isBusy = isUploading || isRemoving || isSaving;

  const handleChooseFile = () => {
    if (isBusy) return;

    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];

    if (file && !isBusy) {
      onUpload(file);
    }

    e.target.value = "";
  };
  return (
    <div className="profile-picture-section">
      <div className="profile-picture-heading">
        <span>Profile Picture</span>
        <span className="profile-picture-optional">Optional</span>
      </div>

      <div className="profile-picture-content">
        <div className="profile-picture-preview">
          {picture ? (
            <img src={picture} alt="Resume profile" />
          ) : (
            <UserRound size={36} aria-hidden="true" />
          )}
        </div>

        <div className="profile-picture-actions">
          <input
            type="file"
            ref={fileInputRef}
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            disabled={isBusy}
            hidden
          />

          <button
            type="button"
            className="profile-upload-button"
            onClick={handleChooseFile}
            disabled={isBusy}
          >
            {isUploading ? (
              <LoaderCircle size={16} className="profile-picture-spinner" />
            ) : (
              <Upload size={16} />
            )}

            <span>
              {isUploading
                ? "Uploading..."
                : picture
                  ? "Replace Photo"
                  : "Upload Photo"}
            </span>
          </button>

          {picture && (
            <button
              type="button"
              className="profile-remove-button"
              onClick={onRemove}
              disabled={isBusy}
            >
              {isRemoving ? (
                <LoaderCircle size={16} className="profile-picture-spinner" />
              ) : (
                <Trash2 size={16} />
              )}

              <span>{isRemoving ? "Removing..." : "Remove Photo"}</span>
            </button>
          )}

          <p className="profile-picture-hint">
            JPEG, PNG or WebP. Maximum 5 MB.
          </p>
        </div>
      </div>

      {error && (
        <p className="profile-picture-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default ProfilePicture;
