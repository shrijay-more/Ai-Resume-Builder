import { arraySections } from "../constants/constants.js";

const getEntryIdentity = (entry) => {
  return entry.clientId || entry._id;
};

const mergeSavedFields = (currentData, submittedData, savedData) => {
  const mergedData = { ...currentData };
  for (const [field, savedValue] of Object.entries(savedData)) {
    if (
      JSON.stringify(currentData[field]) ===
      JSON.stringify(submittedData[field])
    ) {
      mergedData[field] = savedValue;
    }
  }
  return mergedData;
};

const reconcileSection = (currentEntries, submittedEntries, savedEntries) => {
  const submittedEntryMap = new Map();

  submittedEntries.forEach((entry, index) => {
    submittedEntryMap.set(getEntryIdentity(entry), {
      submittedEntry: entry,
      savedEntry: savedEntries[index],
    });
  });

  return currentEntries.map((currentEntry) => {
    const matchedEntry = submittedEntryMap.get(getEntryIdentity(currentEntry));

    if (!matchedEntry?.savedEntry) {
      return currentEntry;
    }

    const { submittedEntry, savedEntry } = matchedEntry;

    return {
      ...mergeSavedFields(currentEntry, submittedEntry, savedEntry),
      _id: savedEntry._id,
    };
  });
};

const reconcileSavedResume = (currentResume, submittedResume, savedResume) => {
  const reconciledResume = {
    ...currentResume,

    title:
      currentResume.title === submittedResume.title
        ? savedResume.title
        : currentResume.title,

    selectedTemplate:
      currentResume.selectedTemplate === submittedResume.selectedTemplate
        ? savedResume.selectedTemplate
        : currentResume.selectedTemplate,

    profile: mergeSavedFields(
      currentResume.profile || {},
      submittedResume.profile || {},
      savedResume.profile || {},
    ),

    updatedAt: savedResume.updatedAt,
    __v: savedResume.__v,
  };

  for (const section of arraySections) {
    reconciledResume[section] = reconcileSection(
      currentResume[section] || [],
      submittedResume[section] || [],
      savedResume[section] || [],
    );
  }

  return reconciledResume;
};

export default reconcileSavedResume;
