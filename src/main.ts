import { team, type TeamMember } from "./data/team";
import "./styles/global.css";

const GALLERY_SELECTOR = "#team-gallery";

function renderTeamCard(member: TeamMember): HTMLElement {
  const isLink = Boolean(member.href);
  const card = document.createElement(isLink ? "a" : "article");
  card.className = "team-card" + (isLink ? " team-card-link" : "");
  if (isLink && card instanceof HTMLAnchorElement) {
    card.href = member.href!;
  }
  card.innerHTML = `
    <div class="team-avatar" aria-hidden="true">${member.initials}</div>
    <h3 class="team-name">${member.name}</h3>
    <p class="team-role">${member.role}</p>
    <span class="team-skill" title="Top-Skill">${member.topSkill}</span>
    ${isLink ? `<span class="team-card-cta" aria-hidden="true">Profil ansehen →</span>` : ""}
  `;
  return card;
}

function renderTeam(members: TeamMember[], target: Element | null): void {
  if (!target) return;
  const fragment = document.createDocumentFragment();
  members.forEach((m) => fragment.appendChild(renderTeamCard(m)));
  target.replaceChildren(fragment);
}

function init(): void {
  const gallery = document.querySelector(GALLERY_SELECTOR);
  renderTeam(team, gallery);

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
