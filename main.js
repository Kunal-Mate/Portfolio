document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Scroll UI, GPU-composited starfield parallax & active nav highlight
  const scrollProgressEl = document.getElementById("scrollProgress");
  const backToTopBtn = document.getElementById("backToTop");
  const starLayer1 = document.querySelector(".star-layer-1");
  const starLayer2 = document.querySelector(".star-layer-2");
  const starLayer3 = document.querySelector(".star-layer-3");
  const navLinks = Array.from(document.querySelectorAll('header nav a[href^="#"]'));
  const navSections = Array.from(
    new Set(
      navLinks
        .map((link) => document.querySelector(link.getAttribute("href")))
        .filter(Boolean)
    )
  );

  let cachedMaxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  let currentScrollY = window.scrollY;
  let targetScrollY = currentScrollY;
  let momentumRafId = null;
  let lastFrameTime = 0;
  let lastBackToTopState = null;

  function refreshScrollBounds() {
    cachedMaxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    if (targetScrollY > cachedMaxScroll) targetScrollY = cachedMaxScroll;
    if (currentScrollY > cachedMaxScroll) currentScrollY = cachedMaxScroll;
  }
  window.addEventListener("resize", refreshScrollBounds, { passive: true });
  window.addEventListener("load", refreshScrollBounds, { once: true });

  function updateScrollUI(y = window.scrollY) {
    if (scrollProgressEl) {
      const progress = cachedMaxScroll > 0 ? Math.min(1, Math.max(0, y / cachedMaxScroll)) : 0;
      scrollProgressEl.style.transform = `scaleX(${progress})`;
    }
    if (!prefersReducedMotion) {
      if (starLayer1) starLayer1.style.transform = `translate3d(0, ${-((y * 0.14) % 1018)}px, 0)`;
      if (starLayer2) starLayer2.style.transform = `translate3d(0, ${-((y * 0.08) % 786)}px, 0)`;
      if (starLayer3) starLayer3.style.transform = `translate3d(0, ${-((y * 0.04) % 629)}px, 0)`;
    }
    if (backToTopBtn) {
      const showTop = y > 360;
      if (showTop !== lastBackToTopState) {
        lastBackToTopState = showTop;
        backToTopBtn.classList.toggle("opacity-0", !showTop);
        backToTopBtn.classList.toggle("pointer-events-none", !showTop);
        backToTopBtn.classList.toggle("translate-y-3", !showTop);
      }
    }
  }

  function stepMomentum(now) {
    const dt = lastFrameTime ? Math.min((now - lastFrameTime) / 1000, 0.05) : 1 / 60;
    lastFrameTime = now;
    const damping = 1 - Math.exp(-7.2 * dt);
    currentScrollY += (targetScrollY - currentScrollY) * damping;

    if (Math.abs(targetScrollY - currentScrollY) < 0.35) {
      currentScrollY = targetScrollY;
      window.scrollTo({ top: currentScrollY, behavior: "instant" });
      updateScrollUI(currentScrollY);
      momentumRafId = null;
      lastFrameTime = 0;
      return;
    }

    window.scrollTo({ top: currentScrollY, behavior: "instant" });
    updateScrollUI(currentScrollY);
    momentumRafId = requestAnimationFrame(stepMomentum);
  }

  function startMomentum() {
    if (momentumRafId === null) {
      lastFrameTime = 0;
      momentumRafId = requestAnimationFrame(stepMomentum);
    }
  }

  function scrollToPosition(targetY) {
    const clamped = Math.max(0, Math.min(cachedMaxScroll, targetY));
    if (prefersReducedMotion) {
      currentScrollY = targetScrollY = clamped;
      window.scrollTo({ top: clamped, behavior: "instant" });
      updateScrollUI(clamped);
      return;
    }
    targetScrollY = clamped;
    startMomentum();
  }

  // Smooth momentum scrolling with slow-stop inertia for mouse wheel
  if (!prefersReducedMotion) {
    window.addEventListener(
      "wheel",
      (e) => {
        if (e.ctrlKey || e.metaKey) return;
        const popup = document.getElementById("thankYouPopup");
        if (popup && !popup.classList.contains("pointer-events-none")) return;
        e.preventDefault();
        let delta = e.deltaY;
        if (e.deltaMode === 1) delta *= 32;
        else if (e.deltaMode === 2) delta *= window.innerHeight;
        targetScrollY = Math.max(0, Math.min(cachedMaxScroll, targetScrollY + delta));
        startMomentum();
      },
      { passive: false }
    );
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;
      e.preventDefault();
      const top = targetEl.getBoundingClientRect().top + window.scrollY - 96;
      scrollToPosition(top);
    });
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => scrollToPosition(0));
  }

  if ("IntersectionObserver" in window && navSections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle("nav-link-active", link.getAttribute("href") === `#${activeId}`);
          });
        });
      },
      { rootMargin: "-25% 0px -65% 0px", threshold: 0 }
    );
    navSections.forEach((sec) => navObserver.observe(sec));
  }

  // Cancel momentum immediately on scrollbar drag, touch, or keyboard navigation
  function stopMomentumToCurrent() {
    if (momentumRafId !== null) {
      cancelAnimationFrame(momentumRafId);
      momentumRafId = null;
      lastFrameTime = 0;
    }
    currentScrollY = targetScrollY = window.scrollY;
  }

  window.addEventListener("touchstart", stopMomentumToCurrent, { passive: true });
  window.addEventListener(
    "pointerdown",
    (e) => {
      if (e.clientX >= document.documentElement.clientWidth) {
        stopMomentumToCurrent();
      }
    },
    { passive: true }
  );
  window.addEventListener(
    "keydown",
    (e) => {
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(e.key)) {
        if (document.activeElement && ["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) return;
        stopMomentumToCurrent();
      }
    },
    { passive: true }
  );

  let scrollTicking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (momentumRafId !== null) return;
      if (scrollTicking) return;
      scrollTicking = true;
      requestAnimationFrame(() => {
        currentScrollY = targetScrollY = window.scrollY;
        updateScrollUI(currentScrollY);
        scrollTicking = false;
      });
    },
    { passive: true }
  );
  updateScrollUI(currentScrollY);

  // Lightweight one-shot scroll reveal (zero compositor churn after reveal)
  let revealObserver = null;
  function observeRevealElements(elements) {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) return;
    document.documentElement.classList.add("reveal-ready");

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          let visibleBatch = 0;
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const delay = Math.min(visibleBatch * 35, 140);
            visibleBatch += 1;
            el.style.transitionDelay = `${delay}ms`;
            el.classList.add("is-visible");
            revealObserver.unobserve(el);
            setTimeout(() => {
              el.classList.remove("reveal-up", "is-visible");
              el.style.transitionDelay = "";
            }, delay + 460);
          });
        },
        { threshold: 0.02, rootMargin: "0px 0px -12px 0px" }
      );
    }

    const targets = Array.from(elements).filter((el) => el && el.dataset.revealBound !== "true");
    targets.forEach((el) => {
      el.dataset.revealBound = "true";
      el.classList.add("reveal-up");
    });

    requestAnimationFrame(() => {
      targets.forEach((el) => revealObserver.observe(el));
    });
  }

  observeRevealElements(
    document.querySelectorAll(
      ".glass, #profile, #experience article, #skills .skills-masonry-item, #services .interactive-card, #why-hire-me .interactive-card, .footer-section"
    )
  );

  // Mobile Menu Toggle (accessible)
  const toggleBtn = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");

  function setMenuOpen(open) {
    if (!toggleBtn || !mobileMenu) return;
    toggleBtn.setAttribute("aria-expanded", String(open));
    if (open) {
      mobileMenu.classList.remove("hidden");
      mobileMenu.classList.add("flex");
    } else {
      mobileMenu.classList.add("hidden");
      mobileMenu.classList.remove("flex");
    }
  }

  if (toggleBtn && mobileMenu) {
    toggleBtn.addEventListener("click", () => {
      const isOpen = toggleBtn.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isOpen);
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && toggleBtn.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        toggleBtn.focus();
      }
    });
  }

  // Thank-you popup handling
  const popup = document.getElementById("thankYouPopup");
  const closePopupBtn = document.getElementById("closePopupBtn");

  function showPopup() {
    if (!popup) return;
    popup.classList.remove("opacity-0", "pointer-events-none");
  }

  function closePopup() {
    if (!popup) return;
    popup.classList.add("opacity-0", "pointer-events-none");
  }

  if (closePopupBtn) {
    closePopupBtn.addEventListener("click", closePopup);
  }

  if (popup) {
    popup.addEventListener("click", (e) => {
      if (e.target === popup) closePopup();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !popup.classList.contains("pointer-events-none")) {
        closePopup();
      }
    });
  }

  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get("success") === "true") {
    showPopup();
    window.history.replaceState({}, document.title, window.location.pathname);
  }

  // Contact Form AJAX submission (FormSubmit AJAX -> /api/contact fallback -> mailto fallback)
  const contactForm = document.getElementById("contactForm");
  const contactSubmitBtn = document.getElementById("contactSubmitBtn");
  const contactStatus = document.getElementById("contactStatus");

  function setContactStatus(type, htmlContent) {
    if (!contactStatus) return;
    contactStatus.classList.remove(
      "hidden",
      "bg-emerald-500/10",
      "border-emerald-500/40",
      "text-emerald-200",
      "bg-red-500/10",
      "border-red-500/40",
      "text-red-200"
    );
    if (type === "success") {
      contactStatus.classList.add("bg-emerald-500/10", "border-emerald-500/40", "text-emerald-200");
    } else {
      contactStatus.classList.add("bg-red-500/10", "border-red-500/40", "text-red-200");
    }
    contactStatus.innerHTML = htmlContent;
  }

  if (contactForm) {
    const nextInput = contactForm.querySelector('input[name="_next"]');
    if (nextInput) {
      nextInput.value = `${window.location.origin}${window.location.pathname}?success=true`;
    }

    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const name = (contactForm.querySelector("#contactName")?.value || "").trim();
      const email = (contactForm.querySelector("#contactEmail")?.value || "").trim();
      const message = (contactForm.querySelector("#contactMessage")?.value || "").trim();

      if (!name || !email || !message) {
        setContactStatus("error", "Please fill in your name, email, and message.");
        return;
      }

      if (contactSubmitBtn) {
        contactSubmitBtn.disabled = true;
        contactSubmitBtn.textContent = "Sending...";
      }
      if (contactStatus) contactStatus.classList.add("hidden");

      const payload = {
        name,
        email,
        message,
        _subject: "New Portfolio Contact!",
        _template: "table",
        _captcha: "false",
      };

      let sent = false;

      // 1. Try FormSubmit AJAX directly from browser
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 10000);
        const res = await fetch("https://formsubmit.co/ajax/5cfff5929f2d05a8ef3173d25df18a31", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });
        clearTimeout(timer);
        const data = await res.json().catch(() => ({}));
        if (res.ok && (data.success === true || data.success === "true")) {
          sent = true;
        }
      } catch {
        // Fallback to backend relay below
      }

      // 2. Fallback to Express /api/contact endpoint if available
      if (!sent) {
        try {
          const res = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, message }),
          });
          const data = await res.json().catch(() => ({}));
          if (res.ok && data.ok) {
            sent = true;
          }
        } catch {
          // Handled below
        }
      }

      if (contactSubmitBtn) {
        contactSubmitBtn.disabled = false;
        contactSubmitBtn.textContent = "Send Message";
      }

      if (sent) {
        contactForm.reset();
        setContactStatus("success", "Message sent successfully. Thank you for reaching out!");
        showPopup();
      } else {
        const mailtoHref = `mailto:kunalm.mate@gmail.com?subject=${encodeURIComponent(
          `Portfolio Contact from ${name}`
        )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
        setContactStatus(
          "error",
          `Could not deliver automatically right now. <a href="${mailtoHref}" class="underline font-medium text-white hover:text-purple-200">Click here to send via your email app</a> or write to kunalm.mate@gmail.com.`
        );
      }
    });
  }

  // Projects grid, technology filter with smooth FLIP rearrange, and card-to-detail transition
  const projectsGrid = document.getElementById("projectsGrid");
  const filterContainer = document.getElementById("projectFilters");
  const projectCountEl = document.getElementById("projectCount");
  const projectsErrorEl = document.getElementById("projectsError");

  let allProjects = [];
  let activeFilter = "All";

  function navigateToProject(card, projectId) {
    const targetUrl = `project.html?id=${encodeURIComponent(projectId)}`;
    if (prefersReducedMotion) {
      window.location.href = targetUrl;
      return;
    }

    try {
      sessionStorage.setItem("portfolioTransitionProject", projectId);
    } catch {
      // ignore storage errors
    }

    card.classList.add("is-expanding");
    document.body.classList.add("page-leaving");
    setTimeout(() => {
      window.location.href = targetUrl;
    }, 180);
  }

  function renderProjectCards(projects) {
    if (!projectsGrid) return;
    projectsGrid.innerHTML = "";

    projects.forEach((project) => {
      const card = document.createElement("article");
      card.className =
        "project-card surface-card interactive-card flex flex-col overflow-hidden";
      card.dataset.projectId = project.id;
      card.dataset.tags = JSON.stringify(project.tags || []);

      const hasLiveDemo = Boolean(project.live_demo && project.live_demo !== "#");
      const tagsHtml = (project.tags || [])
        .map(
          (tag) =>
            `<span class="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[11px] text-gray-300">${tag}</span>`
        )
        .join("");

      card.innerHTML = `
        <a href="project.html?id=${encodeURIComponent(project.id)}" class="project-card-link flex flex-col h-full text-left focus:outline-none">
          <div class="relative aspect-video w-full bg-[#0d1017] overflow-hidden border-b border-white/10">
            <img src="${project.banner}" alt="${project.title} preview" loading="lazy"
              class="w-full h-full object-cover" />
            <span class="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#0b0d14]/85 border border-white/15 text-[11px] font-medium text-purple-300">
              ${project.type}
            </span>
          </div>
          <div class="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
            <div>
              <h3 class="text-base font-semibold text-white leading-snug">${project.title}</h3>
              <p class="text-xs text-gray-300 mt-2 leading-relaxed line-clamp-3">${project.summary}</p>
            </div>
            <div class="space-y-3">
              <div class="flex flex-wrap gap-1.5">${tagsHtml}</div>
              <div class="flex items-center justify-between pt-2 border-t border-white/10 text-xs">
                <span class="font-medium text-purple-300">View case study →</span>
                ${
                  hasLiveDemo
                    ? `<span class="text-[11px] text-emerald-300">Live</span>`
                    : ``
                }
              </div>
            </div>
          </div>
        </a>
      `;

      const link = card.querySelector(".project-card-link");
      link.addEventListener("click", (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        navigateToProject(card, project.id);
      });

      projectsGrid.appendChild(card);
    });
  }

  function applyFilter(filterName) {
    if (!projectsGrid) return;
    activeFilter = filterName;

    const cards = Array.from(projectsGrid.querySelectorAll(".project-card"));

    // FLIP step 1: capture initial rects of visible cards
    const firstRects = new Map();
    if (!prefersReducedMotion) {
      cards.forEach((card) => {
        if (!card.classList.contains("is-filtered-out")) {
          firstRects.set(card, card.getBoundingClientRect());
        }
      });
    }

    // Apply visibility
    let visibleCount = 0;
    cards.forEach((card) => {
      const tags = JSON.parse(card.dataset.tags || "[]");
      const matches = filterName === "All" || tags.includes(filterName);
      if (filterName !== "All") {
        card.dataset.revealDisabled = "true";
        card.classList.remove("reveal-up", "is-visible");
        card.style.transitionDelay = "";
      } else {
        delete card.dataset.revealDisabled;
      }
      if (matches) {
        card.classList.remove("is-filtered-out");
        visibleCount += 1;
      } else {
        card.classList.add("is-filtered-out");
      }
    });

    if (projectCountEl) {
      projectCountEl.textContent = `Showing ${visibleCount} of ${allProjects.length} projects`;
    }

    // FLIP step 2 & 3: invert and play smooth rearrange
    if (!prefersReducedMotion) {
      cards.forEach((card) => {
        if (card.classList.contains("is-filtered-out")) return;
        const first = firstRects.get(card);
        const last = card.getBoundingClientRect();

        if (first) {
          const dx = first.left - last.left;
          const dy = first.top - last.top;
          if (dx !== 0 || dy !== 0) {
            card.style.transition = "none";
            card.style.transform = `translate(${dx}px, ${dy}px)`;
            requestAnimationFrame(() => {
              card.style.transition = "transform 260ms cubic-bezier(0.22, 1, 0.36, 1)";
              card.style.transform = "translate(0, 0)";
            });
          }
        } else {
          card.style.transition = "none";
          card.style.opacity = "0";
          card.style.transform = "scale(0.97)";
          requestAnimationFrame(() => {
            card.style.transition =
              "opacity 220ms ease, transform 220ms cubic-bezier(0.22, 1, 0.36, 1)";
            card.style.opacity = "1";
            card.style.transform = "scale(1)";
          });
        }
      });
    }
    refreshScrollBounds();
  }

  async function initProjects() {
    if (!projectsGrid) return;
    try {
      const res = await fetch("projects.json");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      allProjects = Array.isArray(data.projects) ? data.projects : [];
      renderProjectCards(allProjects);
      applyFilter("All");
      refreshScrollBounds();
      observeRevealElements(projectsGrid.querySelectorAll(".project-card"));
    } catch (err) {
      console.error("Project load error:", err);
      if (projectsErrorEl) projectsErrorEl.classList.remove("hidden");
    }
  }

  if (filterContainer) {
    filterContainer.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-filter]");
      if (!btn) return;
      const chosen = btn.dataset.filter;
      filterContainer.querySelectorAll("button[data-filter]").forEach((b) => {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      applyFilter(chosen);
    });
  }

  initProjects();
});
