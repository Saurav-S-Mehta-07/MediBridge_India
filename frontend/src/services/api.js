import axios from "axios";

export const api = axios.create({
  baseURL: (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(
    /\/api\/v1\/?$/,
    "",
  ),
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.response.use(
  (response) => response,
  (error) =>
    Promise.reject(
      error.response?.data?.error || {
        code: "NETWORK_ERROR",
        message: "Unable to reach the server.",
      },
    ),
);

export async function getCsrfToken() {
  const response = await api.get("/api/v1/auth/csrf");
  return response.data.data.csrfToken;
}

export function withCsrf(token) {
  return { headers: token ? { "X-CSRF-Token": token } : {} };
}
