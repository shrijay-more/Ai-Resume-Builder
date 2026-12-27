import "./Skills.css";
import { Plus, Trash2 } from "lucide-react";

function Skills({ skills = [], onAdd, onChange, onRemove }) {
  return (
    <div className="skills-form">
      {skills.length === 0 && (
        <p className="skills-empty">
          No skills added yet. Add categories to organize your skills.
        </p>
      )}

      {skills.map((skill, index) => (
        <div className="skill-category-entry" key={skill.clientId || skill._id }>
          <div className="skill-category-header">
            <h3>Skill Category {index + 1}</h3>

            <button
              type="button"
              className="remove-skill-category-button"
              onClick={() => onRemove(index)}
              aria-label={`Remove skill category ${index + 1}`}
              title="Remove skill category"
            >
              <Trash2 size={18} />
            </button>
          </div>

          <div className="skill-field">
            <label htmlFor={`skill-category-${index}`}>Category Name *</label>

            <input
              type="text"
              id={`skill-category-${index}`}
              placeholder="e.g. Frontend, Languages, Office Tools"
              value={skill.category || ""}
              onChange={(event) =>
                onChange(index, "category", event.target.value)
              }
              required
            />
          </div>

          <div className="skill-field">
            <label htmlFor={`skill-items-${index}`}>Skills *</label>

            <textarea
              id={`skill-items-${index}`}
              placeholder="e.g. React, HTML, CSS"
              rows={3}
              value={(skill.items || []).join(",")}
              onChange={(event) =>
                onChange(index, "items", event.target.value.split(","))
              }
              required
            />

            <p className="skill-field-hint">
              Separate individual skills with commas.
            </p>
          </div>
        </div>
      ))}
      <button
        type="button"
        className="add-skill-category-button"
        onClick={onAdd}
      >
        <Plus size={19} />
        <span>Add Skill Category</span>
      </button>
    </div>
  );
}

export default Skills;
