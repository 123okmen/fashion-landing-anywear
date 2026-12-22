/* =====================================================================
   DARCSPORT VN — WOLVES LIVE RUNWAY V2 (16 VERIFIED REAL-MODEL SHOWS)
   Category Chips + Thumbnail Reel + Instant 0ms Veo 3.1 + Live AI Fit
   ===================================================================== */
(() => {
  "use strict";

  const DATA = window.DARCSPORT_DATA;
  const SHOWS = (DATA && Array.isArray(DATA.RUNWAY_SHOWCASE)) ? DATA.RUNWAY_SHOWCASE : [];
  if (!SHOWS.length) return;

  const RUNWAY_API_BASE = "https://atelier-cad-ai.pages.dev";
  const byId = (id) => document.getElementById(id);

  const esc = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const shop = () => window.DarcSportShop || {};
  const money = (usd) => {
    if (typeof shop().formatMoney === "function") return shop().formatMoney(usd);
    if (usd == null) return "DM for price";
    return (Math.round((usd * (DATA.RATE || 26300)) / 1000) * 1000).toLocaleString("vi-VN") + "₫";
  };
  const toast = (msg) => {
    if (typeof shop().showToast === "function") shop().showToast(msg);
  };

  let curIdx = 0;
  let activeCatFilter = "All";
  let selectedSize = "";
  let showPip = true;
  let isCustomMode = false;
  let customProduct = null;
  let customFittedDataUrl = "";
  let customDna = null;
  let customVideoUrl = "";
  let pollTimer = null;
  let sectionVisible = true;

  const videoEl = byId("rwVideo");
  const posterOverlay = byId("rwCustomImg");
  const playBtn = byId("rwPlayBtn");
  const muteBtn = byId("rwMuteBtn");
  const pipBtn = byId("rwPipBtn");
  const pipCard = byId("rwPipCard");
  const pipImg = byId("rwPipImg");
  const pipLabel = byId("rwPipLabel");

  function setStatusText(msg, tone) {
    const el = byId("rwAiStatus");
    if (!el) return;
    el.textContent = msg || "";
    el.dataset.tone = tone || "info";
  }

  function updatePlayIcon() {
    if (!playBtn || !videoEl) return;
    const paused = videoEl.paused;
    playBtn.setAttribute("aria-label", paused ? "Phát video" : "Tạm dừng video");
    playBtn.innerHTML = paused
      ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>`
      : `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>`;
  }

  function updateMuteIcon() {
    if (!muteBtn || !videoEl) return;
    const muted = videoEl.muted;
    muteBtn.setAttribute("aria-label", muted ? "Bật âm thanh sàn diễn" : "Tắt âm thanh");
    muteBtn.innerHTML = muted
      ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`
      : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
  }

  function catCounts() {
    const c = { All: SHOWS.length, Men: 0, She: 0, Looks: 0, Footwear: 0, Headwear: 0 };
    SHOWS.forEach((s) => { if (c[s.catKey] != null) c[s.catKey] += 1; });
    return c;
  }

  function renderTabs() {
    const wrap = byId("rwTabs");
    if (!wrap) return;
    const counts = catCounts();
    const cats = [
      ["All", `Tất cả (${counts.All})`],
      ["Men", `Men (${counts.Men})`],
      ["She", `She (${counts.She})`],
      ["Looks", `She Looks (${counts.Looks})`],
      ["Footwear", `Footwear (${counts.Footwear})`],
      ["Headwear", `Headwear (${counts.Headwear})`]
    ];
    wrap.innerHTML = cats
      .map(
        ([k, lbl]) =>
          `<button type="button" role="tab" aria-selected="${activeCatFilter === k ? "true" : "false"}" class="rw-tab ${activeCatFilter === k ? "active" : ""}" data-rw-cat="${esc(k)}">${esc(lbl)}</button>`
      )
      .join("");
  }

  function renderReel() {
    const reel = byId("rwReel");
    if (!reel) return;
    const list = SHOWS.map((s, i) => ({ s, i })).filter(({ s }) => activeCatFilter === "All" || s.catKey === activeCatFilter);
    reel.innerHTML = list
      .map(
        ({ s, i }) => `
      <button type="button" class="rw-reel-card ${i === curIdx && !isCustomMode ? "active" : ""}" data-rw-idx="${i}" title="${esc(s.title)}">
        <div class="rw-reel-thumb">
          <img src="${esc(s.posterUrl)}" alt="${esc(s.title)}" width="84" height="149" loading="lazy" decoding="async" />
          <span class="rw-reel-code mono">${esc(s.code)}</span>
        </div>
        <span class="rw-reel-name">${esc(s.catLabel)}</span>
      </button>`
      )
      .join("");
    const act = reel.querySelector(".rw-reel-card.active");
    if (act && typeof act.scrollIntoView === "function") {
      act.scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" });
    }
  }

  function renderSizePicker(items) {
    const wrap = byId("rwSizes");
    const sizeLabel = byId("rwSizeLabel");
    if (!wrap) return;
    const isBundle = items.length > 1;
    const primary = items[0];
    const sizes = (primary && Array.isArray(primary.sizes) && primary.sizes.length) ? primary.sizes : ["S", "M", "L", "XL"];
    if (!sizes.includes(selectedSize)) {
      selectedSize = sizes[Math.min(1, sizes.length - 1)] || sizes[0];
    }
    if (sizeLabel) {
      sizeLabel.textContent = isBundle ? "SIZE MẶC ĐỊNH TRỌN BỘ:" : "CHỌN SIZE:";
    }
    wrap.innerHTML = sizes
      .map(
        (sz) =>
          `<button type="button" class="rw-size-btn ${sz === selectedSize ? "active" : ""}" data-rw-size="${esc(sz)}">${esc(sz)}</button>`
      )
      .join("");
  }

  function renderInfoPanel(show) {
    const items = show.items || [];
    const totalUsd = items.reduce((sum, it) => sum + (it.priceUsd || 0), 0);
    const hasPrice = items.some((it) => it.priceUsd != null);
    const isBundle = items.length > 1;
    const totalCountStr = String(SHOWS.length).padStart(2, "0");

    byId("rwBadge").textContent = show.badge;
    byId("rwCounter").textContent = isCustomMode ? "AI LIVE" : `${show.code} / ${totalCountStr}`;
    byId("rwTitle").textContent = show.title;
    byId("rwSubtitle").textContent = show.subtitle;
    byId("rwPrice").textContent = hasPrice ? money(totalUsd) : "DM for price";
    byId("rwFabric").textContent = show.fabricNote;
    byId("rwFit").textContent = show.fitNote;
    byId("rwModelSpec").textContent = show.modelSpec;
    byId("rwHudCat").textContent = isCustomMode ? "AI RUNWAY FIT · CUSTOM" : `${show.code} · ${show.catLabel.toUpperCase()}`;

    const bundleList = byId("rwBundleItems");
    if (bundleList) {
      if (isBundle) {
        bundleList.hidden = false;
        bundleList.innerHTML = items
          .map(
            (it) => `
          <div class="rw-bundle-row">
            <img src="${esc(it.img)}" alt="${esc(it.name)}" width="44" height="54" loading="lazy" />
            <div style="min-width:0;">
              <div class="rw-bundle-name">${esc(it.name)}</div>
              <div class="mono" style="color:var(--mute);font-size:10px;">${esc(it.color || "")} · ${esc(money(it.priceUsd))}</div>
            </div>
          </div>`
          )
          .join("");
      } else {
        bundleList.hidden = true;
        bundleList.innerHTML = "";
      }
    }

    renderSizePicker(items);

    const addBtn = byId("rwAddBtn");
    if (addBtn) {
      addBtn.textContent = isBundle
        ? `Thêm trọn bộ (${items.length} món) · ${money(totalUsd)}`
        : hasPrice
          ? `Thêm vào giỏ · ${money(totalUsd)}`
          : "Thêm vào giỏ (DM báo giá)";
    }

    const filterBtn = byId("rwFilterCatBtn");
    if (filterBtn) {
      const cat = show.catKey === "Looks" ? "She" : (show.catKey || "All");
      filterBtn.dataset.rwFilter = cat;
      filterBtn.textContent = `Xem tất cả ${cat === "Men" ? "Men Tees" : cat} ↓`;
    }

    const backCatBtn = byId("rwExitCustomBtn");
    if (backCatBtn) backCatBtn.hidden = !isCustomMode;

    if (pipImg) pipImg.src = show.refImg || (items[0] ? items[0].img : "");
    if (pipLabel) pipLabel.textContent = isCustomMode ? "ẢNH SẢN PHẨM" : "ẢNH GỐC SHOP";
    if (pipCard) pipCard.classList.toggle("hidden", !showPip);
    if (pipBtn) pipBtn.classList.toggle("active", showPip);
  }

  function showShow(idx, autoScrollToVideo = false) {
    isCustomMode = false;
    curIdx = (idx + SHOWS.length) % SHOWS.length;
    const s = SHOWS[curIdx];
    selectedSize = "";

    renderTabs();
    renderReel();
    renderInfoPanel(s);

    if (posterOverlay) {
      posterOverlay.hidden = true;
      posterOverlay.src = "";
    }
    if (videoEl) {
      videoEl.hidden = false;
      videoEl.poster = s.posterUrl;
      if (videoEl.getAttribute("src") !== s.videoUrl) {
        videoEl.src = s.videoUrl;
        videoEl.load();
      }
      if (sectionVisible) {
        const p = videoEl.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
      }
      updatePlayIcon();
      updateMuteIcon();
    }

    if (autoScrollToVideo) {
      const sec = byId("live-runway");
      if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  /* ==================== ON-DEMAND AI RUNWAY TRY-ON ==================== */
  function allCatalogProducts() {
    const out = [];
    const seen = new Set();
    const push = (p) => {
      if (!p || !p.id || seen.has(p.id) || !p.img) return;
      seen.add(p.id);
      out.push(p);
    };
    (DATA.SHE || []).forEach(push);
    (DATA.TEES || []).slice(0, 12).forEach(push);
    (DATA.ORBIT || []).forEach(push);
    return out;
  }

  function populateAiSelect() {
    const sel = byId("rwAiProduct");
    if (!sel) return;
    const groups = { She: [], Men: [], Footwear: [], Headwear: [] };
    allCatalogProducts().forEach((p) => {
      const k = groups[p.category] ? p.category : "She";
      groups[k].push(p);
    });
    const labels = {
      She: "SHE — Activewear & Streetwear",
      Men: "MEN — Heavyweight Graphic Tees",
      Footwear: "FOOTWEAR — Sneakers & Boots",
      Headwear: "HEADWEAR — Caps & Hats"
    };
    sel.innerHTML = Object.keys(groups)
      .filter((k) => groups[k].length)
      .map(
        (k) =>
          `<optgroup label="${esc(labels[k])}">` +
          groups[k]
            .map((p) => `<option value="${esc(p.id)}">${esc(p.name)} (${esc(p.color || p.category)})</option>`)
            .join("") +
          `</optgroup>`
      )
      .join("");
  }

  function findProductById(id) {
    if (!id) return null;
    return allCatalogProducts().find((p) => p.id === id) ||
      (DATA.TEES || []).find((p) => p.id === id) ||
      null;
  }

  function guessCastingForProduct(prod) {
    if (!prod) return "asian_female";
    if (prod.category === "Men" || prod.category === "Footwear" || prod.category === "Headwear") return "male_editorial";
    return "asian_female";
  }

  async function fetchImageAsJpegBase64(url) {
    const resp = await fetch(url, { mode: "cors" });
    if (!resp.ok) throw new Error(`Không tải được ảnh sản phẩm (HTTP ${resp.status})`);
    const blob = await resp.blob();
    const imgUrl = URL.createObjectURL(blob);
    try {
      const img = await new Promise((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error("Không đọc được định dạng ảnh"));
        el.src = imgUrl;
      });
      const maxDim = 1024;
      const scale = Math.min(1, maxDim / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
      const w = Math.max(64, Math.round((img.naturalWidth || 512) * scale));
      const h = Math.max(64, Math.round((img.naturalHeight || 512) * scale));
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#16161b";
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);
      return canvas.toDataURL("image/jpeg", 0.88);
    } finally {
      URL.revokeObjectURL(imgUrl);
    }
  }

  async function runAiFit() {
    const sel = byId("rwAiProduct");
    const castSel = byId("rwAiCasting");
    const venueSel = byId("rwAiVenue");
    const fitBtn = byId("rwAiFitBtn");
    const filmBtn = byId("rwAiFilmBtn");
    const prod = findProductById(sel ? sel.value : "") || customProduct;
    if (!prod) {
      setStatusText("Vui lòng chọn 1 sản phẩm để thử lên người mẫu.", "err");
      return;
    }

    customProduct = prod;
    customFittedDataUrl = "";
    customDna = null;
    customVideoUrl = "";
    if (filmBtn) filmBtn.disabled = true;
    if (fitBtn) fitBtn.disabled = true;

    try {
      setStatusText("Bước 1/2: Đang tải ảnh sản phẩm & nhận diện chất liệu / form dáng (AI DNA)...", "info");
      const imgDataUrl = await fetchImageAsJpegBase64(prod.img);
      const rawB64 = imgDataUrl.replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/, "");

      let dna = null;
      try {
        const ir = await fetch(`${RUNWAY_API_BASE}/api/runway-inspect`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            imageBase64: rawB64,
            mimeType: "image/jpeg",
            designMeta: { designName: prod.fullName || prod.name }
          })
        });
        const idata = await ir.json();
        if (idata && idata.ok && idata.dna) dna = idata.dna;
      } catch {}
      customDna = dna;

      const dnaHint = dna && dna.garmentLabelVi ? ` (${dna.garmentLabelVi})` : "";
      setStatusText(`Bước 2/2: Đang áp đồ thật lên người mẫu sàn diễn${dnaHint}... (~10–18 giây)`, "info");

      const modelCasting = (castSel && castSel.value) || guessCastingForProduct(prod);
      const venue = (venueSel && venueSel.value) || "tokyo";
      const fr = await fetch(`${RUNWAY_API_BASE}/api/runway-fit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: rawB64,
          fitMode: "couture",
          modelCasting,
          venue,
          aspectRatio: "9:16",
          angle: "runway",
          designMeta: { designName: prod.fullName || prod.name },
          dna
        })
      });
      const fdata = await fr.json();
      if (!fdata || !fdata.ok || !fdata.dataUrl) {
        throw new Error((fdata && fdata.error) || "Không thể tạo khung hình người mẫu thật lúc này.");
      }

      customFittedDataUrl = fdata.dataUrl;
      isCustomMode = true;
      renderTabs();
      renderReel();
      renderInfoPanel({
        code: "AI",
        catKey: prod.category,
        catLabel: "AI Live Fit",
        badge: `AI RUNWAY · ${(prod.tag || prod.category || "CUSTOM").toUpperCase()}`,
        title: prod.name,
        subtitle: dna && dna.garmentLabelVi ? `AI DNA: ${dna.garmentLabelVi}` : (prod.color || "Authentic DarcSport"),
        fabricNote: dna?.fabric?.topFabricEn || "True-to-Form AI Textile Lock",
        fitNote: "Khớp ảnh gốc shop bằng Multi-Image AI Lock",
        modelSpec: `Venue: ${venue.toUpperCase()} · Casting: ${modelCasting === "male_editorial" ? "Nam Editorial" : "Nữ Editorial"}`,
        refImg: prod.img,
        items: [prod]
      });

      if (videoEl) {
        videoEl.pause();
        videoEl.hidden = true;
      }
      if (posterOverlay) {
        posterOverlay.src = customFittedDataUrl;
        posterOverlay.hidden = false;
      }
      if (filmBtn) filmBtn.disabled = false;
      setStatusText("Đã áp đồ lên người mẫu thật! Bấm '2. Quay Video Show Veo 3.1' để dựng catwalk chuyển động.", "ok");
      toast("Đã tạo khung hình sàn diễn AI thành công!");
    } catch (err) {
      setStatusText(String(err?.message || err || "Lỗi kết nối AI Runway."), "err");
      toast("Không thể áp đồ AI lúc này, thử lại sau.");
    } finally {
      if (fitBtn) fitBtn.disabled = false;
    }
  }

  async function runAiFilm() {
    if (!customFittedDataUrl) {
      setStatusText("Hãy bấm bước 1 để tạo ảnh người mẫu mặc đồ trước khi quay video.", "err");
      return;
    }
    const filmBtn = byId("rwAiFilmBtn");
    const venueSel = byId("rwAiVenue");
    if (filmBtn) filmBtn.disabled = true;
    clearTimeout(pollTimer);

    try {
      setStatusText("Đang gửi lệnh quay show Veo 3.1 (6s HD 9:16)...", "info");
      const rawB64 = customFittedDataUrl.replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/, "");
      const sr = await fetch(`${RUNWAY_API_BASE}/api/runway-video-start`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: rawB64,
          motionStyle: "catwalk_walk",
          venue: (venueSel && venueSel.value) || "tokyo",
          aspectRatio: "9:16",
          durationSeconds: 6,
          generateAudio: true,
          dna: customDna
        })
      });
      const sdata = await sr.json();
      if (!sdata || !sdata.ok || !(sdata.jobId || sdata.videoId)) {
        throw new Error((sdata && sdata.error) || "Không khởi động được quay video Veo 3.1.");
      }

      const jobId = sdata.videoId || sdata.jobId;
      const resolveUrl = (u) => (u && u.startsWith("/") ? RUNWAY_API_BASE + u : u);

      const pollOnce = async () => {
        const pr = await fetch(`${RUNWAY_API_BASE}/api/runway-video-status?id=${encodeURIComponent(jobId)}`);
        const pdata = await pr.json();
        if (pdata.status === "done" && pdata.videoUrl) {
          customVideoUrl = resolveUrl(pdata.videoUrl);
          if (posterOverlay) posterOverlay.hidden = true;
          if (videoEl) {
            videoEl.hidden = false;
            videoEl.poster = customFittedDataUrl;
            videoEl.src = customVideoUrl;
            videoEl.load();
            const p = videoEl.play();
            if (p && typeof p.catch === "function") p.catch(() => {});
          }
          updatePlayIcon();
          setStatusText("Video show Veo 3.1 đã sẵn sàng phát trực tiếp!", "ok");
          toast("Video sàn diễn AI đã hoàn tất!");
          if (filmBtn) filmBtn.disabled = false;
          return;
        }
        if (pdata.status === "failed" || pdata.status === "filtered" || pdata.status === "bad_id" || pdata.status === "not_found") {
          throw new Error(pdata.error || "Quay video thất bại.");
        }
        setStatusText(`Đang quay sàn diễn Veo 3.1... (${pdata.elapsedSec || "…"}s) — Vui lòng chờ ~40–90 giây`, "info");
        pollTimer = setTimeout(() => {
          pollOnce().catch((e) => {
            setStatusText(String(e?.message || e), "err");
            if (filmBtn) filmBtn.disabled = false;
          });
        }, 5000);
      };

      await pollOnce();
    } catch (err) {
      setStatusText(String(err?.message || err || "Lỗi quay video AI."), "err");
      if (filmBtn) filmBtn.disabled = false;
    }
  }

  function openForProduct(prod) {
    if (!prod) return;
    const matchIdx = SHOWS.findIndex(
      (s) => s.productId === prod.id || (Array.isArray(s.items) && s.items.some((it) => it.id === prod.id))
    );
    if (matchIdx >= 0) {
      activeCatFilter = "All";
      showShow(matchIdx, true);
      toast(`Đang chiếu show thật: ${SHOWS[matchIdx].title}`);
      return;
    }
    const aiPanel = byId("rwAiDetails");
    if (aiPanel) aiPanel.open = true;
    const sel = byId("rwAiProduct");
    const castSel = byId("rwAiCasting");
    if (sel) {
      if (![...sel.options].some((o) => o.value === prod.id)) {
        const opt = document.createElement("option");
        opt.value = prod.id;
        opt.textContent = `${prod.name} (${prod.color || prod.category || ""})`;
        sel.insertBefore(opt, sel.firstChild);
      }
      sel.value = prod.id;
    }
    if (castSel) castSel.value = guessCastingForProduct(prod);
    customProduct = prod;
    const sec = byId("live-runway");
    if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
    setStatusText(`Đã chọn "${prod.name}" — Đang tự động áp đồ lên người mẫu thật...`, "info");
    runAiFit();
  }

  function init() {
    if (!byId("live-runway")) return;
    renderTabs();
    renderReel();
    populateAiSelect();

    const tabs = byId("rwTabs");
    if (tabs) {
      tabs.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-rw-cat]");
        if (!btn) return;
        activeCatFilter = btn.dataset.rwCat || "All";
        const firstIdx = SHOWS.findIndex((s) => activeCatFilter === "All" || s.catKey === activeCatFilter);
        if (firstIdx >= 0) {
          showShow(firstIdx);
        } else {
          renderTabs();
          renderReel();
        }
      });
    }

    const reel = byId("rwReel");
    if (reel) {
      reel.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-rw-idx]");
        if (!btn) return;
        showShow(Number(btn.dataset.rwIdx));
      });
    }

    const prevBtn = byId("rwPrevBtn");
    const nextBtn = byId("rwNextBtn");
    if (prevBtn) prevBtn.onclick = () => showShow(curIdx - 1);
    if (nextBtn) nextBtn.onclick = () => showShow(curIdx + 1);

    if (playBtn && videoEl) {
      playBtn.onclick = () => {
        if (videoEl.paused) {
          const p = videoEl.play();
          if (p && typeof p.catch === "function") p.catch(() => {});
        } else {
          videoEl.pause();
        }
        updatePlayIcon();
      };
      videoEl.addEventListener("play", updatePlayIcon);
      videoEl.addEventListener("pause", updatePlayIcon);
    }

    if (muteBtn && videoEl) {
      muteBtn.onclick = () => {
        videoEl.muted = !videoEl.muted;
        updateMuteIcon();
        if (!videoEl.muted && videoEl.paused) {
          const p = videoEl.play();
          if (p && typeof p.catch === "function") p.catch(() => {});
        }
      };
    }

    const replayBtn = byId("rwReplayBtn");
    if (replayBtn && videoEl) {
      replayBtn.onclick = () => {
        videoEl.currentTime = 0;
        const p = videoEl.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
      };
    }

    const fsBtn = byId("rwFsBtn");
    const stageEl = byId("rwStage");
    if (fsBtn && stageEl) {
      fsBtn.onclick = () => {
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        } else if (stageEl.requestFullscreen) {
          stageEl.requestFullscreen().catch(() => {});
        } else if (videoEl && videoEl.webkitEnterFullscreen) {
          videoEl.webkitEnterFullscreen();
        }
      };
    }

    if (pipBtn) {
      pipBtn.onclick = () => {
        showPip = !showPip;
        if (pipCard) pipCard.classList.toggle("hidden", !showPip);
        pipBtn.classList.toggle("active", showPip);
      };
    }

    const sizesWrap = byId("rwSizes");
    if (sizesWrap) {
      sizesWrap.addEventListener("click", (e) => {
        const b = e.target.closest("[data-rw-size]");
        if (!b) return;
        selectedSize = b.dataset.rwSize;
        sizesWrap.querySelectorAll(".rw-size-btn").forEach((x) => x.classList.toggle("active", x === b));
      });
    }

    const addBtn = byId("rwAddBtn");
    if (addBtn) {
      addBtn.onclick = () => {
        const activeItems = isCustomMode && customProduct ? [customProduct] : (SHOWS[curIdx].items || []);
        if (!activeItems.length) return;
        const sz = selectedSize || activeItems[0].sizes?.[0] || "M";
        if (typeof shop().addItemToCart === "function") {
          activeItems.forEach((it) => {
            const safeSize = (it.sizes && it.sizes.includes(sz)) ? sz : (it.sizes?.[1] || it.sizes?.[0] || sz);
            shop().addItemToCart(it, safeSize, activeItems.length > 1);
          });
          if (activeItems.length > 1) {
            toast(`Đã thêm trọn bộ "${SHOWS[curIdx].title}" vào giỏ.`);
          }
          if (typeof shop().openCart === "function") shop().openCart();
        }
      };
    }

    const detailBtn = byId("rwDetailBtn");
    if (detailBtn) {
      detailBtn.onclick = () => {
        const activeItems = isCustomMode && customProduct ? [customProduct] : (SHOWS[curIdx].items || []);
        if (activeItems[0] && typeof shop().openFocusModal === "function") {
          shop().openFocusModal(activeItems[0]);
        }
      };
    }

    const filterBtn = byId("rwFilterCatBtn");
    if (filterBtn) {
      filterBtn.onclick = () => {
        const cat = filterBtn.dataset.rwFilter || "All";
        if (typeof shop().setGridFilter === "function") shop().setGridFilter(cat);
        const gridSec = byId("she");
        if (gridSec) gridSec.scrollIntoView({ behavior: "smooth" });
      };
    }

    const exitCustomBtn = byId("rwExitCustomBtn");
    if (exitCustomBtn) exitCustomBtn.onclick = () => showShow(curIdx);

    const fitBtn = byId("rwAiFitBtn");
    const filmBtn = byId("rwAiFilmBtn");
    if (fitBtn) fitBtn.onclick = runAiFit;
    if (filmBtn) filmBtn.onclick = runAiFilm;

    const sel = byId("rwAiProduct");
    const castSel = byId("rwAiCasting");
    if (sel && castSel) {
      sel.addEventListener("change", () => {
        const p = findProductById(sel.value);
        if (p) castSel.value = guessCastingForProduct(p);
      });
    }

    if ("IntersectionObserver" in window && videoEl) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            sectionVisible = en.isIntersecting;
            if (!videoEl.hidden) {
              if (en.isIntersecting) {
                const p = videoEl.play();
                if (p && typeof p.catch === "function") p.catch(() => {});
              } else {
                videoEl.pause();
              }
            }
          });
        },
        { threshold: 0.12 }
      );
      obs.observe(byId("live-runway"));
    }

    showShow(0);
  }

  window.DarcSportRunway = {
    showCategory: (idx) => showShow(idx, true),
    openForProduct
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
