import "./ResumeThumbnail.css";
import { useRef, useLayoutEffect } from "react";
import ResumeTemplate from "../../ResumeEditor/ResumeTemplates/ResumeTemplate.jsx";

function ResumeThumbnail({ resume }) {
  const thumbnailRef = useRef(null);
  const documentRef = useRef(null);

  const isResumeAvailable = Boolean(resume);

  useLayoutEffect(() => {
    const thumbnail = thumbnailRef.current;
    const documentElement = documentRef.current;

    if (!thumbnail || !documentElement) return;

    const updateScale = () => {
      const thumbnailWidth =
        thumbnail.getBoundingClientRect().width;

      const documentWidth = parseFloat(
        window.getComputedStyle(documentElement).width,
      );

      if (thumbnailWidth <= 0 || documentWidth <= 0) {
        return;
      }

      thumbnail.style.setProperty(
        "--thumbnail-scale",
        String(thumbnailWidth / documentWidth),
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
        <ResumeTemplate resume={resume} />
      </div>
    </div>
  );
}

export default ResumeThumbnail;