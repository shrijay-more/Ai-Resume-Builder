import isValidUrl from "./isValidUrl.js";

function validateResumeUrls(resume) {
  const profile = resume.profile || {};

  const profileUrls = [
    ["linkedinUrl", "LinkedIn URL"],
    ["githubUrl", "GitHub URL"],
    ["portfolioUrl", "Portfolio URL"],
  ];

  for (const [field, label] of profileUrls) {
    if (!isValidUrl(profile[field] ?? "")) {
      return `Personal Details: ${label} is invalid.`;
    }
  }

  const projects = resume.projects || [];

  for (let index = 0; index < projects.length; index++) {
    const project = projects[index];

    if (!isValidUrl(project.githubUrl ?? "")) {
      return `Project ${index + 1}: GitHub URL is invalid.`;
    }

    if (!isValidUrl(project.liveProjectUrl ?? "")) {
      return `Project ${index + 1}: Live Project URL is invalid.`;
    }
  }

  const certifications = resume.certifications || [];

  for (let index = 0; index < certifications.length; index++) {
    const certification = certifications[index];

    if (!isValidUrl(certification.credentialUrl ?? "")) {
      return `Certification ${index + 1}: Credential URL is invalid.`;
    }
  }

  return "";
}

export default validateResumeUrls;