export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ||
  "http://localhost:5000/api";

export const API_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, "");

export const resolveAssetUrl = (path?: string) => {
  if (!path) {
    return "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80";
  }
  if (/^(https?:|data:|blob:)/i.test(path)) return path;
  return path.startsWith("/uploads/") ? `${API_ORIGIN}${path}` : path;
};
