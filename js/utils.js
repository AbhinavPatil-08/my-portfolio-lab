// Utility module: validation, theming helpers and small shared functions.

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[ch]));
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Validate the contact form fields.
 * Returns an object of error messages keyed by field name
 * (an empty object means the form is valid).
 */
export function validateContactForm({ name, email, message }) {
  const errors = {};
  if (!name || !name.trim()) errors.name = "Please enter your name.";
  if (!email || !email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_PATTERN.test(email.trim())) {
    errors.email = "Please enter a valid email address (e.g. name@example.com).";
  }
  if (!message || !message.trim()) errors.message = "Please write a short message.";
  return errors;
}

const THEME_KEY = "portfolio-theme";

export function getStoredTheme() {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch {
    return null;
  }
}

export function storeTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Storage may be unavailable (e.g. private mode); the toggle still works for the session.
  }
}

export function resolveInitialTheme() {
  const stored = getStoredTheme();
  if (stored === "light" || stored === "dark") return stored;
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

export function setFooterYear(element) {
  if (element) element.textContent = new Date().getFullYear();
}
