import Professional from "./Professional/Professional.jsx";
import Modern from "./Modern/Modern.jsx";

const templateComponents = {
  professional: Professional,
  modern: Modern,
};

function ResumeTemplate({ resume }) {
  if (!resume) return null;

  const Template = Object.hasOwn(templateComponents, resume.selectedTemplate)
    ? templateComponents[resume.selectedTemplate]
    : Professional;

  return <Template resume={resume} />;
}

export default ResumeTemplate;
