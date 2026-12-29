function getResumeFileName(title) {
  const fallbackName = "Untitled Resume";

  if (typeof title !== "string") {
    return fallbackName;
  }

  const sanitizedTitle = Array.from(title)
    .filter((character) => character.charCodeAt(0) >= 32)
    .join("")
    .replace(/[<>:"/\\|?*]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/[. ]+$/, "");

  return sanitizedTitle || fallbackName;
}

export default getResumeFileName;