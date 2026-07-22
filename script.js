/* ─── CONFIG ─────────────────────────────────────────── */
const IMAGES = "Imagenes";

const links = {
  calendar: "https://calendly.com/creativehub/sesion",
  meetings: "https://meet.google.com/",
  notion:   "https://www.notion.so/",
  clickup:  "https://clickup.com/",
  email:    "mailto:hola@creativehub.com",
};

/* ─── DATA ───────────────────────────────────────────── */
/* Portafolio por categoría — actualiza URLs/covers con tus releases reales */
const portfolioCategories = [
  {
    id:          "musica",
    title:       "Música",
    kicker:      "Producción musical",
    description: "Grabación, mezcla y masters entregados en streaming.",
    icon:        "♪",
    items: [
      {
        title:   "Jet Blue",
        artist:  "Michael Five",
        role:    "Producción · mezcla",
        spotify: "https://open.spotify.com/intl-es/track/1KDx1gAgNS26dGuAxALgg6?si=c021198492764c79",
        cover:   "https://i.scdn.co/image/ab67616d0000b2738863bc11d6aa41b82c16249b",
      },
      {
        title:   "Single de lanzamiento",
        artist:  "Sesión en estudio",
        role:    "Dirección · grabación",
        spotify: "https://open.spotify.com/album/1ATLJL0vI9CxtHjVP8Uoaa",
        cover:   "https://i.scdn.co/image/ab67616d0000b2734718e2b3efced1d9437bfef0",
      },
      {
        title:   "Colaboración vocal",
        artist:  "Feat. invitado",
        role:    "Edición · mezcla final",
        spotify: "https://open.spotify.com/album/5zi7WsKlqiUXxhYfcrqZxI",
        cover:   "https://i.scdn.co/image/ab67616d0000b2732e8ed49e0bf3999d33111738",
      },
      {
        title:   "Demo a single",
        artist:  "Pre-release",
        role:    "Arrreglos · producción",
        spotify: "https://open.spotify.com/album/6DEjYFkNhJrK9ImSPG0Cjp",
        cover:   "https://i.scdn.co/image/ab67616d0000b273c8a11ebc168e899e17dcea3f",
      },
      {
        title:   "Sesión acústica",
        artist:  "Live take",
        role:    "Grabación · master",
        spotify: "https://open.spotify.com/album/3RQQmkXEvfRzTy84Y3agAL",
        cover:   "https://i.scdn.co/image/ab67616d0000b273e787c32c30f8a4c4b63c0cac",
      },
      {
        title:   "Remix oficial",
        artist:  "Versión club",
        role:    "Producción adicional",
        spotify: "https://open.spotify.com/album/2noRn2Aes5aoNVsR6KKvUm",
        cover:   "https://i.scdn.co/image/ab67616d0000b273ba5ae165f926bdaf795c5d8b",
      },
    ],
  },
  {
    id:          "videoclips",
    title:       "Videoclips",
    kicker:      "Producción audiovisual",
    description: "Videoclips, sesiones en vivo y piezas para redes con dirección creativa.",
    icon:        "▣",
    items: [
      {
        title:   "Jet Blue",
        artist:  "Michael Five",
        youtube: "https://youtu.be/IA_Uo6n_YkU?si=VINtuTMo_-6tQ3IT",
        videoId: "IA_Uo6n_YkU",
      },
      {
        title:   "Sesión en estudio",
        artist:  "Performance take",
        youtube: "https://www.youtube.com/watch?v=RgKAFK5djSk",
        videoId: "RgKAFK5djSk",
      },
      {
        title:   "Lyric video",
        artist:  "Visual lyric",
        youtube: "https://www.youtube.com/watch?v=OPf0YbXqDm0",
        videoId: "OPf0YbXqDm0",
      },

    ],
  },
  {
    id:          "branding",
    title:       "Branding",
    kicker:      "Identidad visual",
    description: "Press kits, portadas y sistemas gráficos para artistas y lanzamientos.",
    icon:        "◆",
    items: [
      {
        title:  "Press kit artista",
        tag:    "Press kit",
        image:  `${IMAGES}/IMG_7432.jpg`,
        alt:    "Press kit de artista en estudio",
      },
      {
        title:  "Portada EP",
        tag:    "Portada",
        image:  `${IMAGES}/IMG_7445.jpg`,
        alt:    "Diseño de portada para EP",
      },
      {
        title:  "Identidad de marca",
        tag:    "Marca personal",
        image:  `${IMAGES}/creative-hub-logo.png`,
        alt:    "Sistema de marca personal",
      },
      {
        title:  "Kit de lanzamiento",
        tag:    "Release kit",
        image:  `${IMAGES}/IMG_7441.jpg`,
        alt:    "Assets para campaña de lanzamiento",
      },
      {
        title:  "Portada single",
        tag:    "Portada",
        image:  `${IMAGES}/IMG_7444.jpg`,
        alt:    "Arte de portada para single",
      },
      {
        title:  "Mockups redes",
        tag:    "Social kit",
        image:  `${IMAGES}/IMG_7445.jpg`,
        alt:    "Mockups para redes sociales",
      },
    ],
  },
];

const services = [
  {
    title:    "Producción musical",
    summary:  "Canciones, arreglos, grabación, edición, mezcla y dirección sonora.",
    icon:     "♪",
    visual:   "music",
    photo:    `${IMAGES}/IMG_7432.jpg`,
    includes: [
      "Preproducción y referencias",
      "Grabación vocal e instrumental",
      "Edición y mezcla inicial",
      "Entrega lista para distribuir",
    ],
    ctaLabel: "Agendar sesión de grabación",
  },
  {
    title:    "Producción audiovisual",
    summary:  "Videoclips, sesiones en vivo, reels, entrevistas, podcasts y piezas para redes.",
    icon:     "▣",
    visual:   "video",
    photo:    `${IMAGES}/IMG_7445.jpg`,
    includes: [
      "Concepto creativo",
      "Plan de rodaje",
      "Grabación y dirección",
      "Edición en formatos sociales",
    ],
    ctaLabel: "Planificar contenido",
  },
  {
    title:    "Alquiler de espacio",
    summary:  "Estudio equipado para productores, compositores, creadores y equipos pequeños.",
    icon:     "⌂",
    visual:   "space",
    photo:    `${IMAGES}/IMG_7441.jpg`,
    includes: [
      "Reserva por bloque horario",
      "Setup de audio básico",
      "Ambiente para contenido",
      "Soporte técnico inicial",
    ],
    ctaLabel: "Ver disponibilidad",
  },
  {
    title:    "Distribución musical",
    summary:  "Organización de lanzamiento, metadata, plataformas y activos promocionales.",
    icon:     "◎",
    visual:   "release",
    includes: [
      "Checklist de release",
      "Carga a distribuidora",
      "Plan de plataformas",
      "Kit de promoción",
    ],
    ctaLabel: "Preparar mi lanzamiento",
  },
  {
    title:    "Asesoría artística",
    summary:  "Estrategia de marca personal, narrativa, carrera, contenido y comunidad.",
    icon:     "★",
    visual:   "strategy",
    photo:    `${IMAGES}/IMG_7432.jpg`,
    includes: [
      "Diagnóstico de proyecto",
      "Ruta de contenido",
      "Objetivos mensuales",
      "Tablero de seguimiento",
    ],
    ctaLabel: "Agendar diagnóstico",
  },
];

const team = [
  {
    name:        "Dirección creativa",
    role:        "Estrategia y concepto",
    initials:    "DC",
    description: "Aterriza la visión, define referencias y mantiene coherencia entre música, imagen y campaña.",
  },
  {
    name:        "Producción musical",
    role:        "Audio y sesión",
    initials:    "PM",
    description: "Coordina grabación, arreglos, edición y entregables sonoros para cada etapa.",
  },
  {
    name:        "Contenido y edición",
    role:        "Video y redes",
    initials:    "CE",
    description: "Convierte la sesión en clips, piezas verticales, teasers y material publicable.",
  },
  {
    name:        "Project manager",
    role:        "Operación",
    initials:    "PM",
    description: "Mantiene calendario, reuniones, responsables y tablero de tareas al día.",
  },
  {
    name:        "Brand strategist",
    role:        "Marca personal",
    initials:    "BS",
    description: "Trabaja narrativa, posicionamiento, bio, pitch y estructura de lanzamiento.",
  },
  {
    name:        "Aliados creativos",
    role:        "Red ampliada",
    initials:    "AC",
    description: "Fotografía, styling, diseño, músicos de sesión y talento extra según el proyecto.",
  },
];

const hubItems = [
  {
    label: "Calendario",
    title: "Agenda sesiones y revisiones",
    text:  "Conecta Calendly o Google Calendar para reservar estudio, llamadas de diagnóstico y reuniones de seguimiento.",
    link:  links.calendar,
    tasks: ["Bloques de estudio", "Llamadas de diagnóstico", "Revisiones de entrega"],
  },
  {
    label: "Reuniones",
    title: "Centraliza llamadas del proyecto",
    text:  "Usa Meet, Zoom o Teams para alinear objetivos, resolver cambios y aprobar piezas sin perder contexto.",
    link:  links.meetings,
    tasks: ["Kickoff creativo", "Revisión de cortes", "Cierre de lanzamiento"],
  },
  {
    label: "Tablero",
    title: "Gestiona entregables en Notion o ClickUp",
    text:  "El tablero puede organizar responsables, fechas, estados, archivos y aprobaciones por campaña o artista.",
    link:  links.notion,
    tasks: ["Ideas", "En producción", "En revisión", "Publicado"],
  },
];

/* ─── DOM REFS ───────────────────────────────────────── */
const header      = document.querySelector("[data-header]");
const menuToggle  = document.querySelector("[data-menu-toggle]");
const workPortfolio = document.querySelector("[data-work-portfolio]");
const serviceTabs = document.querySelector("[data-service-tabs]");
const servicePanel= document.querySelector("[data-service-panel]");
const teamGrid    = document.querySelector("[data-team-grid]");
const hubTabs     = document.querySelector("[data-hub-tabs]");
const hubPanel    = document.querySelector("[data-hub-panel]");
const contactForm = document.querySelector("[data-contact-form]");
const formStatus  = document.querySelector("[data-form-status]");

let activeService = 0;
let activeHub     = 0;

/* ─── VISUAL HELPERS ─────────────────────────────────── */
const visualExtras = {
  music: `
    <div class="visual-wave" aria-hidden="true">
      <span style="--h:42%"></span><span style="--h:68%"></span><span style="--h:55%"></span>
      <span style="--h:82%"></span><span style="--h:48%"></span><span style="--h:74%"></span>
    </div>`,
  video:    `<div class="visual-frame" aria-hidden="true"><span></span><span></span><span></span><span></span></div>`,
  brand:    `<div class="visual-swatches" aria-hidden="true"><span></span><span></span><span></span><span></span></div>`,
  release:  `<ul class="visual-platforms" aria-hidden="true"><li>Spotify</li><li>Apple</li><li>YouTube</li><li>Distro</li></ul>`,
  space:    `<p class="visual-tag" aria-hidden="true">Estudio listo</p>`,
  strategy: `<ul class="visual-checklist" aria-hidden="true"><li>Objetivos</li><li>Contenido</li><li>Seguimiento</li></ul>`,
};

const visualIcons = { music:"♪", video:"▣", brand:"◆", release:"◎", space:"⌂", strategy:"★" };

function renderVisual(item, { compact = false } = {}) {
  const visual  = item.visual || "music";
  const icon    = visualIcons[visual] || "◆";
  const photo   = item.photo
    ? `<img class="visual-photo" src="${item.photo}" alt="" loading="lazy">`
    : "";
  const extras  = visualExtras[visual] || "";
  return `
    <div class="media-visual media-visual--${visual}${compact ? " is-compact" : ""}" aria-hidden="true">
      ${photo}
      <div class="visual-overlay"></div>
      <span class="visual-icon">${icon}</span>
      ${extras}
    </div>`;
}

/* ─── PORTFOLIO CAROUSELS ────────────────────────────── */
function shuffleItems(items) {
  const list = [...items];
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

function youtubeThumb(videoId) {
  return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
}

function renderMusicSlide(item) {
  return `
    <a class="carousel-slide carousel-slide--music" href="${item.spotify}" target="_blank" rel="noopener noreferrer">
      <img src="${item.cover}" alt="Portada Spotify: ${item.title}" loading="lazy" width="300" height="300">
      <div class="carousel-slide-meta">
        <span class="carousel-slide-tag">Spotify</span>
        <h3>${item.title}</h3>
        <p>${item.artist}</p>
        <small>${item.role}</small>
      </div>
    </a>`;
}

function renderVideoSlide(item) {
  const thumb = youtubeThumb(item.videoId);
  return `
    <a class="carousel-slide carousel-slide--video" href="${item.youtube}" target="_blank" rel="noopener noreferrer">
      <div class="carousel-slide-thumb">
        <img src="${thumb}" alt="Miniatura: ${item.title}" loading="lazy" width="480" height="360">
        <span class="carousel-play" aria-hidden="true">▶</span>
      </div>
      <div class="carousel-slide-meta">
        <span class="carousel-slide-tag">YouTube</span>
        <h3>${item.title}</h3>
        <p>${item.artist}</p>
      </div>
    </a>`;
}

function renderBrandSlide(item) {
  return `
    <article class="carousel-slide carousel-slide--brand">
      <img src="${item.image}" alt="${item.alt}" loading="lazy" width="400" height="400">
      <div class="carousel-slide-meta">
        <span class="carousel-slide-tag">${item.tag}</span>
        <h3>${item.title}</h3>
      </div>
    </article>`;
}

function renderCarouselSlides(category, items) {
  if (category.id === "musica")  return items.map(renderMusicSlide).join("");
  if (category.id === "videoclips") return items.map(renderVideoSlide).join("");
  return items.map(renderBrandSlide).join("");
}

function renderPortfolio() {
  workPortfolio.innerHTML = portfolioCategories.map(cat => {
    const items   = shuffleItems(cat.items);
    const trackId = `carousel-${cat.id}`;
    return `
      <section class="work-category" aria-labelledby="${trackId}-title">
        <div class="work-category-head">
          <div class="work-category-icon" aria-hidden="true">${cat.icon}</div>
          <div>
            <p class="work-category-kicker">${cat.kicker}</p>
            <h3 id="${trackId}-title">${cat.title}</h3>
            <p class="work-category-desc">${cat.description}</p>
          </div>
        </div>
        <div class="carousel" data-carousel>
          <button class="carousel-btn carousel-btn--prev" type="button" aria-label="Anterior en ${cat.title}" data-carousel-prev>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <div class="carousel-viewport" tabindex="0" data-carousel-viewport>
            <div class="carousel-track" data-carousel-track>
              ${renderCarouselSlides(cat, items)}
            </div>
          </div>
          <button class="carousel-btn carousel-btn--next" type="button" aria-label="Siguiente en ${cat.title}" data-carousel-next>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        </div>
      </section>`;
  }).join("");

  initCarousels();
}

function initCarousels() {
  workPortfolio.querySelectorAll("[data-carousel]").forEach(carousel => {
    const viewport = carousel.querySelector("[data-carousel-viewport]");
    const track    = carousel.querySelector("[data-carousel-track]");
    const prevBtn  = carousel.querySelector("[data-carousel-prev]");
    const nextBtn  = carousel.querySelector("[data-carousel-next]");
    if (!viewport || !track) return;

    const getStep = () => {
      const slide = track.querySelector(".carousel-slide");
      if (!slide) return viewport.clientWidth * 0.85;
      const gap = parseFloat(getComputedStyle(track).gap) || 16;
      return slide.offsetWidth + gap;
    };

    const scrollByStep = dir => {
      viewport.scrollBy({ left: dir * getStep(), behavior: "smooth" });
    };

    prevBtn?.addEventListener("click", () => scrollByStep(-1));
    nextBtn?.addEventListener("click", () => scrollByStep(1));

    viewport.addEventListener("keydown", e => {
      if (e.key === "ArrowLeft")  { e.preventDefault(); scrollByStep(-1); }
      if (e.key === "ArrowRight") { e.preventDefault(); scrollByStep(1); }
    });
  });
}

function renderServices() {
  serviceTabs.innerHTML = services.map((s, idx) => `
    <button
      class="service-tab${idx === activeService ? " is-active" : ""}"
      type="button"
      data-service="${idx}"
      aria-pressed="${idx === activeService}"
    >
      <span class="service-icon">${s.icon}</span>
      <span>
        <strong>${s.title}</strong>
        <small>${s.summary}</small>
      </span>
    </button>`).join("");

  const s = services[activeService];
  servicePanel.innerHTML = `
    ${renderVisual(s, { compact: true })}
    <div class="service-detail">
      <span class="service-meta">Servicio ${String(activeService + 1).padStart(2, "0")}</span>
      <h3>${s.title}</h3>
      <p>${s.summary}</p>
      <ul class="service-list">
        ${s.includes.map(i => `<li>${i}</li>`).join("")}
      </ul>
      <div class="service-cta-row">
        <a class="button primary" href="#contacto" data-prefill="${s.ctaLabel}">${s.ctaLabel}</a>
      </div>
    </div>`;

  /* Pre-fill contact select when CTA is clicked */
  servicePanel.querySelectorAll("[data-prefill]").forEach(btn => {
    btn.addEventListener("click", () => {
      const select = contactForm?.querySelector("select[name='project']");
      if (!select) return;
      const match = [...select.options].find(o =>
        s.title.toLowerCase().includes(o.value.toLowerCase().split(" ")[0])
      );
      if (match) select.value = match.value;
    });
  });
}

function renderTeam() {
  teamGrid.innerHTML = team.map(m => `
    <article class="team-card">
      <div class="avatar">${m.initials}</div>
      <span class="team-role">${m.role}</span>
      <h3>${m.name}</h3>
      <p>${m.description}</p>
    </article>`).join("");
}

function renderHub() {
  hubTabs.innerHTML = hubItems.map((item, idx) => `
    <button class="tab-button${idx === activeHub ? " is-active" : ""}" type="button" data-hub="${idx}">
      ${item.label}
    </button>`).join("");

  const item = hubItems[activeHub];
  hubPanel.innerHTML = `
    <span class="hub-label">${item.label}</span>
    <h3>${item.title}</h3>
    <p>${item.text}</p>
    <ul>${item.tasks.map(t => `<li>${t}</li>`).join("")}</ul>
    <a class="hub-link" href="${item.link}" target="_blank" rel="noreferrer">Abrir integración →</a>`;
}

/* ─── INTERACTIONS ───────────────────────────────────── */
function setupInteractions() {
  /* Header scroll */
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Mobile menu */
  menuToggle.addEventListener("click", () => {
    const open = document.body.classList.toggle("menu-open");
    menuToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  });

  document.querySelectorAll(".nav a").forEach(link => {
    link.addEventListener("click", () => {
      document.body.classList.remove("menu-open");
      menuToggle.setAttribute("aria-label", "Abrir menú");
    });
  });

  /* Service tabs — click + keyboard */
  serviceTabs.addEventListener("click", e => {
    const btn = e.target.closest("[data-service]");
    if (!btn) return;
    activeService = Number(btn.dataset.service);
    renderServices();
  });

  /* Hub tabs */
  hubTabs.addEventListener("click", e => {
    const btn = e.target.closest("[data-hub]");
    if (!btn) return;
    activeHub = Number(btn.dataset.hub);
    renderHub();
  });

  /* Contact form */
  contactForm.addEventListener("submit", e => {
    e.preventDefault();
    const data    = new FormData(contactForm);
    const subject = encodeURIComponent(`Nuevo proyecto Creative Hub: ${data.get("project")}`);
    const body    = encodeURIComponent(
      `Nombre: ${data.get("name")}\nProyecto: ${data.get("project")}\nMensaje: ${data.get("message")}`
    );
    formStatus.innerHTML = `
      Solicitud lista. 
      <a class="hub-link" href="${links.email}?subject=${subject}&body=${body}">
        Enviar por correo →
      </a>`;
  });

  /* Intersection observer — subtle section reveal */
  if ("IntersectionObserver" in window) {
    const sections = document.querySelectorAll(".section, .contact");
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    sections.forEach(s => observer.observe(s));
  }
}

/* ─── INIT ───────────────────────────────────────────── */
renderPortfolio();
renderServices();
renderTeam();
renderHub();
setupInteractions();
