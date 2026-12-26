export const arraySectionFields = {
  education: {
    degree: "string",
    institution: "string",
    fieldOfStudy: "string",
    startDate: "string",
    endDate: "string",
    currentlyStudying: "boolean",
    grade: "string",
    description: "string",
  },

  workExperience: {
    jobTitle: "string",
    companyName: "string",
    employmentType: "string",
    location: "string",
    startDate: "string",
    endDate: "string",
    currentlyWorking: "boolean",
    description: "string",
  },

  projects: {
    projectName: "string",
    description: "string",
    technologies: "stringArray",
    githubUrl: "string",
    liveProjectUrl: "string",
    startDate: "string",
    endDate: "string",
  },
  skills: {
    category: "string",
    items: "stringArray",
  },
  certifications: {
    certificationName: "string",
    issuingOrganization: "string",
    issueDate: "string",
    expirationDate: "string",
    credentialId: "string",
    credentialUrl: "string",
  },

  achievements: {
    title: "string",
    description: "string",
    date: "string",
  },
};

export const allowedFields = [
  "title",
  "selectedTemplate",
  "profile",
  "education",
  "workExperience",
  "projects",
  "skills",
  "certifications",
  "achievements",
];

export const allowedProfileFields = [
  "firstName",
  "lastName",
  "professionalTitle",
  "email",
  "phone",
  "city",
  "country",
  "linkedinUrl",
  "githubUrl",
  "portfolioUrl",
  "professionalSummary",
];

export const resumeLimits = {
  title: 100,
  profile: {
    firstName: 100,
    lastName: 100,
    professionalTitle: 150,
    email: 254,
    phone: 50,
    city: 100,
    country: 100,
    linkedinUrl: 2048,
    githubUrl: 2048,
    portfolioUrl: 2048,
    professionalSummary: 5000,
  },

  sectionEntries: {
    education: 20,
    workExperience: 30,
    projects: 30,
    skills: 20,
    certifications: 30,
    achievements: 30,
  },

  entryFields: {
    defaultString: 200,
    description: 5000,
    date: 50,
    url: 2048,
    stringArrayItems: 50,
    stringArrayItemLength: 100,
  },
};