import "./ResumeThumbnail.css";
import { useRef, useLayoutEffect } from "react";
import Professional from "../../ResumeEditor/ResumeTemplates/Professional/Professional.jsx";

function renderTemplate(resume) {
  switch (resume.selectedTemplate) {
    case "professional":
      return <Professional resume={resume} />;

    default:
      return <Professional resume={resume} />;
  }
}

function ResumeThumbnail({ resume }) {
  const thumbnailRef = useRef(null);
  const documentRef = useRef(null);

  const isResumeAvailable = Boolean(resume);

  useLayoutEffect(() => {
    const thumbnail = thumbnailRef.current;
    const documentElement = documentRef.current;

    if (!thumbnail || !documentElement) return;

    const updateScale = () => {
      const thumbnailWidth = thumbnail.getBoundingClientRect().width;

      const documentWidth = parseFloat(
        window.getComputedStyle(documentElement).width,
      );

      if (thumbnailWidth <= 0 || documentWidth <= 0) {
        return;
      }

      const scale = thumbnailWidth / documentWidth;

      thumbnail.style.setProperty(
        "--thumbnail-scale",
        String(scale),
      );
    };

    const resizeObserver = new ResizeObserver(updateScale);

    resizeObserver.observe(thumbnail);

    updateScale();

    return () => {
      resizeObserver.disconnect();
    };
  }, [isResumeAvailable]);

  if (!resume) return null;

  return (
    <div
      className="resume-thumbnail"
      ref={thumbnailRef}
      aria-hidden="true"
      inert
    >
      <div
        className="resume-thumbnail-document"
        ref={documentRef}
      >
        {renderTemplate(resume)}
      </div>
    </div>
  );
}

export default ResumeThumbnail;