export default function getRedirectPath(location) {
  const from = location.state?.from;

  if (
    !from?.pathname ||
    !from.pathname.startsWith("/") ||
    from.pathname.startsWith("//") ||
    from.pathname.includes("\\")
  ) {
    return "/dashboard";
  }

  return {
    pathname: from.pathname,
    search: from.search || "",
    hash: from.hash || "",
  };
}