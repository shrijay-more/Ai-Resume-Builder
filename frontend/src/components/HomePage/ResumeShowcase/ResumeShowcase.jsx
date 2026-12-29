import "./ResumeShowcase.css";

const resumeTemplates = [
  {
    id: 1,
    title: "Professional Resume",
    category: "Professional",
    description: "A clean and elegant design for experienced professionals and freshers as well.",
    image: "src/assets/templates/professional.png",
  },
  {
    id: 2,
    title: "Modern Resume",
    category: "Modern",
    description:
      "A modern layout that highlights your skills and achievements.",
    image: "src/assets/templates/modern.jpg",
  },
  {
    id: 3,
    title: "Minimal Resume",
    category: "Minimal",
    description: "A simple, ATS-friendly layout for any career stage.",
    image: "src/assets/templates/minimal.webp",
  },
];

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
            resumeTemplates.map((template)=>(
              <div className="template-card" key={template.id}>
                <div className="template-image">
                  <img src={template.image} alt={template.title}/>
                </div>
                <div className="template-info">
                  <span>{template.category}</span>
                  <h3>{template.title}</h3>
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
