import "./PersonalDetails.css";
import ProfilePicture from "./ProfilePicture/ProfilePicture.jsx";
import isValidUrl from "../../../../utils/isValidUrl.js";
import { useState } from "react";

function PersonalDetails({
  profile,
  onChange,
  onPictureUpload,
  onPictureRemove,
  isUploadingPicture,
  isRemovingPicture,
  isSaving,
  pictureError,
}) {
  const [touchedFields, setTouchedFields] = useState({});

  const handleUrlBlur = (field) => {
    setTouchedFields((previous) => ({
      ...previous,
      [field]: true,
    }));
  };

  const hasUrlError = (field) => {
    return Boolean(touchedFields[field]) && !isValidUrl(profile[field] ?? "");
  };

  const linkedinUrlError = hasUrlError("linkedinUrl");
  const githubUrlError = hasUrlError("githubUrl");
  const portfolioUrlError = hasUrlError("portfolioUrl");
  const urlErrorMessage =
    "Enter a valid HTTP or HTTPS URL without embedded credentials.";
  return (
    <div className="personal-details-form">
      <ProfilePicture
        picture={profile.profilePicture}
        onUpload={onPictureUpload}
        onRemove={onPictureRemove}
        isUploading={isUploadingPicture}
        isRemoving={isRemovingPicture}
        isSaving={isSaving}
        error={pictureError}
      />
      <div className="personal-details-grid">
        <div className="personal-details-field">
          <label htmlFor="firstName">First Name</label>
          <input
            type="text"
            id="firstName"
            value={profile.firstName || ""}
            onChange={(e) => onChange("firstName", e.target.value)}
            placeholder="Enter First Name"
          />
        </div>
        <div className="personal-details-field">
          <label htmlFor="lastName">Last Name</label>
          <input
            type="text"
            id="lastName"
            value={profile.lastName || ""}
            onChange={(e) => onChange("lastName", e.target.value)}
            placeholder="Enter Last Name"
          />
        </div>
      </div>
      <div className="personal-details-field">
        <label htmlFor="professionalTitle">Professional Title</label>
        <input
          type="text"
          id="professionalTitle"
          value={profile.professionalTitle || ""}
          onChange={(e) => onChange("professionalTitle", e.target.value)}
          placeholder="e.g. Software Developer"
        />
      </div>
      <div className="personal-details-field">
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          value={profile.email || ""}
          onChange={(e) => onChange("email", e.target.value)}
          placeholder="Enter email address"
        />
      </div>

      <div className="personal-details-field">
        <label htmlFor="phone">Phone</label>
        <input
          type="tel"
          id="phone"
          value={profile.phone || ""}
          onChange={(e) => onChange("phone", e.target.value)}
          placeholder="Enter phone number"
        />
      </div>
      <div className="personal-details-grid">
        <div className="personal-details-field">
          <label htmlFor="city">City</label>

          <input
            type="text"
            id="city"
            value={profile.city || ""}
            onChange={(event) => onChange("city", event.target.value)}
            placeholder="Enter city"
          />
        </div>

        <div className="personal-details-field">
          <label htmlFor="country">Country</label>

          <input
            type="text"
            id="country"
            value={profile.country || ""}
            onChange={(event) => onChange("country", event.target.value)}
            placeholder="Enter country"
          />
        </div>
      </div>
      <div className="personal-details-field">
        <label htmlFor="linkedinUrl">LinkedIn URL</label>

        <input
          type="url"
          id="linkedinUrl"
          value={profile.linkedinUrl || ""}
          onChange={(e) => onChange("linkedinUrl", e.target.value)}
          onBlur={() => handleUrlBlur("linkedinUrl")}
          aria-invalid={linkedinUrlError}
          aria-describedby={linkedinUrlError ? "linkedinUrl-error" : undefined}
          maxLength={2048}
          placeholder="https://linkedin.com/in/username"
        />

        {linkedinUrlError && (
          <p id="linkedinUrl-error" className="personal-details-field-error">
            {urlErrorMessage}
          </p>
        )}
      </div>
      <div className="personal-details-field">
        <label htmlFor="githubUrl">GitHub URL</label>

        <input
          type="url"
          id="githubUrl"
          value={profile.githubUrl || ""}
          onChange={(e) => onChange("githubUrl", e.target.value)}
          onBlur={() => handleUrlBlur("githubUrl")}
          aria-invalid={githubUrlError}
          aria-describedby={githubUrlError ? "githubUrl-error" : undefined}
          maxLength={2048}
          placeholder="https://github.com/username"
        />

        {githubUrlError && (
          <p id="githubUrl-error" className="personal-details-field-error">
            {urlErrorMessage}
          </p>
        )}
      </div>
      <div className="personal-details-field">
        <label htmlFor="portfolioUrl">Portfolio URL</label>

        <input
          type="url"
          id="portfolioUrl"
          value={profile.portfolioUrl || ""}
          onChange={(e) => onChange("portfolioUrl", e.target.value)}
          onBlur={() => handleUrlBlur("portfolioUrl")}
          aria-invalid={portfolioUrlError}
          aria-describedby={
            portfolioUrlError ? "portfolioUrl-error" : undefined
          }
          maxLength={2048}
          placeholder="https://yourportfolio.com"
        />

        {portfolioUrlError && (
          <p id="portfolioUrl-error" className="personal-details-field-error">
            {urlErrorMessage}
          </p>
        )}
      </div>
    </div>
  );
}

export default PersonalDetails;
