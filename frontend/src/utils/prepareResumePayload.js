import { profileFields, sectionFields } from "../constants/constants.js";
const prepareProfile = (profile = {}) => {
  const preparedProfile = {};
  for (const field of profileFields) {
    preparedProfile[field] = profile?.[field] ?? "";
  }
  return preparedProfile;
};

const prepareSection = (entries = [], fields) => {
  return entries.map((entry) => {
    const preparedEntry = {};
    if (entry._id) {
      preparedEntry._id = entry._id;
    }

    for (const field of fields) {
      if (entry[field] !== undefined && entry[field] !== null) {
        preparedEntry[field] = entry[field];
      }
    }
    return preparedEntry;
  });
};

const prepareResumePayload = (resume) => {
  const payload = {
    title: resume.title,
    selectedTemplate: resume.selectedTemplate,
    profile: prepareProfile(resume.profile),
  };
  for (const [section, fields] of Object.entries(sectionFields)) {
    payload[section] = prepareSection(resume[section] || [], fields);
  }
  return payload;
};

export default prepareResumePayload;
