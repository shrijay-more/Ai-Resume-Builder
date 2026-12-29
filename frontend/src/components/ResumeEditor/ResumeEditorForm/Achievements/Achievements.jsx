import "./Achievements.css";
import { Plus, Trash2 } from "lucide-react";
import formatDateForInput from "../../../../utils/formatDateForInput";
import DescriptionImprovement from "../DescriptionImprovement/DescriptionImprovement";
function Achievements({
  resumeId,
  achievements = [],
  onAdd,
  onChange,
  onRemove,
  isImprovementDisabled = false,
}) {
  return (
    <div className="achievements-form">
      {achievements.length === 0 && (
        <p className="achievements-empty">
          No achievements added yet. Add your academic, professional or personal
          accomplishments.
        </p>
      )}

      {achievements.map((achievement, index) => (
        <div
          className="achievement-entry"
          key={achievement.clientId || achievement._id}
        >
          <div className="achievement-entry-header">
            <h3>Achievement {index + 1}</h3>

            <button
              type="button"
              className="remove-achievement-button"
              onClick={() => onRemove(index)}
              aria-label={`Remove achievement ${index + 1}`}
              title="Remove achievement"
            >
              <Trash2 size={18} />
            </button>
          </div>

          <div className="achievement-field">
            <label htmlFor={`achievement-title-${index}`}>
              Achievement Title *
            </label>

            <input
              type="text"
              id={`achievement-title-${index}`}
              placeholder="e.g. First Place in College Hackathon"
              value={achievement.title || ""}
              onChange={(event) => onChange(index, "title", event.target.value)}
              required
            />
          </div>

          <div className="achievement-field">
            <label htmlFor={`achievement-date-${index}`}>Date</label>

            <input
              type="date"
              id={`achievement-date-${index}`}
              value={formatDateForInput(achievement.date)}
              onChange={(event) => onChange(index, "date", event.target.value)}
            />
          </div>

          <div className="achievement-field">
            <label htmlFor={`achievement-description-${index}`}>
              Description
            </label>

            <textarea
              id={`achievement-description-${index}`}
              rows={4}
              placeholder="Describe your achievement and its significance..."
              value={achievement.description || ""}
              onChange={(event) =>
                onChange(index, "description", event.target.value)
              }
              maxLength={5000}
            />

            <DescriptionImprovement
              resumeId={resumeId}
              section="achievements"
              description={achievement.description || ""}
              onAccept={(value) => onChange(index, "description", value)}
              disabled={isImprovementDisabled}
            />
          </div>
        </div>
      ))}

      <button type="button" className="add-achievement-button" onClick={onAdd}>
        <Plus size={19} />
        <span>Add Achievement</span>
      </button>
    </div>
  );
}

export default Achievements;
