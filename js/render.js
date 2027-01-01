// Rendering module: turns the data module's content into DOM.
// It never defines content itself — it only renders what data.js provides.

import { PROJECTS, SKILLS, EDUCATION } from "./data.js";
import { escapeHtml } from "./utils.js";

export function renderProjects(container) {
  if (!container) return;
  container.innerHTML = PROJECTS.map(
    (project) => `
    <article class="card">
      <h3>${escapeHtml(project.title)}</h3>
      <p>${escapeHtml(project.description)}</p>
      <p class="tags">${project.tech.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join(" ")}</p>
      <a href="${escapeHtml(project.link)}" target="_blank" rel="noopener noreferrer">View project</a>
    </article>`
  ).join("");
}

export function renderSkills(container) {
  if (!container) return;
  container.innerHTML = SKILLS.map(
    (skill) => `<li class="chip">${escapeHtml(skill)}</li>`
  ).join("");
}

export function renderEducation(container) {
  if (!container) return;
  container.innerHTML = EDUCATION.map(
    (entry) => `
    <article class="education-item">
      <p class="period">${escapeHtml(entry.period)}</p>
      <h3>${escapeHtml(entry.title)}</h3>
      <p>${escapeHtml(entry.description)}</p>
    </article>`
  ).join("");
}
