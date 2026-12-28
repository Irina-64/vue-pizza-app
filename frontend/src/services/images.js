export function imageUrl(path) {
  if (!path) return "";
  if (path.startsWith("/public/")) return "/api" + path;
  if (path.startsWith("https://")) return path;
  return "/api/public/img/" + path.replace(/^\//, "");
}
