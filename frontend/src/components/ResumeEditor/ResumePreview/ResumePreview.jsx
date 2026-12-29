import { useRef, useState, useLayoutEffect } from "react";
import "./ResumePreview.css";
import Professional from "../ResumeTemplates/Professional/Professional.jsx";

function renderTemplate(resume) {
  switch (resume.selectedTemplate) {
    case "professional":
      return <Professional resume={resume} />;
    default:
      return <Professional resume={resume} />;
  }
}

function ResumePreview({
  resume,
  onTemplateChange,
  isTemplateChangeDisabled = false,
}) {
  const canvasRef = useRef(null);
  const documentRef = useRef(null);

  const [dimensions, setDimensions] = useState({
    canvasWidth: 0,
    documentWidth: 0,
    documentHeight: 0,
  });

  const isResumeAvailable = Boolean(resume);

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    const documentElement = documentRef.current;

    if (!canvas || !documentElement) return;

    const updateDimensions = () => {
      const documentStyles = window.getComputedStyle(documentElement);

      const nextDimensions = {
        canvasWidth: canvas.clientWidth,
        documentWidth: parseFloat(documentStyles.width),
        documentHeight: parseFloat(documentStyles.height),
      };

      setDimensions((previous) => {
        if (
          previous.canvasWidth === nextDimensions.canvasWidth &&
          previous.documentWidth === nextDimensions.documentWidth &&
          previous.documentHeight === nextDimensions.documentHeight
        ) {
          return previous;
        }

        return nextDimensions;
      });
    };

    const resizeObserver = new ResizeObserver(updateDimensions);

    resizeObserver.observe(canvas);
    resizeObserver.observe(documentElement);

    updateDimensions();

    return () => {
      resizeObserver.disconnect();
    };
  }, [isResumeAvailable]);

  const scale =
    dimensions.canvasWidth > 0 && dimensions.documentWidth > 0
      ? Math.min(
          1,
          dimensions.canvasWidth / dimensions.documentWidth,
        )
      : 1;

  const scaledWidth = dimensions.documentWidth * scale;
  const scaledHeight = dimensions.documentHeight * scale;

  if (!resume) return null;

  return (
    <section className="resume-preview-panel">
      <div className="resume-preview-toolbar">
        <h2>Live Preview</h2>

        <select
          className="resume-template-select"
          value={resume.selectedTemplate || "professional"}
          onChange={(event) =>
            onTemplateChange(event.target.value)
          }
          disabled={isTemplateChangeDisabled}
          aria-label="Select Resume template"
        >
          <option value="professional">Professional</option>

          <option value="modern" disabled>
            Modern (Coming Soon)
          </option>

          <option value="minimal" disabled>
            Minimal (Coming Soon)
          </option>
        </select>
      </div>

      <div className="resume-preview-canvas" ref={canvasRef}>
        <div
          className="resume-preview-scaled-wrapper"
          style={{
            "--scaled-width": `${scaledWidth}px`,
            "--scaled-height": `${scaledHeight}px`,
          }}
        >
          <div
            className="resume-preview-document"
            ref={documentRef}
            style={{
              "--preview-scale": scale,
            }}
          >
            {renderTemplate(resume)}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ResumePreview;