const API_URL = (
  import.meta.env.VITE_API_URL || "https://mehandihouse-api.onrender.com/api"
).replace(/\/+$/, "");

const TOKEN_KEY = "mehendihouse_access_token";

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function saveToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

// Automatically prevents duplicate /api/api paths.
function buildApiUrl(path) {
  const base = API_URL.endsWith("/api") ? API_URL : `${API_URL}/api`;

  const cleanPath = String(path)
    .replace(/^\/+/, "")
    .replace(/^api\/+/i, "");

  return `${base}/${cleanPath}`;
}

export async function apiRequest(path, options = {}) {
  const token = getToken();

  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let response;

  try {
    response = await fetch(buildApiUrl(path), {
      ...options,
      headers,
    });
  } catch {
    throw new Error("Cannot connect to the server. Please try again.");
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong.");
  }

  return data;
}
