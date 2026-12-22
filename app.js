/* =====================================================================
   DARCSPORT VIETNAM — UPGRADED ZERO-BUG INTERACTION ENGINE
   Fixes all 5 original QA issues:
   1) Zero GSAP ScrollTrigger filter overlap (instant CSS Grid filtering)
   2) Full CRUD Cart Drawer (+ / - qty, inline size edit, remove, localStorage)
   3) Every product card opens Product Focus Modal (#focus) cleanly
   4) Full Mobile Hamburger Nav Drawer (<=800px)
   5) Zero horizontal overflow & >=44px touch targets
   ===================================================================== */
(() => {
  "use strict";

  const DATA = window.DARCSPORT_DATA;
  if (!DATA) return;

  const CART_KEY = "darcsport_vn_cart_v2";
  const FAVS_KEY = "darcsport_vn_favs_v1";
  const RECENT_KEY = "darcsport_vn_recent_v1";
  const byId = (id) => document.getElementById(id);
  let lastTriggerEl = null;

  function readList(key) {
    try {
      const x = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(x) ? x : [];
    } catch { return []; }
  }
  function writeList(key, arr) {
    try { localStorage.setItem(key, JSON.stringify(arr)); } catch {}
  }

  let favIds = readList(FAVS_KEY);
  let recentItems = readList(RECENT_KEY);

  function syncSavedChip() {
    const chip = byId("savedFilterChip");
    if (!chip) return;
    chip.hidden = favIds.length === 0;
    chip.textContent = `Đã lưu (${favIds.length})`;
  }

  function toggleFav(prodId) {
    if (!prodId) return;
    const exists = favIds.includes(prodId);
    favIds = exists ? favIds.filter((id) => id !== prodId) : [prodId, ...favIds].slice(0, 40);
    writeList(FAVS_KEY, favIds);
    syncSavedChip();
    const favBtn = byId("focusFavBtn");
    if (favBtn && focusProd && focusProd.id === prodId) {
      favBtn.setAttribute("aria-pressed", exists ? "false" : "true");
    }
    showToast(exists ? "Đã bỏ khỏi danh sách yêu thích" : "Đã lưu mẫu vào yêu thích");
    if (currentFilter === "Saved") renderGrid();
  }

  function trackRecent(prod) {
    if (!prod || !prod.id) return;
    recentItems = [
      { id: prod.id, name: prod.name, color: prod.color || "", img: prod.img, priceUsd: prod.priceUsd },
      ...recentItems.filter((x) => x.id !== prod.id)
    ].slice(0, 6);
    writeList(RECENT_KEY, recentItems);
    renderRecent();
  }

  function renderRecent() {
    const sec = byId("recentSection");
    const row = byId("recentRow");
    if (!sec || !row) return;
    if (!recentItems.length) { sec.hidden = true; row.innerHTML = ""; return; }
    sec.hidden = false;
    row.innerHTML = recentItems.map((it) => `
      <button type="button" class="recent-pill" data-recent-id="${esc(it.id)}">
        <img src="${esc(it.img)}" alt="${esc(it.name)}" width="36" height="46" loading="lazy" decoding="async" />
        <span style="text-align:left;max-width:140px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px;font-weight:500;">${esc(it.name)}</span>
      </button>
    `).join("");
  }

  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function toVnd(usd) {
    return Math.round((usd * DATA.RATE) / 1000) * 1000;
  }

  function formatMoney(usd) {
    if (usd == null) return "DM for price";
    return toVnd(usd).toLocaleString("vi-VN") + "₫";
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = byId("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  /* ==================== 1. HERO DROP SLIDER ==================== */
  let heroIdx = 0;
  let heroTimer = null;

  function renderHero(idx) {
    heroIdx = (idx + DATA.HERO.length) % DATA.HERO.length;
    const h = DATA.HERO[heroIdx];
    const bg = byId("heroBgImg");
    bg.classList.remove("active");
    bg.src = h.img;
    bg.alt = h.title;
    requestAnimationFrame(() => bg.classList.add("active"));
    byId("heroKicker").textContent = h.kick;
    byId("heroTitle").textContent = h.title;
    byId("heroDesc").textContent = h.desc;
    document.querySelectorAll(".hero-dot-btn").forEach((b, i) => {
      const isAct = i === heroIdx;
      b.classList.toggle("active", isAct);
      b.setAttribute("aria-selected", isAct ? "true" : "false");
    });
  }

  function initHero() {
    const dots = byId("heroDots");
    dots.innerHTML = DATA.HERO.map(
      (h, i) =>
        `<button type="button" role="tab" aria-selected="${i === 0 ? "true" : "false"}" class="hero-dot-btn ${i === 0 ? "active" : ""}" data-hero="${i}">0${i + 1} / 0${DATA.HERO.length}</button>`
    ).join("");
    dots.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-hero]");
      if (!btn) return;
      renderHero(Number(btn.dataset.hero));
      resetHeroTimer();
    });
    const heroEl = byId("hero");
    if (heroEl) {
      let sx = 0;
      heroEl.addEventListener("mouseenter", () => clearInterval(heroTimer), { passive: true });
      heroEl.addEventListener("mouseleave", resetHeroTimer, { passive: true });
      heroEl.addEventListener("touchstart", (e) => { sx = e.touches[0]?.clientX || 0; }, { passive: true });
      heroEl.addEventListener("touchend", (e) => {
        const dx = (e.changedTouches[0]?.clientX || 0) - sx;
        if (Math.abs(dx) > 48) {
          renderHero(heroIdx + (dx < 0 ? 1 : -1));
          resetHeroTimer();
        }
      }, { passive: true });
    }
    renderHero(0);
    resetHeroTimer();
  }

  function resetHeroTimer() {
    clearInterval(heroTimer);
    heroTimer = setInterval(() => renderHero(heroIdx + 1), 6500);
  }

  window.setHeroDrop = (i) => {
    renderHero(i);
    resetHeroTimer();
  };

  /* ==================== 2. CATEGORY STORY RINGS ==================== */
  function initStories() {
    const row = byId("storyRow");
    row.innerHTML = DATA.STORIES.map(
      (s, i) => `
      <button type="button" class="story-btn" data-story="${i}">
        <span class="story-ring">
          <span class="story-ring-inner">
            <img src="${esc(s.img)}" alt="${esc(s.label)}" width="76" height="76" loading="lazy" decoding="async" />
          </span>
        </span>
        <span class="mono">${esc(s.label)}</span>
      </button>`
    ).join("");

    row.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-story]");
      if (!btn) return;
      const s = DATA.STORIES[Number(btn.dataset.story)];
      if (!s) return;
      if (s.filter) setGridFilter(s.filter);
      const target = document.querySelector(s.target);
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  }

  /* ==================== 3. THE RAIL (30 GRAPHIC TEES) ==================== */
  function initRail() {
    const scroller = byId("railScroller");
    scroller.innerHTML = DATA.TEES.map(
      (t, i) => `
      <button type="button" class="rail-item" data-rail-idx="${i}">
        <div class="rail-hook" aria-hidden="true"></div>
        <div class="rail-card">
          <img src="${esc(t.img)}" alt="${esc(t.fullName)}" width="218" height="291" loading="lazy" decoding="async" />
          <span class="hangtag mono">#${t.index} · DM</span>
        </div>
        <div class="rail-meta">
          <div class="rail-name">${esc(t.name)}</div>
          <div class="rail-sub">${esc(t.color)}</div>
        </div>
      </button>`
    ).join("");

    scroller.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-rail-idx]");
      if (!btn) return;
      openFocusModal(DATA.TEES[Number(btn.dataset.railIdx)]);
    });

    byId("railPrev").onclick = () => scroller.scrollBy({ left: -520, behavior: "smooth" });
    byId("railNext").onclick = () => scroller.scrollBy({ left: 520, behavior: "smooth" });
  }

  /* ==================== 4. SHE LOOKS RUNWAY (6 OUTFITS — VIDEO + HOTSPOTS) ==================== */
  let lookIdx = 0;
  let lookMode = "video";

  function applyLookMode(mode) {
    lookMode = mode === "photo" ? "photo" : "video";
    const lk = DATA.LOOKS[lookIdx];
    const vid = byId("lookRunwayVideo");
    const fig = byId("runwayFigure");
    if (vid) {
      if (lookMode === "video" && lk && lk.runwayVideo) {
        vid.hidden = false;
        vid.poster = lk.runwayPoster || "";
        if (vid.getAttribute("src") !== lk.runwayVideo) {
          vid.src = lk.runwayVideo;
          vid.load();
        }
        const p = vid.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
      } else {
        vid.pause();
        vid.hidden = true;
      }
    }
    if (fig) {
      fig.hidden = lookMode === "video" && Boolean(lk && lk.runwayVideo);
    }
    document.querySelectorAll(".look-mode-btn").forEach((b) => {
      const act = b.dataset.lookMode === lookMode;
      b.classList.toggle("active", act);
      b.setAttribute("aria-pressed", act ? "true" : "false");
    });
  }

  function renderLook(idx) {
    lookIdx = (idx + DATA.LOOKS.length) % DATA.LOOKS.length;
    const lk = DATA.LOOKS[lookIdx];
    byId("lookCounter").textContent = `${String(lookIdx + 1).padStart(2, "0")} / ${String(DATA.LOOKS.length).padStart(2, "0")}`;

    const img = byId("runwayImg");
    img.src = lk.modelImg;
    img.alt = `${lk.name} Runway Look`;

    applyLookMode(lookMode);

    const pinsWrap = byId("runwayPins");
    pinsWrap.innerHTML = lk.items
      .map(
        (it, k) =>
          `<button type="button" class="hotspot-pin" data-pin="${k}" style="left:${it.pin[0]}%;top:${it.pin[1]}%;" title="${esc(it.name)} (${formatMoney(it.priceUsd)})">${k + 1}</button>`
      )
      .join("");

    document.querySelectorAll(".look-tab").forEach((t, i) => t.classList.toggle("active", i === lookIdx));

    const itemsWrap = byId("lookItems");
    itemsWrap.innerHTML = lk.items
      .map(
        (it, k) => `
      <div class="look-item-row" data-look-row="${k}">
        <img class="look-item-thumb" src="${esc(it.img)}" alt="${esc(it.name)}" width="64" height="78" data-open-look-item="${k}" loading="lazy" decoding="async" />
        <div style="min-width:0;cursor:pointer;" data-open-look-item="${k}">
          <div class="mono" style="color:var(--mute);font-size:10px;">0${k + 1} · ${esc(it.subcat)}</div>
          <div style="font-weight:600;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(it.name)}</div>
          <div class="mono" style="color:var(--bone);margin-top:3px;">${formatMoney(it.priceUsd)}</div>
        </div>
        <button type="button" class="look-item-add" data-add-look-item="${k}" aria-label="Thêm ${esc(it.name)} vào giỏ">+</button>
      </div>`
      )
      .join("");

    const totalUsd = lk.items.reduce((sum, it) => sum + (it.priceUsd || 0), 0);
    byId("lookPieceCount").textContent = `${lk.items.length} ${lk.items.length === 1 ? "PIECE" : "PIECES"}`;
    byId("lookBundleLabel").textContent = lk.items.length === 1 ? "Add look piece to bag" : "Add full look to bag";
    byId("lookBundleTotal").textContent = formatMoney(totalUsd);
  }

  function initLooks() {
    const tabs = byId("lookTabs");
    tabs.innerHTML = DATA.LOOKS.map(
      (l, i) => `<button type="button" class="look-tab ${i === 0 ? "active" : ""}" data-look="${i}">0${i + 1} ${esc(l.name)}</button>`
    ).join("");

    tabs.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-look]");
      if (btn) renderLook(Number(btn.dataset.look));
    });

    byId("lookPrev").onclick = () => renderLook(lookIdx - 1);
    byId("lookNext").onclick = () => renderLook(lookIdx + 1);

    const modeBar = byId("lookModeToggle");
    if (modeBar) {
      modeBar.addEventListener("click", (e) => {
        const b = e.target.closest("[data-look-mode]");
        if (b) applyLookMode(b.dataset.lookMode);
      });
    }

    byId("runwayPins").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-pin]");
      if (!btn) return;
      const it = DATA.LOOKS[lookIdx].items[Number(btn.dataset.pin)];
      if (!it) return;
      addItemToCart({ ...it, fullName: `${it.name} | ${it.color}`, category: "She", tag: "SHE", imgAlt: it.img }, it.sizes[1] || it.sizes[0]);
    });

    byId("lookItems").addEventListener("click", (e) => {
      const addBtn = e.target.closest("[data-add-look-item]");
      if (addBtn) {
        const it = DATA.LOOKS[lookIdx].items[Number(addBtn.dataset.addLookItem)];
        if (it) addItemToCart({ ...it, fullName: `${it.name} | ${it.color}`, category: "She", tag: "SHE", imgAlt: it.img }, it.sizes[1] || it.sizes[0]);
        return;
      }
      const openBtn = e.target.closest("[data-open-look-item]");
      if (openBtn) {
        const it = DATA.LOOKS[lookIdx].items[Number(openBtn.dataset.openLookItem)];
        if (it) openFocusModal({ ...it, fullName: `${it.name} | ${it.color}`, category: "She", tag: "SHE", imgAlt: it.img });
      }
    });

    byId("lookBundleBtn").onclick = () => {
      const lk = DATA.LOOKS[lookIdx];
      lk.items.forEach((it) => {
        addItemToCart({ ...it, fullName: `${it.name} | ${it.color}`, category: "She", tag: "SHE", imgAlt: it.img }, it.sizes[1] || it.sizes[0], true);
      });
      showToast(`Đã thêm trọn bộ "${lk.name}" (${lk.items.length} món) vào giỏ.`);
      openCart();
    };

    renderLook(0);
  }

  /* ==================== 5. FOOTWEAR & HEADWEAR ORBIT SHELF ==================== */
  function initOrbit() {
    const scroller = byId("orbitScroller");
    const rwMap = DATA.RUNWAY_BY_PRODUCT || {};
    scroller.innerHTML = DATA.ORBIT.map(
      (o, i) => `
      <button type="button" class="orbit-card" data-orbit-idx="${i}">
        <div class="orbit-img-box">
          ${rwMap[o.id] ? `<span class="rw-card-badge mono">▶ RUNWAY</span>` : ""}
          <img src="${esc(o.img)}" alt="${esc(o.fullName)}" width="275" height="275" loading="lazy" decoding="async" />
        </div>
        <div class="orbit-body">
          <div class="mono" style="color:var(--mute-dark);font-size:10px;">${esc(o.tag)} · 0${i + 1}</div>
          <div style="font-weight:600;font-size:15px;margin:4px 0 6px;line-height:1.25;">${esc(o.name)}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span style="font-size:12px;color:var(--mute-dark);">${esc(o.color)}</span>
            <span class="mono" style="font-weight:700;color:var(--ink);">${formatMoney(o.priceUsd)}</span>
          </div>
        </div>
      </button>`
    ).join("");

    scroller.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-orbit-idx]");
      if (!btn) return;
      openFocusModal(DATA.ORBIT[Number(btn.dataset.orbitIdx)]);
    });

    byId("orbitPrev").onclick = () => scroller.scrollBy({ left: -560, behavior: "smooth" });
    byId("orbitNext").onclick = () => scroller.scrollBy({ left: 560, behavior: "smooth" });
  }

  /* ==================== 6. SHOP THE PACK — ZERO-BUG FILTERABLE GRID ==================== */
  let currentFilter = "All";
  let currentQuery = "";
  let currentSort = "featured";

  function getFilteredProducts() {
    const list = DATA.SHOP_ALL.filter((p) => {
      const matchCat = currentFilter === "All"
        ? true
        : currentFilter === "Saved"
          ? favIds.includes(p.id)
          : p.category === currentFilter;
      const q = currentQuery.trim().toLowerCase();
      const matchQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.color.toLowerCase().includes(q) ||
        p.subcat.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
    if (currentSort === "price-asc") list.sort((a, b) => (a.priceUsd ?? 99999) - (b.priceUsd ?? 99999));
    else if (currentSort === "price-desc") list.sort((a, b) => (b.priceUsd ?? -1) - (a.priceUsd ?? -1));
    return list;
  }

  function renderGrid() {
    const items = getFilteredProducts();
    byId("gridCount").textContent = `${items.length} ITEMS`;
    const grid = byId("productGrid");

    if (!items.length) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:48px 16px;color:var(--mute);">Không tìm thấy sản phẩm phù hợp với "${esc(currentQuery)}".</div>`;
      return;
    }

    const rwMap = DATA.RUNWAY_BY_PRODUCT || {};
    grid.innerHTML = items
      .map(
        (p) => `
      <article class="product-card" data-pid="${esc(p.id)}">
        <div class="card-top">
          <div class="card-media" data-open-id="${esc(p.id)}">
            <span class="card-tag mono">${esc(p.tag)}</span>
            ${rwMap[p.id] ? `<span class="rw-card-badge grid-pos mono">▶ RUNWAY</span>` : ""}
            <img class="img-a" src="${esc(p.img)}" alt="${esc(p.fullName)}" width="300" height="400" loading="lazy" decoding="async" />
            ${p.imgAlt && p.imgAlt !== p.img ? `<img class="img-b" src="${esc(p.imgAlt)}" alt="${esc(p.name)} flatlay" width="300" height="400" loading="lazy" decoding="async" />` : ""}
          </div>
          <div class="card-qa">
            <span class="qa-label mono">QUICK ADD SIZE</span>
            <div class="qa-pills">
              ${p.sizes
                .map(
                  (sz) =>
                    `<button type="button" class="size-pill" data-qa-id="${esc(p.id)}" data-qa-size="${esc(sz)}">${esc(sz)}</button>`
                )
                .join("")}
            </div>
          </div>
        </div>
        <div class="card-meta" data-open-id="${esc(p.id)}">
          <div style="min-width:0;">
            <div class="card-title">${esc(p.name)}</div>
            <div class="card-color">${esc(p.color)}</div>
          </div>
          <div class="card-price">${formatMoney(p.priceUsd)}</div>
        </div>
      </article>`
      )
      .join("");
  }

  function setGridFilter(filter) {
    currentFilter = filter;
    document.querySelectorAll("#gFilter .filter-chip").forEach((c) => {
      const isAct = c.dataset.filter === filter;
      c.classList.toggle("active", isAct);
      c.setAttribute("aria-selected", isAct ? "true" : "false");
    });
    renderGrid();
  }

  function initGrid() {
    byId("gFilter").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      setGridFilter(btn.dataset.filter);
    });

    const searchEl = byId("gridSearch");
    const clearSearchEl = byId("gridSearchClear");
    searchEl.addEventListener("input", (e) => {
      currentQuery = e.target.value || "";
      if (clearSearchEl) clearSearchEl.hidden = !currentQuery.length;
      renderGrid();
    });
    if (clearSearchEl) {
      clearSearchEl.onclick = () => {
        currentQuery = "";
        searchEl.value = "";
        clearSearchEl.hidden = true;
        searchEl.focus();
        renderGrid();
      };
    }
    const sortEl = byId("gridSort");
    if (sortEl) {
      sortEl.addEventListener("change", (e) => {
        currentSort = e.target.value || "featured";
        renderGrid();
      });
    }
    const recentRow = byId("recentRow");
    if (recentRow) {
      recentRow.addEventListener("click", (e) => {
        const b = e.target.closest("[data-recent-id]");
        if (!b) return;
        const prod = DATA.SHOP_ALL.find((x) => x.id === b.dataset.recentId) || DATA.TEES.find((x) => x.id === b.dataset.recentId) || DATA.ORBIT.find((x) => x.id === b.dataset.recentId);
        if (prod) openFocusModal(prod);
      });
    }
    const recentClear = byId("recentClearBtn");
    if (recentClear) {
      recentClear.onclick = () => {
        recentItems = [];
        writeList(RECENT_KEY, []);
        renderRecent();
        showToast("Đã xóa lịch sử xem gần đây");
      };
    }
    syncSavedChip();
    renderRecent();

    const grid = byId("productGrid");
    grid.addEventListener("click", (e) => {
      const qaBtn = e.target.closest("[data-qa-id]");
      if (qaBtn) {
        e.stopPropagation();
        const prod = DATA.SHOP_ALL.find((x) => x.id === qaBtn.dataset.qaId);
        if (prod) addItemToCart(prod, qaBtn.dataset.qaSize);
        return;
      }
      const openEl = e.target.closest("[data-open-id]");
      if (openEl) {
        const prod = DATA.SHOP_ALL.find((x) => x.id === openEl.dataset.openId);
        if (prod) openFocusModal(prod);
      }
    });

    // Radial flatlay cursor reveal on hover-capable desktops
    if (window.matchMedia && window.matchMedia("(hover: hover)").matches) {
      grid.addEventListener(
        "pointermove",
        (e) => {
          const media = e.target.closest && e.target.closest(".card-media");
          if (!media) return;
          const r = media.getBoundingClientRect();
          media.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
          media.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
        },
        { passive: true }
      );
    }

    renderGrid();
  }

  /* ==================== 7. PRODUCT FOCUS MODAL (#focus) ==================== */
  let focusProd = null;
  let focusSize = "";

  function openFocusModal(prod) {
    if (!prod) return;
    lastTriggerEl = document.activeElement;
    focusProd = prod;
    focusSize = prod.sizes[Math.min(1, prod.sizes.length - 1)] || prod.sizes[0] || "M";
    trackRecent(prod);

    byId("focusMetaTag").textContent = `${prod.tag || prod.category} · ${prod.subcat || "DROP"}`;
    byId("focusTitle").textContent = prod.name;
    byId("focusColor").textContent = prod.color || "Authentic USA";
    byId("focusPrice").textContent = formatMoney(prod.priceUsd);
    byId("focusImg").src = prod.img;
    const favBtn = byId("focusFavBtn");
    if (favBtn) favBtn.setAttribute("aria-pressed", favIds.includes(prod.id) ? "true" : "false");

    const tabsWrap = byId("focusViewTabs");
    const rwInfo = (DATA.RUNWAY_BY_PRODUCT || {})[prod.id] || null;
    const focusVid = byId("focusVideo");
    const focusImg = byId("focusImg");
    const hasAlt = Boolean(prod.imgAlt && prod.imgAlt !== prod.img);
    const tabBtns = [];
    if (rwInfo) tabBtns.push(`<button type="button" class="focus-view-btn active" data-view="runway">▶ VIDEO RUNWAY</button>`);
    if (hasAlt || rwInfo) tabBtns.push(`<button type="button" class="focus-view-btn ${!rwInfo ? "active" : ""}" data-view="model">ẢNH MẪU</button>`);
    if (hasAlt) tabBtns.push(`<button type="button" class="focus-view-btn" data-view="flat">FLATLAY</button>`);
    tabsWrap.innerHTML = tabBtns.join("");

    if (focusVid && rwInfo) {
      focusVid.hidden = false;
      focusVid.poster = rwInfo.posterUrl;
      if (focusVid.getAttribute("src") !== rwInfo.videoUrl) {
        focusVid.src = rwInfo.videoUrl;
        focusVid.load();
      }
      const p = focusVid.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
      if (focusImg) focusImg.hidden = true;
    } else {
      if (focusVid) { focusVid.pause(); focusVid.hidden = true; }
      if (focusImg) focusImg.hidden = false;
    }

    renderFocusSizes();
    const addBtn = byId("focusAddBtn");
    addBtn.classList.remove("done");
    addBtn.textContent = `Add to bag · ${formatMoney(prod.priceUsd)}`;

    byId("focusModal").classList.add("open");
    document.body.classList.add("modal-open");
  }

  function renderFocusSizes() {
    if (!focusProd) return;
    byId("focusSizes").innerHTML = focusProd.sizes
      .map(
        (sz) =>
          `<button type="button" class="focus-size-btn ${sz === focusSize ? "active" : ""}" data-fsize="${esc(sz)}">${esc(sz)}</button>`
      )
      .join("");
  }

  function closeFocusModal() {
    const m = byId("focusModal");
    if (!m.classList.contains("open")) return;
    const focusVid = byId("focusVideo");
    if (focusVid) focusVid.pause();
    m.classList.remove("open");
    document.body.classList.remove("modal-open");
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") lastTriggerEl.focus();
  }

  function initFocusModal() {
    byId("focusCloseBtn").onclick = closeFocusModal;
    const favBtn = byId("focusFavBtn");
    if (favBtn) favBtn.onclick = () => focusProd && toggleFav(focusProd.id);
    const askAiBtn = byId("focusAskAiBtn");
    if (askAiBtn) {
      askAiBtn.onclick = () => {
        const name = focusProd ? focusProd.name : "mẫu DarcSport này";
        closeFocusModal();
        if (window.DarcSportAI && typeof window.DarcSportAI.openWithQuery === "function") {
          window.DarcSportAI.openWithQuery(`Tư vấn size cho ${name}: 1m72 68kg`);
        }
      };
    }
    const runwayBtn = byId("focusRunwayBtn");
    if (runwayBtn) {
      runwayBtn.onclick = () => {
        const p = focusProd;
        closeFocusModal();
        if (p && window.DarcSportRunway && typeof window.DarcSportRunway.openForProduct === "function") {
          window.DarcSportRunway.openForProduct(p);
        }
      };
    }
    byId("focusModal").addEventListener("click", (e) => {
      if (e.target === byId("focusModal")) closeFocusModal();
    });

    byId("focusViewTabs").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-view]");
      if (!btn || !focusProd) return;
      const view = btn.dataset.view;
      const focusVid = byId("focusVideo");
      const focusImg = byId("focusImg");
      const rwInfo = (DATA.RUNWAY_BY_PRODUCT || {})[focusProd.id] || null;
      if (view === "runway" && rwInfo && focusVid) {
        focusVid.hidden = false;
        focusVid.poster = rwInfo.posterUrl;
        if (focusVid.getAttribute("src") !== rwInfo.videoUrl) {
          focusVid.src = rwInfo.videoUrl;
          focusVid.load();
        }
        const p = focusVid.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
        if (focusImg) focusImg.hidden = true;
      } else {
        if (focusVid) { focusVid.pause(); focusVid.hidden = true; }
        if (focusImg) {
          focusImg.hidden = false;
          focusImg.src = view === "flat" ? focusProd.imgAlt : focusProd.img;
        }
      }
      byId("focusViewTabs").querySelectorAll(".focus-view-btn").forEach((b) => b.classList.toggle("active", b === btn));
    });

    byId("focusSizes").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-fsize]");
      if (!btn) return;
      focusSize = btn.dataset.fsize;
      renderFocusSizes();
    });

    byId("focusAddBtn").onclick = () => {
      if (!focusProd) return;
      addItemToCart(focusProd, focusSize);
      const btn = byId("focusAddBtn");
      btn.classList.add("done");
      btn.textContent = `Đã thêm Size ${focusSize} vào giỏ`;
      setTimeout(() => {
        closeFocusModal();
        openCart();
      }, 420);
    };
  }

  /* ==================== 8. FULL CRUD CART DRAWER (#cart) ==================== */
  let cart = [];

  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      if (raw) cart = JSON.parse(raw);
    } catch {}
    if (!Array.isArray(cart)) cart = [];
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {}
  }

  function addItemToCart(prod, size, silent = false) {
    const existing = cart.find((c) => c.id === prod.id && c.size === size);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        key: prod.id + "__" + size + "__" + Date.now(),
        id: prod.id,
        name: prod.name,
        color: prod.color || "",
        priceUsd: prod.priceUsd,
        size: size,
        sizes: prod.sizes || ["S", "M", "L", "XL"],
        img: prod.img,
        qty: 1
      });
    }
    saveCart();
    renderCart();
    const badge = byId("bagN");
    if (badge) { badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump"); }
    if (!silent) showToast(`Đã thêm "${prod.name}" (Size ${size}) vào giỏ.`);
  }

  function renderCart() {
    const totalCount = cart.reduce((s, c) => s + c.qty, 0);
    byId("bagN").textContent = totalCount;
    byId("cartHeadCount").textContent = totalCount;

    const list = byId("cartList");
    if (!cart.length) {
      list.innerHTML = `<div style="text-align:center;padding:56px 16px;color:var(--mute-dark);">
        <div style="display:flex;justify-content:center;margin-bottom:12px;"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg></div>
        <div style="font-weight:600;margin-bottom:4px;">Giỏ hàng của bạn đang trống</div>
        <div style="font-size:13px;">Chọn sản phẩm ở The Rail, She Looks hoặc Shop the Pack.</div>
      </div>`;
      byId("cartSubtotal").textContent = "0₫";
      return;
    }

    list.innerHTML = cart
      .map(
        (c, idx) => `
      <div class="cart-row" data-cart-idx="${idx}">
        <img src="${esc(c.img)}" alt="${esc(c.name)}" width="72" height="92" decoding="async" />
        <div style="min-width:0;">
          <div style="font-weight:600;font-size:14px;line-height:1.25;">${esc(c.name)}</div>
          <div style="font-size:12px;color:var(--mute-dark);margin-top:2px;">${esc(c.color)} · <strong>${formatMoney(c.priceUsd)}</strong></div>
          <div class="cart-controls">
            <select class="cart-size-select" data-cart-size="${idx}" aria-label="Đổi size">
              ${(c.sizes || [c.size]).map((sz) => `<option value="${esc(sz)}" ${sz === c.size ? "selected" : ""}>Size ${esc(sz)}</option>`).join("")}
            </select>
            <div class="qty-box">
              <button type="button" class="qty-btn" data-qty-dec="${idx}" aria-label="Giảm số lượng">−</button>
              <span class="qty-val">${c.qty}</span>
              <button type="button" class="qty-btn" data-qty-inc="${idx}" aria-label="Tăng số lượng">+</button>
            </div>
            <button type="button" class="cart-remove-btn" data-cart-del="${idx}" aria-label="Xóa sản phẩm">Xóa</button>
          </div>
        </div>
      </div>`
      )
      .join("");

    let sumUsd = 0;
    let hasDm = false;
    cart.forEach((c) => {
      if (c.priceUsd == null) hasDm = true;
      else sumUsd += c.priceUsd * c.qty;
    });
    const sumStr = sumUsd > 0 ? formatMoney(sumUsd) + (hasDm ? " + DM" : "") : "DM for price";
    byId("cartSubtotal").textContent = sumStr;
  }

  function buildOrderText() {
    const lines = ["ĐƠN ĐẶT HÀNG DARCSPORT IN VIETNAM:"];
    cart.forEach((c, i) => {
      lines.push(`${i + 1}. ${c.name} (${c.color}) — Size ${c.size} × ${c.qty} — ${formatMoney(c.priceUsd)}`);
    });
    lines.push(`Tạm tính: ${byId("cartSubtotal").textContent} (Freeship toàn quốc)`);
    return lines.join("\n");
  }

  function openCart() {
    lastTriggerEl = document.activeElement;
    byId("cartBg").classList.add("open");
    byId("cartDrawer").classList.add("open");
    document.body.classList.add("modal-open");
  }

  function closeCart() {
    const d = byId("cartDrawer");
    if (!d.classList.contains("open")) return;
    byId("cartBg").classList.remove("open");
    d.classList.remove("open");
    document.body.classList.remove("modal-open");
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") lastTriggerEl.focus();
  }

  function initCart() {
    loadCart();
    renderCart();

    byId("bagBtn").onclick = openCart;
    byId("cartBg").onclick = closeCart;
    byId("cartCloseBtn").onclick = closeCart;

    byId("cartList").addEventListener("click", (e) => {
      const dec = e.target.closest("[data-qty-dec]");
      if (dec) {
        const i = Number(dec.dataset.qtyDec);
        if (cart[i]) {
          cart[i].qty -= 1;
          if (cart[i].qty <= 0) cart.splice(i, 1);
          saveCart();
          renderCart();
        }
        return;
      }
      const inc = e.target.closest("[data-qty-inc]");
      if (inc) {
        const i = Number(inc.dataset.qtyInc);
        if (cart[i]) {
          cart[i].qty += 1;
          saveCart();
          renderCart();
        }
        return;
      }
      const del = e.target.closest("[data-cart-del]");
      if (del) {
        const i = Number(del.dataset.cartDel);
        cart.splice(i, 1);
        saveCart();
        renderCart();
        showToast("Đã xóa sản phẩm khỏi giỏ hàng");
      }
    });

    byId("cartList").addEventListener("change", (e) => {
      const sel = e.target.closest("[data-cart-size]");
      if (!sel) return;
      const i = Number(sel.dataset.cartSize);
      if (cart[i]) {
        cart[i].size = sel.value;
        saveCart();
        showToast(`Đã đổi sang Size ${sel.value}`);
      }
    });

    byId("copyOrderBtn").onclick = () => {
      if (!cart.length) {
        showToast("Giỏ hàng đang trống.");
        return;
      }
      const txt = buildOrderText();
      if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(() => {});
      showToast("Đã copy chi tiết đơn hàng — dán gửi Zalo / Instagram.");
    };

    byId("orderIgBtn").onclick = () => {
      if (!cart.length) {
        showToast("Giỏ hàng đang trống.");
        return;
      }
      const txt = buildOrderText();
      if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(() => {});
      showToast("Đã copy đơn. Đang mở Instagram @your.darcsport...");
      window.open("https://instagram.com/your.darcsport", "_blank", "noopener,noreferrer");
    };

    let clearArmed = false;
    let clearTimer = null;
    const clearBtn = byId("cartClearBtn");
    if (clearBtn) {
      clearBtn.onclick = () => {
        if (!cart.length) { showToast("Giỏ hàng đang trống."); return; }
        if (!clearArmed) {
          clearArmed = true;
          clearBtn.textContent = "Bấm lần nữa để xác nhận xóa";
          clearTimer = setTimeout(() => { clearArmed = false; clearBtn.textContent = "Xóa toàn bộ giỏ hàng"; }, 3000);
          return;
        }
        clearTimeout(clearTimer);
        clearArmed = false;
        clearBtn.textContent = "Xóa toàn bộ giỏ hàng";
        cart = [];
        saveCart();
        renderCart();
        showToast("Đã xóa toàn bộ giỏ hàng");
      };
    }
  }

  /* ==================== 9. MOBILE NAV DRAWER ==================== */
  function initMobileNav() {
    const bg = byId("mobileNavBg");
    const drawer = byId("mobileNavDrawer");
    const open = () => {
      bg.classList.add("open");
      drawer.classList.add("open");
      document.body.classList.add("modal-open");
    };
    const close = () => {
      bg.classList.remove("open");
      drawer.classList.remove("open");
      document.body.classList.remove("modal-open");
    };
    byId("mobileMenuBtn").onclick = open;
    byId("mobileNavClose").onclick = close;
    bg.onclick = close;
    drawer.querySelectorAll(".m-nav-link").forEach((a) => a.addEventListener("click", close));

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        close();
        closeCart();
        closeFocusModal();
      }
    });
  }

  /* ==================== 10. STUDIO / DARK DROP THEME TOGGLE ==================== */
  function initThemeToggle() {
    const btn = byId("themeToggleBtn");
    const sunSvg = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`;
    const moonSvg = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3v18"/><path d="m12 3 4.5 9-4.5 9"/></svg>`;
    const apply = (mode) => {
      const m = mode === "studio" ? "studio" : "dark";
      document.documentElement.setAttribute("data-fashion-theme", m);
      try { localStorage.setItem("darcsport_theme", m); } catch {}
      if (btn) btn.innerHTML = m === "studio" ? sunSvg : moonSvg;
    };
    let saved = "dark";
    try { saved = localStorage.getItem("darcsport_theme") || "dark"; } catch {}
    apply(saved);
    if (btn) {
      btn.onclick = () => {
        const cur = document.documentElement.getAttribute("data-fashion-theme");
        const next = cur === "studio" ? "dark" : "studio";
        apply(next);
        showToast(next === "studio" ? "Đã chuyển sang chế độ Studio Sáng" : "Đã chuyển sang chế độ Dark Drop");
      };
    }
  }

  /* ==================== PUBLIC BRIDGE ==================== */
  window.DarcSportShop = {
    addItemToCart,
    openCart,
    openFocusModal,
    closeFocusModal,
    setGridFilter,
    formatMoney,
    showToast
  };

  /* ==================== BOOT ==================== */
  initHero();
  initStories();
  initRail();
  initLooks();
  initOrbit();
  initGrid();
  initFocusModal();
  initCart();
  initMobileNav();
  initThemeToggle();
})();
