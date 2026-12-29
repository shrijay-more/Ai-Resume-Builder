import getSafeUrl from "./getSafeUrl.js";

function isValidUrl(value) {
  if (typeof value !== "string") {
    return false;
  }

  if (!value.trim()) {
    return true;
  }

  return Boolean(getSafeUrl(value));
}

export default isValidUrl;