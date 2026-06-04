/* ─── CONFIG ─────────────────────────────────────────── */
const IMAGES = "Imagenes";

const links = {
  calendar: "https://calendly.com/creativehub/sesion",
  meetings: "https://meet.google.com/",
  notion:   "https://www.notion.so/",
  clickup:  "https://clickup.com/",
  email:    "mailto:hubcreativobcn@gmail.com",
};

/* ─── SERVICES DATA (4 categories) ──────────────────── */
const serviceCategories = [
  {
    id:    "musica",
    label: "Música",
    icon:  "♪",
    color: "pink",
    desc:  "Producción sonora profesional: desde la voz hasta el master.",
    services: [
      {
        name:     "Grabación de voces",
        level:    "Básico",
        duration: "1h",
        summary:  "Sesión de grabación vocal en estudio con dirección técnica y entorno profesional.",
        includes: [
          "Sesión de grabación vocal (1h)",
          "Dirección técnica de la toma",
          "Edición básica de toma",
          "Archivo WAV listo para mezcla",
        ],
        notIncludes: ["Mezcla", "Master", "Producción instrumental"],
        delivery: "1–2 días",
      },
      {
        name:     "Mezcla y master",
        level:    "Standard",
        duration: "2h",
        summary:  "Proceso completo de mezcla y masterización para que tu canción suene profesional en todas las plataformas.",
        includes: [
          "Mezcla completa de la canción",
          "Masterización para streaming",
          "Hasta 2 revisiones",
          "Entrega en WAV y MP3",
          "Optimización para Spotify, Apple, YouTube",
        ],
        notIncludes: ["Grabación", "Producción instrumental"],
        delivery: "3–5 días",
      },
      {
        name:     "Solo master",
        level:    "Básico",
        duration: "–",
        summary:  "Masterización de tu mezcla ya terminada para que cumpla los estándares de las plataformas digitales.",
        includes: [
          "Masterización de mezcla entregada",
          "Corrección de loudness y dinámica",
          "Entrega en WAV y MP3",
          "1 revisión incluida",
        ],
        notIncludes: ["Mezcla", "Grabación"],
        delivery: "1–2 días",
      },
      {
        name:     "Producción completa",
        level:    "Premium",
        duration: "–",
        summary:  "Desarrollo integral de tu canción desde cero: beat, arreglos, grabación, mezcla y master bajo una sola dirección creativa.",
        includes: [
          "Producción del beat o pista base",
          "Arreglos instrumentales",
          "Sesión de grabación vocal",
          "Edición y afinación vocal",
          "Mezcla completa",
          "Masterización para plataformas",
          "Hasta 3 revisiones",
          "Dirección creativa incluida",
        ],
        notIncludes: ["Distribución digital", "Videoclip"],
        delivery: "7–14 días",
      },
    ],
  },
  {
    id:    "audiovisual",
    label: "Audiovisual",
    icon:  "▣",
    color: "blue",
    desc:  "Videoclips, reels, lives y contenido que mueve audiencias.",
    services: [
      {
        name:     "Videoclip One Shot",
        level:    "Básico",
        duration: "2h",
        summary:  "Videoclip grabado en una sola toma continua, con concepto simple y ejecución rápida.",
        includes: [
          "Concepto y dirección en set",
          "Grabación en una toma (2h)",
          "Edición básica de color",
          "Formato horizontal + vertical",
          "1 revisión",
        ],
        notIncludes: ["Locaciones externas", "Extras en pantalla"],
        delivery: "3–5 días",
      },
      {
        name:     "Videoclip Standard",
        level:    "Standard",
        duration: "4h",
        summary:  "Videoclip con concepto desarrollado, múltiples tomas y edición cinematográfica para redes y plataformas.",
        includes: [
          "Concepto creativo y moodboard",
          "Dirección en set (4h)",
          "Múltiples locaciones/setups",
          "Edición y colorización completa",
          "Formato horizontal y vertical",
          "Corte principal + teaser",
          "2 revisiones",
        ],
        notIncludes: ["Styling", "Maquillaje"],
        delivery: "5–10 días",
      },
      {
        name:     "Videoclip Premium Cinemático",
        level:    "Premium",
        duration: "–",
        summary:  "Producción audiovisual de alto nivel con narrativa, dirección de arte y postproducción cinematográfica.",
        includes: [
          "Guion y narrativa visual",
          "Dirección de arte completa",
          "Rodaje multi-día",
          "Crew profesional",
          "Colorización cinemática",
          "VFX básicos si aplica",
          "Formato multi-plataforma",
          "Corte largo + cortes sociales",
          "3 revisiones",
        ],
        notIncludes: [],
        delivery: "2–4 semanas",
      },
      {
        name:     "Reel Content Day",
        level:    "Premium",
        duration: "6h",
        summary:  "Día completo de grabación dedicado a crear contenido vertical en masa para redes sociales.",
        includes: [
          "Jornada de 6h en estudio",
          "Concepto y guion de contenidos",
          "Grabación de 8–12 piezas verticales",
          "Edición y subtítulos",
          "Música y efectos",
          "Entrega optimizada para TikTok, Reels, Shorts",
        ],
        notIncludes: ["Estrategia de publicación"],
        delivery: "5–7 días",
      },
      {
        name:     "Live Session / Tiny Desk",
        level:    "Premium",
        duration: "3h",
        summary:  "Grabación de sesión en vivo estilo Tiny Desk o NPR, con sonido y imagen de alta calidad.",
        includes: [
          "Setup de audio multicanal en vivo",
          "Grabación en vivo (3h)",
          "Mezcla de audio de la sesión",
          "Edición audiovisual completa",
          "Colorización",
          "Hasta 3 canciones",
          "Formato horizontal + cortes sociales",
        ],
        notIncludes: ["Banda en vivo (no incluida)"],
        delivery: "7–10 días",
      },
      {
        name:     "Visualizer Musical",
        level:    "Standard",
        duration: "2h",
        summary:  "Pieza visual animada sincronizada con tu canción, ideal para YouTube y plataformas de streaming.",
        includes: [
          "Concepto visual y moodboard",
          "Diseño de elementos gráficos",
          "Animación sincronizada al audio",
          "Formato 16:9 para YouTube",
          "Versión cuadrada para redes",
          "1 revisión",
        ],
        notIncludes: ["Fotografía propia del artista"],
        delivery: "4–7 días",
      },
      {
        name:     "Aftermovie Evento / Showcase",
        level:    "Premium",
        duration: "3h",
        summary:  "Video resumen cinematográfico de tu evento, concierto o showcase con edición narrativa y emocional.",
        includes: [
          "Cobertura en set o evento (3h)",
          "Captura de actuaciones y ambiente",
          "Edición narrativa completa",
          "Colorización cinemática",
          "Música de fondo licenciada",
          "Formato largo + corte social",
          "2 revisiones",
        ],
        notIncludes: ["Cobertura multi-día"],
        delivery: "5–10 días",
      },
      {
        name:     "Behind The Scenes (BTS)",
        level:    "Standard",
        duration: "2h",
        summary:  "Contenido detrás de cámaras de tu grabación, sesión o lanzamiento para humanizar tu marca artística.",
        includes: [
          "Cobertura durante producción (2h)",
          "Captura de momentos clave",
          "Edición dinámica para redes",
          "Formato vertical y horizontal",
          "1 revisión",
        ],
        notIncludes: [],
        delivery: "2–4 días",
      },
      {
        name:     "Pack Reels Mensual",
        level:    "Premium",
        duration: "–",
        summary:  "Suscripción mensual de contenido: reels, cortos y piezas visuales para mantener tu presencia activa en redes.",
        includes: [
          "Sesión mensual de grabación",
          "8–15 reels editados al mes",
          "Subtítulos y texto animado",
          "Música y efectos",
          "Calendario editorial de publicación",
          "Entrega escalonada semanal",
        ],
        notIncludes: ["Gestión de cuenta de redes"],
        delivery: "Entrega semanal",
      },
      {
        name:     "TikTok Content Production",
        level:    "Standard",
        duration: "2h",
        summary:  "Producción de contenido nativo para TikTok: tendencias, formatos virales y edición adaptada al algoritmo.",
        includes: [
          "Investigación de tendencias",
          "Grabación de 3–5 TikToks (2h)",
          "Edición con texto, efectos y sonido",
          "Optimización de captions y hashtags",
          "1 revisión por pieza",
        ],
        notIncludes: ["Publicación y gestión de cuenta"],
        delivery: "2–3 días",
      },
    ],
  },
  {
    id:    "branding",
    label: "Branding",
    icon:  "◆",
    color: "green",
    desc:  "Identidad visual y estrategia de marca para artistas y creadores.",
    services: [
      {
        name:     "Artist Photoshoot Básico",
        level:    "Básico",
        duration: "1h",
        summary:  "Sesión fotográfica profesional de perfil artístico en estudio para redes y prensa.",
        includes: [
          "Sesión en estudio (1h)",
          "Dirección de poses y estilo",
          "Selección de 10 mejores fotos",
          "Retoque básico de piel",
          "Entrega en alta resolución",
          "Formato cuadrado y vertical",
        ],
        notIncludes: ["Styling", "Maquillaje", "Vestuario"],
        delivery: "2–3 días",
      },
      {
        name:     "Photoshoot Editorial",
        level:    "Premium",
        duration: "3h",
        summary:  "Sesión editorial de alta producción con dirección de arte, concept visual y resultado digno de revista.",
        includes: [
          "Concepto editorial y moodboard",
          "Dirección de arte en set",
          "Sesión (3h)",
          "Múltiples looks o setups",
          "Selección de 25+ fotos",
          "Retoque profesional completo",
          "Entrega en alta y web resolution",
          "Formato multi-plataforma",
        ],
        notIncludes: ["Styling y maquillaje (cotización aparte)"],
        delivery: "5–7 días",
      },
      {
        name:     "Content Pack Redes Sociales",
        level:    "Standard",
        duration: "–",
        summary:  "Pack de assets visuales para mantener coherencia en tu feed: templates, fotos y piezas listas para publicar.",
        includes: [
          "Sesión fotográfica (2h)",
          "20 fotos editadas",
          "5 templates de stories",
          "5 templates de posts",
          "Paleta de color del feed",
          "Guía de uso visual",
        ],
        notIncludes: ["Gestión activa de redes"],
        delivery: "5–7 días",
      },
      {
        name:     "Artist Identity Pack",
        level:    "Premium",
        duration: "–",
        summary:  "Desarrollo completo de identidad artística: estrategia, dirección visual, moodboard y guía de marca para diferenciarte en la industria.",
        includes: [
          "Sesión estratégica de branding",
          "Dirección creativa personalizada",
          "Definición de identidad visual",
          "Moodboard creativo avanzado",
          "Paleta de colores y estilo",
          "Referencias visuales curadas",
          "Dirección de contenido para redes",
          "Lineamientos visuales completos",
          "Documento guía de identidad (PDF)",
          "Acompañamiento creativo 30 días",
        ],
        notIncludes: ["Diseño gráfico / logotipo", "Fotografía", "Producción audiovisual", "Gestión de redes"],
        plans: [
          { name: "Starter Identity", desc: "Moodboard + guía básica + 1 revisión. Ideal para artistas emergentes.", delivery: "3–5 días" },
          { name: "Standard Identity System", desc: "Identidad visual completa + dirección de contenido + 2 revisiones.", delivery: "7–14 días" },
          { name: "Premium Artist Worldbuilding", desc: "Universo visual completo + dirección estética continua + acompañamiento 30 días.", delivery: "2–4 semanas" },
        ],
        delivery: "Según plan seleccionado",
      },
    ],
  },
  {
    id:    "distribucion",
    label: "Distribución",
    icon:  "◎",
    color: "purple",
    desc:  "Lanzamiento digital, plataformas y estrategia de release.",
    services: [
      {
        name:     "Distribución digital",
        level:    "Standard",
        duration: "–",
        summary:  "Carga y gestión de tu música en todas las plataformas de streaming con metadata optimizada.",
        includes: [
          "Carga a distribuidora (DistroKid / TuneCore)",
          "Metadata completa y optimizada",
          "Selección de fecha de release",
          "Registro en Spotify for Artists",
          "Configuración de Apple Music",
          "Checklist de release completo",
        ],
        notIncludes: ["Campañas de publicidad", "Playlisting garantizado"],
        delivery: "2–5 días hábiles",
      },
      {
        name:     "Kit de promoción de lanzamiento",
        level:    "Premium",
        duration: "–",
        summary:  "Todo lo que necesitas para lanzar tu single o álbum con impacto: assets, estrategia y materiales de prensa.",
        includes: [
          "Plan de lanzamiento (timeline)",
          "Press kit digital completo",
          "Bio artística en español e inglés",
          "Assets para redes (covers, stories, posts)",
          "Estrategia de publicación por plataforma",
          "Pitch para playlists editoriales",
          "Checklist de release paso a paso",
        ],
        notIncludes: ["Producción musical o audiovisual"],
        delivery: "5–7 días",
      },
    ],
  },
];

/* ─── WORKS DATA ─────────────────────────────────────── */
const workItems = [
  {
    title:       "Sesión de producción para artista emergente",
    type:        "Música",
    visual:      "music",
    photo:       "https://images.pexels.com/photos/8132977/pexels-photo-8132977.jpeg?auto=compress&cs=tinysrgb&w=1400",
    description: "Dirección, grabación, mezcla inicial y piezas cortas para redes.",
  },
  {
    title:       "Contenido vertical para campaña de lanzamiento",
    type:        "Contenido",
    visual:      "video",
    photo:       "https://images.pexels.com/photos/6593773/pexels-photo-6593773.jpeg?auto=compress&cs=tinysrgb&w=1400",
    description: "Guiones, grabación, edición y calendario de publicación por fases.",
  },
  {
    title:       "Kit visual para marca personal creativa",
    type:        "Marca",
    visual:      "brand",
    photo:       "https://images.pexels.com/photos/33649293/pexels-photo-33649293.jpeg?auto=compress&cs=tinysrgb&w=1400",
    description: "Identidad, tono, assets base y estructura para comunicar con consistencia.",
  },
  {
    title:       "Distribución digital y preparación de release",
    type:        "Lanzamiento",
    visual:      "release",
    photo:       "https://images.pexels.com/photos/19915766/pexels-photo-19915766.jpeg?auto=compress&cs=tinysrgb&w=1400",
    description: "Metadata, plataformas, fecha de salida y activos promocionales.",
  },
  {
    title:       "Renta de estudio para creadores",
    type:        "Espacio",
    visual:      "space",
    photo:       "https://images.pexels.com/photos/6883807/pexels-photo-6883807.jpeg?auto=compress&cs=tinysrgb&w=1400",
    description: "Set listo para grabar podcasts, sesiones, reels, lives y entrevistas.",
  },
  {
    title:       "Acompañamiento creativo mensual",
    type:        "Estrategia",
    visual:      "strategy",
    photo:       "https://images.pexels.com/photos/7550298/pexels-photo-7550298.jpeg?auto=compress&cs=tinysrgb&w=1400",
    description: "Reuniones, objetivos, tablero de tareas y revisión de entregables.",
  },
];

const team = [
  { name:"Dirección creativa", role:"Estrategia y concepto", initials:"DC", description:"Aterriza la visión, define referencias y mantiene coherencia entre música, imagen y campaña." },
  { name:"Producción musical", role:"Audio y sesión",        initials:"PM", description:"Coordina grabación, arreglos, edición y entregables sonoros para cada etapa." },
  { name:"Contenido y edición",role:"Video y redes",         initials:"CE", description:"Convierte la sesión en clips, piezas verticales, teasers y material publicable." },
  { name:"Project manager",    role:"Operación",             initials:"PM", description:"Mantiene calendario, reuniones, responsables y tablero de tareas al día." },
  { name:"Brand strategist",   role:"Marca personal",        initials:"BS", description:"Trabaja narrativa, posicionamiento, bio, pitch y estructura de lanzamiento." },
  { name:"Aliados creativos",  role:"Red ampliada",          initials:"AC", description:"Fotografía, styling, diseño, músicos de sesión y talento extra según el proyecto." },
];

const hubItems = [
  { label:"Calendario", title:"Agenda sesiones y revisiones",              text:"Conecta Calendly o Google Calendar para reservar estudio, llamadas de diagnóstico y reuniones de seguimiento.", link:links.calendar, tasks:["Bloques de estudio","Llamadas de diagnóstico","Revisiones de entrega"] },
  { label:"Reuniones",  title:"Centraliza llamadas del proyecto",          text:"Usa Meet, Zoom o Teams para alinear objetivos, resolver cambios y aprobar piezas sin perder contexto.",          link:links.meetings, tasks:["Kickoff creativo","Revisión de cortes","Cierre de lanzamiento"] },
  { label:"Tablero",    title:"Gestiona entregables en Notion o ClickUp",  text:"El tablero puede organizar responsables, fechas, estados, archivos y aprobaciones por campaña o artista.",    link:links.notion,   tasks:["Ideas","En producción","En revisión","Publicado"] },
];

/* ─── BUDGET DATA ───────────────────────────────────── */
const budgetPrices = {
  "Grabación de voces": [80, 140],
  "Mezcla y master": [180, 320],
  "Solo master": [70, 130],
  "Producción completa": [650, 1400],
  "Videoclip One Shot": [350, 650],
  "Videoclip Standard": [900, 1800],
  "Videoclip Premium Cinemático": [2500, 6000],
  "Reel Content Day": [650, 1200],
  "Live Session / Tiny Desk": [950, 1800],
  "Visualizer Musical": [280, 700],
  "Aftermovie Evento / Showcase": [750, 1600],
  "Behind The Scenes (BTS)": [280, 600],
  "Pack Reels Mensual": [900, 2200],
  "TikTok Content Production": [320, 750],
  "Artist Photoshoot Básico": [180, 350],
  "Photoshoot Editorial": [550, 1200],
  "Content Pack Redes Sociales": [650, 1400],
  "Artist Identity Pack": [700, 2000],
  "Distribución digital": [120, 300],
  "Kit de promoción de lanzamiento": [450, 1100],
};

const budgetOptions = {
  scope: [
    { id: "starter", label: "Esencial", multiplier: 0.85, note: "solo entregables clave" },
    { id: "standard", label: "Completo", multiplier: 1, note: "alcance recomendado" },
    { id: "premium", label: "Alto impacto", multiplier: 1.25, note: "más dirección y revisión" },
  ],
  timing: [
    { id: "normal", label: "Flexible", multiplier: 1, note: "calendario normal" },
    { id: "soon", label: "Próximo release", multiplier: 1.12, note: "prioridad media" },
    { id: "rush", label: "Urgente", multiplier: 1.25, note: "prioridad alta" },
  ],
};

const budgetState = {
  selected: new Set(["Producción completa", "Kit de promoción de lanzamiento"]),
  scope: "standard",
  timing: "normal",
  servicesOpen: false,
  adjustmentsOpen: false,
};

/* ─── DOM REFS ───────────────────────────────────────── */
const header        = document.querySelector("[data-header]");
const menuToggle    = document.querySelector("[data-menu-toggle]");
const svcCategories = document.querySelector("[data-svc-categories]");
const workGrid      = document.querySelector("[data-work-grid]");
const workFilters   = document.querySelector("[data-work-filters]");
const teamGrid      = document.querySelector("[data-team-grid]");
const hubTabs       = document.querySelector("[data-hub-tabs]");
const hubPanel      = document.querySelector("[data-hub-panel]");
const budgetEstimator = document.querySelector("[data-budget-estimator]");
const contactForm   = document.querySelector("[data-contact-form]");
const formStatus    = document.querySelector("[data-form-status]");

let activeHub = 0;

/* ─── VISUAL HELPERS ─────────────────────────────────── */
const visualExtras = {
  music:    `<div class="visual-wave" aria-hidden="true"><span style="--h:42%"></span><span style="--h:68%"></span><span style="--h:55%"></span><span style="--h:82%"></span><span style="--h:48%"></span><span style="--h:74%"></span></div>`,
  video:    `<div class="visual-frame" aria-hidden="true"><span></span><span></span><span></span><span></span></div>`,
  brand:    `<div class="visual-swatches" aria-hidden="true"><span></span><span></span><span></span><span></span></div>`,
  release:  `<ul class="visual-platforms" aria-hidden="true"><li>Spotify</li><li>Apple</li><li>YouTube</li><li>Distro</li></ul>`,
  space:    `<p class="visual-tag" aria-hidden="true">Estudio listo</p>`,
  strategy: `<ul class="visual-checklist" aria-hidden="true"><li>Objetivos</li><li>Contenido</li><li>Seguimiento</li></ul>`,
};
const visualIcons = { music:"♪", video:"▣", brand:"◆", release:"◎", space:"⌂", strategy:"★" };

function renderVisual(item, { compact=false }={}) {
  const v=item.visual||"music", icon=visualIcons[v]||"◆";
  const photo=item.photo?`<img class="visual-photo" src="${item.photo}" alt="" loading="lazy">`:"";
  return `<div class="media-visual media-visual--${v}${compact?" is-compact":""}" aria-hidden="true">${photo}<div class="visual-overlay"></div><span class="visual-icon">${icon}</span>${visualExtras[v]||""}</div>`;
}

/* level badge color */
const levelColor = { "Básico":"blue", "Standard":"green", "Premium":"pink" };

/* ─── RENDER: SERVICE CATEGORIES ─────────────────────── */
function renderServiceCategories() {
  if (!svcCategories) return;
  svcCategories.innerHTML = serviceCategories.map(cat => `
    <div class="svc-cat" data-cat="${cat.id}">
      <div class="svc-cat-header">
        <div class="svc-cat-meta">
          <span class="svc-cat-icon svc-cat-icon--${cat.color}">${cat.icon}</span>
          <div>
            <h3 class="svc-cat-title">${cat.label}</h3>
            <p class="svc-cat-desc">${cat.desc}</p>
          </div>
        </div>
        <span class="svc-cat-count">${cat.services.length} servicios</span>
      </div>
      <div class="svc-list">
        ${cat.services.map((svc, si) => renderServiceRow(svc, cat.id, si)).join("")}
      </div>
    </div>
  `).join("");

  /* click to expand */
  svcCategories.addEventListener("click", e => {
    const row = e.target.closest(".svc-row");
    if (!row) return;
    const isOpen = row.classList.contains("is-open");
    /* close all */
    svcCategories.querySelectorAll(".svc-row.is-open").forEach(r => {
      r.classList.remove("is-open");
      r.querySelector(".svc-drawer").style.maxHeight = "0";
    });
    if (!isOpen) {
      row.classList.add("is-open");
      const drawer = row.querySelector(".svc-drawer");
      drawer.style.maxHeight = drawer.scrollHeight + "px";
    }
  });

  /* budget CTA pre-fills contact */
  svcCategories.addEventListener("click", e => {
    const btn = e.target.closest("[data-budget]");
    if (!btn) return;
    const name = btn.dataset.budget;
    const select = contactForm?.querySelector("select[name='project']");
    /* map to select options */
    const map = {
      musica:       "Producción musical",
      audiovisual:  "Contenido audiovisual",
      branding:     "Asesoría artística",
      distribucion: "Distribución y lanzamiento",
    };
    const catId = btn.dataset.cat;
    if (select && map[catId]) select.value = map[catId];
    const msg = contactForm?.querySelector("textarea[name='message']");
    if (msg && !msg.value) msg.value = `Hola, me interesa el servicio: ${name}. `;
    const contact = document.getElementById("contacto");
    if (contact) contact.scrollIntoView({ behavior:"smooth", block:"start" });
  });
}

function renderServiceRow(svc, catId, idx) {
  const lc = levelColor[svc.level] || "blue";
  const plansHTML = svc.plans ? `
    <div class="svc-plans">
      <p class="svc-plans-label">Planes disponibles</p>
      ${svc.plans.map(p=>`
        <div class="svc-plan-row">
          <span class="svc-plan-name">${p.name}</span>
          <span class="svc-plan-desc">${p.desc}</span>
          <span class="svc-plan-delivery">Entrega: ${p.delivery}</span>
        </div>`).join("")}
    </div>` : "";

  const notHTML = svc.notIncludes?.length ? `
    <div class="svc-not">
      <p class="svc-not-label">No incluye</p>
      <ul>${svc.notIncludes.map(x=>`<li>${x}</li>`).join("")}</ul>
    </div>` : "";

  return `
    <div class="svc-row" data-svc-idx="${idx}">
      <div class="svc-row-trigger">
        <div class="svc-row-left">
          <span class="svc-level svc-level--${lc}">${svc.level}</span>
          <span class="svc-name">${svc.name}</span>
        </div>
        <div class="svc-row-right">
          ${svc.duration !== "–" ? `<span class="svc-duration">${svc.duration}</span>` : ""}
          <span class="svc-chevron" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>
          </span>
        </div>
      </div>
      <div class="svc-drawer" style="max-height:0">
        <div class="svc-drawer-inner">
          <p class="svc-summary">${svc.summary}</p>
          <div class="svc-includes">
            <p class="svc-includes-label">¿Qué incluye?</p>
            <ul>${svc.includes.map(i=>`<li>${i}</li>`).join("")}</ul>
          </div>
          ${plansHTML}
          ${notHTML}
          <div class="svc-footer">
            <span class="svc-delivery">⏱ Entrega: ${svc.delivery}</span>
            <button class="button primary svc-budget-btn" type="button" data-budget="${svc.name}" data-cat="${catId}">
              Solicitar presupuesto →
            </button>
          </div>
        </div>
      </div>
    </div>`;
}

/* ─── RENDER: WORKS ──────────────────────────────────── */
function renderWork(filter="Todos") {
  const items = filter==="Todos" ? workItems : workItems.filter(i=>i.type===filter);
  workGrid.innerHTML = items.map(item=>`
    <article class="work-card">
      ${renderVisual(item)}
      <div class="work-card-body">
        <span class="work-card-tag">${item.type}</span>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
      </div>
    </article>`).join("");
}

function renderFilters() {
  const types=["Todos",...new Set(workItems.map(i=>i.type))];
  workFilters.innerHTML=types.map((f,idx)=>
    `<button class="chip${idx===0?" is-active":""}" type="button" data-filter="${f}">${f}</button>`
  ).join("");
  workFilters.addEventListener("click",e=>{
    const btn=e.target.closest("[data-filter]");
    if(!btn)return;
    workFilters.querySelectorAll(".chip").forEach(c=>c.classList.remove("is-active"));
    btn.classList.add("is-active");
    renderWork(btn.dataset.filter);
  });
}

/* ─── RENDER: TEAM ───────────────────────────────────── */
function renderTeam() {
  teamGrid.innerHTML=team.map(m=>`
    <article class="team-card">
      <div class="avatar">${m.initials}</div>
      <span class="team-role">${m.role}</span>
      <h3>${m.name}</h3>
      <p>${m.description}</p>
    </article>`).join("");
}

/* ─── RENDER: HUB ────────────────────────────────────── */
function renderHub() {
  hubTabs.innerHTML=hubItems.map((item,idx)=>
    `<button class="tab-button${idx===activeHub?" is-active":""}" type="button" data-hub="${idx}">${item.label}</button>`
  ).join("");
  const item=hubItems[activeHub];
  hubPanel.innerHTML=`
    <span class="hub-label">${item.label}</span>
    <h3>${item.title}</h3>
    <p>${item.text}</p>
    <ul>${item.tasks.map(t=>`<li>${t}</li>`).join("")}</ul>
    <a class="hub-link" href="${item.link}" target="_blank" rel="noreferrer">Abrir integración →</a>`;
}

/* ─── RENDER: BUDGET ESTIMATOR ───────────────────────── */
function getBudgetServices() {
  return serviceCategories.flatMap(cat => cat.services.map(svc => ({
    ...svc,
    catId: cat.id,
    catLabel: cat.label,
    catColor: cat.color,
    price: budgetPrices[svc.name],
  }))).filter(svc => svc.price);
}

function formatMoney(value) {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value);
}

function getBudgetTotals() {
  const services = getBudgetServices().filter(svc => budgetState.selected.has(svc.name));
  const scope = budgetOptions.scope.find(o => o.id === budgetState.scope) || budgetOptions.scope[1];
  const timing = budgetOptions.timing.find(o => o.id === budgetState.timing) || budgetOptions.timing[0];
  const base = services.reduce((acc, svc) => ({
    min: acc.min + svc.price[0],
    max: acc.max + svc.price[1],
  }), { min: 0, max: 0 });
  const multiplier = scope.multiplier * timing.multiplier;

  return {
    services,
    scope,
    timing,
    min: Math.round(base.min * multiplier),
    max: Math.round(base.max * multiplier),
  };
}

function renderOptionGroup(type, options) {
  return `
    <div class="budget-toggle-group" role="group" aria-label="${type === "scope" ? "Alcance" : "Tiempo"}">
      ${options.map(option => `
        <button class="budget-toggle${budgetState[type] === option.id ? " is-active" : ""}" type="button" data-budget-option="${type}" data-option="${option.id}">
          <span>${option.label}</span>
          <small>${option.note}</small>
        </button>
      `).join("")}
    </div>`;
}

function renderBudgetEstimator() {
  if (!budgetEstimator) return;

  const allServices = getBudgetServices();
  const totals = getBudgetTotals();
  const summary = totals.services.length
    ? `${formatMoney(totals.min)} - ${formatMoney(totals.max)}`
    : "Selecciona servicios";

  budgetEstimator.innerHTML = `
    <div class="budget-dashboard" aria-live="polite">
      <div class="budget-dashboard-head">
        <div>
          <span class="budget-label">Presupuesto guiado</span>
          <h3>Arma tu paquete</h3>
        </div>
        <span class="budget-count">${totals.services.length} seleccionados</span>
      </div>

      <details class="budget-picker budget-step" data-budget-services-details ${budgetState.servicesOpen ? "open" : ""}>
        <summary class="budget-panel-head budget-picker-trigger">
          <span class="budget-picker-copy">
            <span class="budget-label">1. Servicios</span>
            <span class="budget-picker-title">Elige qué necesita tu proyecto</span>
            <small>${budgetState.servicesOpen ? "Lista desplegada. Toca para cerrar." : "Toca para desplegar la lista de servicios."}</small>
          </span>
          <span class="budget-picker-actions">
            <span class="budget-step-status">${totals.services.length} elegidos</span>
            <span class="budget-dropdown-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>
            </span>
          </span>
        </summary>
        <div class="budget-service-list">
          ${allServices.map(svc => `
            <label class="budget-service${budgetState.selected.has(svc.name) ? " is-selected" : ""}">
              <input type="checkbox" value="${svc.name}" data-budget-service ${budgetState.selected.has(svc.name) ? "checked" : ""}>
              <span class="budget-service-mark"></span>
              <span class="budget-service-main">
                <span class="budget-service-name">${svc.name}</span>
                <span class="budget-service-meta">${svc.catLabel} · ${svc.level} · ${formatMoney(svc.price[0])} - ${formatMoney(svc.price[1])}</span>
              </span>
            </label>
          `).join("")}
        </div>
      </details>

      <details class="budget-step" data-budget-adjustments-details ${budgetState.adjustmentsOpen ? "open" : ""}>
        <summary class="budget-panel-head budget-picker-trigger">
          <span class="budget-picker-copy">
            <span class="budget-label">2. Ajustes</span>
            <span class="budget-picker-title">Define alcance y timing</span>
            <small>${budgetState.adjustmentsOpen ? "Ajustes desplegados. Toca para cerrar." : "Toca para ajustar alcance, urgencia y prioridad."}</small>
          </span>
          <span class="budget-picker-actions">
            <span class="budget-step-status">${totals.scope.label} · ${totals.timing.label}</span>
            <span class="budget-dropdown-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>
            </span>
          </span>
        </summary>
        <div class="budget-adjustments-body">
          <div class="budget-control">
            <p>Alcance</p>
            ${renderOptionGroup("scope", budgetOptions.scope)}
          </div>

          <div class="budget-control">
            <p>Tiempo</p>
            ${renderOptionGroup("timing", budgetOptions.timing)}
          </div>
        </div>
      </details>

      <div class="budget-total">
        <span>Presupuesto aprox.</span>
        <strong>${summary}</strong>
        <small>Rango orientativo antes de revisar brief, locaciones, talento externo y calendario final.</small>
      </div>

      <div class="budget-breakdown">
        ${totals.services.length ? totals.services.map(svc => `
          <div>
            <span>${svc.name}</span>
            <strong>${formatMoney(svc.price[0])} - ${formatMoney(svc.price[1])}</strong>
          </div>
        `).join("") : `<p>Elige al menos un servicio para generar el resumen.</p>`}
      </div>

      <button class="button primary budget-send" type="button" data-budget-send ${totals.services.length ? "" : "disabled"}>Enviar resumen al formulario</button>
    </div>`;
}

function setupBudgetEstimator() {
  if (!budgetEstimator) return;

  budgetEstimator.addEventListener("toggle", e => {
    const details = e.target.closest?.("[data-budget-services-details]");
    if (details) {
      budgetState.servicesOpen = details.open;
      const hint = details.querySelector(".budget-picker-copy small");
      if (hint) hint.textContent = details.open
        ? "Lista desplegada. Toca para cerrar."
        : "Toca para desplegar la lista de servicios.";
      return;
    }

    const adjustments = e.target.closest?.("[data-budget-adjustments-details]");
    if (!adjustments) return;
    budgetState.adjustmentsOpen = adjustments.open;
    const hint = adjustments.querySelector(".budget-picker-copy small");
    if (hint) hint.textContent = adjustments.open
      ? "Ajustes desplegados. Toca para cerrar."
      : "Toca para ajustar alcance, urgencia y prioridad.";
  }, true);

  budgetEstimator.addEventListener("change", e => {
    const input = e.target.closest("[data-budget-service]");
    if (!input) return;
    budgetState.servicesOpen = Boolean(budgetEstimator.querySelector("[data-budget-services-details]")?.open);
    budgetState.adjustmentsOpen = Boolean(budgetEstimator.querySelector("[data-budget-adjustments-details]")?.open);
    if (input.checked) budgetState.selected.add(input.value);
    else budgetState.selected.delete(input.value);
    renderBudgetEstimator();
  });

  budgetEstimator.addEventListener("click", e => {
    const option = e.target.closest("[data-budget-option]");
    if (option) {
      budgetState.servicesOpen = Boolean(budgetEstimator.querySelector("[data-budget-services-details]")?.open);
      budgetState.adjustmentsOpen = Boolean(budgetEstimator.querySelector("[data-budget-adjustments-details]")?.open);
      budgetState[option.dataset.budgetOption] = option.dataset.option;
      renderBudgetEstimator();
      return;
    }

    const send = e.target.closest("[data-budget-send]");
    if (!send) return;
    const totals = getBudgetTotals();
    if (!totals.services.length) return;

    const select = contactForm?.querySelector("select[name='project']");
    const msg = contactForm?.querySelector("textarea[name='message']");
    const contact = document.getElementById("contacto");
    const servicesText = totals.services.map(svc => `- ${svc.name} (${svc.catLabel})`).join("\n");

    if (select) select.value = totals.services.length > 1 ? "Paquete completo" : ({
      musica: "Producción musical",
      audiovisual: "Contenido audiovisual",
      branding: "Asesoría artística",
      distribucion: "Distribución y lanzamiento",
    }[totals.services[0].catId] || "Paquete completo");

    if (msg) {
      msg.value = `Hola, me interesa este presupuesto aproximado:\n${servicesText}\n\nAlcance: ${totals.scope.label}\nTiempo: ${totals.timing.label}\nRango estimado: ${formatMoney(totals.min)} - ${formatMoney(totals.max)}\n\nMe gustaría revisar una propuesta final.`;
    }

    if (contact) contact.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

/* ─── INTERACTIONS ───────────────────────────────────── */
function setupInteractions() {
  const onScroll=()=>header.classList.toggle("is-scrolled",window.scrollY>24);
  window.addEventListener("scroll",onScroll,{passive:true});
  onScroll();

  menuToggle.addEventListener("click",()=>{
    const open=document.body.classList.toggle("menu-open");
    menuToggle.setAttribute("aria-label",open?"Cerrar menú":"Abrir menú");
  });

  document.querySelectorAll(".nav a").forEach(link=>{
    link.addEventListener("click",()=>{
      document.body.classList.remove("menu-open");
      menuToggle.setAttribute("aria-label","Abrir menú");
    });
  });

  hubTabs.addEventListener("click",e=>{
    const btn=e.target.closest("[data-hub]");
    if(!btn)return;
    activeHub=Number(btn.dataset.hub);
    renderHub();
  });

  contactForm.addEventListener("submit",e=>{
    e.preventDefault();
    const data=new FormData(contactForm);
    const subject=encodeURIComponent(`Nuevo proyecto Creative Hub: ${data.get("project")}`);
    const body=encodeURIComponent(`Nombre: ${data.get("name")}\nProyecto: ${data.get("project")}\nMensaje: ${data.get("message")}`);
    formStatus.innerHTML=`Solicitud lista. <a class="hub-link" href="${links.email}?subject=${subject}&body=${body}">Enviar por correo →</a>`;
  });

  if("IntersectionObserver" in window){
    const obs=new IntersectionObserver(entries=>{
      entries.forEach(en=>{if(en.isIntersecting){en.target.classList.add("in-view");obs.unobserve(en.target);}});
    },{threshold:0.08});
    document.querySelectorAll(".section,.contact").forEach(s=>obs.observe(s));
  }
}

/* ─── INIT ───────────────────────────────────────────── */
renderServiceCategories();
renderBudgetEstimator();
renderFilters();
renderWork();
renderTeam();
renderHub();
setupBudgetEstimator();
setupInteractions();
