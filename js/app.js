/* ==========================================================================
   Manish Patidar — Portfolio Interactions
   1. Infinity-trace loading screen (safe auto-dismiss, respects reduced motion)
   2. Smooth page transitions (View Transitions API + CSS fallback)
   3. Optimistic UI (Say Hello counter, Project Stars, Contact Notes with rollback)
   4. Lazy image decode reveal (prevents flicker & layout shift)
   5. Responsive drawer nav, scroll progress, active section spy, modal dialog
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    theme: "mp-theme",
    hello: "mp-hello-state",
    likes: "mp-project-likes",
    notes: "mp-contact-notes",
  };

  const PROJECTS = {
    payguard: {
      title: "PayGuard AI",
      category: "JavaScript · AI Tool",
      image: "assets/project-payguard.webp",
      alt: "Minimalist frosted card and teal verification shield symbolizing PayGuard AI",
      description:
        "An AI-powered tool designed to detect fake payment screenshot receipts and help verify transaction authenticity quickly.",
      highlights: [
        "Focused on spotting tampered payment receipt screenshots",
        "Clean browser-based interface built with HTML, CSS, and JavaScript",
        "Explores practical AI applications for everyday digital safety",
      ],
      tags: ["JavaScript", "HTML", "CSS"],
      github: "https://github.com/manishpatidar091/PayGuard-AI",
    },
    portfolio: {
      title: "Personal Portfolio Website",
      category: "Web · Performance",
      image: "assets/project-portfolio.webp",
      alt: "Layered slate and frosted glass planes representing responsive web design",
      description:
        "A fast, responsive developer portfolio crafted with vanilla HTML, CSS, and JavaScript — upgraded with WebP media, zero-CLS layout, smooth view transitions, and optimistic UI.",
      highlights: [
        "Animated infinity-trace loading screen that respects reduced-motion settings",
        "All visual assets compressed to WebP (96.2% total byte reduction)",
        "Explicit aspect ratios & reserved dynamic heights to eliminate layout shift",
        "Optimistic interactions with async sync and safe offline rollback",
      ],
      tags: ["HTML", "CSS", "JavaScript", "WebP"],
      github: "https://github.com/manishpatidar091/Portfolio-",
    },
    webtech: {
      title: "BCA2 Web Technology Labs",
      category: "Web · Coursework",
      image: "assets/project-webtech.webp",
      alt: "Architectural slate blocks and metallic code brackets representing web technology labs",
      description:
        "A complete Semester II Web Technology curriculum archive spanning 55 days of lectures, lab exercises, and mini projects.",
      highlights: [
        "Covers Internet fundamentals, HTML, CSS, Bootstrap, and Web Forms",
        "JavaScript DOM and event-handling lab exercises",
        "Well-organized daily progression tracked in Git",
      ],
      tags: ["HTML", "CSS", "JavaScript", "Bootstrap"],
      github: "https://github.com/manishpatidar091/BCA2-WT-manish",
    },
    cpp: {
      title: "Programming Journey",
      category: "C++ · Fundamentals",
      image: "assets/project-cpp.webp",
      alt: "Interconnected graphite geometric nodes forming a balanced binary tree pathway",
      description:
        "My first GitHub repository tracking consistent progress in C++ programming, problem solving, and core computer science concepts.",
      highlights: [
        "Hands-on practice with loops, functions, arrays, and core C++ syntax",
        "Built steady Git and GitHub commit habits from Semester I",
        "Foundation for upcoming data structures and algorithms study",
      ],
      tags: ["C++", "Problem Solving", "GitHub"],
      github: "https://github.com/manishpatidar091/my-programming-journey",
    },
  };

  const DEFAULT_LIKES = {
    payguard: { count: 18, liked: false },
    portfolio: { count: 14, liked: false },
    webtech: { count: 9, liked: false },
    cpp: { count: 11, liked: false },
  };

  const CERTIFICATES = {
    google2026: {
      title: "My 2027: Make It Happen Night",
      issuer: "Google Student Ambassador Program 2026",
      date: "19 December 2026",
      image: "assets/cert-google-2026.webp",
      width: 1024,
      height: 739,
      theme: "light",
      alt: "Certificate of Participation awarded to Manish Patidar for My 2027: Make It Happen Night under Google Student Ambassador Program 2026",
      description:
        "Actively participated in the Product Trial organised under the Google Student Ambassador Program 2026 — exploring Gemini to plan 2027 goals, creating a vision board with Nano Banana, and generating an original motivational track with Lyria.",
      credit: "Awarded to Manish Patidar · Signed by Atul Dhanotiya",
    },
    campuscrew: {
      title: "CampusCrew Ambassador — Certificate of Ambassadorship",
      issuer: "CampusCrew Ambassador Program",
      date: "December 2026",
      image: "assets/cert-campuscrew.webp",
      width: 1024,
      height: 640,
      theme: "dark",
      alt: "Certificate of Ambassadorship officially appointing Manish Patidar as CampusCrew Ambassador at Mandsaur University (ID 105070)",
      description:
        "Officially appointed as a CampusCrew Ambassador at Mandsaur University, Mandsaur, representing student campaigns and community outreach.",
      credit: "Ambassador ID: 105070 · Signed by Aaradhya Gupta, Founder, CampusCrew",
    },
    aws: {
      title: "Basics of Cloud Computing & AWS",
      issuer: "AWS Student Builder Group, Ujjain Engineering College",
      date: "AWS Workshop",
      image: "assets/cert-aws.webp",
      width: 1024,
      height: 686,
      theme: "dark",
      alt: "Certificate awarded to Manish Patidar for participating in the Basics of Cloud Computing and AWS workshop by AWS Student Builder Group at Ujjain Engineering College",
      description:
        "Actively participated in the hands-on workshop covering core AWS services: EC2 Compute, S3 Storage, RDS Database, IAM Security, Lambda Serverless, and VPC Networking.",
      credit: "Awarded to Manish Patidar · Signed by Ritik Dhanotiya, AWS Student Builder Group Leader",
    },
    anant: {
      title: "MU ANANT 1.0 — Certificate of Participation",
      issuer: "Mandsaur University & Chancellor's Brigade",
      date: "MU ANANT 1.0",
      image: "assets/cert-anant.webp",
      width: 992,
      height: 725,
      theme: "light",
      alt: "Certificate of Participation awarded to Manish for MU ANANT 1.0 at Mandsaur University",
      description:
        "Participated in MU ANANT 1.0, embodying the spirit of DREAM, LEARN, LEAD through creativity, innovation, collaboration, and problem-solving excellence.",
      credit: "Awarded to Manish (Participant) · Signed by Dr. Sadananda Prusty, Dean of Academic Affairs",
    },
  };

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */

  const prefersReducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage unavailable or full — fail gracefully
    }
  }

  // Smooth transition helper using View Transitions API with CSS fallback
  function runTransition(updateFn, fallbackEl) {
    if (
      typeof document.startViewTransition === "function" &&
      !prefersReducedMotion()
    ) {
      document.startViewTransition(updateFn);
    } else {
      updateFn();
      if (fallbackEl && !prefersReducedMotion()) {
        fallbackEl.classList.remove("section-flash");
        void fallbackEl.offsetWidth;
        fallbackEl.classList.add("section-flash");
      }
    }
  }

  // Simulated async request used by optimistic UI flows
  function simulateAsyncCommit(delayMs = 550) {
    return new Promise((resolve, reject) => {
      window.setTimeout(() => {
        if (!navigator.onLine) {
          reject(new Error("You appear to be offline. Changes were rolled back."));
        } else {
          resolve({ ok: true });
        }
      }, delayMs);
    });
  }

  function showToast(message, variant = "info") {
    const stack = document.getElementById("toast-stack");
    if (!stack) return;

    const toast = document.createElement("div");
    toast.className = `toast toast--${variant}`;
    toast.textContent = message;
    stack.appendChild(toast);

    window.setTimeout(() => {
      toast.classList.add("is-leaving");
      window.setTimeout(() => toast.remove(), 220);
    }, 3000);
  }

  /* ------------------------------------------------------------------------
     1. Infinity Trace Loading Screen
     ------------------------------------------------------------------------ */

  function initLoader() {
    const loader = document.getElementById("loader");
    const status = document.getElementById("loader-status");
    if (!loader) return;

    const startTime = performance.now();
    const minDuration = prefersReducedMotion() ? 150 : 900;
    const maxDuration = 2400;
    let dismissed = false;

    const statusSteps = [
      { delay: 320, text: "Optimizing assets…" },
      { delay: 650, text: "Ready." },
    ];
    statusSteps.forEach(({ delay, text }) => {
      window.setTimeout(() => {
        if (!dismissed && status) status.textContent = text;
      }, delay);
    });

    function dismiss() {
      if (dismissed) return;
      dismissed = true;
      loader.classList.add("is-hidden");
      document.body.classList.remove("is-loading");
      document.body.setAttribute("aria-busy", "false");
      window.setTimeout(() => {
        loader.setAttribute("hidden", "");
      }, 600);
    }

    const scheduleDismiss = () => {
      const elapsed = performance.now() - startTime;
      const remaining = Math.max(0, minDuration - elapsed);
      window.setTimeout(dismiss, remaining);
    };

    if (document.readyState === "complete") {
      scheduleDismiss();
    } else {
      window.addEventListener("load", scheduleDismiss, { once: true });
    }

    // Hard safety cap so slow network never traps visitors
    window.setTimeout(dismiss, maxDuration);
  }

  /* ------------------------------------------------------------------------
     2. Lazy Image Decode Reveal (Zero CLS fade-in)
     ------------------------------------------------------------------------ */

  function initLazyImages() {
    const images = document.querySelectorAll(".lazy-img");
    images.forEach((img) => {
      const frame = img.closest(".media-frame, .cert-frame");
      const markLoaded = () => {
        img.classList.add("is-loaded");
        if (frame) frame.classList.add("is-loaded");
      };

      if (img.complete && img.naturalWidth > 0) {
        markLoaded();
      } else {
        img.addEventListener("load", markLoaded, { once: true });
        img.addEventListener("error", markLoaded, { once: true });
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Theme Toggle (with View Transition)
     ------------------------------------------------------------------------ */

  function initTheme() {
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;

    btn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      const next = current === "dark" ? "light" : "dark";
      runTransition(() => {
        document.documentElement.setAttribute("data-theme", next);
        try {
          localStorage.setItem(STORAGE_KEYS.theme, next);
        } catch {}
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Responsive Mobile Drawer & Smooth Page Navigation
     ------------------------------------------------------------------------ */

  function initNavigation() {
    const menuBtn = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    const progressBar = document.getElementById("scroll-progress-bar");
    const backToTop = document.getElementById("back-to-top");
    const navLinks = document.querySelectorAll("[data-nav-link]");
    const sections = document.querySelectorAll("main section[id]");

    function setDrawerOpen(open) {
      if (!drawer || !menuBtn) return;
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }

    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", () => {
        const isOpen = drawer.classList.contains("is-open");
        setDrawerOpen(!isOpen);
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && drawer.classList.contains("is-open")) {
          setDrawerOpen(false);
          menuBtn.focus();
        }
      });
    }

    // Smooth section transitions on nav clicks
    navLinks.forEach((link) => {
      link.addEventListener("click", (e) => {
        const href = link.getAttribute("href");
        if (!href || !href.startsWith("#")) return;
        const target = document.querySelector(href);
        if (!target) return;

        e.preventDefault();
        setDrawerOpen(false);

        const scrollBehavior = prefersReducedMotion() ? "auto" : "smooth";
        runTransition(() => {
          target.scrollIntoView({ behavior: scrollBehavior, block: "start" });
          target.classList.add("is-visible");
        }, target);

        history.replaceState(null, "", href);
      });
    });

    // Scroll progress bar + back to top visibility
    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
        if (progressBar) {
          progressBar.style.transform = `scaleX(${ratio})`;
        }
        if (backToTop) {
          backToTop.classList.toggle("is-visible", scrollTop > 420);
        }
        ticking = false;
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (backToTop) {
      backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
      });
    }

    // Active section highlight via IntersectionObserver
    if ("IntersectionObserver" in window && sections.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = `#${entry.target.id}`;
            navLinks.forEach((a) => {
              a.classList.toggle("is-active", a.getAttribute("href") === id);
            });
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((section) => spy.observe(section));
    }
  }

  /* ------------------------------------------------------------------------
     5. Typing Animation (inside fixed min-height container -> 0px CLS)
     ------------------------------------------------------------------------ */

  function initTyping() {
    const el = document.getElementById("typing");
    if (!el) return;

    const roles = [
      "Aspiring Full Stack Developer",
      "Frontend Developer",
      "BCA Student",
      "Quick Learner",
    ];

    if (prefersReducedMotion()) {
      el.textContent = roles[0];
      return;
    }

    let roleIndex = 0;
    let charIndex = roles[0].length;
    let deleting = true;

    function tick() {
      const word = roles[roleIndex];
      el.textContent = word.slice(0, charIndex);

      if (!deleting) {
        charIndex++;
        if (charIndex > word.length) {
          deleting = true;
          window.setTimeout(tick, 1600);
          return;
        }
      } else {
        charIndex--;
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }

      window.setTimeout(tick, deleting ? 38 : 85);
    }

    window.setTimeout(tick, 2200);
  }

  /* ------------------------------------------------------------------------
     6. Scroll Reveal (unobserves after reveal for perf)
     ------------------------------------------------------------------------ */

  function initScrollReveal() {
    const revealItems = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || prefersReducedMotion()) {
      revealItems.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    revealItems.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     7. Optimistic UI — A) Hero "Say Hello" Greeting Counter
     ------------------------------------------------------------------------ */

  function initHelloButton() {
    const btn = document.getElementById("hello-btn");
    const labelEl = document.getElementById("hello-label");
    const countEl = document.getElementById("hello-count");
    const feedbackEl = document.getElementById("hello-feedback");
    if (!btn || !labelEl || !countEl || !feedbackEl) return;

    let state = readJSON(STORAGE_KEYS.hello, { count: 12, greeted: false });
    let pending = false;

    function render() {
      countEl.textContent = String(state.count);
      labelEl.textContent = state.greeted ? "Hello Sent" : "Say Hello";
      btn.classList.toggle("is-greeted", state.greeted);
      btn.classList.toggle("is-syncing", pending);
    }

    render();

    btn.addEventListener("click", async () => {
      if (pending) return;
      const previous = { ...state };

      // Optimistic update immediately at 0ms latency
      const nextGreeted = !state.greeted;
      state = {
        greeted: nextGreeted,
        count: Math.max(0, state.count + (nextGreeted ? 1 : -1)),
      };
      pending = true;
      render();
      feedbackEl.textContent = nextGreeted ? "Syncing greeting…" : "Removing greeting…";

      try {
        await simulateAsyncCommit(420);
        writeJSON(STORAGE_KEYS.hello, state);
        feedbackEl.textContent = nextGreeted
          ? "Thanks for visiting my portfolio."
          : "";
        if (nextGreeted) showToast("Greeting sent instantly!", "success");
      } catch (err) {
        // Safe rollback on failure
        state = previous;
        feedbackEl.textContent = "Offline — greeting rolled back.";
        showToast(err.message, "error");
      } finally {
        pending = false;
        render();
      }
    });
  }

  /* ------------------------------------------------------------------------
     8. Optimistic UI — B) Project Stars + Filter Tabs + Detail Modal
     ------------------------------------------------------------------------ */

  function initProjects() {
    const tabs = document.querySelectorAll(".filter-tab");
    const cards = document.querySelectorAll(".project-card");
    const grid = document.getElementById("projects-grid");
    const modal = document.getElementById("project-modal");
    const modalClose = document.getElementById("modal-close");
    const modalImg = document.getElementById("modal-img");
    const modalCategory = document.getElementById("modal-category");
    const modalTitle = document.getElementById("modal-title");
    const modalDesc = document.getElementById("modal-desc");
    const modalHighlights = document.getElementById("modal-highlights");
    const modalTags = document.getElementById("modal-tags");
    const modalGithub = document.getElementById("modal-github");
    const modalLikeBtn = document.getElementById("modal-like-btn");
    const modalLikeLabel = document.getElementById("modal-like-label");
    const modalLikeCount = document.getElementById("modal-like-count");

    let activeModalId = null;
    let lastFocusedTrigger = null;

    // Load persisted likes merged with defaults
    const likesState = {
      ...DEFAULT_LIKES,
      ...readJSON(STORAGE_KEYS.likes, {}),
    };

    function renderLikeUI(id) {
      const entry = likesState[id];
      if (!entry) return;

      document.querySelectorAll(`[data-like-id="${id}"]`).forEach((btn) => {
        btn.classList.toggle("is-liked", entry.liked);
        btn.setAttribute("aria-pressed", String(entry.liked));
        const svg = btn.querySelector("svg");
        if (svg) svg.setAttribute("fill", entry.liked ? "currentColor" : "none");
        const countNode = btn.querySelector("[data-like-count]");
        if (countNode) countNode.textContent = String(entry.count);
      });

      if (activeModalId === id && modalLikeBtn && modalLikeCount && modalLikeLabel) {
        modalLikeBtn.classList.toggle("is-liked", entry.liked);
        modalLikeBtn.setAttribute("aria-pressed", String(entry.liked));
        modalLikeLabel.textContent = entry.liked ? "Starred" : "Star";
        modalLikeCount.textContent = String(entry.count);
        const svg = modalLikeBtn.querySelector("svg");
        if (svg) svg.setAttribute("fill", entry.liked ? "currentColor" : "none");
      }
    }

    Object.keys(likesState).forEach(renderLikeUI);

    async function toggleLikeOptimistic(id, triggerBtn) {
      const entry = likesState[id];
      if (!entry) return;

      const previous = { ...entry };
      const nextLiked = !entry.liked;

      // Instant optimistic mutation
      likesState[id] = {
        liked: nextLiked,
        count: Math.max(0, entry.count + (nextLiked ? 1 : -1)),
      };
      renderLikeUI(id);

      if (triggerBtn) {
        triggerBtn.classList.add("is-pop");
        window.setTimeout(() => triggerBtn.classList.remove("is-pop"), 220);
      }

      try {
        await simulateAsyncCommit(320);
        writeJSON(STORAGE_KEYS.likes, likesState);
        showToast(
          nextLiked
            ? `Starred ${PROJECTS[id]?.title || "project"}.`
            : `Removed star from ${PROJECTS[id]?.title || "project"}.`,
          nextLiked ? "success" : "info"
        );
      } catch (err) {
        // Rollback cleanly
        likesState[id] = previous;
        renderLikeUI(id);
        showToast(err.message, "error");
      }
    }

    document.querySelectorAll("[data-like-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleLikeOptimistic(btn.getAttribute("data-like-id"), btn);
      });
    });

    if (modalLikeBtn) {
      modalLikeBtn.addEventListener("click", () => {
        if (activeModalId) toggleLikeOptimistic(activeModalId, modalLikeBtn);
      });
    }

    // Category filter with View Transition
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const filter = tab.getAttribute("data-filter");
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });

        runTransition(() => {
          cards.forEach((card) => {
            const categories = (card.getAttribute("data-category") || "").split(" ");
            const show = filter === "all" || categories.includes(filter);
            card.classList.toggle("is-hidden", !show);
          });
        }, grid);
      });
    });

    // Modal open/close with View Transition
    function openModal(id, trigger) {
      const data = PROJECTS[id];
      if (!data || !modal) return;
      activeModalId = id;
      lastFocusedTrigger = trigger || document.activeElement;

      modalImg.src = data.image;
      modalImg.alt = data.alt;
      modalCategory.textContent = data.category;
      modalTitle.textContent = data.title;
      modalDesc.textContent = data.description;
      modalGithub.href = data.github;

      modalHighlights.innerHTML = "";
      data.highlights.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        modalHighlights.appendChild(li);
      });

      modalTags.innerHTML = "";
      data.tags.forEach((tag) => {
        const span = document.createElement("span");
        span.className = "tag";
        span.textContent = tag;
        modalTags.appendChild(span);
      });

      renderLikeUI(id);

      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
      if (modalClose) modalClose.focus();
    }

    function closeModal() {
      if (!modal || !modal.classList.contains("is-open")) return;
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
      activeModalId = null;
      if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
        lastFocusedTrigger.focus();
      }
    }

    document.querySelectorAll("[data-open-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openModal(btn.getAttribute("data-open-modal"), btn);
      });
    });

    if (modalClose) modalClose.addEventListener("click", closeModal);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }

  /* ------------------------------------------------------------------------
     9. Optimistic UI — C) Contact Form with Async Sync & Retry
     ------------------------------------------------------------------------ */

  function initContactForm() {
    const form = document.getElementById("contact-form");
    const nameInput = document.getElementById("sender-name");
    const msgInput = document.getElementById("sender-message");
    const listEl = document.getElementById("messages-list");
    const clearBtn = document.getElementById("clear-notes-btn");
    if (!form || !nameInput || !msgInput || !listEl || !clearBtn) return;

    let notes = readJSON(STORAGE_KEYS.notes, []);

    function renderNotes() {
      listEl.innerHTML = "";
      clearBtn.hidden = notes.length === 0;

      if (notes.length === 0) {
        const empty = document.createElement("p");
        empty.className = "empty-messages";
        empty.textContent = "No notes yet. Send one above to see instant optimistic updates.";
        listEl.appendChild(empty);
        return;
      }

      notes.forEach((note) => {
        const item = document.createElement("article");
        item.className = "message-item";

        const top = document.createElement("div");
        top.className = "message-item__top";

        const nameNode = document.createElement("span");
        nameNode.className = "message-item__name";
        nameNode.textContent = note.name;

        const pill = document.createElement("span");
        pill.className = `status-pill status-pill--${note.status}`;
        pill.textContent =
          note.status === "pending"
            ? "Sending…"
            : note.status === "error"
            ? "Failed"
            : "Saved";

        top.append(nameNode, pill);

        const body = document.createElement("p");
        body.className = "message-item__text";
        body.textContent = note.message;

        item.append(top, body);

        if (note.status === "error") {
          const retryBtn = document.createElement("button");
          retryBtn.type = "button";
          retryBtn.className = "message-item__retry";
          retryBtn.textContent = "Retry send";
          retryBtn.addEventListener("click", () => commitNote(note.id));
          item.appendChild(retryBtn);
        }

        listEl.appendChild(item);
      });
    }

    async function commitNote(id) {
      const target = notes.find((n) => n.id === id);
      if (!target) return;

      target.status = "pending";
      renderNotes();

      try {
        await simulateAsyncCommit(700);
        target.status = "saved";
        writeJSON(
          STORAGE_KEYS.notes,
          notes.filter((n) => n.status === "saved")
        );
        renderNotes();
        showToast(`Note from ${target.name} saved!`, "success");
      } catch (err) {
        target.status = "error";
        renderNotes();
        showToast(err.message, "error");
      }
    }

    renderNotes();

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = nameInput.value.trim();
      const message = msgInput.value.trim();

      if (!name || !message) {
        showToast("Please enter both your name and a message.", "error");
        if (!name) nameInput.focus();
        else msgInput.focus();
        return;
      }

      const newNote = {
        id: `note-${Date.now()}`,
        name,
        message,
        status: "pending",
      };

      // Optimistically prepend note & clear form at 0ms latency
      notes = [newNote, ...notes].slice(0, 5);
      form.reset();
      renderNotes();
      commitNote(newNote.id);
    });

    clearBtn.addEventListener("click", () => {
      notes = [];
      writeJSON(STORAGE_KEYS.notes, notes);
      renderNotes();
      showToast("Cleared saved notes.", "info");
    });
  }

  /* ------------------------------------------------------------------------
     10. Certificates Lightbox Viewer
     ------------------------------------------------------------------------ */

  function initCertificates() {
    const modal = document.getElementById("cert-modal");
    const closeBtn = document.getElementById("cert-modal-close");
    const imgEl = document.getElementById("cert-modal-img");
    const issuerEl = document.getElementById("cert-modal-issuer");
    const dateEl = document.getElementById("cert-modal-date");
    const titleEl = document.getElementById("cert-modal-title");
    const descEl = document.getElementById("cert-modal-desc");
    const creditEl = document.getElementById("cert-modal-credit");
    if (!modal || !imgEl) return;

    let lastTrigger = null;

    function openCert(id, trigger) {
      const cert = CERTIFICATES[id];
      if (!cert) return;
      lastTrigger = trigger || document.activeElement;

      const mediaWrap = imgEl.closest(".cert-dialog__media");
      if (mediaWrap) {
        mediaWrap.classList.toggle("cert-dialog__media--dark", cert.theme === "dark");
      }

      imgEl.src = cert.image;
      imgEl.width = cert.width;
      imgEl.height = cert.height;
      imgEl.alt = cert.alt;
      issuerEl.textContent = cert.issuer;
      dateEl.textContent = cert.date;
      titleEl.textContent = cert.title;
      descEl.textContent = cert.description;
      creditEl.textContent = cert.credit;

      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
      if (closeBtn) closeBtn.focus();
    }

    function closeCert() {
      if (!modal.classList.contains("is-open")) return;
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    }

    document.querySelectorAll("[data-open-cert]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openCert(btn.getAttribute("data-open-cert"), btn);
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeCert);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeCert();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeCert();
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */

  initLoader();
  initLazyImages();
  initTheme();
  initNavigation();
  initTyping();
  initScrollReveal();
  initHelloButton();
  initProjects();
  initCertificates();
  initContactForm();
})();
