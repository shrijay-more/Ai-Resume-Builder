import "./WorkExperience.css";
import { Plus, Trash2 } from "lucide-react";
import DescriptionImprovement from "../DescriptionImprovement/DescriptionImprovement";
function formatDateForInput(date) {
  return date ? date.slice(0, 10) : "";
}

function WorkExperience({
  resumeId,
  workExperience = [],
  onAdd,
  onChange,
  onRemove,
  isImprovementDisabled = false,
}) {
  return (
    <div className="work-experience-form">
      {workExperience.length === 0 && (
        <p className="work-experience-empty-message">
          Add your professional experience to your resume.
        </p>
      )}

      {workExperience.map((entry, index) => (
        <div
          className="work-experience-entry"
          key={entry.clientId || entry._id}
        >
          <div className="work-experience-entry-header">
            <h3>Experience {index + 1}</h3>

            <button
              type="button"
              className="work-experience-remove-button"
              onClick={() => onRemove(index)}
              aria-label={`Remove experience ${index + 1}`}
              title="Remove experience"
            >
              <Trash2 size={18} />
            </button>
          </div>

          <div className="work-experience-field">
            <label htmlFor={`jobTitle-${index}`}>Job Title *</label>

            <input
              type="text"
              id={`jobTitle-${index}`}
              value={entry.jobTitle || ""}
              onChange={(event) =>
                onChange(index, "jobTitle", event.target.value)
              }
              placeholder="e.g. Software Developer"
              required
            />
          </div>

          <div className="work-experience-field">
            <label htmlFor={`companyName-${index}`}>Company Name *</label>

            <input
              type="text"
              id={`companyName-${index}`}
              value={entry.companyName || ""}
              onChange={(event) =>
                onChange(index, "companyName", event.target.value)
              }
              placeholder="Enter company name"
              required
            />
          </div>

          <div className="work-experience-field">
            <label htmlFor={`employmentType-${index}`}>Employment Type</label>

            <select
              id={`employmentType-${index}`}
              value={entry.employmentType || ""}
              onChange={(event) =>
                onChange(index, "employmentType", event.target.value)
              }
            >
              <option value="">Select employment type</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Internship">Internship</option>
              <option value="Contract">Contract</option>
              <option value="Freelance">Freelance</option>
              <option value="Self-employed">Self-employed</option>
            </select>
          </div>

          <div className="work-experience-field">
            <label htmlFor={`workLocation-${index}`}>Location</label>

            <input
              type="text"
              id={`workLocation-${index}`}
              value={entry.location || ""}
              onChange={(event) =>
                onChange(index, "location", event.target.value)
              }
              placeholder="e.g. Mumbai, India or Remote"
            />
          </div>

          <div className="work-experience-grid">
            <div className="work-experience-field">
              <label htmlFor={`workStartDate-${index}`}>Start Date *</label>

              <input
                type="date"
                id={`workStartDate-${index}`}
                value={formatDateForInput(entry.startDate)}
                onChange={(event) =>
                  onChange(index, "startDate", event.target.value)
                }
                required
              />
            </div>

            <div className="work-experience-field">
              <label htmlFor={`workEndDate-${index}`}>End Date</label>

              <input
                type="date"
                id={`workEndDate-${index}`}
                value={formatDateForInput(entry.endDate)}
                min={formatDateForInput(entry.startDate)}
                disabled={entry.currentlyWorking}
                onChange={(event) =>
                  onChange(index, "endDate", event.target.value)
                }
              />
            </div>
          </div>
          <div className="work-experience-checkbox">
            <input
              type="checkbox"
              id={`currentlyWorking-${index}`}
              checked={entry.currentlyWorking || false}
              onChange={(event) =>
                onChange(index, "currentlyWorking", event.target.checked)
              }
            />

            <label htmlFor={`currentlyWorking-${index}`}>
              Currently working here
            </label>
          </div>

          {/* Description */}
          <div className="work-experience-field">
            <label htmlFor={`workDescription-${index}`}>Description</label>

            <textarea
              id={`workDescription-${index}`}
              value={entry.description || ""}
              onChange={(event) =>
                onChange(index, "description", event.target.value)
              }
              placeholder="Describe your responsibilities, contributions and achievements..."
              rows={5}
              maxLength={5000}
            />

            <DescriptionImprovement
              resumeId={resumeId}
              section="workExperience"
              description={entry.description || ""}
              onAccept={(value) => onChange(index, "description", value)}
              disabled={isImprovementDisabled}
            />
          </div>
        </div>
      ))}

      <button
        type="button"
        className="work-experience-add-button"
        onClick={onAdd}
      >
        <Plus size={19} />
        <span>Add Work Experience</span>
      </button>
    </div>
  );
}

export default WorkExperience;
