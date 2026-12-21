/* DarcSport VN — Ultra-Low-Token Vertex AI Size & Outfit Stylist (Gemini 3 Flash + 30m Local/Edge Cache) */
(function () {
  if (document.getElementById("ds-ai-fab")) return;
  const API = "https://atelier-cad-ai.pages.dev/api/web-ai";
  const CACHE_KEY = "ds_ai_cache_v1";
  const CHIPS = ["1m72 68kg mặc size nào?", "1m78 82kg tập gym chọn size gì?", "Phối set Wolves đi tập ngực"];

  function getCache(q) {
    try {
      const m = JSON.parse(localStorage.getItem(CACHE_KEY) || "{}");
      const it = m[q.toLowerCase()];
      return it && Date.now() < it.exp ? it.reply : "";
    } catch { return ""; }
  }
  function setCache(q, reply) {
    try {
      const m = JSON.parse(localStorage.getItem(CACHE_KEY) || "{}");
      m[q.toLowerCase()] = { reply, exp: Date.now() + 30 * 60 * 1000 };
      localStorage.setItem(CACHE_KEY, JSON.stringify(m));
    } catch {}
  }

  function calcLocalWolvesSize(q) {
    const t = String(q || "").toLowerCase();
    const hm = t.match(/(\d)[m.,](\d{2})|\b(1[4-9]\d|20\d)\s*cm\b/);
    const wm = t.match(/(\d{2,3})\s*kg\b/);
    const w = wm ? Number(wm[1]) : 0;
    const h = hm ? (hm[1] ? Number(hm[1]) * 100 + Number(hm[2]) : Number(hm[3])) : 0;
    if (!w && !h) return "";
    const fitted = /ôm|gọn|fit|vừa/.test(t);
    let sz = "M";
    const score = w || (h ? h - 102 : 68);
    if (score < 58) sz = "S";
    else if (score < 68) sz = fitted ? "S" : "M";
    else if (score < 78) sz = fitted ? "M" : "L";
    else if (score < 90) sz = fitted ? "L" : "XL";
    else sz = fitted ? "XL" : "XXL";
    return `Gợi ý nhanh (chuẩn form DarcSport Wolves):\n• Size khuyên dùng: ${sz}${fitted ? " (mặc gọn)" : " (rộng vừa boxy)"}\n• Tham chiếu: ${h ? h + "cm" : ""}${h && w ? " · " : ""}${w ? w + "kg" : ""}\n• Lưu ý: Dòng Heavyweight vai rớt rất rộng — nếu thích gọn có thể lùi 1 size.`;
  }

  const style = document.createElement("style");
  style.textContent = `
    #ds-ai-fab{position:fixed;right:max(16px,env(safe-area-inset-right,0px));bottom:max(16px,calc(env(safe-area-inset-bottom,0px) + 12px));z-index:90;min-width:44px;min-height:44px;touch-action:manipulation;background:#141418;color:#f3f0e8;border:1px solid rgba(201,156,54,.65);border-radius:12px;padding:10px 14px;font:600 13px/1.2 "Be Vietnam Pro",Inter,system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.45);display:inline-flex;align-items:center;gap:8px;transition:background 150ms ease-out,border-color 150ms ease-out,transform 120ms ease-out}
    #ds-ai-fab:hover{background:#1c1c22;border-color:#c99c36}
    #ds-ai-fab:active{transform:scale(.97)}
    #ds-ai-box{position:fixed;right:max(16px,env(safe-area-inset-right,0px));bottom:max(68px,calc(env(safe-area-inset-bottom,0px) + 64px));z-index:91;width:min(345px,calc(100vw - 32px - env(safe-area-inset-left,0px) - env(safe-area-inset-right,0px)));background:#141418;color:#f3f0e8;border:1px solid rgba(255,255,255,.14);border-radius:12px;box-shadow:0 12px 32px rgba(0,0,0,.6);display:none;flex-direction:column;overflow:hidden;font-family:"Be Vietnam Pro",Inter,system-ui,sans-serif}
    #ds-ai-box.open{display:flex}
    .dai-hd{padding:12px 14px;background:#0e0e12;display:flex;justify-content:space-between;align-items:center;font-weight:600;font-size:13px;color:#e6c268;border-bottom:1px solid rgba(255,255,255,.1)}
    .dai-bd{padding:12px 14px;max-height:260px;overflow-y:auto;transform:translateZ(0);-webkit-overflow-scrolling:touch;font-size:13px;line-height:1.5;white-space:pre-wrap;color:#e4e4e7}
    .dai-chips{display:flex;flex-wrap:wrap;gap:6px;padding:0 14px 10px}
    .dai-chip{min-width:44px;min-height:44px;touch-action:manipulation;background:#1c1c22;color:#f3f0e8;border:1px solid rgba(255,255,255,.16);border-radius:8px;padding:6px 10px;font-size:12px;font-weight:500;cursor:pointer}
    .dai-chip:hover{border-color:#c99c36}
    .dai-ft{display:flex;gap:8px;padding:10px;border-top:1px solid rgba(255,255,255,.08);background:#0e0e12}
    .dai-ft input{flex:1;min-width:0;min-height:44px;background:#141418;color:#fff;border:1px solid rgba(255,255,255,.15);border-radius:8px;padding:8px 10px;font-size:14px;outline:none}
    .dai-ft input:focus-visible{border-color:#c99c36;outline:none}
    .dai-ft button{min-width:44px;min-height:44px;touch-action:manipulation;background:#c99c36;color:#0a0a0d;border:none;border-radius:8px;padding:8px 12px;font-weight:600;font-size:13px;cursor:pointer}
    @media (max-width:767px){.dai-ft input{font-size:16px}}
  `;
  document.head.appendChild(style);

  const rulerSvg = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#e6c268" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/></svg>`;
  const closeSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`;

  const fab = document.createElement("button");
  fab.id = "ds-ai-fab";
  fab.type = "button";
  fab.setAttribute("aria-label", "AI Tư Vấn Size");
  fab.setAttribute("aria-expanded", "false");
  fab.setAttribute("aria-controls", "ds-ai-box");
  fab.innerHTML = `${rulerSvg}<span>AI Tư Vấn Size</span>`;
  const box = document.createElement("div");
  box.id = "ds-ai-box";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-label", "Tư vấn size DarcSport bằng AI");
  box.innerHTML = `
    <div class="dai-hd"><span>Tư vấn size DarcSport (AI)</span><button type="button" id="dai-x" aria-label="Đóng khung tư vấn" style="min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center;background:none;border:none;color:#c2c4cc;cursor:pointer;touch-action:manipulation">${closeSvg}</button></div>
    <div class="dai-bd" id="dai-out" aria-live="polite">Nhập chiều cao và cân nặng hoặc phong cách bạn thích để được gợi ý size Wolves oversized phù hợp.</div>
    <div class="dai-chips">${CHIPS.map(c => `<button type="button" class="dai-chip">${c}</button>`).join("")}</div>
    <form class="dai-ft" id="dai-form"><input id="dai-in" placeholder="VD: 1m75 74kg thích form rộng" aria-label="Nhập số đo chiều cao cân nặng" maxlength="200" /><button type="submit">Tư vấn</button></form>
  `;
  document.body.append(fab, box);

  const toggleBox = (open) => {
    const isOpen = typeof open === "boolean" ? open : !box.classList.contains("open");
    box.classList.toggle("open", isOpen);
    fab.setAttribute("aria-expanded", isOpen ? "true" : "false");
    if (isOpen) box.querySelector("#dai-in")?.focus();
  };
  fab.onclick = () => toggleBox();
  box.querySelector("#dai-x").onclick = () => { toggleBox(false); fab.focus(); };
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && box.classList.contains("open")) { toggleBox(false); fab.focus(); }
  });

  async function ask(q) {
    const out = box.querySelector("#dai-out");
    q = (q || "").trim();
    if (!q) return;
    const hit = getCache(q);
    if (hit) { out.textContent = hit; return; }
    const instant = calcLocalWolvesSize(q);
    out.textContent = instant ? `${instant}\n\nĐang hỏi thêm Vertex AI phối đồ...` : "Đang tính số đo và gợi ý phối đồ...";
    try {
      const r = await fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ site: "darcsport", query: q }) });
      const d = await r.json();
      if (d.ok && d.reply) { setCache(q, d.reply); out.textContent = d.reply; }
      else out.textContent = instant || d.error || "AI tạm bận, thử lại sau vài giây nhé.";
    } catch { out.textContent = instant || "Không kết nối được AI lúc này. Bạn có thể nhập chiều cao + cân nặng (VD: 1m72 68kg) để tính size nhanh."; }
  }

  window.DarcSportAI = {
    openWithQuery(q) {
      toggleBox(true);
      const inp = box.querySelector("#dai-in");
      if (inp && q) {
        inp.value = q;
        inp.focus();
      }
    }
  };

  box.querySelectorAll(".dai-chip").forEach(b => b.onclick = () => { box.querySelector("#dai-in").value = b.textContent; ask(b.textContent); });
  box.querySelector("#dai-form").onsubmit = e => { e.preventDefault(); ask(box.querySelector("#dai-in").value); };
})();
