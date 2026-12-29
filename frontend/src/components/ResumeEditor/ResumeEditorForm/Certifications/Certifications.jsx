import "./Certifications.css";
import { Plus, Trash2 } from "lucide-react";
import formatDateForInput from "../../../../utils/formatDateForInput.js";
import { useState } from "react";
import isValidUrl from "../../../../utils/isValidUrl.js";

function Certifications({ certifications = [], onAdd, onChange, onRemove }) {
  const handleUrlBlur = (certificationId) => {
    setTouchedFields((previous) => ({
      ...previous,
      [certificationId]: true,
    }));
  };
  const hasUrlError = (certification) => {
    const certificationId = certification.clientId || certification._id;
    return (
      Boolean(touchedFields[certificationId]) &&
      !isValidUrl(certification.credentialUrl ?? "")
    );
  };

  const urlErrorMessage =
    "Enter a valid HTTP or HTTPS URL without embedded credentials.";

  const handleRemoveCertification = (index, certificationId) => {
    setTouchedFields((previous) => {
      const next = { ...previous };
      delete next[certificationId];
      return next;
    });
    onRemove(index);
  };
  const [touchedFields, setTouchedFields] = useState({});
  return (
    <div className="certifications-form">
      {certifications.length === 0 && (
        <p className="certifications-empty">
          No certifications added yet. Add your professional or academic
          certifications.
        </p>
      )}
      {certifications.map((certification, index) => {
        const certificationId = certification.clientId || certification._id;

        const credentialUrlError = hasUrlError(certification);

        return (
          <div className="certification-entry" key={certificationId}>
            <div className="certification-entry-header">
              <h3>Certification {index + 1}</h3>

              <button
                type="button"
                className="remove-certification-button"
                onClick={() =>
                  handleRemoveCertification(index, certificationId)
                }
                aria-label={`Remove certification ${index + 1}`}
                title="Remove certification"
              >
                <Trash2 size={18} />
              </button>
            </div>

            <div className="certification-field">
              <label htmlFor={`certification-name-${index}`}>
                Certification Name *
              </label>

              <input
                type="text"
                id={`certification-name-${index}`}
                placeholder="e.g. AWS Certified Cloud Practitioner"
                value={certification.certificationName || ""}
                onChange={(event) =>
                  onChange(index, "certificationName", event.target.value)
                }
                required
              />
            </div>

            <div className="certification-field">
              <label htmlFor={`issuing-organization-${index}`}>
                Issuing Organization *
              </label>

              <input
                type="text"
                id={`issuing-organization-${index}`}
                placeholder="e.g. Amazon Web Services"
                value={certification.issuingOrganization || ""}
                onChange={(event) =>
                  onChange(index, "issuingOrganization", event.target.value)
                }
                required
              />
            </div>

            <div className="certification-grid">
              <div className="certification-field">
                <label htmlFor={`certification-issue-date-${index}`}>
                  Issue Date
                </label>

                <input
                  type="date"
                  id={`certification-issue-date-${index}`}
                  value={formatDateForInput(certification.issueDate)}
                  onChange={(event) =>
                    onChange(index, "issueDate", event.target.value)
                  }
                />
              </div>

              <div className="certification-field">
                <label htmlFor={`certification-expiration-date-${index}`}>
                  Expiration Date
                </label>

                <input
                  type="date"
                  id={`certification-expiration-date-${index}`}
                  value={formatDateForInput(certification.expirationDate)}
                  min={formatDateForInput(certification.issueDate) || undefined}
                  onChange={(event) =>
                    onChange(index, "expirationDate", event.target.value)
                  }
                />
              </div>
            </div>

            <p className="certification-field-hint">
              Leave the expiration date empty if not applicable.
            </p>

            <div className="certification-field">
              <label htmlFor={`credential-id-${index}`}>Credential ID</label>

              <input
                type="text"
                id={`credential-id-${index}`}
                placeholder="e.g. ABC123456"
                value={certification.credentialId || ""}
                onChange={(event) =>
                  onChange(index, "credentialId", event.target.value)
                }
              />
            </div>

            <div className="certification-field">
              <label htmlFor={`credential-url-${index}`}>Credential URL</label>

              <input
                type="url"
                id={`credential-url-${index}`}
                placeholder="https://..."
                value={certification.credentialUrl || ""}
                onChange={(event) =>
                  onChange(index, "credentialUrl", event.target.value)
                }
                onBlur={() => handleUrlBlur(certificationId)}
                aria-invalid={credentialUrlError}
                aria-describedby={
                  credentialUrlError
                    ? `credential-url-error-${index}`
                    : undefined
                }
                maxLength={2048}
              />

              {credentialUrlError && (
                <p
                  id={`credential-url-error-${index}`}
                  className="certification-field-error"
                >
                  {urlErrorMessage}
                </p>
              )}
            </div>
          </div>
        );
      })}
      <button
        type="button"
        className="add-certification-button"
        onClick={onAdd}
      >
        <Plus size={19} />
        <span>Add Certification</span>
      </button>
    </div>
  );
}

export default Certifications;
