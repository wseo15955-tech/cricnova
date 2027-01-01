// CricNova — One-Click Home Page Interactions
(function () {
  const navItems = Array.from(document.querySelectorAll(".nav-item[data-menu]"));
  const mobileDrawer = document.getElementById("mobile-drawer");
  const mobileOpenBtn = document.getElementById("mobile-menu-open");
  const mobileCloseBtn = document.getElementById("mobile-menu-close");
  const cartDrawer = document.getElementById("cart-drawer");
  const cartToggle = document.getElementById("cart-toggle");
  const cartClose = document.getElementById("cart-close");
  const backdrop = document.getElementById("drawer-backdrop");

  let openMenuItem = null;
  let hoverCloseTimer = null;
  let lastHoverOpenAt = 0;

  function closeAllMenus() {
    navItems.forEach((item) => {
      item.classList.remove("is-open");
      const btn = item.querySelector(".nav-trigger");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
    openMenuItem = null;
  }

  function openMenu(item) {
    if (openMenuItem && openMenuItem !== item) {
      openMenuItem.classList.remove("is-open");
      const prevBtn = openMenuItem.querySelector(".nav-trigger");
      if (prevBtn) prevBtn.setAttribute("aria-expanded", "false");
    }
    item.classList.add("is-open");
    const btn = item.querySelector(".nav-trigger");
    if (btn) btn.setAttribute("aria-expanded", "true");
    openMenuItem = item;
  }

  function closeDrawers() {
    if (mobileDrawer) {
      mobileDrawer.classList.remove("is-open");
      mobileDrawer.setAttribute("aria-hidden", "true");
    }
    if (mobileOpenBtn) mobileOpenBtn.setAttribute("aria-expanded", "false");
    if (cartDrawer) {
      cartDrawer.classList.remove("is-open");
      cartDrawer.setAttribute("aria-hidden", "true");
    }
    if (cartToggle) cartToggle.setAttribute("aria-expanded", "false");
    if (backdrop) backdrop.hidden = true;
    document.body.style.overflow = "";
  }

  navItems.forEach((item) => {
    const trigger = item.querySelector(".nav-trigger");
    item.addEventListener("mouseenter", () => {
      if (window.matchMedia("(min-width: 1025px)").matches) {
        clearTimeout(hoverCloseTimer);
        if (openMenuItem !== item) {
          lastHoverOpenAt = Date.now();
          openMenu(item);
        }
      }
    });
    item.addEventListener("mouseleave", () => {
      if (window.matchMedia("(min-width: 1025px)").matches) {
        hoverCloseTimer = setTimeout(() => {
          if (openMenuItem === item) closeAllMenus();
        }, 150);
      }
    });
    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      if (item.classList.contains("is-open") && Date.now() - lastHoverOpenAt < 450) return;
      if (item.classList.contains("is-open")) closeAllMenus();
      else openMenu(item);
    });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".site-header")) closeAllMenus();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllMenus();
      closeDrawers();
    }
  });

  if (mobileOpenBtn) {
    mobileOpenBtn.addEventListener("click", () => {
      closeAllMenus();
      closeDrawers();
      mobileDrawer.classList.add("is-open");
      mobileDrawer.setAttribute("aria-hidden", "false");
      mobileOpenBtn.setAttribute("aria-expanded", "true");
      backdrop.hidden = false;
      document.body.style.overflow = "hidden";
    });
  }
  if (mobileCloseBtn) mobileCloseBtn.addEventListener("click", closeDrawers);

  if (cartToggle) {
    cartToggle.addEventListener("click", () => {
      closeAllMenus();
      closeDrawers();
      cartDrawer.classList.add("is-open");
      cartDrawer.setAttribute("aria-hidden", "false");
      cartToggle.setAttribute("aria-expanded", "true");
      backdrop.hidden = false;
      document.body.style.overflow = "hidden";
    });
  }
  if (cartClose) cartClose.addEventListener("click", closeDrawers);
  if (backdrop) backdrop.addEventListener("click", closeDrawers);

  // One-Click Category Filter Tabs
  const tabs = Array.from(document.querySelectorAll(".oc-tab"));
  const cards = Array.from(document.querySelectorAll(".oc-cat"));
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const band = tab.dataset.band;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-pressed", String(active));
      });
      cards.forEach((card) => {
        card.hidden = band !== "all" && card.dataset.band !== band;
      });
    });
  });
})();
