import { login, getMe } from "./api.js";

const usnInput = document.getElementById("usn");
const passwordInput = document.getElementById("password");
const togglePasswordBtn = document.getElementById("togglePassword");
const agreeCheckbox = document.getElementById("agree");
const loginBtn = document.getElementById("loginBtn");
const statusEl = document.getElementById("status");
const forgotLink = document.getElementById("forgotPassword");

// Show/Hide password functionality
togglePasswordBtn.addEventListener("click", () => {
  const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
  passwordInput.setAttribute("type", type);
});

// Optional: Forgot Password flow (for demo, just show message)
forgotLink.addEventListener("click", (e) => {
  e.preventDefault();
  statusEl.textContent = "Please contact college admin to reset your password.";
});

// Prefill USN from localStorage or check if already logged in
document.addEventListener("DOMContentLoaded", async () => {
  const lastUsn = localStorage.getItem("last_usn");
  if (lastUsn) usnInput.value = lastUsn;

  // If session exists, /auth/me will succeed
  try {
    const me = await getMe();
    statusEl.textContent = `Already logged in as ${me.name} (${me.usn}).`;
  } catch {
    // No active session; ignore
  }
});

// Login button handler
loginBtn.addEventListener("click", async () => {
  statusEl.textContent = "";

  // Simple validation
  const usn = (usnInput.value || "").trim();
  const password = (passwordInput.value || "").trim();

  if (!usn) {
    statusEl.textContent = "Please enter your USN / Student ID.";
    return;
  }
  if (!password) {
    statusEl.textContent = "Please enter your password (DOB by default).";
    return;
  }
  if (!agreeCheckbox.checked) {
    statusEl.textContent = "Please agree to the Terms & Conditions and Privacy Policy.";
    return;
  }

  // Call backend
  try {
    const result = await login(usn, password);
    localStorage.setItem("last_usn", usn);
    statusEl.textContent = `Welcome, ${result.name}! Logged in successfully.`;
    // Redirect or show dashboard (for demo we just show message)
  } catch (err) {
    statusEl.textContent = err.message || "Login failed. Please check your USN/DOB.";
  }
});