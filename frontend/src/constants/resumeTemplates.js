import professionalPreview from "../assets/templates/professional.png";
import modernPreview from "../assets/templates/modern.jpg";
import minimalPreview from "../assets/templates/minimal.webp";

export const templates = [
  {
    id: "professional",
    name: "Professional Resume",
    description: "Clean, structured and professional.",
    preview: professionalPreview,
    category:"Professional",
    available: true,
  },
  {
    id: "modern",
    name: "Modern Resume",
    description: "A contemporary resume design.",
    preview: modernPreview,
    category:"Modern",
    available: true,
  },
  {
    id: "minimal",
    name: "Minimal Resume",
    description: "A simple and elegant layout.",
    preview: minimalPreview,
    category:"Minimal",
    available: true,
  },
];