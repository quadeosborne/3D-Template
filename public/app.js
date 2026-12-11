(function () {
  const projects = {
    lumina: {
      title: "Lumina Studio",
      meta: "Product & WebGL — 2026",
      summary:
        "A browser-based lighting simulator built for industrial designers to preview surface reflections, materials, and shadow falloff in real time.",
      challenge:
        "Desktop rendering tools took minutes per preview and made quick client reviews difficult on laptops and tablets.",
      outcome:
        "Delivered a 60fps browser viewport with drag-and-drop light rigs, cutting early concept review cycles in half.",
    },
    meridian: {
      title: "Meridian Audio",
      meta: "Design System — 2025",
      summary:
        "A unified component library and spatial mixing canvas for a collaborative browser-based podcast studio.",
      challenge:
        "Three product squads were shipping mismatched controls, creating inconsistent keyboard shortcuts and accessibility gaps.",
      outcome:
        "Built 38 accessible primitives with shared design tokens, reducing new feature UI build time by 40%.",
    },
    fieldnote: {
      title: "Fieldnote",
      meta: "Web App — 2025",
      summary:
        "An offline-first research notebook engineered for fast keyboard capture, instant full-text search, and clean markdown export.",
      challenge:
        "Field researchers needed a reliable writing tool that worked without a network connection and synced cleanly later.",
      outcome:
        "Shipped a lightweight local-first app with sub-20ms search across thousands of notes and zero data loss.",
    },
  };

  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Theme toggle with saved preference
  const themeBtn = document.getElementById("theme-toggle");
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeBtn) {
      themeBtn.textContent = theme === "dark" ? "Light" : "Dark";
      themeBtn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    }
  }

  applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      localStorage.setItem("theme", next);
      applyTheme(next);
    });
  }

  const modal = document.getElementById("project-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalMeta = document.getElementById("modal-meta");
  const modalSummary = document.getElementById("modal-summary");
  const modalChallenge = document.getElementById("modal-challenge");
  const modalOutcome = document.getElementById("modal-outcome");

  function openProject(id) {
    const item = projects[id];
    if (!item || !modal) return;
    modalTitle.textContent = item.title;
    modalMeta.textContent = item.meta;
    modalSummary.textContent = item.summary;
    modalChallenge.textContent = item.challenge;
    modalOutcome.textContent = item.outcome;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = modal.querySelector(".modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".open-project-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      openProject(btn.getAttribute("data-project"));
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");
  if (form && statusEl) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.elements.name.value.trim();
      const email = form.elements.email.value.trim();
      const message = form.elements.message.value.trim();

      if (!name || !email || !message) {
        statusEl.textContent = "Please fill in all fields.";
        return;
      }

      statusEl.textContent = "This form is a demo. Connect a form handler to send messages.";
    });
  }
})();
