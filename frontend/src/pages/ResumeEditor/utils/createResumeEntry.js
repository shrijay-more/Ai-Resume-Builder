const entryFactories = {
  education: () => ({
    degree: "",
    institution: "",
    fieldOfStudy: "",
    startDate: "",
    endDate: "",
    currentlyStudying: false,
    grade: "",
    description: "",
  }),

  workExperience: () => ({
    jobTitle: "",
    companyName: "",
    employmentType: "",
    location: "",
    startDate: "",
    endDate: "",
    currentlyWorking: false,
    description: "",
  }),

  projects: () => ({
    projectName: "",
    description: "",
    technologies: [],
    githubUrl: "",
    liveProjectUrl: "",
    startDate: "",
    endDate: "",
  }),

  skills: () => ({
    category: "",
    items: [],
  }),

  certifications: () => ({
    certificationName: "",
    issuingOrganization: "",
    issueDate: "",
    expirationDate: "",
    credentialId: "",
    credentialUrl: "",
  }),

  achievements: () => ({
    title: "",
    description: "",
    date: "",
  }),
};

function createResumeEntry(section) {
  if (!Object.hasOwn(entryFactories, section)) {
    throw new Error(`Unsupported resume section: ${section}`);
  }
  return {
    clientId: crypto.randomUUID(),
    ...entryFactories[section](),
  };
}

export default createResumeEntry;
