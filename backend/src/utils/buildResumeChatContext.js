const MAX_ENTRIES = 8;
const MAX_FIELD_LENGTH = 150;
const MAX_DESCRIPTION_LENGTH = 600;
const MAX_ARRAY_ITEMS = 20;
const MAX_SECTION_LENGTH = 1800;

const sectionFields = {
  education: [
    "degree",
    "institution",
    "fieldOfStudy",
    "startDate",
    "endDate",
    "currentlyStudying",
    "grade",
    "description",
  ],

  workExperience: [
    "jobTitle",
    "companyName",
    "employmentType",
    "startDate",
    "endDate",
    "currentlyWorking",
    "description",
  ],

  projects: [
    "projectName",
    "description",
    "technologies",
    "startDate",
    "endDate",
  ],

  skills: [
    "category",
    "items",
  ],

  certifications: [
    "certificationName",
    "issuingOrganization",
    "issueDate",
    "expirationDate",
  ],

  achievements: [
    "title",
    "description",
    "date",
  ],
};

const hasText = (value) =>
  typeof value === "string" && value.trim().length > 0;

function buildResumeChatContext(resume) {
  const missingSections = [];
  const limitedSections = new Set();

  const cleanText = (value, section, maxLength = MAX_FIELD_LENGTH) => {
    if (!hasText(value)) return "";

    const text = value.trim();

    if (text.length > maxLength) {
      limitedSections.add(section);
    }

    return text.slice(0, maxLength);
  };

  const cleanEntry = (entry, fields, section) => {
    const cleanedEntry = {};
    const booleanFields = {};

    for (const field of fields) {
      const value = entry?.[field];

      if (typeof value === "string") {
        const maxLength =
          field === "description" || field === "professionalSummary"
            ? MAX_DESCRIPTION_LENGTH
            : MAX_FIELD_LENGTH;

        const cleanedValue = cleanText(value, section, maxLength);

        if (cleanedValue) {
          cleanedEntry[field] = cleanedValue;
        }
      } else if (Array.isArray(value)) {
        const items = value.filter(hasText);

        if (items.length > MAX_ARRAY_ITEMS) {
          limitedSections.add(section);
        }

        const cleanedItems = items
          .slice(0, MAX_ARRAY_ITEMS)
          .map((item) => cleanText(item, section));

        if (cleanedItems.length > 0) {
          cleanedEntry[field] = cleanedItems;
        }
      } else if (typeof value === "boolean") {
        booleanFields[field] = value;
      }
    }

    // Ignore empty entries containing only default boolean values.
    if (Object.keys(cleanedEntry).length === 0) {
      return null;
    }

    return {
      ...cleanedEntry,
      ...booleanFields,
    };
  };

  const cleanSection = (entries, fields, section) => {
    const validEntries = (Array.isArray(entries) ? entries : [])
      .map((entry) => cleanEntry(entry, fields, section))
      .filter(Boolean);

    if (validEntries.length === 0) {
      missingSections.push(section);
      return [];
    }

    if (validEntries.length > MAX_ENTRIES) {
      limitedSections.add(section);
    }

    const result = [];

    for (const entry of validEntries.slice(0, MAX_ENTRIES)) {
      const nextResult = [...result, entry];

      if (JSON.stringify(nextResult).length > MAX_SECTION_LENGTH) {
        limitedSections.add(section);
        continue;
      }

      result.push(entry);
    }

    return result;
  };

  const profile = {};

  if (hasText(resume.profile?.professionalTitle)) {
    profile.professionalTitle = cleanText(
      resume.profile.professionalTitle,
      "professionalTitle",
    );
  } else {
    missingSections.push("professionalTitle");
  }

  if (hasText(resume.profile?.professionalSummary)) {
    profile.professionalSummary = cleanText(
      resume.profile.professionalSummary,
      "professionalSummary",
      MAX_DESCRIPTION_LENGTH,
    );
  } else {
    missingSections.push("professionalSummary");
  }

  const context = {
    profile,
  };

  for (const [section, fields] of Object.entries(sectionFields)) {
    context[section] = cleanSection(
      resume[section],
      fields,
      section,
    );
  }

  return {
    resume: context,
    missingSections,
    limitedSections: [...limitedSections],
  };
}

export default buildResumeChatContext;