tailwind.config = {
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        primary: {
          50: "rgb(var(--accent-50) / <alpha-value>)",
          100: "rgb(var(--accent-100) / <alpha-value>)",
          200: "rgb(var(--accent-200) / <alpha-value>)",
          300: "rgb(var(--accent-300) / <alpha-value>)",
          400: "rgb(var(--accent-400) / <alpha-value>)",
          500: "rgb(var(--accent-500) / <alpha-value>)",
          600: "rgb(var(--accent-600) / <alpha-value>)",
          700: "rgb(var(--accent-700) / <alpha-value>)",
          800: "rgb(var(--accent-800) / <alpha-value>)",
          900: "rgb(var(--accent-900) / <alpha-value>)",
          950: "rgb(var(--accent-950) / <alpha-value>)",
        },
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.08)",
        darksoft: "0 10px 30px rgba(0,0,0,0.55)",
      }
    },
  },
};

const ACCENT_THEMES = {
  blue: {
    label: "Cobalt Blue",
    vars: {
      50: "239 246 255", 100: "219 234 254", 200: "191 219 254", 300: "147 197 253",
      400: "96 165 250", 500: "59 130 246", 600: "37 99 235", 700: "29 78 216",
      800: "30 64 175", 900: "30 58 138", 950: "23 37 84",
    },
  },
  red: {
    label: "F1 Crimson",
    vars: {
      50: "254 242 242", 100: "254 226 226", 200: "254 202 202", 300: "252 165 165",
      400: "248 113 113", 500: "239 68 68", 600: "220 38 38", 700: "185 28 28",
      800: "153 27 27", 900: "127 29 29", 950: "69 10 10",
    },
  },
  emerald: {
    label: "Cyber Emerald",
    vars: {
      50: "236 253 245", 100: "209 250 229", 200: "167 243 208", 300: "110 231 183",
      400: "52 211 153", 500: "16 185 129", 600: "5 150 105", 700: "4 120 87",
      800: "6 95 70", 900: "6 78 59", 950: "2 44 34",
    },
  },
  violet: {
    label: "Neon Violet",
    vars: {
      50: "245 243 255", 100: "237 233 254", 200: "221 214 254", 300: "196 181 253",
      400: "167 139 250", 500: "139 92 246", 600: "124 58 237", 700: "109 40 217",
      800: "91 33 182", 900: "76 29 149", 950: "46 16 101",
    },
  },
  amber: {
    label: "Pitlane Amber",
    vars: {
      50: "255 251 235", 100: "254 243 199", 200: "253 230 138", 300: "252 211 77",
      400: "251 191 36", 500: "245 158 11", 600: "217 119 6", 700: "180 83 9",
      800: "146 64 14", 900: "120 53 15", 950: "69 26 3",
    },
  },
};

function applyAccentTheme(name, persist = false) {
  const theme = ACCENT_THEMES[name] || ACCENT_THEMES.blue;
  const rootStyle = document.documentElement.style;
  Object.entries(theme.vars).forEach(([shade, rgb]) => {
    rootStyle.setProperty(`--accent-${shade}`, rgb);
  });
  if (persist) {
    localStorage.setItem("accent", name);
  }
  document.querySelectorAll(".accent-dot").forEach((dot) => {
    dot.classList.toggle("active", dot.dataset.accent === name);
  });
  return theme.label;
}

applyAccentTheme(localStorage.getItem("accent") || "blue", false);

// Apply stored or preferred dark mode early to avoid flash
if (
  localStorage.getItem("theme") === "dark" ||
  (!localStorage.getItem("theme") && window.matchMedia("(prefers-color-scheme: dark)").matches)
) {
  document.documentElement.classList.add("dark");
}

document.addEventListener("DOMContentLoaded", () => {
  // Elements
  const header = document.getElementById("main-header");
  const navContainer = document.getElementById("nav-container");
  const scrollProgress = document.getElementById("scroll-progress");
  const mobileMenuButton = document.getElementById("mobile-menu-button");
  const mobileMenuIcon = document.getElementById("mobile-menu-icon");
  const mobileMenu = document.getElementById("mobile-menu");
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const backToTop = document.getElementById("back-to-top");

  // Sync theme icon on load
  if (document.documentElement.classList.contains("dark")) {
    themeIcon.classList.replace("fa-moon", "fa-sun");
  }

  themeToggle.addEventListener("click", () => {
    document.documentElement.classList.toggle("dark");

    if (document.documentElement.classList.contains("dark")) {
      localStorage.setItem("theme", "dark");
      themeIcon.classList.replace("fa-moon", "fa-sun");
    } else {
      localStorage.setItem("theme", "light");
      themeIcon.classList.replace("fa-sun", "fa-moon");
    }
  });

  // Mobile Menu Drawer
  let isMenuOpen = false;

  function setMobileMenu(open) {
    isMenuOpen = open;
    mobileMenuButton.setAttribute("aria-expanded", String(open));

    if (open) {
      mobileMenu.classList.remove("hidden");
      mobileMenuIcon.classList.replace("fa-bars", "fa-xmark");
      setTimeout(() => {
        mobileMenu.classList.remove("opacity-0", "-translate-y-4", "scale-95");
        mobileMenu.classList.add("opacity-100", "translate-y-0", "scale-100");
      }, 10);
    } else {
      mobileMenu.classList.remove("opacity-100", "translate-y-0", "scale-100");
      mobileMenu.classList.add("opacity-0", "-translate-y-4", "scale-95");
      mobileMenuIcon.classList.replace("fa-xmark", "fa-bars");

      setTimeout(() => {
        if (!isMenuOpen) {
          mobileMenu.classList.add("hidden");
        }
      }, 300);
    }
  }

  mobileMenuButton.addEventListener("click", (e) => {
    e.stopPropagation();
    setMobileMenu(!isMenuOpen);
  });

  document.querySelectorAll(".mobile-link").forEach((link) => {
    link.addEventListener("click", () => setMobileMenu(false));
  });

  document.addEventListener("click", (e) => {
    if (isMenuOpen && !header.contains(e.target)) {
      setMobileMenu(false);
    }
  });

  // Scroll Progress, Dynamic Morphing Nav & Back To Top Ring
  const backToTopRing = document.getElementById("back-to-top-ring");

  function handleScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(Math.max((scrollTop / docHeight) * 100, 0), 100) : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${progress}%`;
    }

    if (backToTopRing) {
      const circumference = 125.6;
      backToTopRing.style.strokeDashoffset = `${circumference - (progress / 100) * circumference}`;
    }

    if (navContainer) {
      navContainer.classList.toggle("nav-scrolled", scrollTop > 36);
    }

    if (scrollTop > 300) {
      backToTop.classList.remove("hidden");
    } else {
      backToTop.classList.add("hidden");
    }
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Accent Color Switcher Popover
  const accentToggle = document.getElementById("accent-toggle");
  const accentMenu = document.getElementById("accent-menu");
  const activeAccentName = localStorage.getItem("accent") || "blue";
  applyAccentTheme(activeAccentName, false);

  if (accentToggle && accentMenu) {
    accentToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const isHidden = accentMenu.classList.toggle("hidden");
      accentToggle.setAttribute("aria-expanded", String(!isHidden));
    });

    document.querySelectorAll(".accent-dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        const label = applyAccentTheme(dot.dataset.accent, true);
        accentMenu.classList.add("hidden");
        accentToggle.setAttribute("aria-expanded", "false");
        showToast(`Accent changed to ${label}`);
      });
    });

    document.addEventListener("click", (e) => {
      if (!accentMenu.classList.contains("hidden") && !accentMenu.contains(e.target) && !accentToggle.contains(e.target)) {
        accentMenu.classList.add("hidden");
        accentToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Active Navbar Link Tracking + Sliding Pill Indicator
  const desktopNav = document.getElementById("desktop-nav");
  const navPillIndicator = document.getElementById("nav-pill-indicator");
  const mobileCurrentSection = document.getElementById("mobile-current-section");
  const navLinks = document.querySelectorAll(".nav-link");
  const mobileLinks = document.querySelectorAll(".mobile-link[data-section]");
  const sections = document.querySelectorAll("section[id]");

  const sectionLabels = {
    home: "Home",
    about: "About",
    skills: "Skills",
    projects: "Projects",
    lab: "Lab",
    contact: "Contact",
  };

  function moveNavPill(targetLink) {
    if (!navPillIndicator || !targetLink || window.innerWidth < 768) return;
    navPillIndicator.style.left = `${targetLink.offsetLeft}px`;
    navPillIndicator.style.width = `${targetLink.offsetWidth}px`;
  }

  function getActiveNavLink() {
    return document.querySelector(".nav-link.active") || navLinks[0];
  }

  function setActiveNav(sectionId) {
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.dataset.section === sectionId);
    });
    mobileLinks.forEach((link) => {
      link.classList.toggle("active", link.dataset.section === sectionId);
    });
    if (mobileCurrentSection) {
      const labelSpan = mobileCurrentSection.querySelector("span:last-child");
      if (labelSpan) {
        labelSpan.textContent = sectionLabels[sectionId] || "Home";
      }
    }
    moveNavPill(getActiveNavLink());
  }

  if (desktopNav) {
    navLinks.forEach((link) => {
      link.addEventListener("mouseenter", () => moveNavPill(link));
    });
    desktopNav.addEventListener("mouseleave", () => moveNavPill(getActiveNavLink()));
  }

  window.addEventListener("resize", () => moveNavPill(getActiveNavLink()));
  if (navContainer) {
    navContainer.addEventListener("transitionend", () => moveNavPill(getActiveNavLink()));
  }
  requestAnimationFrame(() => moveNavPill(getActiveNavLink()));

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveNav(entry.target.id);
        }
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );

  sections.forEach((section) => sectionObserver.observe(section));

  // Reveal Animation
  const reveals = document.querySelectorAll(".reveal");

  function revealOnScroll() {
    const windowHeight = window.innerHeight;
    reveals.forEach((el) => {
      const elementTop = el.getBoundingClientRect().top;
      if (elementTop < windowHeight - 90) {
        el.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", revealOnScroll, { passive: true });
  revealOnScroll();

  // About Me Interactive Tabs
  const aboutTabButtons = document.querySelectorAll(".about-tab-btn");
  const aboutPanels = document.querySelectorAll(".about-tab-panel");

  aboutTabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.aboutTab;

      aboutTabButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      aboutPanels.forEach((panel) => {
        if (panel.id === `about-panel-${target}`) {
          panel.classList.remove("hidden", "tab-fade");
          void panel.offsetWidth;
          panel.classList.add("tab-fade");
        } else {
          panel.classList.add("hidden");
        }
      });
    });
  });

  // Skills Category Filter
  const skillFilterButtons = document.querySelectorAll(".skill-filter-btn");
  const skillCards = document.querySelectorAll("[data-skill-category]");
  const skillsGrid = document.getElementById("skills-grid");

  skillFilterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.skillFilter;

      skillFilterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      if (skillsGrid) {
        skillsGrid.classList.toggle("md:grid-cols-2", filter === "all");
        skillsGrid.classList.toggle("max-w-2xl", filter !== "all");
        skillsGrid.classList.toggle("mx-auto", filter !== "all");
      }

      skillCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.skillCategory === filter;
        if (matches) {
          card.classList.remove("hidden", "tab-fade");
          card.classList.add("active", "bar-ready");
          void card.offsetWidth;
          card.classList.add("tab-fade");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // Projects Filter + Asymmetric Bento / Balanced Layout
  const projectFilterButtons = document.querySelectorAll(".project-filter-btn");
  const projectCards = document.querySelectorAll("[data-project-category]");

  projectFilterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.projectFilter;

      projectFilterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      projectCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.projectCategory === filter;
        const defaultSpan = card.dataset.bentoSpan || "md:col-span-6";

        card.classList.remove("md:col-span-7", "md:col-span-5", "md:col-span-6");
        card.classList.add(filter === "all" ? defaultSpan : "md:col-span-6");

        if (matches) {
          card.classList.remove("hidden", "tab-fade");
          card.classList.add("active");
          void card.offsetWidth;
          card.classList.add("tab-fade");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // Project Quick-View Modal with Prev / Next Navigation
  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");
  const modalImage = document.getElementById("modal-image");
  const modalCategory = document.getElementById("modal-category");
  const modalCounter = document.getElementById("modal-counter");
  const modalTitle = document.getElementById("modal-title");
  const modalDescription = document.getElementById("modal-description");
  const modalStack = document.getElementById("modal-stack");
  const modalDemo = document.getElementById("modal-demo");
  const modalGithub = document.getElementById("modal-github");
  const modalPrev = document.getElementById("modal-prev");
  const modalNext = document.getElementById("modal-next");
  const projectList = Array.from(projectCards);
  let currentProjectIndex = 0;

  function openProjectByIndex(index) {
    if (!modal || projectList.length === 0) return;
    currentProjectIndex = ((index % projectList.length) + projectList.length) % projectList.length;
    const card = projectList[currentProjectIndex];

    modalImage.src = card.dataset.image || "";
    modalImage.alt = card.dataset.title || "";
    modalCategory.textContent = card.dataset.category || "";
    if (modalCounter) {
      modalCounter.textContent = `${String(currentProjectIndex + 1).padStart(2, "0")} / ${String(projectList.length).padStart(2, "0")}`;
    }
    modalTitle.textContent = card.dataset.title || "";
    modalDescription.textContent = card.dataset.description || "";

    modalStack.innerHTML = "";
    (card.dataset.stack || "")
      .split(",")
      .filter(Boolean)
      .forEach((tech) => {
        const badge = document.createElement("span");
        badge.className =
          "px-3 py-1 text-xs rounded-full bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 font-medium";
        badge.textContent = tech.trim();
        modalStack.appendChild(badge);
      });

    if (card.dataset.demo) {
      modalDemo.href = card.dataset.demo;
      modalDemo.classList.remove("hidden");
    } else {
      modalDemo.classList.add("hidden");
    }

    modalGithub.href = card.dataset.github || "#";
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.classList.add("overflow-hidden");
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.classList.remove("overflow-hidden");
  }

  document.querySelectorAll(".project-detail-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest("[data-project-category]");
      const idx = projectList.indexOf(card);
      if (idx !== -1) openProjectByIndex(idx);
    });
  });

  if (modalPrev) modalPrev.addEventListener("click", () => openProjectByIndex(currentProjectIndex - 1));
  if (modalNext) modalNext.addEventListener("click", () => openProjectByIndex(currentProjectIndex + 1));

  if (modalClose) {
    modalClose.addEventListener("click", closeModal);
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });
  }

  // Command Palette Quick-Jump (Ctrl+K / Cmd+K)
  const commandPalette = document.getElementById("command-palette");
  const commandTrigger = document.getElementById("command-trigger");
  const mobileCommandTrigger = document.getElementById("mobile-command-trigger");
  const commandClose = document.getElementById("command-close");
  const commandInput = document.getElementById("command-input");
  const commandItems = Array.from(document.querySelectorAll(".command-item"));
  const commandEmpty = document.getElementById("command-empty");

  function getVisibleCommandItems() {
    return commandItems.filter((item) => !item.classList.contains("hidden"));
  }

  function setSelectedCommand(index) {
    const visible = getVisibleCommandItems();
    commandItems.forEach((item) => item.classList.remove("selected"));
    if (visible.length === 0) return;
    const clamped = ((index % visible.length) + visible.length) % visible.length;
    visible[clamped].classList.add("selected");
    visible[clamped].scrollIntoView({ block: "nearest" });
  }

  function openCommandPalette() {
    if (!commandPalette) return;
    if (isMenuOpen) setMobileMenu(false);
    commandPalette.classList.remove("hidden");
    commandPalette.classList.add("flex");
    document.body.classList.add("overflow-hidden");
    if (commandInput) {
      commandInput.value = "";
      filterCommandItems("");
      setTimeout(() => commandInput.focus(), 20);
    }
  }

  function closeCommandPalette() {
    if (!commandPalette) return;
    commandPalette.classList.add("hidden");
    commandPalette.classList.remove("flex");
    document.body.classList.remove("overflow-hidden");
  }

  function filterCommandItems(query) {
    const q = query.trim().toLowerCase();
    let visibleCount = 0;

    commandItems.forEach((item) => {
      const label = (item.dataset.cmdLabel || item.textContent || "").toLowerCase();
      const match = !q || label.includes(q);
      item.classList.toggle("hidden", !match);
      if (match) visibleCount++;
    });

    if (commandEmpty) {
      commandEmpty.classList.toggle("hidden", visibleCount > 0);
    }
    setSelectedCommand(0);
  }

  function executeCommandItem(item) {
    if (!item) return;
    const action = item.dataset.cmdAction || "";
    closeCommandPalette();

    if (action.startsWith("scroll:")) {
      const target = document.querySelector(action.replace("scroll:", ""));
      if (target) target.scrollIntoView({ behavior: "smooth" });
    } else if (action === "theme") {
      themeToggle.click();
    } else if (action.startsWith("accent:")) {
      const accentName = action.replace("accent:", "");
      const label = applyAccentTheme(accentName, true);
      showToast(`Accent changed to ${label}`);
    } else if (action.startsWith("copy:")) {
      const val = action.replace("copy:", "");
      if (navigator.clipboard) {
        navigator.clipboard.writeText(val).then(() => showToast(`Copied: ${val}`)).catch(() => {});
      }
    } else if (action.startsWith("link:")) {
      window.open(action.replace("link:", ""), "_blank", "noopener,noreferrer");
    }
  }

  if (commandTrigger) commandTrigger.addEventListener("click", openCommandPalette);
  if (mobileCommandTrigger) mobileCommandTrigger.addEventListener("click", openCommandPalette);
  if (commandClose) commandClose.addEventListener("click", closeCommandPalette);

  if (commandPalette) {
    commandPalette.addEventListener("click", (e) => {
      if (e.target === commandPalette) closeCommandPalette();
    });
  }

  if (commandInput) {
    commandInput.addEventListener("input", (e) => filterCommandItems(e.target.value));
    commandInput.addEventListener("keydown", (e) => {
      const visible = getVisibleCommandItems();
      const currentIdx = visible.findIndex((item) => item.classList.contains("selected"));

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedCommand(currentIdx + 1);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedCommand(currentIdx - 1);
      } else if (e.key === "Enter") {
        e.preventDefault();
        executeCommandItem(visible[currentIdx >= 0 ? currentIdx : 0]);
      }
    });
  }

  commandItems.forEach((item) => {
    item.addEventListener("click", () => executeCommandItem(item));
    item.addEventListener("mouseenter", () => {
      commandItems.forEach((i) => i.classList.remove("selected"));
      item.classList.add("selected");
    });
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (commandPalette && !commandPalette.classList.contains("hidden")) {
        closeCommandPalette();
      } else {
        openCommandPalette();
      }
      return;
    }

    if (e.key === "Escape") {
      if (commandPalette && !commandPalette.classList.contains("hidden")) {
        closeCommandPalette();
      }
      if (accentMenu && !accentMenu.classList.contains("hidden")) {
        accentMenu.classList.add("hidden");
      }
      if (isMenuOpen) setMobileMenu(false);
      if (modal && !modal.classList.contains("hidden")) closeModal();
    }

    if (modal && !modal.classList.contains("hidden")) {
      if (e.key === "ArrowLeft") openProjectByIndex(currentProjectIndex - 1);
      if (e.key === "ArrowRight") openProjectByIndex(currentProjectIndex + 1);
    }
  });

  // Reusable Toast Helper
  const toast = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove("translate-x-[150%]");
    toast.classList.add("translate-x-0");

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("translate-x-0");
      toast.classList.add("translate-x-[150%]");
    }, 2800);
  }

  // Hero: Interactive Spotlight & 3D Tilt Card
  const heroSection = document.getElementById("home");
  const heroSpotlight = document.getElementById("hero-spotlight");
  const heroVisualCard = document.getElementById("hero-visual-card");

  if (heroSection && heroSpotlight) {
    heroSection.addEventListener("mousemove", (e) => {
      const rect = heroSection.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      heroSpotlight.style.opacity = "1";
      heroSpotlight.style.background = `radial-gradient(520px circle at ${x}px ${y}px, rgb(var(--accent-500) / 0.14), transparent 70%)`;
    });

    heroSection.addEventListener("mouseleave", () => {
      heroSpotlight.style.opacity = "0";
    });
  }

  // Interactive Card Spotlight Sheen
  document.querySelectorAll(".bento-card, .skill-card, .project-card").forEach((card) => {
    card.classList.add("spotlight-card");
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  });

  // About Me: Interactive yusuf-cli Terminal
  const cliModeButtons = document.querySelectorAll(".cli-mode-btn");
  const cliViewJson = document.getElementById("cli-view-json");
  const cliViewTerminal = document.getElementById("cli-view-terminal");
  const cliForm = document.getElementById("cli-form");
  const cliInput = document.getElementById("cli-input");
  const cliOutput = document.getElementById("cli-output");

  cliModeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.cliMode;
      cliModeButtons.forEach((b) => {
        b.classList.remove("active");
        b.classList.add("text-neutral-400");
      });
      btn.classList.add("active");
      btn.classList.remove("text-neutral-400");

      if (cliViewJson && cliViewTerminal) {
        cliViewJson.classList.toggle("hidden", mode !== "json");
        cliViewTerminal.classList.toggle("hidden", mode !== "terminal");
        if (mode === "terminal" && cliInput) cliInput.focus();
      }
    });
  });

  function appendCliLine(html) {
    if (!cliOutput) return;
    const p = document.createElement("p");
    p.innerHTML = html;
    cliOutput.appendChild(p);
    cliOutput.scrollTop = cliOutput.scrollHeight;
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function runCliCommand(rawCmd) {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    const safeCmd = escapeHtml(cmd);
    appendCliLine(`<span class="text-primary-400">$</span> <span class="text-white">${safeCmd}</span>`);

    switch (cmd) {
      case "help":
        appendCliLine(`<span class="text-neutral-400">Commands:</span> whoami, stack, f1, projects, contact, theme, clear`);
        break;
      case "whoami":
        appendCliLine(`Moch Yusuf Firdaus — Grade 11 Software Engineering @ SMK Plus Pelita Nusantara.`);
        break;
      case "stack":
        appendCliLine(`Backend: <span class="text-emerald-400">PHP, MySQL, Laravel, Python</span> | UI: HTML, CSS, Tailwind, JS`);
        break;
      case "f1":
        appendCliLine(`<span class="text-red-400">Formula One Fan</span> — Inspired by race-grade precision, telemetry &amp; teamwork.`);
        break;
      case "projects":
        appendCliLine(`4 shipped: Digital Calculator, Digital Clock, QR Generator, Media GrabPro.`);
        break;
      case "contact":
        appendCliLine(`Email: <span class="text-primary-400">mochyusuffirdaus18@gmail.com</span> | West Java, ID`);
        break;
      case "theme":
        themeToggle.click();
        appendCliLine(`<span class="text-amber-400">Theme toggled!</span>`);
        break;
      case "clear":
        if (cliOutput) cliOutput.innerHTML = "";
        break;
      default:
        appendCliLine(`<span class="text-red-400">Command not found:</span> ${safeCmd}. Type <span class="text-white">help</span>.`);
    }
  }

  if (cliForm && cliInput) {
    cliForm.addEventListener("submit", (e) => {
      e.preventDefault();
      runCliCommand(cliInput.value);
      cliInput.value = "";
    });
  }

  document.querySelectorAll(".cli-cmd-btn").forEach((btn) => {
    btn.addEventListener("click", () => runCliCommand(btn.dataset.cliCmd || ""));
  });

  // Engineering Lab: Mode Tabs + Backend API Simulator + F1 Reaction Test
  const labTabButtons = document.querySelectorAll(".lab-tab-btn");
  const labPanels = document.querySelectorAll(".lab-panel");

  labTabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.labTab;
      labTabButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      labPanels.forEach((panel) => {
        if (panel.id === `lab-panel-${target}`) {
          panel.classList.remove("hidden", "tab-fade");
          void panel.offsetWidth;
          panel.classList.add("tab-fade");
        } else {
          panel.classList.add("hidden");
        }
      });
    });
  });

  // Lab 1: Backend API Simulator
  const apiEndpointButtons = document.querySelectorAll(".api-endpoint-btn");
  const apiSendBtn = document.getElementById("api-send-btn");
  const apiStatus = document.getElementById("api-status");
  const apiLatency = document.getElementById("api-latency");
  const apiResponse = document.getElementById("api-response");
  const apiCopyBtn = document.getElementById("api-copy-btn");

  const API_MOCK_DATA = {
    profile: {
      status: "success",
      data: {
        name: "Moch Yusuf Firdaus",
        role: "Backend Developer Student",
        school: "SMK Plus Pelita Nusantara",
        location: "West Java, Indonesia",
        available_for_collaboration: true,
      },
    },
    skills: {
      status: "success",
      primary_focus: "Backend Development",
      stack: {
        backend: ["PHP", "MySQL", "Laravel", "Python"],
        frontend: ["HTML5", "CSS3", "Tailwind CSS", "JavaScript"],
        tools: ["Git", "GitHub", "Figma", "VS Code"],
      },
    },
    projects: {
      status: "success",
      count: 4,
      items: [
        { id: 1, name: "Digital Calculator", category: "Web App", stack: ["HTML", "CSS", "JS"] },
        { id: 2, name: "Digital Clock", category: "Web App", stack: ["HTML", "CSS", "JS"] },
        { id: 3, name: "QR Code Generator", category: "Python Tool", stack: ["Python"] },
        { id: 4, name: "Media GrabPro", category: "Desktop App", stack: ["Python", "PyQt6", "yt-dlp"] },
      ],
    },
    telemetry: {
      status: "200 OK",
      inspiration: "Formula One & Automotive Engineering",
      principles: [
        "Clean & predictable architecture",
        "Low-latency execution",
        "Continuous iteration like race weekend telemetry",
      ],
    },
  };

  let currentEndpoint = "profile";

  function renderApiResponse(endpoint, simulateDelay = false) {
    currentEndpoint = endpoint;
    const payload = JSON.stringify(API_MOCK_DATA[endpoint] || API_MOCK_DATA.profile, null, 2);

    if (!apiResponse) return;

    if (simulateDelay && apiStatus && apiLatency) {
      apiStatus.textContent = "FETCHING...";
      apiLatency.textContent = "connecting...";
      const fakeMs = Math.floor(Math.random() * 14) + 9;
      setTimeout(() => {
        apiStatus.textContent = "200 OK";
        apiLatency.textContent = `${fakeMs} ms • application/json`;
        apiResponse.textContent = payload;
      }, 220);
    } else {
      apiResponse.textContent = payload;
    }
  }

  apiEndpointButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      apiEndpointButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderApiResponse(btn.dataset.endpoint, true);
    });
  });

  if (apiSendBtn) {
    apiSendBtn.addEventListener("click", () => renderApiResponse(currentEndpoint, true));
  }

  if (apiCopyBtn && apiResponse) {
    apiCopyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(apiResponse.textContent);
        showToast("JSON response copied!");
      } catch {
        showToast("Copy failed.");
      }
    });
  }

  renderApiResponse("profile", false);

  // Lab 2: F1 Lights-Out Reaction Timer
  const f1Lights = Array.from(document.querySelectorAll("#f1-lights .f1-light"));
  const f1Stage = document.getElementById("f1-stage");
  const f1Result = document.getElementById("f1-result");
  const f1Rating = document.getElementById("f1-rating");
  const f1BestEl = document.getElementById("f1-best");

  let f1State = "idle"; // idle | countdown | go
  let f1Timers = [];
  let f1StartTime = 0;
  let f1BestMs = Number(localStorage.getItem("f1_best_ms") || 0);

  if (f1BestEl && f1BestMs > 0) {
    f1BestEl.textContent = `${f1BestMs} ms`;
  }

  function clearF1Timers() {
    f1Timers.forEach((id) => clearTimeout(id));
    f1Timers = [];
  }

  function resetF1Lights() {
    f1Lights.forEach((l) => l.classList.remove("lit", "go"));
  }

  function triggerF1Action() {
    if (!f1Stage || !f1Result || !f1Rating) return;

    if (f1State === "idle") {
      clearF1Timers();
      resetF1Lights();
      f1State = "countdown";
      f1Result.textContent = "Get Ready...";
      f1Rating.textContent = "Wait for all 5 red lights to go out!";

      f1Lights.forEach((light, idx) => {
        f1Timers.push(
          setTimeout(() => {
            light.classList.add("lit");
          }, (idx + 1) * 520)
        );
      });

      const randomHold = 1100 + Math.random() * 2000;
      f1Timers.push(
        setTimeout(() => {
          f1Lights.forEach((l) => {
            l.classList.remove("lit");
            l.classList.add("go");
          });
          f1State = "go";
          f1StartTime = performance.now();
          f1Result.textContent = "GO! TAP NOW!";
          f1Rating.textContent = "Lights out and away we go!";
        }, f1Lights.length * 520 + randomHold)
      );
    } else if (f1State === "countdown") {
      clearF1Timers();
      resetF1Lights();
      f1State = "idle";
      f1Result.textContent = "JUMP START!";
      f1Rating.textContent = "Too early! Tap again to retry.";
    } else if (f1State === "go") {
      const reaction = Math.round(performance.now() - f1StartTime);
      f1State = "idle";
      resetF1Lights();

      let tier = "Pitlane Warmup — Tap to try again!";
      if (reaction < 210) tier = "Pole Position Reaction! F1 Driver Tier!";
      else if (reaction < 290) tier = "Front Row Start! Super sharp!";
      else if (reaction < 380) tier = "Clean Getaway! Solid reflex!";

      f1Result.textContent = `${reaction} ms`;
      f1Rating.textContent = tier;

      if (f1BestMs === 0 || reaction < f1BestMs) {
        f1BestMs = reaction;
        localStorage.setItem("f1_best_ms", String(f1BestMs));
        if (f1BestEl) f1BestEl.textContent = `${f1BestMs} ms`;
        showToast(`New F1 Reaction Best: ${f1BestMs} ms!`);
      }
    }
  }

  if (f1Stage) {
    f1Stage.addEventListener("click", triggerF1Action);

    const f1Panel = document.getElementById("lab-panel-f1");
    document.addEventListener("keydown", (e) => {
      if (e.code !== "Space") return;
      if (!f1Panel || f1Panel.classList.contains("hidden")) return;
      const tag = document.activeElement ? document.activeElement.tagName : "";
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (commandPalette && !commandPalette.classList.contains("hidden")) return;
      if (modal && !modal.classList.contains("hidden")) return;
      e.preventDefault();
      triggerF1Action();
    });
  }

  if (heroVisualCard) {
    heroVisualCard.addEventListener("mousemove", (e) => {
      if (window.innerWidth < 1024) return;
      const rect = heroVisualCard.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      heroVisualCard.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    });

    heroVisualCard.addEventListener("mouseleave", () => {
      heroVisualCard.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg)";
    });
  }

  // Hero: Dynamic Role Typing Animation
  const heroTyping = document.getElementById("hero-typing");
  if (heroTyping) {
    const roles = [
      "Backend Developer Student",
      "PHP & Laravel Enthusiast",
      "Python Tool Builder",
      "Software Engineering Learner",
    ];
    let roleIndex = 0;
    let charIndex = roles[0].length;
    let isDeleting = true;

    function tickTyping() {
      const currentRole = roles[roleIndex];
      if (isDeleting) {
        charIndex--;
        heroTyping.textContent = currentRole.slice(0, charIndex);
        if (charIndex === 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          setTimeout(tickTyping, 350);
          return;
        }
        setTimeout(tickTyping, 35);
      } else {
        charIndex++;
        heroTyping.textContent = currentRole.slice(0, charIndex);
        if (charIndex === currentRole.length) {
          isDeleting = true;
          setTimeout(tickTyping, 2200);
          return;
        }
        setTimeout(tickTyping, 65);
      }
    }

    setTimeout(tickTyping, 2000);
  }

  // Hero: Smooth Stat Counters
  document.querySelectorAll(".hero-counter").forEach((counter) => {
    const target = Number(counter.dataset.target || 0);
    const suffix = counter.dataset.suffix || "";
    const duration = 900;
    const startTime = performance.now();

    function updateCounter(now) {
      const elapsed = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      counter.textContent = `${Math.round(target * eased)}${suffix}`;
      if (elapsed < 1) {
        requestAnimationFrame(updateCounter);
      }
    }

    requestAnimationFrame(updateCounter);
  });

  // Contact: Live West Java (WIB) Clock
  const localTimeEl = document.getElementById("local-time");
  if (localTimeEl) {
    function updateLocalTime() {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        localTimeEl.textContent = `${formatted} WIB`;
      } catch {
        localTimeEl.textContent = "UTC+7 WIB";
      }
    }

    updateLocalTime();
    setInterval(updateLocalTime, 30000);
  }

  // Contact: One-Click Copy Buttons
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copy;
      if (!text) return;

      const originalHTML = btn.innerHTML;
      try {
        await navigator.clipboard.writeText(text);
        btn.innerHTML = '<i class="fas fa-check mr-1 text-emerald-500"></i>Copied';
        showToast(`Copied: ${text}`);
        setTimeout(() => {
          btn.innerHTML = originalHTML;
        }, 1800);
      } catch {
        showToast("Copy failed, please copy manually.");
      }
    });
  });

  // Contact: Topic Chips & Message Counter
  const topicChips = document.querySelectorAll(".topic-chip");
  const contactSubject = document.getElementById("contact-subject");
  const contactMessage = document.getElementById("contact-message");
  const messageCounter = document.getElementById("message-counter");

  topicChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      topicChips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      if (contactSubject) {
        contactSubject.value = `Portfolio Contact: ${chip.dataset.topic}`;
      }
    });
  });

  if (contactMessage && messageCounter) {
    contactMessage.addEventListener("input", () => {
      messageCounter.textContent = `${contactMessage.value.length} / 500`;
    });
  }

  // Contact Form Async Web3Forms Submission
  const contactForm = document.getElementById("contact-form");
  const contactSubmit = document.getElementById("contact-submit");

  if (contactForm) {
    contactForm.addEventListener("submit", async function (e) {
      e.preventDefault();

      const originalBtnHTML = contactSubmit ? contactSubmit.innerHTML : "";
      if (contactSubmit) {
        contactSubmit.disabled = true;
        contactSubmit.innerHTML =
          '<i class="fas fa-spinner fa-spin text-sm"></i><span>Sending...</span>';
      }

      try {
        const formData = new FormData(contactForm);
        const response = await fetch(contactForm.action, {
          method: "POST",
          body: formData,
          headers: { Accept: "application/json" },
        });
        const data = await response.json();

        if (response.ok && data.success) {
          showToast("Message sent successfully!");
          contactForm.reset();
          if (messageCounter) messageCounter.textContent = "0 / 500";
        } else {
          showToast(data.message || "Failed to send message. Please try again.");
        }
      } catch {
        showToast("Network error. Please check your connection or email directly.");
      } finally {
        if (contactSubmit) {
          contactSubmit.disabled = false;
          contactSubmit.innerHTML = originalBtnHTML;
        }
      }
    });
  }
});
