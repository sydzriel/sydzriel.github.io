(() => {
  const IMAGE_EXTENSIONS = /\.(avif|gif|jpe?g|png|svg|webp)$/i;
  const GITHUB_REPO = "sydzriel/sydzriel.github.io";

  // Scattered percentage positions across the center-to-sides desktop area
  // with breathing room above the Dock and around edges.
  const SCATTER_SPOTS = [
    { left: 26, top: 21 },
    { left: 37, top: 24 },
    { left: 56, top: 18 },
    { left: 68, top: 27 },
    { left: 19, top: 38 },
    { left: 31, top: 41 },
    { left: 45, top: 35 },
    { left: 58, top: 43 },
    { left: 79, top: 34 },
    { left: 88, top: 42 },
    { left: 23, top: 57 },
    { left: 38, top: 58 },
    { left: 50, top: 55 },
    { left: 64, top: 62 },
    { left: 77, top: 53 },
    { left: 44, top: 73 },
    { left: 58, top: 75 },
    { left: 26, top: 74 },
    { left: 73, top: 72 },
  ];

  const KNOWN_PROJECTS = [
    {
      id: "e-cult-fc",
      title: "E-Cult FC",
      year: "2024",
      category: "Sports Design / Social Media / Branding",
      description:
        "Visual identity, matchday graphics, starting XI layouts and squad poster series designed for E-Cult FC.",
      folder: "assets/e-cult-fc/",
      cover: "01-ec.png",
      files: [
        "01-ec.png",
        "02-ec.png",
        "03-ec.png",
        "04-ec.png",
        "05-ec.png",
        "06-ec.png",
        "07-ec.png",
        "08-ec.png",
        "09-ec.png",
        "010-ec.png",
        "011-ec.png",
        "012-ec.png",
        "013-ec.png",
        "014-ec.png",
      ],
    },
    {
      id: "popi-storm",
      title: "Popi Storm",
      year: "2024",
      category: "Branding / Social Media / Entrepreneurship Project",
      description:
        "Logo design and social media visuals (Instagram posts & teasers) for Popi Storm, a ready-to-eat Popia Nestum entrepreneurship project.",
      folder: "assets/popi-storm/",
      cover: "",
      files: [
        "01-popistorm.png",
        "02-popistorm.png",
        "03-popistorm.png",
        "04-popistorm.jpg",
        "05-popistorm.jpg",
        "06-popistorm.png",
        "07-popistorm.png",
      ],
    },
    {
      id: "lh-barbershop",
      title: "LH Barbershop",
      year: "2024",
      category: "Branding / Social Media / Visual Identity",
      description:
        "Visual identity and promotional design series for LH Barbershop.",
      folder: "assets/lh-barbershop/",
      cover: "01-lh.png",
      files: [
        "01-lh.png",
        "02-lh.png",
        "03-lh.png",
        "04-lh.png",
        "05-lh.png",
        "06-lh.png",
        "07-lh.png",
      ],
    },
    {
      id: "redang-2026",
      title: "Redang 2026",
      year: "2026",
      category: "Video / Motion / Travel Film",
      description: "Redang 2026 visual reel and video showcase.",
      folder: "",
      cover: "",
      files: [],
      videos: ["https://youtu.be/s3ZU87Pv7mk?si=57UFe3O9GbXmY9s7"],
    },
    {
      id: "reset-short-film",
      title: "RESET | SHORT FILM",
      year: "2025",
      category: "Short Film / Video Production / Directing",
      description: "RESET — Short Film.",
      folder: "",
      cover: "",
      files: [],
      videos: ["https://www.youtube.com/watch?v=L_k1BxUeSBs"],
    },
    {
      id: "save-the-world",
      title: "Save the World",
      year: "2025",
      category: "Poster Design / Graphic Design",
      description:
        "Environmental awareness poster campaign focusing on small daily actions to combat climate change, designed with a bold cutout collage style and crumpled paper texture.",
      folder: "assets/save-the-world/",
      cover: "52216124140_SyedZarielZiqry_Poster.jpg",
      files: ["52216124140_SyedZarielZiqry_Poster.jpg"],
    },
    {
      id: "photography",
      title: "Photography",
      year: "2026",
      category: "Photography / Visual Storytelling",
      description: "Selected photography archive and visual studies.",
      folder: "assets/photography/",
      cover: "01-photo.jpg",
      files: [
        "01-photo.jpg",
        "02-photo.jpg",
        "03-photo.jpg",
        "04-photo.jpg",
      ],
    },
    {
      id: "street-photography",
      title: "Street Photography",
      year: "2026",
      category: "Street Photography / Documentary",
      description: "Candid street photography and urban visual studies.",
      folder: "assets/street-photography/",
      cover: "01-street.JPG",
      files: [
        "01-street.JPG",
        "02-street.jpg",
        "03-street.JPG",
        "04-street.jpg",
        "05-street.JPG",
      ],
    },
    {
      id: "learning-tool-ui",
      title: "Web-Based Learning Tool UI",
      year: "2026",
      category: "UI/UX Design / Interactive Media",
      description: "Web-based learning tool interface design and user flow screens.",
      folder: "assets/learning-tool-ui/",
      cover: "LATEST TRACE-1.png",
      files: [
        "LATEST TRACE-1.png",
        "LATEST TRACE-2.png",
        "LATEST TRACE-3.png",
        "LATEST TRACE-4.png",
        "LATEST TRACE-5.png",
        "LATEST TRACE-6.png",
        "LATEST TRACE-7.png",
        "LATEST TRACE-8.png",
        "LATEST TRACE-9.png",
        "LATEST TRACE-10.png",
        "LATEST TRACE-11.png",
        "LATEST TRACE-12.png",
        "LATEST TRACE-13.png",
        "LATEST TRACE-14.png",
        "LATEST TRACE-15.png",
        "LATEST TRACE-16.png",
        "LATEST TRACE-17.png",
        "LATEST TRACE-18.png",
        "LATEST TRACE-19.png",
        "LATEST TRACE-20.png",
        "LATEST TRACE-21.png",
        "LATEST TRACE-22.png",
      ],
    },
    {
      id: "short-video",
      title: "OVERCAST",
      year: "2023",
      category: "Video / Motion / Short Video",
      description: "Quiet moments under an overcast sky.",
      folder: "",
      cover: "",
      files: [],
      localVideos: [{ src: "assets/videos/video-baru.mp4" }],
    },
    {
      id: "quiz-game-ui",
      title: "Quiz Game UI",
      year: "2025",
      category: "UI/UX Design / Game Interface",
      description: "Interactive quiz game interface screens, HUD states and visual design.",
      folder: "assets/quiz-game-ui/",
      cover: "01-quiz.png",
      files: [
        "01-quiz.png",
        "02-quiz.png",
        "03-quiz.png",
        "04-quiz.png",
        "05-quiz.png",
        "06-quiz.png",
        "07-quiz.png",
      ],
    },
    {
      id: "everun",
      title: "Everun",
      year: "2026",
      category: "Branding / Visual Identity / Design",
      description: "Visual identity, branding and promotional design series for Everun.",
      folder: "assets/everun/",
      cover: "01-everun.png",
      files: [
        "01-everun.png",
        "02-everun.jpg",
        "03-everun.png",
        "04-everun.png",
        "05-everun.png",
        "06-everun.png",
      ],
    },
    {
      id: "butter-pop",
      title: "Butter Pop",
      year: "2024",
      category: "Branding / Packaging / Social Media",
      description: "Visual branding and product showcase for Butter Pop.",
      folder: "assets/butter-pop/",
      cover: "01-butterpop.jpg",
      files: [
        "01-butterpop.jpg",
        "02-butterpop.jpg",
      ],
    },
    {
      id: "3w-clinic",
      title: "3W Clinic",
      year: "2024",
      category: "Graphic Design / Product Visuals",
      description:
        "Visual design and promotional creative project for 3W Clinic, highlighting skincare product appeal with clean layout, balanced typography and engaging brand presentation.",
      folder: "assets/3w-clinic/",
      cover: "01-3wclinic.png",
      files: [
        "01-3wclinic.png",
        "02-3wclinic.png",
      ],
    },
    {
      id: "banner-design",
      title: "Banner Design",
      year: "2024",
      category: "Graphic Design / Banner Design",
      description:
        "A curated collection of digital and promotional banner designs focused on strong visual hierarchy, eye-catching typography and clear call-to-action composition.",
      folder: "assets/banner-design/",
      cover: "00-banner.jpg",
      files: [
        "00-banner.jpg",
        "01-banner.jpg",
        "02-banner.jpg",
        "03-banner.jpg",
        "04-banner.jpg",
        "05-banner.jpg",
        "06-banner.jpg",
        "07-banner.jpg",
        "08-banner.jpg",
        "09-banner.jpg",
        "010-banner.jpg",
        "011-banner.jpg",
        "012-banner.jpg",
        "013-banner.jpg",
        "014-banner.jpg",
        "015-banner.jpg",
        "016-banner.jpg",
        "017-banner.jpg",
        "018-banner.jpg",
      ],
    },
    {
      id: "matdam-cafe",
      title: "Matdam Cafe",
      year: "2024",
      category: "Brand Identity / Graphic Design",
      description:
        "Visual branding and creative design project for Matdam Cafe, crafting a warm, inviting cafe aesthetic with cohesive typography and appetizing visual presentation.",
      folder: "assets/matdam-cafe/",
      cover: "01-matdam.jpg",
      files: [
        "01-matdam.jpg",
        "02-matdam.jpg",
      ],
    },
    {
      id: "sticker-design",
      title: "Sticker Design",
      year: "2026",
      category: "Graphic Design / Illustration",
      description:
        "A playful collection of custom sticker designs exploring expressive illustration, bold silhouettes and fun visual storytelling.",
      folder: "assets/sticker-design/",
      cover: "01-sticker.jpg",
      files: [
        "01-sticker.jpg",
        "02-sticker.jpg",
        "03-sticker.jpg",
        "04-sticker.jpg",
      ],
    },
    {
      id: "video-showcase",
      title: "SHORT TRIP SUNGAI SUNGAI TUA",
      year: "2026",
      category: "Video / Motion / Editing",
      description: "Short Trip Taman Eko Rimba Sungai Tua",
      folder: "",
      cover: "",
      files: [],
      videos: ["https://www.youtube.com/watch?v=-SxzpzK2t94&t=33s"],
    },
    {
      id: "morning-frames",
      title: "MORNING FRAMES",
      year: "2026",
      category: "Video / Cinematography / Nature",
      description: "Four quiet mornings captured in 9:16.",
      folder: "",
      cover: "",
      files: [],
      localVideos: [
        { src: "assets/videos/sunrise-1.MP4", title: "Sunrise 1" },
        { src: "assets/videos/sunrise-2.mp4", title: "Sunrise 2" },
        { src: "assets/videos/sunrise-3.mp4", title: "Sunrise 3" },
        { src: "assets/videos/sunrise-4.MP4", title: "Sunrise 4" },
      ],
    },
  ];

  const desktopIconsEl = document.getElementById("desktop-icons");
  const windowsLayerEl = document.getElementById("windows-layer");

  let projects = [];
  let topZ = 200;
  const openWindows = new Map();
  let previewState = { project: null, index: 0 };

  /* -------------------- Asset Discovery -------------------- */
  function formatFolderTitle(slug) {
    return slug.replace(/[-_]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  }

  function sortProjectFiles(filenames, preferredCover) {
    const unique = Array.from(new Set(filenames.filter((f) => IMAGE_EXTENSIONS.test(f))));
    return unique.sort((a, b) => {
      if (a === preferredCover) return -1;
      if (b === preferredCover) return 1;
      if (/^cover\./i.test(a)) return -1;
      if (/^cover\./i.test(b)) return 1;
      return a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });
    });
  }

  async function tryDirectorySubfolders() {
    try {
      const res = await fetch("assets/", { cache: "no-store" });
      if (!res.ok) return null;
      const type = res.headers.get("content-type") || "";
      if (!type.includes("text/html")) return null;
      const html = await res.text();
      const doc = new DOMParser().parseFromString(html, "text/html");
      const folders = Array.from(doc.querySelectorAll("a[href]"))
        .map((a) => (a.getAttribute("href") || "").split("?")[0])
        .filter((href) => href.endsWith("/") && href !== "../" && !href.startsWith("/"))
        .map((href) => decodeURIComponent(href.replace(/\/$/, "")));
      return folders.length > 0 ? folders : null;
    } catch {
      return null;
    }
  }

  async function tryGitHubSubfolders() {
    try {
      const res = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/contents/assets`, {
        headers: { Accept: "application/vnd.github+json" },
      });
      if (!res.ok) return null;
      const data = await res.json();
      if (!Array.isArray(data)) return null;
      return data.filter((item) => item.type === "dir").map((item) => item.name);
    } catch {
      return null;
    }
  }

  async function tryFolderImagesListing(folder) {
    try {
      const res = await fetch(folder, { cache: "no-store" });
      if (!res.ok) return null;
      const type = res.headers.get("content-type") || "";
      if (!type.includes("text/html")) return null;
      const html = await res.text();
      const doc = new DOMParser().parseFromString(html, "text/html");
      const files = Array.from(doc.querySelectorAll("a[href]"))
        .map((a) => decodeURIComponent(((a.getAttribute("href") || "").split("?")[0].split("/").pop()) || ""))
        .filter((name) => IMAGE_EXTENSIONS.test(name));
      return files.length > 0 ? files : null;
    } catch {
      return null;
    }
  }

  async function tryGitHubFolderImages(folder) {
    try {
      const clean = folder.replace(/\/$/, "");
      const res = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/contents/${clean}`, {
        headers: { Accept: "application/vnd.github+json" },
      });
      if (!res.ok) return null;
      const data = await res.json();
      if (!Array.isArray(data)) return null;
      const files = data
        .filter((item) => item.type === "file" && IMAGE_EXTENSIONS.test(item.name))
        .map((item) => item.name);
      return files.length > 0 ? files : null;
    } catch {
      return null;
    }
  }

  async function discoverAllProjects() {
    const knownMap = new Map(KNOWN_PROJECTS.map((p) => [p.id, p]));
    const discoveredDirs = (await tryDirectorySubfolders()) || (await tryGitHubSubfolders()) || [];

    for (const dir of discoveredDirs) {
      if (dir === "trash" || dir === "dock-icons" || dir === "videos" || dir === "philosophy-poster") continue;
      if (!knownMap.has(dir)) {
        knownMap.set(dir, {
          id: dir,
          title: formatFolderTitle(dir),
          year: "2024",
          category: "Design Archive",
          description: `Project archive inside assets/${dir}/`,
          folder: `assets/${dir}/`,
          cover: "",
          files: [],
        });
      }
    }

    const resolved = await Promise.all(
      Array.from(knownMap.values()).map(async (proj) => {
        const listed = proj.folder ? await tryFolderImagesListing(proj.folder) : null;
        const ghFiles = proj.folder && !listed ? await tryGitHubFolderImages(proj.folder) : null;
        const raw = listed || ghFiles || proj.files || [];
        const sorted = sortProjectFiles(raw, proj.cover);
        return {
          ...proj,
          images: sorted.map((name) => ({
            name,
            src: `${proj.folder}${encodeURIComponent(name)}`,
          })),
        };
      })
    );

    return resolved.filter(
      (p) =>
        p.images.length > 0 ||
        (Array.isArray(p.videos) && p.videos.length > 0) ||
        (Array.isArray(p.localVideos) && p.localVideos.length > 0)
    );
  }

  /* -------------------- Scattered Desktop Thumbnails -------------------- */
  function clearIconSelection() {
    desktopIconsEl.querySelectorAll(".desktop-icon.is-selected").forEach((el) => {
      el.classList.remove("is-selected");
    });
  }

  function makeIconDraggable(iconEl, onActivate) {
    let startX = 0;
    let startY = 0;
    let origLeftPx = 0;
    let origTopPx = 0;
    let moved = false;

    iconEl.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      clearIconSelection();
      iconEl.classList.add("is-selected");

      if (window.innerWidth <= 768) return;

      const rect = iconEl.getBoundingClientRect();
      startX = e.clientX;
      startY = e.clientY;
      origLeftPx = rect.left + rect.width / 2;
      origTopPx = rect.top + rect.height / 2;
      moved = false;
      iconEl.setPointerCapture(e.pointerId);

      const onMove = (moveEvent) => {
        const dx = moveEvent.clientX - startX;
        const dy = moveEvent.clientY - startY;
        if (Math.hypot(dx, dy) > 5) moved = true;
        if (!moved) return;

        const minX = rect.width / 2 + 12;
        const maxX = window.innerWidth - rect.width / 2 - 12;
        const minY = rect.height / 2 + 12;
        const maxY = window.innerHeight - rect.height / 2 - 92;

        const nextX = Math.max(minX, Math.min(maxX, origLeftPx + dx));
        const nextY = Math.max(minY, Math.min(maxY, origTopPx + dy));

        iconEl.style.left = `${(nextX / window.innerWidth) * 100}%`;
        iconEl.style.top = `${(nextY / window.innerHeight) * 100}%`;
      };

      const onUp = (upEvent) => {
        iconEl.removeEventListener("pointermove", onMove);
        iconEl.removeEventListener("pointerup", onUp);
        if (iconEl.hasPointerCapture(upEvent.pointerId)) {
          iconEl.releasePointerCapture(upEvent.pointerId);
        }
        if (!moved) {
          clearIconSelection();
          iconEl.blur();
          onActivate();
        }
      };

      iconEl.addEventListener("pointermove", onMove);
      iconEl.addEventListener("pointerup", onUp);
    });

    iconEl.addEventListener("click", () => {
      if (window.innerWidth <= 768) {
        clearIconSelection();
        iconEl.blur();
        onActivate();
      }
    });

    iconEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        clearIconSelection();
        iconEl.blur();
        onActivate();
      }
    });
  }

  function renderDesktopThumbnails() {
    desktopIconsEl.innerHTML = "";

    projects.forEach((project, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "desktop-icon";
      btn.setAttribute("role", "listitem");
      btn.setAttribute("aria-label", `Open ${project.title}`);

      const spot = SCATTER_SPOTS[idx % SCATTER_SPOTS.length];
      btn.style.left = `${spot.left}%`;
      btn.style.top = `${spot.top}%`;

      const thumbSrc = getProjectThumbnail(project);
      const firstLocalVideo = Array.isArray(project.localVideos) ? project.localVideos[0] : null;
      const thumbMediaHtml = thumbSrc
        ? `<img src="${thumbSrc}" alt="${project.desktopLabel || project.title}" />`
        : firstLocalVideo
          ? `<video src="${firstLocalVideo.src}#t=0.5" muted playsinline preload="metadata" aria-hidden="true"></video>`
          : "";

      btn.innerHTML = `
        <div class="desktop-icon-thumb">
          ${thumbMediaHtml}
        </div>
        <span class="desktop-icon-label">${project.desktopLabel || project.title}</span>
      `;

      const thumbImg = btn.querySelector(".desktop-icon-thumb img");
      if (thumbImg) {
        const applyOrientation = () => {
          if (thumbImg.naturalWidth > thumbImg.naturalHeight * 1.15) {
            thumbImg.classList.add("is-landscape");
          }
        };
        if (thumbImg.complete) {
          applyOrientation();
        } else {
          thumbImg.addEventListener("load", applyOrientation, { once: true });
        }
      }

      makeIconDraggable(btn, () => openProjectWindow(project, btn));
      desktopIconsEl.appendChild(btn);
    });
  }

  /* -------------------- Window Manager -------------------- */
  function updateDockIndicators() {
    document.getElementById("dot-photos")?.classList.toggle("is-visible", openWindows.has("gallery"));
    document.getElementById("dot-about")?.classList.toggle("is-visible", openWindows.has("about"));
    document.getElementById("dot-trash")?.classList.toggle("is-visible", openWindows.has("trash"));
  }

  function focusWindow(winEl) {
    topZ += 1;
    winEl.style.zIndex = String(topZ);
    winEl.classList.remove("is-minimized");
  }

  function closeWindow(id) {
    const win = openWindows.get(id);
    if (!win || win.classList.contains("is-closing")) return;
    win.querySelectorAll("video").forEach((v) => v.pause());
    openWindows.delete(id);
    if (id === "preview") previewState = { project: null, index: 0 };
    updateDockIndicators();

    win.classList.add("is-closing");
    setTimeout(() => {
      win.remove();
    }, 200);
  }

  function getTopmostWindowId() {
    let bestId = null;
    let bestZ = -1;
    for (const [id, win] of openWindows.entries()) {
      if (win.classList.contains("is-minimized") || win.classList.contains("is-closing")) continue;
      const z = parseInt(win.style.zIndex || "0", 10);
      if (z >= bestZ) {
        bestZ = z;
        bestId = id;
      }
    }
    return bestId;
  }

  function createWindow({ id, title, className = "", contentEl, sourceEl = null }) {
    if (openWindows.has(id)) {
      const existing = openWindows.get(id);
      focusWindow(existing);
      return existing;
    }

    const win = document.createElement("section");
    win.className = `mac-window ${className}`.trim();
    win.setAttribute("role", "dialog");
    win.setAttribute("aria-label", title);

    const offset = (openWindows.size % 6) * 26;
    const defaultLeft = Math.max(20, Math.round((window.innerWidth - 640) / 2) + offset);
    const defaultTop = 28 + offset;
    win.style.left = `${defaultLeft}px`;
    win.style.top = `${defaultTop}px`;

    if (sourceEl && sourceEl.closest(".dock")) {
      win.style.transformOrigin = "bottom center";
    } else {
      win.style.transformOrigin = "center center";
    }

    const titlebar = document.createElement("div");
    titlebar.className = "window-titlebar";
    titlebar.innerHTML = `
      <div class="traffic-lights">
        <button type="button" class="tl-btn tl-close" aria-label="Close ${title}"></button>
        <button type="button" class="tl-btn tl-min" aria-label="Minimize ${title}"></button>
        <button type="button" class="tl-btn tl-max" aria-label="Maximize ${title}"></button>
      </div>
      <h2 class="window-title">${title}</h2>
    `;

    const body = document.createElement("div");
    body.className = "window-body";
    body.appendChild(contentEl);

    win.append(titlebar, body);
    windowsLayerEl.appendChild(win);
    openWindows.set(id, win);
    focusWindow(win);
    updateDockIndicators();

    win.addEventListener("pointerdown", () => focusWindow(win));

    titlebar.querySelector(".tl-close").addEventListener("click", (e) => {
      e.stopPropagation();
      closeWindow(id);
    });

    titlebar.querySelector(".tl-min").addEventListener("click", (e) => {
      e.stopPropagation();
      win.classList.add("is-minimized");
    });

    titlebar.querySelector(".tl-max").addEventListener("click", (e) => {
      e.stopPropagation();
      win.classList.toggle("is-maximized");
      focusWindow(win);
    });

    titlebar.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".traffic-lights") || win.classList.contains("is-maximized")) return;
      if (window.innerWidth <= 768) return;

      const startX = e.clientX;
      const startY = e.clientY;
      const origLeft = parseFloat(win.style.left) || 0;
      const origTop = parseFloat(win.style.top) || 0;
      titlebar.setPointerCapture(e.pointerId);

      const onMove = (moveEvent) => {
        const dx = moveEvent.clientX - startX;
        const dy = moveEvent.clientY - startY;
        const maxX = window.innerWidth - 120;
        const maxY = window.innerHeight - 100;
        win.style.transformOrigin = "center center";
        win.style.left = `${Math.max(-win.offsetWidth + 120, Math.min(maxX, origLeft + dx))}px`;
        win.style.top = `${Math.max(8, Math.min(maxY, origTop + dy))}px`;
      };

      const onUp = (upEvent) => {
        titlebar.removeEventListener("pointermove", onMove);
        titlebar.removeEventListener("pointerup", onUp);
        if (titlebar.hasPointerCapture(upEvent.pointerId)) {
          titlebar.releasePointerCapture(upEvent.pointerId);
        }
      };

      titlebar.addEventListener("pointermove", onMove);
      titlebar.addEventListener("pointerup", onUp);
    });

    return win;
  }

  /* -------------------- Window Contents -------------------- */
  function getProjectThumbnail(project) {
    if (project.images && project.images.length > 0) {
      return project.images[0].src;
    }
    const firstVideo = Array.isArray(project.videos) ? extractYouTubeId(project.videos[0]) : null;
    return firstVideo ? `https://img.youtube.com/vi/${firstVideo}/hqdefault.jpg` : "";
  }

  function extractYouTubeId(url) {
    if (!url || typeof url !== "string") return null;
    const trimmed = url.trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
    const match = trimmed.match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
    );
    return match ? match[1] : null;
  }

  function openProjectWindow(project, sourceEl = null) {
    const id = `project-${project.id}`;
    if (openWindows.has(id)) {
      focusWindow(openWindows.get(id));
      return;
    }

    const videos = Array.isArray(project.videos) ? project.videos : [];
    const localVideos = Array.isArray(project.localVideos) ? project.localVideos : [];
    const totalCount = project.images.length + videos.length + localVideos.length;

    const thumbSrc = getProjectThumbnail(project);
    const heroMediaHtml = thumbSrc
      ? `<img src="${thumbSrc}" alt="${project.title}" />`
      : localVideos[0]
        ? `<video src="${localVideos[0].src}#t=0.5" muted playsinline preload="metadata" aria-hidden="true"></video>`
        : "";

    const wrap = document.createElement("div");
    wrap.className = "info-window-content";
    wrap.innerHTML = `
      <div class="info-hero">
        <div class="info-hero-icon">
          ${heroMediaHtml}
        </div>
        <div>
          <h3 class="info-hero-title">${project.title}</h3>
          <p class="info-hero-sub">${project.year} · ${totalCount} ${totalCount === 1 ? "file" : "files"}</p>
        </div>
      </div>

      <p class="info-description">${project.description}</p>

      <div class="info-details">
        <p class="info-section-label">Details:</p>
        <div>Type: ${project.category}</div>
        <div>Year: ${project.year}</div>
      </div>

      <p class="info-preview-label">Preview:</p>
      <div class="info-gallery-stack"></div>
    `;

    const stack = wrap.querySelector(".info-gallery-stack");

    project.images.forEach((imgItem, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "info-gallery-item";
      btn.setAttribute("aria-label", `Enlarge ${imgItem.name}`);
      btn.innerHTML = `<img src="${imgItem.src}" alt="${project.title} — ${imgItem.name}" loading="lazy" />`;
      btn.addEventListener("click", () => openPreviewWindow(project, idx));
      stack.appendChild(btn);
    });

    videos.forEach((videoUrl, idx) => {
      const videoId = extractYouTubeId(videoUrl);
      if (!videoId) return;
      const videoWrap = document.createElement("div");
      videoWrap.className = "info-video-item";
      if (/\/shorts\//i.test(videoUrl) || project.videoOrientation === "vertical") {
        videoWrap.classList.add("is-vertical");
      }

      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube.com/embed/${videoId}`;
      iframe.title = `${project.title} — Video ${idx + 1}`;
      iframe.loading = "lazy";
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      iframe.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;

      const fallbackLink = document.createElement("a");
      fallbackLink.className = "info-video-fallback";
      fallbackLink.href = `https://www.youtube.com/watch?v=${videoId}`;
      fallbackLink.target = "_blank";
      fallbackLink.rel = "noopener noreferrer";
      fallbackLink.textContent = "Watch on YouTube ↗";

      videoWrap.append(iframe, fallbackLink);
      stack.appendChild(videoWrap);

      // Auto-detect orientation via YouTube oEmbed metadata
      fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`)
        .then((res) => (res.ok ? res.json() : null))
        .then((meta) => {
          if (meta && meta.height > meta.width) {
            videoWrap.classList.add("is-vertical");
          }
        })
        .catch(() => { });
    });

    if (localVideos.length === 1) {
      const singleWrap = document.createElement("div");
      singleWrap.className = "info-single-video";

      const videoEl = document.createElement("video");
      videoEl.controls = true;
      videoEl.playsInline = true;
      videoEl.preload = "metadata";
      videoEl.src = localVideos[0].src;
      videoEl.addEventListener("loadedmetadata", () => {
        if (videoEl.videoHeight > videoEl.videoWidth) {
          singleWrap.classList.add("is-vertical");
        }
      });

      singleWrap.appendChild(videoEl);
      stack.appendChild(singleWrap);
    } else if (localVideos.length > 1) {
      const localGrid = document.createElement("div");
      localGrid.className = "info-local-video-grid";

      localVideos.forEach((vid) => {
        const card = document.createElement("div");
        card.className = "info-local-video-card";

        const videoEl = document.createElement("video");
        videoEl.controls = true;
        videoEl.playsInline = true;
        videoEl.preload = "metadata";
        videoEl.src = vid.src;

        card.appendChild(videoEl);
        localGrid.appendChild(card);
      });

      stack.appendChild(localGrid);
    }

    createWindow({
      id,
      title: `Information about: ${project.windowTitle || project.title}`,
      contentEl: wrap,
      sourceEl,
    });
  }

  function openPreviewWindow(project, index) {
    previewState = { project, index };
    const existing = openWindows.get("preview");
    if (existing) {
      updatePreviewWindow(existing);
      focusWindow(existing);
      return;
    }

    const stage = document.createElement("div");
    stage.className = "preview-stage";
    stage.innerHTML = `
      <div class="preview-img-wrap">
        <img id="preview-img" src="" alt="" />
      </div>
      <div class="preview-bar">
        <span id="preview-name"></span>
        <div class="preview-nav">
          <button type="button" class="preview-btn" id="preview-prev">Prev</button>
          <button type="button" class="preview-btn" id="preview-next">Next</button>
        </div>
      </div>
    `;

    const win = createWindow({
      id: "preview",
      title: `Preview — ${project.title}`,
      className: "is-preview",
      contentEl: stage,
    });

    stage.querySelector("#preview-prev").addEventListener("click", () => stepPreview(-1));
    stage.querySelector("#preview-next").addEventListener("click", () => stepPreview(1));
    updatePreviewWindow(win);
  }

  function updatePreviewWindow(winEl) {
    const { project, index } = previewState;
    if (!project || !winEl) return;
    const item = project.images[index];
    if (!item) return;

    winEl.querySelector(".window-title").textContent = `Preview — ${project.title}`;
    const imgEl = winEl.querySelector("#preview-img");
    imgEl.src = item.src;
    imgEl.alt = `${project.title} preview ${index + 1}`;
    winEl.querySelector("#preview-name").textContent = `${index + 1} / ${project.images.length}`;

    const multiple = project.images.length > 1;
    winEl.querySelector("#preview-prev").disabled = !multiple;
    winEl.querySelector("#preview-next").disabled = !multiple;
  }

  function stepPreview(delta) {
    const win = openWindows.get("preview");
    if (!win || !previewState.project) return;
    const total = previewState.project.images.length;
    previewState.index = (previewState.index + delta + total) % total;
    updatePreviewWindow(win);
  }

  function openAboutWindow() {
    const capabilities = [
      "Brand Identity & Visual Communication",
      "UI/UX Design",
      "Web Design & Interactive Prototypes",
      "Packaging Design",
      "Posters & Infographics",
      "Banner & Promotional Design",
      "Sticker Design & Illustration",
      "Photography & Street Photography",
      "Video Editing & Short Films",
      "Social Media Visuals",
      "Typography & Layout",
      "Digital Visual Effects (VFX)",
      "Mobile App Development",
    ];

    const cvSections = [
      {
        heading: "Experience",
        items: [
          "All Creative Enterprise – Graphic Design Intern (Feb 2024 – Jun 2024)",
          "Freelance Graphic Designer – posters, banners, logos & promotional materials (2022 – Present)",
          "Shell Malaysia – Part-Time Retail Assistant (2021)",
        ],
      },
      {
        heading: "Education",
        items: [
          "UniKL MIIT – Bachelor in Interactive Multimedia Design (2024 – Present)",
          "Politeknik Muadzam Shah – Diploma in Print Media Technology (2021 – 2024)",
          "SMK Sura – Sijil Pelajaran Malaysia (SPM) (2020)",
        ],
      },
      {
        heading: "Achievements",
        items: [
          "ICBE Publication – 3rd Place & Bronze Medal (2024)",
          "Print Media Project II – Anugerah Projek Harapan (2023)",
        ],
      },
      {
        heading: "Software Skills",
        items: [
          "Adobe Illustrator",
          "Adobe Photoshop",
          "Adobe InDesign",
          "Adobe Premiere Pro",
          "Microsoft Word",
          "Microsoft PowerPoint",
        ],
      },
      {
        heading: "Languages & Location",
        items: [
          "Malay (Native)",
          "English (Good Working Proficiency)",
          "Based in Setapak, Kuala Lumpur",
        ],
      },
    ];

    const checkIconSvg = `<svg viewBox="0 0 12 12" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="2.5 6.5 5 9 9.5 3.5" /></svg>`;

    const split = document.createElement("div");
    split.className = "about-split";
    split.innerHTML = `
      <aside class="about-sidebar" role="tablist" aria-label="About sections">
        <button type="button" class="about-tab-btn is-active" role="tab" aria-selected="true" data-tab="about-me">
          <span>About me</span>
          <span class="about-tab-count">${capabilities.length}</span>
        </button>
        <button type="button" class="about-tab-btn" role="tab" aria-selected="false" data-tab="cv">
          <span>CV</span>
          <span class="about-tab-count">17</span>
        </button>
        <button type="button" class="about-tab-btn" role="tab" aria-selected="false" data-tab="interests">
          <span>Interests</span>
          <span class="about-tab-count">∞</span>
        </button>
      </aside>

      <div class="about-main">
        <img src="assets/logo.png" alt="Logo" class="about-logo" />
        <section class="about-pane" data-pane="about-me">
          <p class="about-intro">
            Interactive Multimedia Design student, Graphic Designer, UI/UX Designer, Photographer and sometimes a Video Editor too. Honestly, I just love turning ideas into visuals that feel clean, thoughtful and fun to interact with. To put it simply, I design, shoot, code and piece everything together so a project actually comes to life.
          </p>
          <p class="about-subheading">I can do...</p>
          <ul class="about-checklist">
            ${capabilities
        .map(
          (item) => `
              <li class="about-check-item">
                <span class="about-check-badge">${checkIconSvg}</span>
                <span>${item}</span>
              </li>`
        )
        .join("")}
          </ul>
        </section>

        <section class="about-pane" data-pane="cv" hidden>
          ${cvSections
        .map(
          (section) => `
            <div class="cv-section">
              <h3 class="cv-section-title">${section.heading}</h3>
              <ul class="about-checklist">
                ${section.items
              .map(
                (item) => `
                  <li class="about-check-item">
                    <span class="about-check-badge">${checkIconSvg}</span>
                    <span>${item}</span>
                  </li>`
              )
              .join("")}
              </ul>
            </div>`
        )
        .join("")}
        </section>

        <section class="about-pane" data-pane="interests" hidden>
          <p class="about-placeholder-title">Interests</p>
          <p class="about-placeholder-text">
            Minimalist interfaces, sports &amp; culture branding, street photography, short-form filmmaking, tactile print textures and interactive web experiments.
          </p>
        </section>
      </div>
    `;

    const tabButtons = split.querySelectorAll(".about-tab-btn");
    const panes = split.querySelectorAll(".about-pane");
    tabButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.tab;
        tabButtons.forEach((b) => {
          const active = b.dataset.tab === target;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        panes.forEach((pane) => {
          pane.hidden = pane.dataset.pane !== target;
        });
      });
    });

    const dockAboutBtn = document.querySelector('[data-dock="about"]');
    createWindow({
      id: "about",
      title: "Information about: Syed Zariel Ziqry, syedzariel@gmail.com",
      className: "is-about",
      contentEl: split,
      sourceEl: dockAboutBtn,
    });
  }

  async function openTrashWindow() {
    if (openWindows.has("trash")) {
      focusWindow(openWindows.get("trash"));
      return;
    }

    const folder = "assets/trash/";
    const TRASH_FILES = [
      "01-tr.png",
      "02-tr.png",
      "03-tr.png",
      "04-tr.png",
    ];
    const listed = await tryFolderImagesListing(folder);
    const ghFiles = listed ? null : await tryGitHubFolderImages(folder);
    const sorted = sortProjectFiles(listed || ghFiles || TRASH_FILES, "");
    const trashProject = {
      id: "trash",
      title: "Trash",
      images: sorted.map((name) => ({
        name,
        src: `${folder}${encodeURIComponent(name)}`,
      })),
    };

    const wrap = document.createElement("div");
    wrap.className = "info-window-content";
    wrap.innerHTML = `
      <div class="info-hero">
        <div class="info-hero-icon" style="display:flex;align-items:center;justify-content:center;color:#52525b;">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            <path d="M10 11v6" />
            <path d="M14 11v6" />
            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
          </svg>
        </div>
        <div>
          <h3 class="info-hero-title">Trash</h3>
          <p class="info-hero-sub">Archive · ${trashProject.images.length} ${trashProject.images.length === 1 ? "file" : "files"}</p>
        </div>
      </div>

      <p class="info-description">
        A collection of random experiments, scrapped concepts and things I made just for fun.
      </p>

      <div class="info-details">
        <p class="info-section-label">Details:</p>
        <div>Type: Experiments / Scrapped Concepts / Just for Fun</div>
      </div>

      <p class="info-preview-label">Preview:</p>
      <div class="info-gallery-stack"></div>
    `;

    const stack = wrap.querySelector(".info-gallery-stack");
    if (trashProject.images.length === 0) {
      const empty = document.createElement("div");
      empty.className = "info-empty-trash";
      empty.textContent = "Trash is currently empty. Drop images into assets/trash/ to fill it.";
      stack.appendChild(empty);
    } else {
      trashProject.images.forEach((imgItem, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "info-gallery-item";
        btn.setAttribute("aria-label", `Enlarge Trash item ${idx + 1}`);
        btn.innerHTML = `<img src="${imgItem.src}" alt="Trash — ${idx + 1}" loading="lazy" />`;
        btn.addEventListener("click", () => openPreviewWindow(trashProject, idx));
        stack.appendChild(btn);
      });
    }

    const dockTrashBtn = document.querySelector('[data-dock="trash"]');
    createWindow({
      id: "trash",
      title: "Information about: Trash",
      contentEl: wrap,
      sourceEl: dockTrashBtn,
    });
  }

  function openGalleryWindow() {
    if (openWindows.has("gallery")) {
      focusWindow(openWindows.get("gallery"));
      return;
    }

    const allImages = [];
    projects.forEach((proj) => {
      if (!Array.isArray(proj.images)) return;
      proj.images.forEach((imgItem) => {
        allImages.push({
          name: imgItem.name,
          src: imgItem.src,
          projectTitle: proj.title,
        });
      });
    });

    const galleryProject = {
      id: "gallery",
      title: "Gallery",
      images: allImages,
    };

    const wrap = document.createElement("div");
    wrap.className = "gallery-window-content";
    wrap.innerHTML = `
      <div class="gallery-header">
        <h3 class="gallery-title">All Work</h3>
        <span class="gallery-count">${allImages.length} ${allImages.length === 1 ? "image" : "images"}</span>
      </div>
      <div class="gallery-masonry"></div>
    `;

    const masonry = wrap.querySelector(".gallery-masonry");
    allImages.forEach((imgItem, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gallery-card";
      btn.setAttribute("aria-label", `Enlarge ${imgItem.projectTitle} image ${idx + 1}`);
      btn.innerHTML = `<img src="${imgItem.src}" alt="${imgItem.projectTitle}" loading="lazy" />`;
      btn.addEventListener("click", () => openPreviewWindow(galleryProject, idx));
      masonry.appendChild(btn);
    });

    const dockPhotosBtn = document.querySelector('[data-dock="photos"]');
    createWindow({
      id: "gallery",
      title: "Gallery",
      className: "is-gallery",
      contentEl: wrap,
      sourceEl: dockPhotosBtn,
    });
  }

  /* -------------------- Dock & Desktop Interactions -------------------- */
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".desktop-icon")) {
      clearIconSelection();
    }
  });

  document.querySelector('[data-dock="about"]')?.addEventListener("click", () => {
    if (openWindows.has("about")) {
      closeWindow("about");
    } else {
      openAboutWindow();
    }
  });

  document.querySelector('[data-dock="trash"]')?.addEventListener("click", () => {
    if (openWindows.has("trash")) {
      closeWindow("trash");
    } else {
      openTrashWindow();
    }
  });

  document.querySelector('[data-dock="photos"]')?.addEventListener("click", () => {
    if (openWindows.has("gallery")) {
      closeWindow("gallery");
    } else {
      openGalleryWindow();
    }
  });

  const TOOL_ALERTS = {
    ae: {
      title: "Adobe Premiere Pro",
      iconSrc: "assets/dock-icons/pr.png.png",
      className: "dock-app-img",
      message:
        "Your Premiere Pro just crashed at 99% export. And no, Auto-Save didn't catch that last 3 hours of editing.",
      button: "Cry in 4K",
    },
    ps: {
      title: "Adobe Photoshop",
      iconSrc: "assets/dock-icons/ps.png.png",
      className: "dock-app-img",
      message:
        "Your project file has mysteriously vanished. Probably forgot to hit Ctrl+S again.",
      button: "Accept my fate",
    },
    ai: {
      title: "Adobe Illustrator",
      iconSrc: "assets/dock-icons/ai.png.png",
      className: "dock-app-img",
      message:
        "Graphic designer just lost his mind. Seems he didn't have a real-time copy.",
      button: "Give up and cry",
    },
    warning: {
      iconHtml: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" fill="#FFCC00" stroke="#D99B00" stroke-width="1.2" stroke-linejoin="round" />
        <line x1="12" y1="9" x2="12" y2="14" stroke="#1C1C1E" stroke-width="2.1" stroke-linecap="round" />
        <circle cx="12" cy="17.2" r="1.15" fill="#1C1C1E" />
      </svg>`,
      className: "dock-warning",
      message:
        "FYP Error 404: Idea not found. Madam said 'overall okay', so why am I still panicking at 3 AM?",
      button: "Buat je la",
    },
  };

  const alertOverlay = document.getElementById("mac-alert-overlay");
  const alertIcon = document.getElementById("mac-alert-icon");
  const alertMessage = document.getElementById("mac-alert-message");
  const alertBtn = document.getElementById("mac-alert-btn");
  let alertCloseTimer = null;
  let activeAlertKey = null;

  function openToolAlert(toolKey) {
    const data = TOOL_ALERTS[toolKey];
    if (!data || !alertOverlay) return;

    clearTimeout(alertCloseTimer);
    activeAlertKey = toolKey;
    alertOverlay.classList.remove("is-closing");
    alertIcon.className = `dock-app mac-alert-icon ${data.className}`;
    if (data.iconSrc) {
      alertIcon.innerHTML = `<img src="${data.iconSrc}" alt="${data.title || ""}" />`;
    } else if (data.iconHtml) {
      alertIcon.innerHTML = data.iconHtml;
    } else {
      alertIcon.textContent = data.label;
    }
    alertMessage.textContent = data.message;
    alertBtn.textContent = data.button;
    alertOverlay.hidden = false;
    alertBtn.focus();
  }

  function closeToolAlert() {
    if (!alertOverlay || alertOverlay.hidden) return;
    activeAlertKey = null;
    alertOverlay.classList.add("is-closing");
    alertCloseTimer = setTimeout(() => {
      alertOverlay.hidden = true;
      alertOverlay.classList.remove("is-closing");
    }, 200);
  }

  alertBtn?.addEventListener("click", closeToolAlert);
  alertOverlay?.addEventListener("click", (e) => {
    if (e.target === alertOverlay) closeToolAlert();
  });

  ["ae", "ps", "ai", "warning"].forEach((tool) => {
    document.querySelector(`[data-dock="${tool}"]`)?.addEventListener("click", () => {
      if (alertOverlay && !alertOverlay.hidden && activeAlertKey === tool) {
        closeToolAlert();
      } else {
        openToolAlert(tool);
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && alertOverlay && !alertOverlay.hidden) {
      closeToolAlert();
      return;
    }
    if (e.key === "Escape") {
      const topId = getTopmostWindowId();
      if (topId) closeWindow(topId);
      return;
    }
    if (!openWindows.has("preview")) return;
    if (e.key === "ArrowLeft") stepPreview(-1);
    if (e.key === "ArrowRight") stepPreview(1);
  });

  /* -------------------- Init -------------------- */
  async function init() {
    projects = await discoverAllProjects();
    renderDesktopThumbnails();
  }

  init();
})();
