let portfolioState = null;
let activeHighlightIndex = 3;
let activePillarIndex = 0;
let activeFilter = "all";

const CARD_ICONS = {
  "python-sql":
    '<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
  "web-dev":
    '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/></svg>',
  "locker-project":
    '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
  typewriting:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="6" width="20" height="12" rx="2"/><line x1="6" y1="10" x2="6" y2="10"/><line x1="10" y1="10" x2="10" y2="10"/><line x1="14" y1="10" x2="14" y2="10"/><line x1="18" y1="10" x2="18" y2="10"/><line x1="7" y1="14" x2="17" y2="14"/></svg>',
  abacus:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M6 20v-2a6 6 0 0 1 12 0v2"/></svg>',
};

const FALLBACK_DATA = {
  profile: {
    objective:
      "Motivated M.Sc. Computer Science student seeking an entry-level opportunity to apply academic knowledge, programming skills, and problem-solving abilities while contributing to organizational goals and continuing to learn and grow professionally.",
    linkedin: "https://linkedin.com/in/gayathri-mathiyalagan-9523b7342",
    github: "https://github.com/gayathrimathiyalagan5-cloud",
    location: "Pattukkottai, Tamil Nadu",
    phone: "+91 7550143620",
    email: "gayathrimathiyalagan5@gmail.com",
  },
  highlights: [
    { id: "python-sql", title: "PYTHON & SQL", subtitle: "Core Programming", summary: "Python and SQL programming fundamentals." },
    { id: "web-dev", title: "WEB STACK", subtitle: "HTML, CSS & JS", summary: "Responsive web pages with HTML, CSS, and JavaScript." },
    { id: "locker-project", title: "LOCKER SYSTEM", subtitle: "Academic Project", summary: "Automated Bank Locker System web application." },
    { id: "typewriting", title: "TYPEWRITING", subtitle: "45 WPM First Class", summary: "First Class in Senior Grade Typewriting (English, 45 WPM), Tamil Nadu (2024)." },
    { id: "abacus", title: "ABACUS LEVEL V", subtitle: "Bright Brain Cert.", summary: "Bright Brain Abacus Level V Certification." },
  ],
  pillars: [
    {
      label: "Academic\nFoundation",
      heading: "Steady Computer Science Progression",
      description:
        "Pursuing M.Sc. Computer Science (2025-2027) at Shrimati Indira Gandhi College, Tiruchirappalli (Bharathidasan University), following B.Sc. Computer Science (2022-2025) at A.V.V.M. Sri Pushpam College, Poondi, Thanjavur with 84.57%.",
    },
    {
      label: "Analytical\nMindset",
      heading: "Structured Problem Solving",
      description:
        "Analytical thinking, problem solving, critical decision-making, adaptability, learning agility, and time and priority management.",
    },
    {
      label: "Certifications &\nAchievements",
      heading: "Verified Milestones & Events",
      description:
        "Bright Brain Abacus Level V, Senior Grade Typewriting English 45 WPM First Class (2024), SPIBA 2025, Web Warriors 2K23, and PECSAM 2K23.",
    },
  ],
  education_timeline: [
    { period: "2025-2027", degree: "M.Sc. Computer Science", institution: "Shrimati Indira Gandhi College, Tiruchirappalli", meta: "Bharathidasan University | Pursuing" },
    { period: "2022-2025", degree: "B.Sc. Computer Science", institution: "A.V.V.M. Sri Pushpam College, Poondi, Thanjavur", meta: "Percentage: 84.57%" },
    { period: "2022", degree: "HSC (Class XII)", institution: "Sri Krishna Matriculation Higher Secondary School", meta: "76.5%" },
    { period: "2020", degree: "SSLC (Class X)", institution: "Sri Krishna Matriculation Higher Secondary School", meta: "91.8%" },
  ],
  featured_cards: [
    {
      title: "AUTOMATED BANK LOCKER SYSTEM",
      description:
        "Developed a web-based application using HTML, CSS, JavaScript, and PHP to manage bank locker allocation and security requirements while reducing manual work.",
      target: "#skills-grid",
    },
    {
      title: "ACADEMIC & TECHNICAL MILESTONES",
      description:
        "Participated in SPIBA 2025, Web Warriors 2K23, and PECSAM 2K23; earned Bright Brain Abacus Level V and Senior Grade Typewriting (45 WPM, 2024).",
      target: "#contact",
    },
  ],
  outlined_blocks: [
    {
      title: "PROGRAMMING & WEB",
      category: "skills",
      details: "Python, SQL, HTML, CSS, JavaScript.",
      flipNote: "Focused on clean UI structure, relational queries, and structured logic.",
    },
    {
      title: "OFFICE PRODUCTIVITY",
      category: "skills",
      details: "MS Word, MS Excel, Microsoft PowerPoint.",
      flipNote: "Documentation, data sheets, and academic presentations.",
    },
    {
      title: "BANK LOCKER PROJECT",
      category: "project",
      details: "Automated Bank Locker System web application.",
      flipNote: "Streamlines locker assignment and verification workflows.",
    },
    {
      title: "CORE COMPETENCIES",
      category: "skills",
      details: "Analytical thinking, problem solving, critical decision-making, adaptability.",
      flipNote: "Consistent learning agility and time priority management.",
    },
    {
      title: "ACADEMIC RECORDS",
      category: "project",
      details: "M.Sc. CS (2025-2027), B.Sc. CS (84.57%), HSC (76.5%), SSLC (91.8%).",
      flipNote: "Bharathidasan University & A.V.V.M. Sri Pushpam College.",
    },
    {
      title: "CERTIFICATIONS & EVENTS",
      category: "certs",
      details: "Abacus Level V, Typewriting 45 WPM First Class (2024), Symposiums.",
      flipNote: "SPIBA 2025, Web Warriors 2K23, and PECSAM 2K23.",
    },
  ],
};

async function loadPortfolio() {
  try {
    const res = await fetch("/api/portfolio");
    portfolioState = res.ok ? await res.json() : FALLBACK_DATA;
  } catch {
    portfolioState = FALLBACK_DATA;
  }

  renderFiveCards();
  renderPillars();
  renderTimeline();
  renderFeaturedSection();
  renderOutlinedGrid();
  animateCounters();
}

function animateCounters() {
  const els = document.querySelectorAll(".count-num");
  const duration = 1100;

  els.forEach((el) => {
    const target = parseFloat(el.dataset.target || "0");
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      const formatted = decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString();
      el.textContent = `${prefix}${formatted}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  });
}

function renderFiveCards() {
  const grid = document.getElementById("fiveCardGrid");
  const caption = document.getElementById("activeCardCaption");
  if (!grid || !caption) return;
  grid.innerHTML = "";

  portfolioState.highlights.forEach((item, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `strip-card ${idx === activeHighlightIndex ? "active" : ""}`;
    const iconSvg = CARD_ICONS[item.id] || CARD_ICONS["web-dev"];
    btn.innerHTML = `
      ${iconSvg}
      <strong>${item.title}</strong>
      <small>${item.subtitle}</small>
      <span class="strip-dot">&rarr;</span>
    `;
    btn.addEventListener("click", () => {
      activeHighlightIndex = idx;
      renderFiveCards();
    });
    grid.appendChild(btn);
  });

  caption.textContent = portfolioState.highlights[activeHighlightIndex]?.summary || "";
}

function renderPillars() {
  const tabsEl = document.getElementById("pillarTabs");
  if (!tabsEl) return;
  tabsEl.innerHTML = "";

  portfolioState.pillars.forEach((pillar, idx) => {
    const tab = document.createElement("button");
    tab.type = "button";
    tab.role = "tab";
    tab.ariaSelected = idx === activePillarIndex;
    tab.className = `pillar-tab ${idx === activePillarIndex ? "active" : ""}`;
    tab.textContent = pillar.label;
    tab.addEventListener("click", () => {
      activePillarIndex = idx;
      renderPillars();
    });
    tabsEl.appendChild(tab);
  });

  const current = portfolioState.pillars[activePillarIndex];
  document.getElementById("pillarHeading").textContent = current.heading;
  document.getElementById("pillarDescription").textContent = current.description;
}

function renderTimeline() {
  const container = document.getElementById("educationTimeline");
  if (!container) return;
  container.innerHTML = "";
  (portfolioState.education_timeline || []).forEach((edu) => {
    const div = document.createElement("div");
    div.className = "timeline-item";
    div.innerHTML = `
      <span class="timeline-year">${edu.period}</span>
      <strong>${edu.degree}</strong>
      <small>${edu.institution}</small>
      <div class="timeline-meta">${edu.meta}</div>
    `;
    container.appendChild(div);
  });
}

function renderFeaturedSection() {
  const { profile, featured_cards } = portfolioState;
  document.getElementById("objectiveCopy").textContent = profile.objective;
  document.getElementById("linkedinLink").href = profile.linkedin;
  document.getElementById("githubLink").href = profile.github;
  document.getElementById("footerLinkedin").href = profile.linkedin;
  document.getElementById("footerGithub").href = profile.github;

  const cardsWrap = document.getElementById("featuredCardsGrid");
  if (!cardsWrap) return;
  cardsWrap.innerHTML = "";

  featured_cards.forEach((card) => {
    const article = document.createElement("article");
    article.className = "feature-card";
    article.innerHTML = `
      <div>
        <h3>${card.title}</h3>
        <p>${card.description}</p>
      </div>
      <a href="${card.target}" class="circle-arrow" aria-label="Jump to ${card.title}">&rarr;</a>
    `;
    cardsWrap.appendChild(article);
  });
}

function renderOutlinedGrid() {
  const grid = document.getElementById("outlinedCardsGrid");
  if (!grid) return;
  grid.innerHTML = "";

  const filtered = portfolioState.outlined_blocks.filter(
    (b) => activeFilter === "all" || b.category === activeFilter
  );

  filtered.forEach((block) => {
    const card = document.createElement("div");
    card.className = "flip-card";
    card.tabIndex = 0;
    card.innerHTML = `
      <div class="flip-card-inner">
        <div class="flip-face flip-front">
          <div>
            <h3>${block.title}</h3>
            <p>${block.details}</p>
          </div>
          <span class="flip-hint">Hover or click to flip &rarr;</span>
        </div>
        <div class="flip-face flip-back">
          <strong>Key Highlight</strong>
          <p>${block.flipNote || block.details}</p>
        </div>
      </div>
    `;
    card.addEventListener("click", () => card.classList.toggle("is-flipped"));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        card.classList.toggle("is-flipped");
      }
    });
    grid.appendChild(card);
  });

  const { location, phone, email } = portfolioState.profile;
  document.getElementById("contactMeta").textContent = `${location} • ${phone} • ${email}`;
}

document.getElementById("filterPills").addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-pill");
  if (!btn) return;
  activeFilter = btn.dataset.filter;
  document.querySelectorAll(".filter-pill").forEach((el) => el.classList.remove("active"));
  btn.classList.add("active");
  renderOutlinedGrid();
});

document.getElementById("copyEmailBtn").addEventListener("click", async (e) => {
  const email = portfolioState?.profile?.email || "gayathrimathiyalagan5@gmail.com";
  try {
    await navigator.clipboard.writeText(email);
    e.target.textContent = "Copied!";
    setTimeout(() => (e.target.textContent = "Copy Email"), 1800);
  } catch {
    e.target.textContent = email;
  }
});

document.getElementById("printResumeBtn").addEventListener("click", () => {
  window.print();
});

document.getElementById("contactForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const statusEl = document.getElementById("formStatus");
  const payload = {
    name: document.getElementById("senderName").value.trim(),
    email: document.getElementById("senderEmail").value.trim(),
    message: document.getElementById("senderMessage").value.trim(),
  };

  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    statusEl.textContent = res.ok ? data.detail : data.detail || "Unable to send message.";
    if (res.ok) e.target.reset();
  } catch {
    statusEl.textContent = "Message saved locally in preview mode.";
    e.target.reset();
  }
});

loadPortfolio();