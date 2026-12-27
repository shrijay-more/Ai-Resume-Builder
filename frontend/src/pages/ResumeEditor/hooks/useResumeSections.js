import createResumeEntry from "../utils/createResumeEntry.js";

function useResumeSections(setResume) {
  const addSectionEntry = (section) => {
    const newEntry = createResumeEntry(section);

    setResume((previousResume) => ({
      ...previousResume,
      [section]: [...(previousResume[section] || []), newEntry],
    }));
  };

  const updateSectionEntry = (section, index, field, value) => {
    const shouldClearEndDate =
      (section === "education" &&
        field === "currentlyStudying" &&
        value === true) ||
      (section === "workExperience" &&
        field === "currentlyWorking" &&
        value === true);
    setResume((previousResume) => ({
      ...previousResume,
      [section]: (previousResume[section] || []).map((entry, entryIndex) =>
        entryIndex === index
          ? {
              ...entry,
              [field]: value,
              ...(shouldClearEndDate ? { endDate: "" } : {}),
            }
          : entry,
      ),
    }));
  };

  const removeSectionEntry = (section, index) => {
    setResume((previousResume) => ({
      ...previousResume,
      [section]: (previousResume[section] || []).filter(
        (_, entryIndex) => entryIndex !== index,
      ),
    }));
  };

  return {
    addSectionEntry,
    updateSectionEntry,
    removeSectionEntry,
  };
}

export default useResumeSections;
