// Main entry module. This file is loaded with <script type="module">,
// so it can import the data, rendering and utility modules.
import { renderProjects, renderSkills, renderEducation } from "./render.js";
import {
  validateContactForm,
  resolveInitialTheme,
  storeTheme,
  setFooterYear,
} from "./utils.js";

// ---------- Render dynamic content ----------
renderProjects(document.getElementById("project-list"));
renderSkills(document.getElementById("skill-list"));
renderEducation(document.getElementById("education-list"));
setFooterYear(document.getElementById("year"));

// ---------- Theme toggle (persisted) ----------
const themeToggle = document.getElementById("theme-toggle");

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const isLight = theme === "light";
  themeToggle.setAttribute("aria-pressed", String(isLight));
  themeToggle.textContent = isLight ? "Switch to dark theme" : "Switch to light theme";
}

applyTheme(resolveInitialTheme());

themeToggle.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  applyTheme(next);
  storeTheme(next);
});

// ---------- Mobile navigation ----------
const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");

navToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});
navLinks.addEventListener("click", () => {
  navLinks.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
});

// Highlight the nav link for the section currently in view.
const sections = document.querySelectorAll("main section[id]");
const navAnchors = document.querySelectorAll("#nav-links a");
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navAnchors.forEach((a) =>
          a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`)
        );
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);
sections.forEach((section) => sectionObserver.observe(section));

// ---------- Contact form validation ----------
const form = document.getElementById("contact-form");
const successDialog = document.getElementById("form-success");
const successFallback = document.getElementById("form-status");
const fieldIds = ["name", "email", "message"];

function showFieldError(field, message) {
  const errorEl = document.getElementById(`${field}-error`);
  const input = document.getElementById(field);
  if (errorEl) errorEl.textContent = message || "";
  if (input) input.setAttribute("aria-invalid", String(Boolean(message)));
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const values = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    message: document.getElementById("message").value,
  };
  const errors = validateContactForm(values);
  fieldIds.forEach((field) => showFieldError(field, errors[field] || ""));

  const firstInvalid = fieldIds.find((field) => errors[field]);
  if (firstInvalid) {
    document.getElementById(firstInvalid).focus();
    if (successFallback) successFallback.textContent = "";
    return;
  }

  form.reset();
  if (typeof successDialog.showModal === "function") {
    successDialog.showModal();
  } else if (successFallback) {
    successFallback.textContent = "Thank you — your message passed validation and would be sent. (Demo form: no backend.)";
  }
});

document.getElementById("success-close")?.addEventListener("click", () => successDialog.close());
