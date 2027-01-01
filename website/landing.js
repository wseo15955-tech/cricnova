// CricNova — Landing Page Interactive Controls
// Header menus, above-the-fold Quick Equipment Finder, hover/tap attribute chips, category filters & drawers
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

  // Above-the-fold Attribute Chips: tap/click support alongside CSS hover & keyboard focus
  const chipItems = Array.from(document.querySelectorAll(".atf-chip-item"));
  function closeAllChips() {
    chipItems.forEach((el) => {
      el.classList.remove("is-active");
      const btn = el.querySelector(".atf-chip-btn");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  }

  chipItems.forEach((item) => {
    const btn = item.querySelector(".atf-chip-btn");
    if (!btn) return;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !item.classList.contains("is-active");
      closeAllChips();
      if (willOpen) {
        item.classList.add("is-active");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".site-header")) closeAllMenus();
    if (!e.target.closest(".atf-chip-item")) closeAllChips();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllMenus();
      closeDrawers();
      closeAllChips();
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

  // Interactive Category Band Filter
  const tabs = Array.from(document.querySelectorAll(".cat-tab"));
  const cards = Array.from(document.querySelectorAll(".cat-card"));

  function filterCategoryBand(band) {
    tabs.forEach((t) => {
      const active = t.dataset.band === band;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-pressed", String(active));
    });
    cards.forEach((card) => {
      card.hidden = band !== "all" && card.dataset.band !== band;
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      cards.forEach((c) => c.classList.remove("is-highlighted"));
      filterCategoryBand(tab.dataset.band);
    });
  });

  // Functional Above-the-Fold Quick Equipment Finder
  const finderForm = document.getElementById("gear-finder-form");
  const finderResult = document.getElementById("finder-result");
  const levelRows = Array.from(document.querySelectorAll(".lp-table tbody tr"));

  const CATEGORY_ROUTES = {
    "cricket-bats": { name: "Cricket Bats", band: "core", url: "/cricket-equipment/cricket-bats/" },
    "cricket-kits": { name: "Cricket Kits", band: "protection", url: "/cricket-equipment/cricket-kits/" },
    "cricket-protective-gear": { name: "Cricket Protective Gear", band: "protection", url: "/cricket-equipment/cricket-protective-gear/" },
    "batting-equipment": { name: "Batting Equipment", band: "core", url: "/cricket-equipment/batting-equipment/" },
    "cricket-balls": { name: "Cricket Balls", band: "field", url: "/cricket-equipment/cricket-balls/" },
    "cricket-shoes": { name: "Cricket Shoes", band: "field", url: "/cricket-equipment/cricket-shoes/" },
    "bowling-equipment": { name: "Bowling Equipment", band: "core", url: "/cricket-equipment/bowling-equipment/" },
    "wicket-keeping-equipment": { name: "Wicket Keeping Equipment", band: "core", url: "/cricket-equipment/wicket-keeping-equipment/" },
    "cricket-kit-bags": { name: "Cricket Kit Bags", band: "protection", url: "/cricket-equipment/cricket-kit-bags/" },
    "cricket-accessories": { name: "Cricket Accessories", band: "care", url: "/cricket-equipment/cricket-accessories/" },
    "cricket-clothing": { name: "Cricket Clothing", band: "field", url: "/cricket-equipment/cricket-clothing/" },
    "training-ground-equipment": { name: "Training & Ground Equipment", band: "care", url: "/cricket-equipment/training-ground-equipment/" },
  };

  const LEVEL_NOTES = {
    casual: { label: "Casual / Tennis-Ball", tip: "Kashmir willow bats, tennis balls, and rubber-stud shoes." },
    junior: { label: "Junior / Academy", tip: "Sized Kashmir or Grade 3–4 English willow bats, practice balls, and Junior Kits." },
    club: { label: "Club & League", tip: "Grade 2–3 English willow bats, leather match balls, and complete protective sets." },
    senior: { label: "Competitive Senior Turf", tip: "Grade 1–2 English willow bats, turf spike/bowling shoes, and full match gear." },
  };

  if (finderForm) {
    finderForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const catKey = document.getElementById("finder-category").value;
      const levelKey = document.getElementById("finder-level").value;
      const brandVal = document.getElementById("finder-brand").value;

      const catInfo = CATEGORY_ROUTES[catKey];
      const levelInfo = LEVEL_NOTES[levelKey];

      // Filter & highlight matching category card below
      filterCategoryBand("all");
      cards.forEach((card) => {
        const match = card.dataset.category === catKey;
        card.classList.toggle("is-highlighted", match);
      });

      // Highlight matching playing-level row in table
      levelRows.forEach((row) => {
        row.classList.toggle("is-highlighted", row.dataset.level === levelKey);
      });

      const brandLink = brandVal === "all"
        ? `<a href="/brands/">All 7 Brands</a>`
        : `<a href="/brands/${brandVal}/">${document.getElementById("finder-brand").selectedOptions[0].text}</a>`;

      finderResult.hidden = false;
      finderResult.innerHTML = `<strong>Match ready (${levelInfo.label}):</strong> ${levelInfo.tip} Jump to <a href="${catInfo.url}">${catInfo.name} &rarr;</a> or browse ${brandLink}.`;

      const targetCard = document.querySelector(`.cat-card[data-category="${catKey}"]`);
      if (targetCard) {
        targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }
})();
