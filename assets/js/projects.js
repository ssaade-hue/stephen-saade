// Project cards and the reusable detail template are driven by data/projects.json.
const rootPath = document.body.dataset.root || ".";
const projectDataUrl = `${rootPath}/data/projects.json`;

function localAsset(path) {
  return `${rootPath}/${path.replace(/^\.?\//, "")}`;
}

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

function projectCard(project, index, featuredOnly) {
  const image = project.cover;
  const date = project.date ? `<span>${escapeHtml(project.date)}</span>` : "";
  const liveLink = featuredOnly && project.liveUrl
    ? `<a class="text-link project-document-link" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">Open live dashboard <span aria-hidden="true">↗</span></a>`
    : "";
  return `<article class="project-card" data-category="${escapeHtml(project.category)}">
    <a class="project-card-link" href="${rootPath}/project.html?id=${encodeURIComponent(project.id)}" aria-label="View project: ${escapeHtml(project.title)}">
      <div class="project-card-image${image.fit === "contain" ? " project-card-image-contain" : ""}"><img src="${localAsset(image.src)}" alt="${escapeHtml(image.alt)}" style="--cover-position: ${escapeHtml(image.position || "center")}; --cover-fit: ${escapeHtml(image.fit || "cover")}" loading="${index > 1 ? "lazy" : "eager"}"></div>
      <div class="project-card-meta"><span>${escapeHtml(project.category)}</span>${date}</div>
      <h3>${escapeHtml(project.title)}<span class="project-card-arrow" aria-hidden="true">↗</span></h3>
      <p class="project-card-description">${escapeHtml(project.summary)}</p>
    </a>
    ${liveLink}
    ${featuredOnly && project.embed?.type === "pdf" ? `<a class="text-link project-document-link" href="${localAsset(project.embed.src)}" target="_blank" rel="noopener noreferrer">Open ${escapeHtml(project.embed.linkText || "document")} (PDF) <span aria-hidden="true">↗</span></a>` : ""}
  </article>`;
}

function renderCards(projects) {
  const container = document.querySelector("[data-projects]");
  if (!container) return;
  const featuredOnly = container.dataset.projects === "featured";
  const visibleProjects = featuredOnly ? projects.filter((project) => project.featured) : projects;
  container.innerHTML = visibleProjects.map((project, index) => projectCard(project, index, featuredOnly)).join("");
  if (featuredOnly) {
    const cards = container.querySelectorAll(".project-card");
    if (cards.length > 0) cards[0].querySelector(".project-card-image img").loading = "eager";
  }
}

function renderFilters(projects) {
  const filterList = document.querySelector("[data-filter-list]");
  if (!filterList) return;
  const categories = [...new Set(projects.map((project) => project.category))];
  filterList.innerHTML = ["All work", ...categories].map((category, index) => {
    const value = index === 0 ? "all" : category;
    return `<button type="button" class="filter-button${index === 0 ? " is-active" : ""}" data-filter="${escapeHtml(value)}" aria-pressed="${index === 0}">${escapeHtml(category)}</button>`;
  }).join("");

  filterList.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-filter]");
    if (!button) return;
    filterList.querySelectorAll(".filter-button").forEach((filter) => {
      const active = filter === button;
      filter.classList.toggle("is-active", active);
      filter.setAttribute("aria-pressed", String(active));
    });
    const selected = button.dataset.filter;
    let visibleCount = 0;
    document.querySelectorAll(".project-card").forEach((card) => {
      const visible = selected === "all" || card.dataset.category === selected;
      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });
    document.querySelector(".empty-filter")?.remove();
    if (visibleCount === 0) {
      document.querySelector(".project-grid")?.insertAdjacentHTML("beforeend", '<p class="empty-filter">No projects in this category yet.</p>');
    }
  });
}

function renderDetail(projects) {
  const container = document.querySelector("[data-project-detail]");
  if (!container) return;
  const id = new URLSearchParams(window.location.search).get("id");
  const project = projects.find((item) => item.id === id);
  if (!project) {
    container.innerHTML = `<a class="back-link" href="${rootPath}/projects/index.html">← All work</a>
      <header class="detail-heading"><p class="eyebrow">Project not found</p><h1>This project<br>is <em>not here.</em></h1>
      <p class="detail-deck">It may have moved, or the link may be incomplete.</p></header>`;
    document.title = "Project not found — Stephen Saade";
    return;
  }

  const gallery = project.gallery.map((image) =>
    `<figure><img src="${localAsset(image.src)}" alt="${escapeHtml(image.alt)}" loading="lazy"><figcaption>${escapeHtml(image.caption)}</figcaption></figure>`
  ).join("");
  const tools = project.tools.map(escapeHtml).join(" · ");
  const liveLink = project.liveUrl ? `<section class="project-embed" aria-labelledby="live-heading">
      <h2 id="live-heading">Live dashboard</h2>
      <p><a class="text-link" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">Open the interactive map <span aria-hidden="true">↗</span></a></p>
    </section>` : "";
  const embed = project.embed ? `<section class="project-embed" aria-labelledby="embed-heading">
      <h2 id="embed-heading">${escapeHtml(project.embed.title)}</h2>
      <iframe src="${localAsset(project.embed.src)}" title="${escapeHtml(project.embed.title)}" loading="lazy"></iframe>
      ${project.embed.type === "pdf" ? `<p class="pdf-fallback">PDF not displaying? <a href="${localAsset(project.embed.src)}">Open the document directly</a>.</p>` : ""}
    </section>` : "";

  container.innerHTML = `<a class="back-link" href="${rootPath}/projects/index.html">← All work</a>
    <header class="detail-heading"><p class="eyebrow">${escapeHtml(project.category)}${project.date ? ` / ${escapeHtml(project.date)}` : ""}</p>
      <h1>${escapeHtml(project.title)}</h1><p class="detail-deck">${escapeHtml(project.summary)}</p></header>
    <img class="detail-hero" src="${localAsset(project.cover.src)}" alt="${escapeHtml(project.cover.alt)}" style="--cover-position: ${escapeHtml(project.cover.position || "center")}">
    <section class="detail-facts" aria-label="Project details">
      <div class="detail-fact"><p class="eyebrow">Role</p><p>${escapeHtml(project.role)}</p></div>
      ${project.date ? `<div class="detail-fact"><p class="eyebrow">Date</p><p>${escapeHtml(project.date)}</p></div>` : ""}
      <div class="detail-fact"><p class="eyebrow">Tools</p><p>${tools}</p></div>
      <div class="detail-fact"><p class="eyebrow">Type</p><p>${escapeHtml(project.category)}</p></div>
    </section>
    <section class="detail-copy"><h2>The brief</h2><p>${escapeHtml(project.description)}</p></section>
    ${gallery ? `<section class="gallery" aria-label="Project image gallery">${gallery}</section>` : ""}
    ${liveLink}
    ${embed}
    <section class="detail-learning"><h2>What I learned</h2><p>${escapeHtml(project.learning)}</p></section>
    <div class="detail-end"><a class="text-link" href="${rootPath}/projects/index.html">Back to all work <span aria-hidden="true">↗</span></a>
      <a class="text-link" href="${rootPath}/contact.html">Start a conversation <span aria-hidden="true">↗</span></a></div>`;
  document.title = `${project.title} — Stephen Saade`;
}

async function loadProjects() {
  if (!document.querySelector("[data-projects], [data-project-detail]")) return;
  try {
    const response = await fetch(projectDataUrl);
    if (!response.ok) throw new Error(`Could not load projects (${response.status}).`);
    const projects = await response.json();
    renderCards(projects);
    renderFilters(projects);
    renderDetail(projects);
  } catch (error) {
    console.error("Unable to load portfolio project data.", error);
    const target = document.querySelector("[data-projects], [data-project-detail]");
    if (target) target.innerHTML = '<p class="loading-note">Projects could not be loaded. Please try again later.</p>';
  }
}

loadProjects();
