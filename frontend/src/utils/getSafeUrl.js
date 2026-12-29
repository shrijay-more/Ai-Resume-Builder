function getSafeUrl(value) {
  if (typeof value !== "string") {
    return "";
  }

  const trimmedValue = value.trim();

  if (!trimmedValue) {
    return "";
  }

  if (!/^https?:\/\//i.test(trimmedValue)) {
    return "";
  }

  try {
    const url = new URL(trimmedValue);

    if (url.protocol !== "https:" && url.protocol !== "http:") {
      return "";
    }

    if (url.username || url.password) {
      return "";
    }

    return url.href;
  } catch {
    return "";
  }
}

export default getSafeUrl;