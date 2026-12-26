function getSafeUrl(value) {
    const trimmedValue = value?.trim();

    if (!trimmedValue) return "";

    try {
      const url = new URL(trimmedValue);

      return ["http:", "https:"].includes(url.protocol) ? url.href : "";
    } catch {
      return "";
    }
}

export default getSafeUrl