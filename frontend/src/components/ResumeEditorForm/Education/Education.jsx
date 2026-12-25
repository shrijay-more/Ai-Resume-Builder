import "./Education.css";
import { Plus, Trash2 } from "lucide-react";
function formatDateForInput(date) {
  return date ? date.slice(0, 10) : "";
}

function Education({ education = [], onAdd, onChange, onRemove }) {
  return (
    <div className="education-form">
      {education.length === 0 && (
        <p className="education-empty-message">
          Add your educational qualifications to your resume.
        </p>
      )}
      {education.map((entry, index) => (
        <div className="education-entry" key={entry._id || entry.clientId}>
          <div className="education-entry-header">
            <h3>Education {index + 1}</h3>
            <button
              type="button"
              className="education-remove-button"
              onClick={() => onRemove(index)}
              aria-label={`Remove education ${index + 1}`}
              title="Remove education"
            >
              <Trash2 size={18} />
            </button>
          </div>
          {/*Education input fields*/}
          <div className="education-field">
            <label htmlFor={`degree-${index}`}>Degree *</label>
            <input
              type="text"
              id={`degree-${index}`}
              value={entry.degree || ""}
              onChange={(e) => onChange(index, "degree", e.target.value)}
              placeholder="e.g. Bachelor of Technology"
              required
            />
          </div>
          <div className="education-field">
            <label htmlFor={`institution-${index}`}>Institution *</label>
            <input
              type="text"
              id={`institution-${index}`}
              value={entry.institution || ""}
              onChange={(e) => onChange(index, "institution", e.target.value)}
              placeholder="Enter college or university name"
              required
            />
          </div>
          <div className="education-field">
            <label htmlFor={`fieldOfStudy-${index}`}>Field of Study</label>

            <input
              type="text"
              id={`fieldOfStudy-${index}`}
              value={entry.fieldOfStudy || ""}
              onChange={(event) =>
                onChange(index, "fieldOfStudy", event.target.value)
              }
              placeholder="e.g. Computer Science"
            />
          </div>

          <div className="education-grid">
            <div className="education-field">
              <label htmlFor={`educationStartDate-${index}`}>
                Start Date *
              </label>

              <input
                type="date"
                id={`educationStartDate-${index}`}
                value={formatDateForInput(entry.startDate)}
                onChange={(event) =>
                  onChange(index, "startDate", event.target.value)
                }
                required
              />
            </div>

            <div className="education-field">
              <label htmlFor={`educationEndDate-${index}`}>End Date</label>

              <input
                type="date"
                id={`educationEndDate-${index}`}
                value={formatDateForInput(entry.endDate)}
                onChange={(event) =>
                  onChange(index, "endDate", event.target.value)
                }
                min={formatDateForInput(entry.startDate)}
                disabled={entry.currentlyStudying}
              />
            </div>
          </div>
          <div className="education-checkbox">
            <input
              type="checkbox"
              id={`currentlyStudying-${index}`}
              checked={entry.currentlyStudying || false}
              onChange={(event) =>
                onChange(index, "currentlyStudying", event.target.checked)
              }
            />

            <label htmlFor={`currentlyStudying-${index}`}>
              Currently studying here
            </label>
          </div>

          <div className="education-field">
            <label htmlFor={`grade-${index}`}>Grade / CGPA</label>

            <input
              type="text"
              id={`grade-${index}`}
              value={entry.grade || ""}
              onChange={(event) => onChange(index, "grade", event.target.value)}
              placeholder="e.g. 8.5 CGPA or 85%"
            />
          </div>

          <div className="education-field">
            <label htmlFor={`educationDescription-${index}`}>Description</label>

            <textarea
              id={`educationDescription-${index}`}
              value={entry.description || ""}
              onChange={(event) =>
                onChange(index, "description", event.target.value)
              }
              rows={4}
              placeholder="Additional educational details, relevant coursework or academic accomplishments..."
            />
          </div>
        </div>
      ))}
      <button type="button" className="education-add-button" onClick={onAdd}>
        <Plus size={19} />
        <span>Add Education</span>
      </button>
    </div>
  );
}

export default Education;
