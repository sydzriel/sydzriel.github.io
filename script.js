(() => {
  const IMAGE_EXTENSIONS = /\.(avif|gif|jpe?g|png|svg|webp)$/i;
  const ASSETS_DIR = "assets/";
  const FALLBACK_GITHUB_REPO = "syedzariel/syedzariel.github.io";

  const gridEl = document.getElementById("archive-grid");
  const countEl = document.getElementById("archive-count");
  const yearEl = document.getElementById("current-year");

  const lightboxEl = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-image");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxIndex = document.getElementById("lightbox-index");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  const closeBtn = document.getElementById("lightbox-close");

  let projects = [];
  let activeIndex = 0;
  let lastFocusedEl = null;

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function formatIndex(num) {
    return String(num).padStart(2, "0");
  }

  function formatTitle(filename) {
    const base = filename.replace(/\.[^.]+$/, "");
    const cleaned = base.replace(/^\d+[-_\s]*/, "").replace(/[-_]+/g, " ").trim();
    if (!cleaned) return base;
    return cleaned.replace(/\b\w/g, (char) => char.toUpperCase());
  }

  function getExtension(filename) {
    const match = filename.match(/\.([^.]+)$/);
    return match ? match[1].toUpperCase() : "IMG";
  }

  function normalizeAssetEntry(entry) {
    const name = entry.split("/").pop();
    const src = entry.startsWith("http") || entry.startsWith(ASSETS_DIR)
      ? entry
      : `${ASSETS_DIR}${name}`;
    return {
      name,
      src,
      title: formatTitle(name),
      ext: getExtension(name),
    };
  }

  async function tryManifest() {
    try {
      const res = await fetch(`${ASSETS_DIR}manifest.json`, { cache: "no-store" });
      if (!res.ok) return null;
      const data = await res.json();
      if (!Array.isArray(data)) return null;
      return data
        .filter((item) => typeof item === "string" && IMAGE_EXTENSIONS.test(item))
        .map(normalizeAssetEntry);
    } catch {
      return null;
    }
  }

  async function tryDirectoryListing() {
    try {
      const res = await fetch(ASSETS_DIR, { cache: "no-store" });
      if (!res.ok) return null;
      const contentType = res.headers.get("content-type") || "";
      if (!contentType.includes("text/html")) return null;

      const html = await res.text();
      const doc = new DOMParser().parseFromString(html, "text/html");
      const links = Array.from(doc.querySelectorAll("a[href]"));
      const seen = new Set();
      const items = [];

      for (const link of links) {
        const href = link.getAttribute("href") || "";
        const cleanHref = href.split("?")[0].split("#")[0];
        const fileName = decodeURIComponent(cleanHref.replace(/\/$/, "").split("/").pop() || "");
        if (fileName && IMAGE_EXTENSIONS.test(fileName) && !seen.has(fileName)) {
          seen.add(fileName);
          items.push(normalizeAssetEntry(fileName));
        }
      }
      return items.length > 0 ? items : null;
    } catch {
      return null;
    }
  }

  function resolveGitHubRepo() {
    const host = window.location.hostname;
    if (host.endsWith(".github.io")) {
      const owner = host.replace(/\.github\.io$/, "");
      const pathParts = window.location.pathname.split("/").filter(Boolean);
      const repo = pathParts.length > 0 ? pathParts[0] : `${owner}.github.io`;
      return `${owner}/${repo}`;
    }
    return FALLBACK_GITHUB_REPO;
  }

  async function tryGitHubApi() {
    try {
      const repo = resolveGitHubRepo();
      const res = await fetch(`https://api.github.com/repos/${repo}/contents/assets`, {
        headers: { Accept: "application/vnd.github+json" },
      });
      if (!res.ok) return null;
      const files = await res.json();
      if (!Array.isArray(files)) return null;

      return files
        .filter((file) => file.type === "file" && IMAGE_EXTENSIONS.test(file.name))
        .map((file) => ({
          name: file.name,
          src: `${ASSETS_DIR}${encodeURIComponent(file.name)}`,
          title: formatTitle(file.name),
          ext: getExtension(file.name),
        }));
    } catch {
      return null;
    }
  }

  async function discoverAssets() {
    const fromManifest = await tryManifest();
    if (fromManifest && fromManifest.length > 0) return fromManifest;

    const fromListing = await tryDirectoryListing();
    if (fromListing && fromListing.length > 0) return fromListing;

    const fromGitHub = await tryGitHubApi();
    if (fromGitHub && fromGitHub.length > 0) return fromGitHub;

    return [];
  }

  function renderGrid(items) {
    gridEl.innerHTML = "";
    const countLabel = `${formatIndex(items.length)} ${items.length === 1 ? "Work" : "Works"}`;
    countEl.textContent = countLabel;

    if (items.length === 0) {
      const empty = document.createElement("div");
      empty.className = "archive-empty";
      empty.innerHTML = `
        <p>No project images found in <code>assets/</code> yet.</p>
        <p>Add <code>.png</code>, <code>.jpg</code>, <code>.webp</code>, or <code>.svg</code> files to <code>assets/</code> to populate the archive.</p>
      `;
      gridEl.appendChild(empty);
      return;
    }

    const fragment = document.createDocumentFragment();

    items.forEach((project, idx) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "project-card";
      card.setAttribute("role", "listitem");
      card.setAttribute("aria-label", `Preview ${project.title}`);
      card.addEventListener("click", () => openLightbox(idx));

      const thumb = document.createElement("div");
      thumb.className = "project-thumb";

      const img = document.createElement("img");
      img.src = project.src;
      img.alt = project.title;
      img.loading = idx < 6 ? "eager" : "lazy";
      img.decoding = "async";
      thumb.appendChild(img);

      const meta = document.createElement("div");
      meta.className = "project-meta";

      const titleWrap = document.createElement("div");
      titleWrap.className = "project-title-wrap";

      const indexSpan = document.createElement("span");
      indexSpan.className = "project-index";
      indexSpan.textContent = formatIndex(idx + 1);

      const titleEl = document.createElement("h2");
      titleEl.className = "project-title";
      titleEl.textContent = project.title;

      titleWrap.append(indexSpan, titleEl);

      const extSpan = document.createElement("span");
      extSpan.className = "project-ext";
      extSpan.textContent = project.ext;

      meta.append(titleWrap, extSpan);
      card.append(thumb, meta);
      fragment.appendChild(card);
    });

    gridEl.appendChild(fragment);
  }

  function updateLightboxView() {
    const project = projects[activeIndex];
    if (!project) return;

    lightboxImg.src = project.src;
    lightboxImg.alt = project.title;
    lightboxTitle.textContent = project.title;
    lightboxIndex.textContent = `${formatIndex(activeIndex + 1)} / ${formatIndex(projects.length)}`;
    lightboxCaption.textContent = `${project.name} · ${project.ext}`;

    const multiple = projects.length > 1;
    prevBtn.disabled = !multiple;
    nextBtn.disabled = !multiple;
  }

  function openLightbox(index) {
    if (projects.length === 0) return;
    lastFocusedEl = document.activeElement;
    activeIndex = index;
    updateLightboxView();
    lightboxEl.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeLightbox() {
    lightboxEl.hidden = true;
    document.body.style.overflow = "";
    lightboxImg.src = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function showRelative(delta) {
    if (projects.length <= 1) return;
    activeIndex = (activeIndex + delta + projects.length) % projects.length;
    updateLightboxView();
  }

  prevBtn.addEventListener("click", () => showRelative(-1));
  nextBtn.addEventListener("click", () => showRelative(1));
  closeBtn.addEventListener("click", closeLightbox);

  lightboxEl.addEventListener("click", (event) => {
    if (event.target instanceof HTMLElement && event.target.dataset.close === "true") {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (lightboxEl.hidden) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") showRelative(-1);
    if (event.key === "ArrowRight") showRelative(1);
  });

  async function init() {
    projects = await discoverAssets();
    renderGrid(projects);
  }

  init();
})();
