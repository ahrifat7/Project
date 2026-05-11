/* ============================================================
   PROJECT SHOWCASE — Shared JavaScript
   ============================================================
   All editable data lives in this file.
   Change your name, projects, repos, and social links below.
   ============================================================ */

// ──────────────────────────────────────────────────────────────
// ---- EDIT YOUR NAME HERE ----
// ──────────────────────────────────────────────────────────────
const SITE_OWNER = "Md. Abdul Halim";

// ──────────────────────────────────────────────────────────────
// ---- EDIT PROJECT DATA HERE ----
// Add, remove, or modify projects. Each object = one card.
// Set image to null for a placeholder icon.
// ──────────────────────────────────────────────────────────────
const PROJECTS = [
  {
    title: "ByteMart",
    description:
      "A Full-Stack E-Commerce Website using React, Node.js, MongoDB and JWT",
    technologies: ["React", "Node.js", "JWT", "MongoDB"],
    image: "assets/ByteMart.png", // e.g. "assets/project1.jpg"
    demoUrl: "https://bytemartz.vercel.app/",
    sourceUrl: "https://github.com/ahrifat7/ByteMart-E-commerce",
  },
  {
    title: "WeatherPulse",
    description:
      "Real-time weather dashboard using a public API with animated backgrounds and 5-day forecasts.",
    technologies: ["React", "Tailwind CSS", "OpenWeather API"],
    image: "assets/WeatherPulse.png",
    demoUrl: "https://weather-pulses.vercel.app/",
    sourceUrl: "https://github.com/ahrifat7/Weather-Web-App",
  },
  {
    title: "3D Animated Portfolio",
    description:
      "My own 3D Animated Portfolio using React, TypeScript, GSAP, ThreeJS, WebGL, HTML, Css, JavaScript",
    technologies: ["TypeScript", "GSAP", "WebGL", "ThreeJS"],
    image: "assets/Portfolio.png",
    demoUrl: "https://abdul-halim-rifat.vercel.app/",
    sourceUrl: "https://github.com/ahrifat7/portfolio",
  },
];

// ──────────────────────────────────────────────────────────────
// ---- EDIT REPOSITORY DATA HERE ----
// Each object = one card on the Source Code page.
// languageColor: any CSS colour for the dot indicator.
// ──────────────────────────────────────────────────────────────
const REPOSITORIES = [
  {
    name: "ByteMart",
    description: "A Full-Stack E-Commerce Website using React, Node.js, MongoDB and JWT.",
    url: "https://github.com/ahrifat7/ByteMart-E-commerce",
    language: "JavaScript 99%",
    languageColor: "#f1e05a",
  },
  {
    name: "WeatherPulse",
    description: "Real-time weather dashboard using a public API with animated backgrounds and 5-day forecasts.",
    url: "https://github.com/ahrifat7/Weather-Web-App",
    language: "CSS 41.4%",
    languageColor: "#a120bbff",
  },
  {
    name: "3D Animated Portfolio",
    description: "My own 3D Animated Portfolio using React, TypeScript, GSAP, ThreeJS, WebGL, HTML, Css, JavaScript",
    url: "https://github.com/ahrifat7/portfolio",
    language: "TypeScript 61.3%",
    languageColor: "#0300c2ff",
  },
];

// ──────────────────────────────────────────────────────────────
// ---- EDIT CONTACT / SOCIAL LINKS HERE ----
// ──────────────────────────────────────────────────────────────
const CONTACT = {
  // ---- EDIT PHOTO PATH HERE ----
  photo: "assets/profile.png",
  bio: "I'm a passionate developer who loves building clean, efficient, and user-friendly applications. I enjoy exploring new technologies and turning ideas into working software.",
  portfolioUrl: "https://abdul-halim-rifat.vercel.app/",
  linkedinUrl: "https://www.linkedin.com/in/abdul-halim-bd/",
  facebookUrl: "https://www.facebook.com/rifatnotfound7",
  instagramUrl: "https://www.instagram.com/md.abdul.halim7/",
  twitterUrl: "https://x.com/abdulhalimrifat",
  email: "ahrifat141@gmail.com",
};

/* ============================================================
   SVG ICON HELPERS
   ============================================================ */
const ICONS = {
  code: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  externalLink: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  github: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>`,
  folder: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`,
  image: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`,
  globe: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  linkedin: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`,
  facebook: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`,
  instagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
  twitter: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4l11.733 16h4.267l-11.733 -16h-4.267z"/><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"/></svg>`,
  mail: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
};

/* ============================================================
   DOM BUILDERS
   ============================================================ */

/** Render project cards into #projects-grid */
function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  grid.innerHTML = PROJECTS.map((p, i) => {
    const imageHtml = p.image
      ? `<img class="project-card__image" src="${p.image}" alt="Screenshot of ${p.title}" loading="lazy">`
      : `<div class="project-card__image-placeholder" aria-hidden="true">${ICONS.image}</div>`;

    const tags = p.technologies
      .map((t) => `<span class="tag">${t}</span>`)
      .join("");

    const demoBtn = p.demoUrl
      ? `<a href="${p.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" aria-label="View demo of ${p.title}">
            ${ICONS.externalLink} Live Demo
          </a>`
      : "";

    const sourceBtn = p.sourceUrl
      ? `<a href="${p.sourceUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline" aria-label="View source code of ${p.title}">
            ${ICONS.github} Source
          </a>`
      : "";

    return `
      <article class="project-card fade-up" style="transition-delay:${i * 70}ms" aria-label="Project: ${p.title}">
        ${imageHtml}
        <div class="project-card__body">
          <h2 class="project-card__title">${p.title}</h2>
          <p class="project-card__desc">${p.description}</p>
          <div class="project-card__tags">${tags}</div>
          <div class="project-card__actions">
            ${demoBtn}${sourceBtn}
          </div>
        </div>
      </article>`;
  }).join("");
}

/** Render repository cards into #repos-grid */
function renderRepos() {
  const grid = document.getElementById("repos-grid");
  if (!grid) return;

  grid.innerHTML = REPOSITORIES.map((r, i) => `
    <article class="repo-card fade-up" style="transition-delay:${i * 60}ms" aria-label="Repository: ${r.name}">
      <div class="repo-card__header">
        ${ICONS.folder}
        <span class="repo-card__name">${r.name}</span>
      </div>
      <p class="repo-card__desc">${r.description}</p>
      <div class="repo-card__footer">
        <span class="repo-card__lang">
          <span class="lang-dot" style="background:${r.languageColor}"></span>
          ${r.language}
        </span>
        <a href="${r.url}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" aria-label="View ${r.name} on GitHub">
          ${ICONS.github} GitHub
        </a>
      </div>
    </article>
  `).join("");
}

/** Render contact profile + links into #contact-profile and #contact-links */
function renderContact() {
  const profileEl = document.getElementById("contact-profile");
  const linksEl = document.getElementById("contact-links");
  if (!profileEl || !linksEl) return;

  profileEl.innerHTML = `
    <img class="contact-profile__photo" src="${CONTACT.photo}" alt="Photo of ${SITE_OWNER}" onerror="this.style.background='var(--bg-secondary)'; this.alt='Profile photo placeholder';">
    <h2 class="contact-profile__name">${SITE_OWNER}</h2>
    <p class="contact-profile__bio">${CONTACT.bio}</p>
  `;

  const links = [
    { icon: ICONS.globe, label: "Portfolio", value: CONTACT.portfolioUrl, url: CONTACT.portfolioUrl },
    { icon: ICONS.linkedin, label: "LinkedIn", value: "LinkedIn Profile", url: CONTACT.linkedinUrl },
    { icon: ICONS.facebook, label: "Facebook", value: "Facebook Profile", url: CONTACT.facebookUrl },
    { icon: ICONS.instagram, label: "Instagram", value: "Instagram Profile", url: CONTACT.instagramUrl },
    { icon: ICONS.twitter, label: "X (Twitter)", value: "@abdulhalimrifat", url: CONTACT.twitterUrl },
    { icon: ICONS.mail, label: "Email", value: CONTACT.email, url: `mailto:${CONTACT.email}` },
  ];

  linksEl.innerHTML = links
    .map(
      (l, i) => `
      <a href="${l.url}" ${l.label !== "Email" ? 'target="_blank" rel="noopener noreferrer"' : ""} class="contact-link fade-up" style="transition-delay:${i * 70}ms" aria-label="${l.label}">
        ${l.icon}
        <div>
          <div class="contact-link__label">${l.label}</div>
          <div class="contact-link__value">${l.value}</div>
        </div>
      </a>`
    )
    .join("");
}

/* ============================================================
   HAMBURGER MENU
   ============================================================ */
function initHamburger() {
  const btn = document.getElementById("hamburger");
  const nav = document.getElementById("nav-links");
  if (!btn || !nav) return;

  btn.addEventListener("click", () => {
    const open = btn.classList.toggle("open");
    nav.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open);
    document.body.style.overflow = open ? "hidden" : "";
  });

  // Close menu when a link is clicked
  nav.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      btn.classList.remove("open");
      nav.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    })
  );
}

/* ============================================================
   SCROLL FADE-IN OBSERVER
   ============================================================ */
function initFadeObserver() {
  const items = document.querySelectorAll(".fade-up");
  if (!items.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          observer.unobserve(e.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  items.forEach((el) => observer.observe(el));
}

/* ============================================================
   FOOTER YEAR
   ============================================================ */
function setFooterYear() {
  const el = document.getElementById("footer-year");
  if (el) el.textContent = new Date().getFullYear();
}

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
  renderRepos();
  renderContact();
  initHamburger();
  setFooterYear();

  // Observe after dynamic content is rendered
  requestAnimationFrame(() => initFadeObserver());
});
