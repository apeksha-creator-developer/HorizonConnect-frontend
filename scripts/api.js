// Centralized API helpers to talk to the backend.
// Assumes backend runs at http://localhost:9090
const API_BASE = "http://localhost:9090";

// Helper: POST JSON with credentials included for session
async function postJSON(path, body) {
  const res = await fetch(`${API_BASE}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include", // include session cookie
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    // Standardize error handling
    throw new Error(data.message || "Request failed");
  }
  return data;
}

// Helper: GET JSON with session
async function getJSON(path) {
  const res = await fetch(`${API_BASE}${path}`, {
    method: "GET",
    credentials: "include",
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || "Request failed");
  }
  return data;
}

// API: login
export async function login(usn, password) {
  return postJSON("/auth/login", { usn, password });
}

// API: me (current logged-in student)
export async function getMe() {
  return getJSON("/auth/me");
}

// API: change password
export async function changePassword(oldPassword, newPassword) {
  return postJSON("/auth/change-password", { oldPassword, newPassword });
}