/* Universal Screen Fit & Boost Pack v3 (Autofit + Dynamic 100dvh + Tier Guard + Lag-Guard + Safe Links) */
(function () {
  var d = document, w = window, de = d.documentElement, nav = navigator || {};
  var lowCpu = nav.hardwareConcurrency && nav.hardwareConcurrency <= 4;
  var lowMem = nav.deviceMemory && nav.deviceMemory <= 4;
  var saveData = nav.connection && nav.connection.saveData;
  if ((lowCpu && lowMem) || saveData) de.classList.add("ag-lite-perf");

  var rafId = 0;
  var fitState = { el: null, scale: 1, timer: null, onResize: null };

  function getViewportSize() {
    var vv = w.visualViewport;
    var vw = vv ? vv.width : (w.innerWidth || de.clientWidth || 360);
    var vh = vv ? vv.height : (w.innerHeight || de.clientHeight || 640);
    return { w: Math.max(240, vw), h: Math.max(240, vh) };
  }

  function updateViewportVars() {
    var sz = getViewportSize();
    var vw = sz.w, vh = sz.h;
    var rs = de.style;
    rs.setProperty("--ag-dvh", (vh * 0.01).toFixed(3) + "px");
    rs.setProperty("--ag-vw", (vw * 0.01).toFixed(3) + "px");

    var tier = "desktop-fhd";
    if (vw <= 359) tier = "xs-mobile";
    else if (vw <= 480) tier = "mobile";
    else if (vw <= 767) tier = "foldable";
    else if (vw <= 1023) tier = "tablet";
    else if (vw <= 1439) tier = "laptop";
    else if (vw <= 1919) tier = "desktop-fhd";
    else if (vw <= 2559) tier = "desktop-2k";
    else tier = "display-4k";

    var orient = vw >= vh ? "landscape" : "portrait";
    de.setAttribute("data-ag-tier", tier);
    de.setAttribute("data-ag-orient", orient);
    de.classList.toggle("ag-compact-landscape", orient === "landscape" && vh <= 540);

    var uiScale = 1;
    if (vw <= 359) uiScale = 0.94;
    else if (vw >= 2200) uiScale = Math.min(1.35, vw / 1920);
    rs.setProperty("--ag-scale", uiScale.toFixed(4));
  }

  function scheduleViewportUpdate() {
    if (rafId) return;
    rafId = (w.requestAnimationFrame || setTimeout)(function () {
      rafId = 0;
      updateViewportVars();
    }, 16);
  }

  /* Auto-Plugin/autofit.js compatible opt-in scaler + pointer coordinate rectification */
  function off() {
    if (fitState.onResize) {
      w.removeEventListener("resize", fitState.onResize);
      fitState.onResize = null;
    }
    if (fitState.el) {
      fitState.el.style.transform = "";
      fitState.el.style.transformOrigin = "";
      fitState.el.style.width = "";
      fitState.el.style.height = "";
    }
    fitState.scale = 1;
  }

  function init(options) {
    off();
    var opts = options || {};
    var elSel = opts.el || "body";
    var dw = Number(opts.dw) || 1920;
    var dh = Number(opts.dh) || 1080;
    var delay = Number(opts.delay) || 0;
    var limit = Number(opts.limit) || 0;
    var ignore = Array.isArray(opts.ignore) ? opts.ignore : [];
    var dom = typeof elSel === "string" ? d.querySelector(elSel) : elSel;
    if (!dom) return;

    fitState.el = dom;
    var applyFit = function () {
      var sz = getViewportSize();
      var ratio = Math.min(sz.w / dw, sz.h / dh);
      if (limit > 0 && Math.abs(1 - ratio) > limit) ratio = 1;
      fitState.scale = ratio;
      dom.style.transformOrigin = "0 0";
      dom.style.width = dw + "px";
      dom.style.height = dh + "px";
      dom.style.transform = "scale(" + ratio.toFixed(4) + ")";
      if (opts.transition) dom.style.transition = "transform " + opts.transition + "ms ease-out";

      for (var i = 0; i < ignore.length; i++) {
        var item = ignore[i];
        var sel = typeof item === "string" ? item : (item && item.el);
        if (!sel) continue;
        var targets = d.querySelectorAll(sel);
        var inv = ratio > 0 ? (1 / ratio) : 1;
        for (var j = 0; j < targets.length; j++) {
          targets[j].style.transformOrigin = "0 0";
          targets[j].style.transform = "scale(" + inv.toFixed(4) + ")";
          if (typeof item === "object" && item.width) targets[j].style.width = item.width;
          if (typeof item === "object" && item.height) targets[j].style.height = item.height;
        }
      }
    };

    applyFit();
    if (opts.resize !== false) {
      fitState.onResize = function () {
        if (delay > 0) {
          clearTimeout(fitState.timer);
          fitState.timer = setTimeout(applyFit, delay);
        } else {
          applyFit();
        }
      };
      w.addEventListener("resize", fitState.onResize, { passive: true });
    }
  }

  function rectifyPointer(el, evt) {
    if (!el || !evt) return { x: 0, y: 0 };
    var rect = el.getBoundingClientRect();
    var s = fitState.scale || 1;
    return {
      x: (evt.clientX - rect.left) / s,
      y: (evt.clientY - rect.top) / s
    };
  }

  function elRectification(selector) {
    var nodes = d.querySelectorAll(selector);
    var inv = fitState.scale > 0 ? (1 / fitState.scale) : 1;
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].style.transformOrigin = "0 0";
      nodes[i].style.transform = "scale(" + inv.toFixed(4) + ")";
    }
  }

  w.UniversalScreenFit = {
    init: init,
    off: off,
    elRectification: elRectification,
    rectifyPointer: rectifyPointer,
    updateViewportVars: updateViewportVars,
    getScale: function () { return fitState.scale; },
    getTier: function () { return de.getAttribute("data-ag-tier") || "desktop-fhd"; }
  };

  function optimizeNode(node) {
    if (!node || node.nodeType !== 1) return;
    if (node.tagName === "IMG") {
      var isPriority = node.getAttribute("fetchpriority") === "high" || node.getAttribute("decoding") === "sync";
      if (!node.hasAttribute("decoding")) node.setAttribute("decoding", "async");
      if (!isPriority && !node.hasAttribute("loading")) node.setAttribute("loading", "lazy");
      return;
    }
    if (node.tagName === "A" && node.getAttribute("target") === "_blank") {
      var rel = (node.getAttribute("rel") || "").toLowerCase();
      if (rel.indexOf("noopener") === -1) node.setAttribute("rel", (rel + " noopener noreferrer").trim());
      return;
    }
    if (!node.querySelectorAll) return;
    var links = node.querySelectorAll('a[target="_blank"]');
    for (var j = 0; j < links.length; j++) {
      var r = (links[j].getAttribute("rel") || "").toLowerCase();
      if (r.indexOf("noopener") === -1) links[j].setAttribute("rel", (r + " noopener noreferrer").trim());
    }
    var imgs = node.querySelectorAll("img");
    for (var i = 0; i < imgs.length; i++) {
      var img = imgs[i];
      var prio = img.getAttribute("fetchpriority") === "high" || img.getAttribute("decoding") === "sync";
      if (!img.hasAttribute("decoding")) img.setAttribute("decoding", "async");
      if (!prio && i > 2 && !img.hasAttribute("loading")) img.setAttribute("loading", "lazy");
    }
  }

  function boot() {
    updateViewportVars();
    w.addEventListener("resize", scheduleViewportUpdate, { passive: true });
    w.addEventListener("orientationchange", scheduleViewportUpdate, { passive: true });
    if (w.visualViewport) {
      w.visualViewport.addEventListener("resize", scheduleViewportUpdate, { passive: true });
    }
    optimizeNode(d.body);
    if ("MutationObserver" in w) {
      var pending = [];
      var timer = null;
      function flush() {
        timer = null;
        var batch = pending.splice(0, 60);
        for (var i = 0; i < batch.length; i++) optimizeNode(batch[i]);
        if (pending.length) timer = setTimeout(flush, 250);
      }
      var mo = new MutationObserver(function (muts) {
        for (var i = 0; i < muts.length; i++) {
          var added = muts[i].addedNodes;
          for (var j = 0; j < added.length; j++) {
            if (added[j].nodeType === 1) pending.push(added[j]);
          }
        }
        if (pending.length && !timer) timer = setTimeout(flush, 350);
      });
      mo.observe(d.body, { childList: true, subtree: true });
    }
  }

  updateViewportVars();
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", boot, { once: true });
  else boot();
})();
