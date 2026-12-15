/* ==========================================================================
   Prodesk IT - Digital Agency Landing Page JavaScript (Vanilla JS)
   ========================================================================== */

(() => {
  "use strict";

  const THEME_STORAGE_KEY = "prodesk-it-theme";
  const body = document.body;
  const header = document.getElementById("site-header");
  const themeToggleBtn = document.getElementById("theme-toggle");
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  const menuToggleBtn = document.getElementById("menu-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navInteractiveItems = document.querySelectorAll("#primary-nav .nav-link, #primary-nav .nav-cta");
  const navLinks = document.querySelectorAll("#primary-nav .nav-link");
  const heroBriefForm = document.getElementById("hero-brief-form");
  const heroBriefInput = document.getElementById("hero-brief-input");
  const serviceCtas = document.querySelectorAll(".service-select-cta[data-service]");
  const serviceSelect = document.getElementById("service-select");
  const contactSection = document.getElementById("contact");
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  /* ------------------------------------------------------------------------
     1. Dark / Light Theme Controller
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    const isDark = theme === "dark";
    body.classList.toggle("dark-mode", isDark);

    if (themeToggleBtn) {
      themeToggleBtn.setAttribute("aria-pressed", String(isDark));
      themeToggleBtn.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );
    }

    if (themeColorMeta) {
      themeColorMeta.setAttribute("content", isDark ? "#101114" : "#FFFFFF");
    }
  }

  function getInitialTheme() {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "dark" || saved === "light") {
        return saved;
      }
    } catch {
      // Ignore storage access errors in restricted modes
    }

    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return "light";
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }

  applyTheme(getInitialTheme());

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const nextTheme = body.classList.contains("dark-mode") ? "light" : "dark";
      applyTheme(nextTheme);
      saveTheme(nextTheme);
    });
  }

  if (window.matchMedia) {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", (event) => {
        try {
          if (!localStorage.getItem(THEME_STORAGE_KEY)) {
            applyTheme(event.matches ? "dark" : "light");
          }
        } catch {
          applyTheme(event.matches ? "dark" : "light");
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function setMenuOpen(isOpen) {
    if (!menuToggleBtn || !primaryNav) return;
    primaryNav.classList.toggle("is-open", isOpen);
    menuToggleBtn.setAttribute("aria-expanded", String(isOpen));
    menuToggleBtn.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  }

  if (menuToggleBtn && primaryNav) {
    menuToggleBtn.addEventListener("click", () => {
      const expanded = menuToggleBtn.getAttribute("aria-expanded") === "true";
      setMenuOpen(!expanded);
    });

    navInteractiveItems.forEach((item) => {
      item.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("click", (event) => {
      if (
        primaryNav.classList.contains("is-open") &&
        header &&
        !header.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
        setMenuOpen(false);
        menuToggleBtn.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 1024 && primaryNav.classList.contains("is-open")) {
        setMenuOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Sticky Header Shadow & Section Scroll Spy
     ------------------------------------------------------------------------ */
  function syncHeaderShadow() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  }

  syncHeaderShadow();
  window.addEventListener("scroll", syncHeaderShadow, { passive: true });

  const trackedSections = document.querySelectorAll(
    "#home, #about, #services, #service-digital-marketing, #service-seo, #service-web-dev, #why-us, #work, #contact"
  );

  function resolveNavTarget(sectionId) {
    if (sectionId === "home") {
      return "";
    }
    if (
      sectionId === "service-digital-marketing" ||
      sectionId === "service-seo" ||
      sectionId === "service-web-dev"
    ) {
      return "#services";
    }
    return `#${sectionId}`;
  }

  if ("IntersectionObserver" in window && trackedSections.length > 0 && navLinks.length > 0) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const targetHref = resolveNavTarget(entry.target.id);
          navLinks.forEach((link) => {
            const active = targetHref !== "" && link.getAttribute("href") === targetHref;
            link.classList.toggle("text-gold-pro", active);
            link.classList.toggle("is-active", active);
          });
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0
      }
    );

    trackedSections.forEach((sec) => spyObserver.observe(sec));
  }

  /* ------------------------------------------------------------------------
     4. Hero Quick Project Brief Transfer & Service CTA Pre-Selection
     ------------------------------------------------------------------------ */
  if (heroBriefForm && contactSection) {
    heroBriefForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const messageInput = document.getElementById("message");
      const nameInput = document.getElementById("full-name");
      const briefText = heroBriefInput ? heroBriefInput.value.trim() : "";

      if (messageInput && briefText) {
        messageInput.value = briefText;
        messageInput.removeAttribute("aria-invalid");
      }

      contactSection.scrollIntoView({ behavior: "smooth" });
      window.setTimeout(() => {
        if (nameInput) {
          nameInput.focus({ preventScroll: true });
        }
      }, 350);
    });
  }

  serviceCtas.forEach((cta) => {
    cta.addEventListener("click", () => {
      const selected = cta.getAttribute("data-service");
      if (serviceSelect && selected) {
        serviceSelect.value = selected;
      }
    });
  });

  /* ------------------------------------------------------------------------
     5. Contact Form Validation & Accessible Confirmation
     ------------------------------------------------------------------------ */
  if (contactForm && formStatus) {
    const nameInput = document.getElementById("full-name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");

    [nameInput, emailInput, messageInput].forEach((field) => {
      if (!field) return;
      field.addEventListener("input", () => field.removeAttribute("aria-invalid"));
    });

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const fullName = nameInput ? nameInput.value.trim() : "";
      const email = emailInput ? emailInput.value.trim() : "";
      const service = serviceSelect ? serviceSelect.value : "Digital Marketing";
      const message = messageInput ? messageInput.value.trim() : "";
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      formStatus.textContent = "";
      formStatus.className = "min-h-[1.5rem] text-sm font-semibold";

      if (!fullName) {
        if (nameInput) {
          nameInput.setAttribute("aria-invalid", "true");
          nameInput.focus();
        }
        formStatus.classList.add("text-red-600", "dark:text-red-400");
        formStatus.textContent = "Please enter your full name.";
        return;
      }

      if (!email || !emailPattern.test(email)) {
        if (emailInput) {
          emailInput.setAttribute("aria-invalid", "true");
          emailInput.focus();
        }
        formStatus.classList.add("text-red-600", "dark:text-red-400");
        formStatus.textContent = "Please enter a valid work email address.";
        return;
      }

      if (!message) {
        if (messageInput) {
          messageInput.setAttribute("aria-invalid", "true");
          messageInput.focus();
        }
        formStatus.classList.add("text-red-600", "dark:text-red-400");
        formStatus.textContent = "Please include brief details about your project.";
        return;
      }

      formStatus.classList.add("text-emerald-700", "dark:text-emerald-400");
      formStatus.textContent = `Thank you, ${fullName}. Your ${service} brief has been validated for submission.`;
      contactForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     6. Progressive Section Reveal (Safe Fallback Included)
     ------------------------------------------------------------------------ */
  const revealNodes = document.querySelectorAll(".reveal");
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReduced && "IntersectionObserver" in window && revealNodes.length > 0) {
    document.documentElement.classList.add("js-reveal-ready");

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -30px 0px"
      }
    );

    revealNodes.forEach((node) => revealObserver.observe(node));

    window.setTimeout(() => {
      revealNodes.forEach((node) => node.classList.add("is-visible"));
    }, 1500);
  }
})();
