import Professional from "./Professional/Professional.jsx";
import Modern from "./Modern/Modern.jsx";
import Minimal from "./Minimal/Minimal.jsx";

const templateComponents = {
  professional: Professional,
  modern: Modern,
  minimal: Minimal,
};

function ResumeTemplate({ resume }) {
  if (!resume) return null;

  const Template = Object.hasOwn(
    templateComponents,
    resume.selectedTemplate,
  )
    ? templateComponents[resume.selectedTemplate]
    : Professional;

  return <Template resume={resume} />;
}

export default ResumeTemplate;