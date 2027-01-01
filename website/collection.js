// CricNova — Collection Page Interactive Controls
(function () {
  const dataEl = document.getElementById("col-page-data");
  if (!dataEl) return;
  const pageData = JSON.parse(dataEl.textContent);

  const cards = Array.from(document.querySelectorAll(".col-card"));
  const grid = document.getElementById("col-grid");
  const countEl = document.getElementById("col-count");
  const emptyEl = document.getElementById("col-empty");
  const chipsEl = document.getElementById("col-active-chips");
  const tailText = document.getElementById("col-tail-text");
  const tailProg = document.getElementById("col-tail-prog");
  const searchEl = document.getElementById("col-find");
  const sortEl = document.getElementById("col-sort");
  const checkboxes = Array.from(document.querySelectorAll(".col-opt input[type='checkbox']"));
  const filterPanel = document.getElementById("col-filters");
  const openFiltersBtn = document.getElementById("col-open-filters");
  const closeFiltersBtn = document.getElementById("col-close-filters");
  const applyFiltersBtn = document.getElementById("col-apply-filters");
  const shade = document.getElementById("col-shade");
  const resetButtons = Array.from(document.querySelectorAll(".col-reset-btn"));

  const introCopy = document.getElementById("col-intro-copy");
  const readMoreBtn = document.getElementById("col-read-more");

  const dialog = document.getElementById("col-dialog");
  const dialogTitle = document.getElementById("col-pick-title");
  const dialogSelect = document.getElementById("col-pick-select");
  const dialogAdd = document.getElementById("col-pick-add");
  const dialogClose = document.getElementById("col-dialog-close");
  const toast = document.getElementById("col-toast");
  const cartBadge = document.getElementById("col-cart-badge");
  const cartBody = document.getElementById("col-cart-body");

  const byId = new Map(pageData.products.map((p) => [p.id, p]));
  let cartCount = 0;
  let toastTimer = null;
  let activeProduct = null;

  // 1. Read more toggle (full copy stays in HTML)
  if (introCopy && readMoreBtn) {
    readMoreBtn.addEventListener("click", () => {
      const expanded = readMoreBtn.getAttribute("aria-expanded") === "true";
      readMoreBtn.setAttribute("aria-expanded", String(!expanded));
      introCopy.classList.toggle("is-clamped", expanded);
      readMoreBtn.textContent = expanded ? "Read more" : "Read less";
    });
  }

  // 2. Filtering & Sorting
  function getSelectedFacets() {
    const map = {};
    checkboxes.forEach((cb) => {
      if (cb.checked) {
        if (!map[cb.name]) map[cb.name] = [];
        map[cb.name].push(cb.value);
      }
    });
    return map;
  }

  function matches(product, selected, q) {
    if (q) {
      const hay = `${product.title} ${product.type} ${Object.values(product.facets).flat().join(" ")}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    for (const [key, vals] of Object.entries(selected)) {
      const pVals = product.facets[key] || [];
      if (!vals.some((v) => pVals.includes(v))) return false;
    }
    return true;
  }

  function renderChips(selected, q) {
    if (!chipsEl) return;
    chipsEl.innerHTML = "";
    const parts = [];
    if (q) parts.push({ label: `Search: "${q}"`, clear: () => { searchEl.value = ""; apply(); } });
    for (const [key, vals] of Object.entries(selected)) {
      vals.forEach((v) => {
        parts.push({
          label: v,
          clear: () => {
            const cb = checkboxes.find((c) => c.name === key && c.value === v);
            if (cb) cb.checked = false;
            apply();
          },
        });
      });
    }
    chipsEl.hidden = parts.length === 0;
    parts.forEach((p) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "col-chip";
      btn.textContent = `${p.label} ×`;
      btn.setAttribute("aria-label", `Remove filter ${p.label}`);
      btn.addEventListener("click", p.clear);
      chipsEl.appendChild(btn);
    });
  }

  function sortCards(mode) {
    const ordered = [...cards].sort((a, b) => {
      const pa = byId.get(a.dataset.id);
      const pb = byId.get(b.dataset.id);
      if (mode === "tier-asc") return pa.tierRank - pb.tierRank || pa.order - pb.order;
      if (mode === "tier-desc") return pb.tierRank - pa.tierRank || pa.order - pb.order;
      if (mode === "name") return pa.title.localeCompare(pb.title);
      return pa.order - pb.order;
    });
    ordered.forEach((el) => grid.appendChild(el));
  }

  function apply() {
    const selected = getSelectedFacets();
    const q = (searchEl ? searchEl.value : "").trim().toLowerCase();
    let shown = 0;

    cards.forEach((card) => {
      const product = byId.get(card.dataset.id);
      const ok = matches(product, selected, q);
      card.hidden = !ok;
      if (ok) shown += 1;
    });

    if (sortEl) sortCards(sortEl.value);

    const total = cards.length;
    const noun = pageData.noun;
    if (countEl) {
      countEl.innerHTML = `<strong>${shown} ${noun}</strong> ${shown === 1 ? "slot" : "slots"} shown`;
    }
    if (applyFiltersBtn) applyFiltersBtn.textContent = `Show ${shown} ${noun}`;
    if (emptyEl) emptyEl.hidden = shown !== 0;
    if (tailText) tailText.textContent = `Showing ${shown} of ${total} ${noun} preview slots`;
    if (tailProg) {
      tailProg.max = total;
      tailProg.value = shown;
    }

    renderChips(selected, q);
  }

  checkboxes.forEach((cb) => cb.addEventListener("change", apply));
  if (searchEl) searchEl.addEventListener("input", apply);
  if (sortEl) sortEl.addEventListener("change", apply);
  resetButtons.forEach((btn) =>
    btn.addEventListener("click", () => {
      checkboxes.forEach((cb) => (cb.checked = false));
      if (searchEl) searchEl.value = "";
      if (sortEl) sortEl.value = "featured";
      apply();
    })
  );

  // 3. Mobile Filter Slide-over
  function openFilters() {
    if (!filterPanel) return;
    filterPanel.classList.add("is-open");
    if (openFiltersBtn) openFiltersBtn.setAttribute("aria-expanded", "true");
    if (shade) shade.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeFilters() {
    if (!filterPanel) return;
    filterPanel.classList.remove("is-open");
    if (openFiltersBtn) openFiltersBtn.setAttribute("aria-expanded", "false");
    if (shade) shade.hidden = true;
    document.body.style.overflow = "";
  }

  if (openFiltersBtn) openFiltersBtn.addEventListener("click", openFilters);
  if (closeFiltersBtn) closeFiltersBtn.addEventListener("click", closeFilters);
  if (applyFiltersBtn) applyFiltersBtn.addEventListener("click", closeFilters);
  if (shade) shade.addEventListener("click", closeFilters);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeFilters();
  });

  // 4. Add to Cart Demo Option Picker
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 2800);
  }

  function addItem(title, variant) {
    cartCount += 1;
    if (cartBadge) {
      cartBadge.textContent = String(cartCount);
      cartBadge.hidden = false;
    }
    if (cartBody) {
      cartBody.innerHTML = `<p class="cart-preview-note"><strong>${cartCount} preview ${cartCount === 1 ? "item" : "items"}</strong> saved locally. Latest: ${title} (${variant}). Live checkout connects once product SKUs and NPR prices are supplied.</p>`;
    }
    showToast(`Added ${title} (${variant}) to preview cart`);
  }

  cards.forEach((card) => {
    const btn = card.querySelector(".col-add-btn");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const product = byId.get(card.dataset.id);
      if (!product) return;
      activeProduct = product;
      if (dialog && typeof dialog.showModal === "function" && product.variants.length > 1) {
        dialogTitle.textContent = product.title;
        dialogSelect.innerHTML = "";
        product.variants.forEach((v) => {
          const opt = document.createElement("option");
          opt.value = v;
          opt.textContent = v;
          dialogSelect.appendChild(opt);
        });
        dialog.showModal();
      } else {
        addItem(product.title, product.variants[0] || "Standard");
      }
    });
  });

  if (dialogClose) dialogClose.addEventListener("click", () => dialog.close());
  if (dialogAdd) {
    dialogAdd.addEventListener("click", () => {
      if (activeProduct) addItem(activeProduct.title, dialogSelect.value);
      dialog.close();
    });
  }

  // 5. Accessible 8-Tab Buying Guide (all panes remain in HTML)
  const tabBtns = Array.from(document.querySelectorAll(".col-tab-btn"));
  const panes = Array.from(document.querySelectorAll(".col-pane"));

  function activateTab(btn) {
    tabBtns.forEach((b) => {
      const selected = b === btn;
      b.setAttribute("aria-selected", String(selected));
      b.tabIndex = selected ? 0 : -1;
    });
    panes.forEach((p) => {
      p.hidden = p.id !== btn.getAttribute("aria-controls");
    });
  }

  if (tabBtns.length && panes.length) {
    tabBtns.forEach((btn, idx) => {
      btn.addEventListener("click", () => activateTab(btn));
      btn.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") {
          const next = tabBtns[(idx + 1) % tabBtns.length];
          activateTab(next);
          next.focus();
        } else if (e.key === "ArrowLeft") {
          const prev = tabBtns[(idx - 1 + tabBtns.length) % tabBtns.length];
          activateTab(prev);
          prev.focus();
        }
      });
    });
    activateTab(tabBtns[0]);
  }

  apply();
})();
