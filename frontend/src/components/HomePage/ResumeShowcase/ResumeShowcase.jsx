import "./ResumeShowcase.css";
import { templates } from "../../../constants/resumeTemplates";

function ResumeShowcase() {
  return (
    <section className="resume-showcase">
      <div className="showcase-container">
        <div className="showcase-heading">
          <span className="showcase-tag">Resume templates</span>
          <h2>
            Resume That Makes an
            <span> Impression.</span>
          </h2>
          <p>
            Explore professional resume designs that help you present your
            skills and experience with confidence.
          </p>
        </div>
         <div className="showcase-grid">
          {
            templates.map((template)=>(
              <div className="template-card" key={template.id}>
                <div className="template-image">
                  <img src={template.preview} alt={template.name}/>
                </div>
                <div className="template-info">
                  <span>{template.category}</span>
                  <h3>{template.name}</h3>
                  <p>{template.description}</p>
                </div>
              </div>
            ))
          }
        </div>
        <div className="showcase-action">
          <button className="showcase-button">
            Explore All Templates
            <span>→</span>
          </button>
        </div>
      </div>
    </section>
  );
}

export default ResumeShowcase;
