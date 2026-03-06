document.addEventListener("DOMContentLoaded", () => {
  // Mobile menu toggle
  const mobileMenuButton = document.getElementById("mobile-menu-button");
  const mobileMenu = document.getElementById("mobile-menu");

  if (mobileMenuButton && mobileMenu) {
    mobileMenuButton.addEventListener("click", function () {
      mobileMenu.classList.toggle("hidden");
      const icon = this.querySelector("i");
      if (icon) {
        icon.classList.toggle("fa-bars-staggered");
        icon.classList.toggle("fa-xmark");
      }
    });
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function getMainContentTarget() {
    const existingMain = document.getElementById("main-content");
    if (existingMain) {
      return existingMain;
    }

    const semanticMain = document.querySelector("main");
    if (semanticMain) {
      if (!semanticMain.id) {
        semanticMain.id = "main-content";
      }
      return semanticMain;
    }

    const firstSection = document.querySelector("section");
    if (firstSection) {
      if (!firstSection.id) {
        firstSection.id = "main-content";
      }
      return firstSection;
    }

    return null;
  }

  function injectGlobalUi(mainContentTarget) {
    const targetId = mainContentTarget?.id || "main-content";

    if (!document.querySelector(".skip-link")) {
      const skipLink = document.createElement("a");
      skipLink.href = `#${targetId}`;
      skipLink.className = "skip-link";
      skipLink.textContent = "Skip to content";
      document.body.prepend(skipLink);
    }

    if (!document.querySelector(".scroll-progress")) {
      const progress = document.createElement("div");
      progress.className = "scroll-progress";
      progress.setAttribute("aria-hidden", "true");
      progress.innerHTML = '<span class="scroll-progress-bar"></span>';
      document.body.prepend(progress);
    }

    if (!document.querySelector(".back-to-top")) {
      const backToTop = document.createElement("button");
      backToTop.type = "button";
      backToTop.className = "back-to-top";
      backToTop.setAttribute("aria-label", "Back to top");
      backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
      document.body.appendChild(backToTop);
    }
  }

  function setupScrollProgress() {
    const progressBar = document.querySelector(".scroll-progress-bar");
    if (!progressBar) {
      return;
    }

    const paint = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll <= 0 ? 0 : (window.scrollY / maxScroll) * 100;
      progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    };

    paint();
    window.addEventListener("scroll", paint, { passive: true });
    window.addEventListener("resize", paint);
  }

  function setupBackToTop() {
    const backToTop = document.querySelector(".back-to-top");
    if (!backToTop) {
      return;
    }

    const toggleVisibility = () => {
      backToTop.classList.toggle("show", window.scrollY > 520);
    };

    toggleVisibility();
    window.addEventListener("scroll", toggleVisibility, { passive: true });
    backToTop.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    });
  }

  function setupActiveNavLinks() {
    const navLinks = Array.from(document.querySelectorAll('nav a[href^="#"], nav a[href*="#"]'))
      .filter((link) => {
        const href = link.getAttribute("href") || "";
        if (!href || href === "#") return false;
        const hashIndex = href.indexOf("#");
        if (hashIndex === -1) return false;
        const pathPart = href.slice(0, hashIndex);
        if (!pathPart) return true;
        const currentPath = window.location.pathname.replace(/\\/g, "/");
        return currentPath.endsWith(pathPart.replace("./", ""));
      });

    if (!navLinks.length) {
      return;
    }

    const hashToLinks = new Map();
    navLinks.forEach((link) => {
      link.classList.add("nav-link-pill");
      const href = link.getAttribute("href") || "";
      const hash = href.slice(href.indexOf("#"));
      if (!hashToLinks.has(hash)) {
        hashToLinks.set(hash, []);
      }
      hashToLinks.get(hash).push(link);
    });

    const sections = Array.from(hashToLinks.keys())
      .map((hash) => document.querySelector(hash))
      .filter(Boolean);

    if (!sections.length) {
      return;
    }

    const setActive = (id) => {
      hashToLinks.forEach((links, hash) => {
        const isActive = hash === `#${id}`;
        links.forEach((link) => link.classList.toggle("is-active", isActive));
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
          .slice(0, 1)
          .forEach((entry) => {
            if (entry.target.id) {
              setActive(entry.target.id);
            }
          });
      },
      { threshold: [0.35, 0.6], rootMargin: "-20% 0px -35% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
  }

  function setupRevealAnimations() {
    const revealNodes = Array.from(
      document.querySelectorAll(
        "section, .booking-sidebar, .timeline-item, .how-card, footer, .faq-item",
      ),
    );

    if (!revealNodes.length) {
      return;
    }

    revealNodes.forEach((node) => {
      if (!node.classList.contains("section-reveal")) {
        node.classList.add("section-reveal");
      }
    });

    if (prefersReducedMotion) {
      revealNodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" },
    );

    revealNodes.forEach((node) => revealObserver.observe(node));
  }

  function setupNumberCounters() {
    const counters = Array.from(document.querySelectorAll("[data-count-to]"));
    if (!counters.length) {
      return;
    }

    const animateCounter = (node) => {
      const target = Number(node.getAttribute("data-count-to") || 0);
      const suffix = node.getAttribute("data-count-suffix") || "";
      const duration = 1200;
      const start = performance.now();

      const frame = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - (1 - progress) ** 3;
        const value = Math.floor(target * eased);
        node.textContent = `${value.toLocaleString()}${suffix}`;
        if (progress < 1) {
          requestAnimationFrame(frame);
        } else {
          node.textContent = `${target.toLocaleString()}${suffix}`;
        }
      };

      requestAnimationFrame(frame);
    };

    if (prefersReducedMotion) {
      counters.forEach((node) => {
        const target = Number(node.getAttribute("data-count-to") || 0);
        const suffix = node.getAttribute("data-count-suffix") || "";
        node.textContent = `${target.toLocaleString()}${suffix}`;
      });
      return;
    }

    const counterObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.5 },
    );

    counters.forEach((counter) => counterObserver.observe(counter));
  }

  function setupParallax() {
    if (prefersReducedMotion) {
      return;
    }

    const parallaxNodes = Array.from(document.querySelectorAll("[data-parallax]"));
    if (!parallaxNodes.length) {
      return;
    }

    let rafId = 0;
    let pointerX = window.innerWidth / 2;
    let pointerY = window.innerHeight / 2;

    const paint = () => {
      rafId = 0;
      const xRatio = pointerX / window.innerWidth - 0.5;
      const yRatio = pointerY / window.innerHeight - 0.5;

      parallaxNodes.forEach((node) => {
        const range = Number(node.getAttribute("data-parallax") || 10);
        const tx = xRatio * range * -1;
        const ty = yRatio * range * -1;
        node.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
      });
    };

    const schedulePaint = (event) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!rafId) {
        rafId = requestAnimationFrame(paint);
      }
    };

    window.addEventListener("pointermove", schedulePaint, { passive: true });
  }

  function setupSearchChips() {
    const searchInput = document.getElementById("tourSearchInput");
    const searchForm = document.getElementById("tourSearchForm");
    const chips = document.querySelectorAll("[data-search-chip]");

    if (!searchInput || !searchForm || !chips.length) {
      return;
    }

    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const value = chip.getAttribute("data-search-chip") || "";
        searchInput.value = value;
        searchInput.focus();
        searchForm.dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
      });
    });
  }

  // Navbar scroll effect
  const nav = document.querySelector("nav");
  if (nav) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 50) {
        nav.classList.add("shadow-xl", "bg-white/95");
        nav.classList.remove("bg-white/80");
      } else {
        nav.classList.remove("shadow-xl", "bg-white/95");
        nav.classList.add("bg-white/80");
      }
    });
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        const navHeight = document.querySelector("nav")?.offsetHeight || 0;
        const targetPosition =
          targetElement.getBoundingClientRect().top +
          window.pageYOffset -
          navHeight;
        window.scrollTo({
          top: targetPosition,
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });

        // Close mobile menu if open
        if (mobileMenu && !mobileMenu.classList.contains("hidden")) {
          mobileMenu.classList.add("hidden");
          const menuIcon = mobileMenuButton?.querySelector("i");
          menuIcon?.classList.add("fa-bars-staggered");
          menuIcon?.classList.remove("fa-xmark");
        }
      }
    });
  });

  function setupTourSearch() {
    const form = document.getElementById("tourSearchForm");
    const input = document.getElementById("tourSearchInput");
    if (!form || !input) {
      return;
    }

    const tourRoutes = [
      { keywords: ["paris", "france", "city of lights"], url: "pages/tours/Paris City Tour.html" },
      { keywords: ["maldives", "island", "beach"], url: "pages/tours/Maldives Tour.html" },
      { keywords: ["switzerland", "swiss", "alps"], url: "pages/tours/Switzerland Tour.html" },
      { keywords: ["tokyo", "japan"], url: "pages/tours/Tokyo Tour.html" },
      { keywords: ["dubai", "uae"], url: "pages/tours/Dubai Tour.html" },
      { keywords: ["bali", "indonesia"], url: "pages/tours/Bali Tour.html" },
    ];

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const query = (input.value || "").trim().toLowerCase();

      if (!query) {
        input.focus();
        return;
      }

      const matchedRoute = tourRoutes.find((route) =>
        route.keywords.some((keyword) => query.includes(keyword)),
      );

      if (matchedRoute) {
        window.location.href = matchedRoute.url;
        return;
      }

      alert("No exact match found. Browse all destinations instead.");
      window.location.href = "pages/destinations.html";
      return;
    });
  }

  function getPathPrefix() {
    const cleanPath = window.location.pathname.replace(/\\/g, "/");
    const segments = cleanPath.split("/").filter(Boolean);
    const pagesIndex = segments.indexOf("pages");

    if (pagesIndex === -1) {
      return "";
    }

    // Count segments after "/pages/" and build relative prefix.
    const depth = Math.max(1, segments.length - pagesIndex - 1);
    return "../".repeat(depth);
  }

  // --- Currency Logic ---
  const exchangeRates = {
    USD: { rate: 1, symbol: "$", label: "USD ($)" },
    EUR: { rate: 0.92, symbol: "€", label: "EUR (€)" },
    GBP: { rate: 0.79, symbol: "£", label: "GBP (£)" },
  };

  let currentCurrency = localStorage.getItem("marvelCurrency") || "USD";

  function currencyLabel(code) {
    return exchangeRates[code]?.label || code;
  }

  window.setCurrency = function (code) {
    if (exchangeRates[code]) {
      currentCurrency = code;
      localStorage.setItem("marvelCurrency", code);
      updatePrices();

      // Update all visual selectors
      document.querySelectorAll(".currency-selector").forEach((sel) => {
        sel.value = code;
      });

      // Update custom tailwind dropdown labels
      document
        .querySelectorAll(".custom-currency-dropdown .currency-label")
        .forEach((lbl) => {
          lbl.textContent = currencyLabel(code);
        });

      // Trigger custom event for specific pages (like tour booking math)
      window.dispatchEvent(
        new CustomEvent("currencyChanged", {
          detail: { code, data: exchangeRates[code] },
        }),
      );
    }
  };

  window.getCurrencyData = function () {
    return {
      code: currentCurrency,
      rate: exchangeRates[currentCurrency].rate,
      symbol: exchangeRates[currentCurrency].symbol,
    };
  };

  // Update all static prices tagged with data-base-price
  function updatePrices() {
    const { rate, symbol } = getCurrencyData();

    document.querySelectorAll("[data-base-price]").forEach((el) => {
      const basePrice = parseFloat(el.getAttribute("data-base-price"));
      if (!isNaN(basePrice)) {
        const converted = (basePrice * rate).toLocaleString(undefined, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0,
        });

        // Keep wrapper intact if it exists inside the element
        if (el.hasAttribute("data-price-format")) {
          const format = el.getAttribute("data-price-format");
          el.innerHTML = format.replace("{price}", `${symbol}${converted}`);
        } else {
          el.textContent = `${symbol}${converted}`;
        }
      }
    });
  }

  // Initialize UI and prices on load
  updatePrices();

  // Sync native selectors (if any exist)
  document.querySelectorAll(".currency-selector").forEach((sel) => {
    sel.value = currentCurrency;
    sel.addEventListener("change", (e) => setCurrency(e.target.value));
  });

  // Setup custom tailwind dropdowns
  document.querySelectorAll(".custom-currency-dropdown").forEach((dropdown) => {
    const btn = dropdown.querySelector(".currency-btn");
    const menu = dropdown.querySelector(".currency-menu");
    const label = dropdown.querySelector(".currency-label");
    const options = dropdown.querySelectorAll(".currency-option");
    const chevron = btn ? btn.querySelector(".fa-chevron-down") : null;

    if (!btn || !menu || !label) {
      return;
    }

    const usesHiddenUtility = menu.classList.contains("hidden");
    if (usesHiddenUtility) {
      menu.dataset.manageHidden = "1";
    }

    if (chevron) {
      chevron.classList.add("transition-transform", "duration-300");
    }

    const setMenuState = (isOpen) => {
      const hideTimer = Number(menu.dataset.hideTimer || 0);
      if (hideTimer) {
        clearTimeout(hideTimer);
        delete menu.dataset.hideTimer;
      }

      if (isOpen) {
        if (usesHiddenUtility) {
          menu.classList.remove("hidden");
        }
        menu.classList.remove("show", "dropdown-opening");
        // Force reflow so animation can replay each time menu opens.
        void menu.offsetWidth;
        menu.classList.add("show", "dropdown-opening");
      } else {
        menu.classList.remove("show", "dropdown-opening");
        if (usesHiddenUtility) {
          const t = setTimeout(() => {
            menu.classList.add("hidden");
            delete menu.dataset.hideTimer;
          }, 220);
          menu.dataset.hideTimer = String(t);
        }
      }

      if (chevron) {
        chevron.classList.toggle("rotate-180", isOpen);
      }
    };

    const closeMenuImmediate = (targetMenu, targetChevron) => {
      if (!targetMenu) return;
      const timer = Number(targetMenu.dataset.hideTimer || 0);
      if (timer) {
        clearTimeout(timer);
        delete targetMenu.dataset.hideTimer;
      }
      targetMenu.classList.remove("show", "dropdown-opening");
      if (targetMenu.dataset.manageHidden === "1") {
        targetMenu.classList.add("hidden");
      }
      targetChevron?.classList.remove("rotate-180");
    };

    const initCode = currentCurrency;
    label.textContent = currencyLabel(initCode);

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      // Close other dropdowns first
      document.querySelectorAll(".custom-currency-dropdown").forEach((other) => {
        if (other === dropdown) return;
        const otherMenu = other.querySelector(".currency-menu");
        const otherChevron = other.querySelector(".currency-btn .fa-chevron-down");
        closeMenuImmediate(otherMenu, otherChevron);
      });

      setMenuState(!menu.classList.contains("show"));
    });

    options.forEach((opt) => {
      opt.addEventListener("click", () => {
        const code = opt.getAttribute("data-value");
        window.setCurrency(code);
        setMenuState(false);
      });
    });

    // Close on external click
    document.addEventListener("click", (e) => {
      if (!dropdown.contains(e.target)) {
        setMenuState(false);
      }
    });
  });

  function renderAuthState() {
    const desktopAuth = document.getElementById("authDesktop");
    const mobileAuth = document.getElementById("authMobile");
    if (!desktopAuth && !mobileAuth) {
      return;
    }

    const prefix = getPathPrefix();
    const loginUrl = `${prefix}pages/auth/login.html`;
    const signupUrl = `${prefix}pages/auth/signup.html`;
    const profileUrl = `${prefix}pages/account/profile-settings.html`;

    const authApi = window.MarvelAuth;
    const user = authApi && authApi.getCurrentUser ? authApi.getCurrentUser() : null;

    if (!user) {
      if (desktopAuth) {
        desktopAuth.innerHTML = `
          <a href="${loginUrl}" class="nav-link-pill text-navy-900 font-bold hover:text-navy-800">Sign In</a>
          <a href="${signupUrl}" class="bg-navy-800 text-white px-8 py-3 rounded-full font-bold hover:bg-navy-900 shadow-lg shadow-navy-900/20 transition-all active:scale-95">Sign Up</a>
        `;
      }

      if (mobileAuth) {
        mobileAuth.innerHTML = `
          <a href="${loginUrl}" class="nav-link-pill text-navy-900 font-bold hover:text-amber-500 transition-colors">Sign In</a>
          <a href="${signupUrl}" class="bg-navy-800 text-white text-center px-6 py-3 rounded-full font-bold hover:bg-navy-900 transition-all active:scale-95">Sign Up</a>
        `;
      }

      return;
    }

    const safeName = (user.name || user.email || "User").replace(/[<>&"']/g, "");

    if (desktopAuth) {
      desktopAuth.innerHTML = `
        <div class="relative">
          <button type="button" id="profileMenuTrigger" class="flex items-center space-x-2 bg-slate-100 hover:bg-slate-200 text-navy-900 px-4 py-2 rounded-xl font-bold border border-gray-200 transition-colors">
            <span>${safeName}</span>
            <i class="fas fa-chevron-down text-xs"></i>
          </button>
          <div id="profileMenuDropdown" class="dropdown-menu absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden z-[120]">
            <a href="${profileUrl}" class="block px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-amber-50">Profile Settings</a>
            <button type="button" id="logoutDesktopBtn" class="w-full text-left px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-50">Logout</button>
          </div>
        </div>
      `;
    }

    if (mobileAuth) {
      mobileAuth.innerHTML = `
        <div class="rounded-xl bg-slate-50 border border-gray-200 p-3 space-y-2">
          <p class="text-xs uppercase tracking-widest text-gray-500">Signed in as</p>
          <p class="font-bold text-navy-900">${safeName}</p>
          <a href="${profileUrl}" class="block text-center bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm font-semibold text-gray-700">Profile Settings</a>
          <button type="button" id="logoutMobileBtn" class="w-full bg-red-600 text-white rounded-lg px-4 py-2 text-sm font-semibold">Logout</button>
        </div>
      `;
    }

    const logout = () => {
      if (window.MarvelAuth && window.MarvelAuth.logoutAccount) {
        window.MarvelAuth.logoutAccount();
      } else {
        localStorage.removeItem("marvelAuthUserPersistent");
        sessionStorage.removeItem("marvelAuthUserSession");
      }
      window.location.href = loginUrl;
    };

    document.getElementById("logoutDesktopBtn")?.addEventListener("click", logout);
    document.getElementById("logoutMobileBtn")?.addEventListener("click", logout);

    const profileMenuTrigger = document.getElementById("profileMenuTrigger");
    const profileMenuDropdown = document.getElementById("profileMenuDropdown");
    if (profileMenuTrigger && profileMenuDropdown) {
      const profileChevron = profileMenuTrigger.querySelector(".fa-chevron-down");
      if (profileChevron) {
        profileChevron.classList.add("transition-transform", "duration-300");
      }

      profileMenuTrigger.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = !profileMenuDropdown.classList.contains("show");
        profileMenuDropdown.classList.toggle("show", isOpen);
        profileChevron?.classList.toggle("rotate-180", isOpen);
        if (isOpen) {
          profileMenuDropdown.classList.remove("dropdown-opening");
          void profileMenuDropdown.offsetWidth;
          profileMenuDropdown.classList.add("dropdown-opening");
        } else {
          profileMenuDropdown.classList.remove("dropdown-opening");
        }
      });

      profileMenuDropdown.addEventListener("click", (e) => {
        e.stopPropagation();
      });

      document.addEventListener("click", () => {
        profileMenuDropdown.classList.remove("show");
        profileMenuDropdown.classList.remove("dropdown-opening");
        profileChevron?.classList.remove("rotate-180");
      });
    }
  }

  const mainContentTarget = getMainContentTarget();
  injectGlobalUi(mainContentTarget);
  setupScrollProgress();
  setupBackToTop();
  setupActiveNavLinks();
  setupRevealAnimations();
  setupNumberCounters();
  setupParallax();
  setupSearchChips();
  renderAuthState();
  setupTourSearch();
});
