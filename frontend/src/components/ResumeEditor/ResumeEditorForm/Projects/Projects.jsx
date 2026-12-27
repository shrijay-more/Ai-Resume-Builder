import "./Projects.css";
import { Plus, Trash2 } from "lucide-react";
import formatDateForInput from "../../../../utils/formatDateForInput.js"

function Projects({ projects = [], onAdd, onChange, onRemove }) {
  return (
    <div className="projects-form">
      {projects.length === 0 && (
        <p className="projects-empty">
          No projects added yet. Add your academic or personal projects.
        </p>
      )}
      {projects.map((project, index) => (
        <div className="project-entry" key={project.clientId || project._id }>
          <div className="project-entry-header">
            <h3>Project {index + 1}</h3>
            <button
              type="button"
              className="remove-project-button"
              onClick={() => onRemove(index)}
              aria-label={`Remove Project ${index + 1}`}
              title="Remove Project"
            >
              <Trash2 size={18} />
            </button>
          </div>
          <div className="project-field">
            <label htmlFor={`project-name-${index}`}>Project Name *</label>
            <input
              id={`project-name-${index}`}
              type="text"
              placeholder="e.g. AI Resume Builder"
              value={project.projectName || ""}
              onChange={(e) => onChange(index, "projectName", e.target.value)}
              required
            />
          </div>
          <div className="project-field">
            <label htmlFor={`project-technologies-${index}`}>
              Technologies
            </label>
            <input
              id={`project-technologies-${index}`}
              type="text"
              placeholder="e.g. React, Node.js, MongoDB"
              value={(project.technologies || []).join(",")}
              onChange={(event) =>
                onChange(index, "technologies", event.target.value.split(","))
              }
            />
            <span className="project-field-hint">
              Separate technologies with commas.
            </span>
          </div>
          <div className="project-field">
            <label htmlFor={`project-github-${index}`}>GitHub URL</label>

            <input
              id={`project-github-${index}`}
              type="url"
              placeholder="https://github.com/username/project"
              value={project.githubUrl || ""}
              onChange={(event) =>
                onChange(index, "githubUrl", event.target.value)
              }
            />
          </div>
          <div className="project-field">
            <label htmlFor={`project-live-url-${index}`}>
              Live Project URL
            </label>

            <input
              id={`project-live-url-${index}`}
              type="url"
              placeholder="https://your-project.com"
              value={project.liveProjectUrl || ""}
              onChange={(event) =>
                onChange(index, "liveProjectUrl", event.target.value)
              }
            />
          </div>
          <div className="project-grid">
            <div className="project-field">
              <label htmlFor={`project-start-date-${index}`}>Start Date</label>

              <input
                id={`project-start-date-${index}`}
                type="date"
                value={formatDateForInput(project.startDate)}
                onChange={(event) =>
                  onChange(index, "startDate", event.target.value)
                }
              />
            </div>

            <div className="project-field">
              <label htmlFor={`project-end-date-${index}`}>End Date</label>

              <input
                id={`project-end-date-${index}`}
                type="date"
                min={formatDateForInput(project.startDate)}
                value={formatDateForInput(project.endDate)}
                onChange={(event) =>
                  onChange(index, "endDate", event.target.value)
                }
              />
            </div>
          </div>
          <div className="project-field">
            <label htmlFor={`project-description-${index}`}>
              Description *
            </label>

            <textarea
              id={`project-description-${index}`}
              rows={5}
              placeholder="Describe your project, its features and your contributions..."
              value={project.description || ""}
              onChange={(event) =>
                onChange(index, "description", event.target.value)
              }
              required
            />
          </div>
        </div>
      ))}
      <button type="button" className="add-project-button" onClick={onAdd}>
        <Plus size={19} />
        <span>Add Project</span>
      </button>
    </div>
  );
}

export default Projects;
