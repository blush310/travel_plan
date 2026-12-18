/*!
 * home_cards.js — 智出行 · 右边缘纵向 Circular Carousel 城市画廊引擎
 * ---------------------------------------------------------------------------
 * 参考 React Bits Circular Carousel：
 *   - 纵向 3D 弧形循环轨道（scale / rotateX / rotateY / arcX / opacity）
 *   - 缓速自动向上下循环（悬停、拖拽、海报打开、后台、paused 时自动暂停）
 *   - 支持鼠标滚轮、纵向拖拽惯性滑行 + 自动吸附（仅手动切项触发 tick 微音效）
 *   - 点击任意城市卡片平滑弹出高清大图特色海报（支持 ← / → 切换、ESC 关闭）
 *
 * 依赖：window.HOME_CITY_CARDS
 * 暴露：window.HomeCardsDeck.{ mount, pause, resume, destroy }
 */
(() => {
  "use strict";

  const AUTO_STEP_MS = 3600;
  const WHEEL_SNAP_MS = 140;
  const DRAG_CLICK_PX = 7;

  function getMetrics() {
    const w = typeof window !== "undefined" ? window.innerWidth : 1440;
    if (w <= 1180) return { gapY: 126, arcFactor: 14 };
    if (w <= 1359) return { gapY: 154, arcFactor: 16 };
    return { gapY: 184, arcFactor: 19 };
  }

  const SVG_ZOOM =
    '<svg viewBox="0 0 24 24" aria-hidden="true">' +
    '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>' +
    '<path d="M11 8v6"/><path d="M8 11h6"/></svg>';

  const SVG_CHEVRON_UP =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>';

  const SVG_CHEVRON_DOWN =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

  const SVG_CLOSE =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';

  const SVG_LEFT =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>';

  const SVG_RIGHT =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>';

  const SVG_ARROW =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13"/><path d="m12.5 5.5 6.5 6.5-6.5 6.5"/></svg>';

  const state = {
    mounted: false,
    container: null,
    railEl: null,
    stageEl: null,
    navCounterEl: null,
    lightboxEl: null,
    slides: [],
    cards: [],
    options: {},
    pos: 0,
    targetPos: 0,
    lastCenterIdx: 0,
    rafId: 0,
    autoTimer: 0,
    wheelSnapTimer: 0,
    hovered: false,
    paused: false,
    docHidden: false,
    reducedMotion: false,
    mqlReduced: null,
    mqlHandler: null,
    drag: null,
    manualUntil: 0,
    lightboxIdx: -1,
    prevFocusEl: null,
    listeners: [],
  };

  const now = () =>
    typeof performance !== "undefined" && typeof performance.now === "function"
      ? performance.now()
      : Date.now();

  const escapeHtml = (val) =>
    String(val == null ? "" : val).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[c]));

  const safeCall = (fn, ...args) => {
    if (typeof fn !== "function") return;
    try {
      fn(...args);
    } catch (err) {
      if (console?.warn) console.warn("[home_cards]", err);
    }
  };

  const modIndex = (idx, len) => ((idx % len) + len) % len;

  function listen(target, type, fn, opts) {
    if (!target || !target.addEventListener) return;
    target.addEventListener(type, fn, opts);
    state.listeners.push({ target, type, fn, opts });
  }

  function wrapDiff(index, centerPos, len) {
    let d = (index - centerPos) % len;
    if (d > len / 2) d -= len;
    if (d < -len / 2) d += len;
    return d;
  }

  function canAutoplay() {
    return Boolean(
      state.mounted &&
      state.options.autoplay !== false &&
      !state.paused &&
      !state.docHidden &&
      !state.hovered &&
      !state.drag &&
      !state.reducedMotion &&
      state.lightboxIdx < 0
    );
  }

  function clearAutoTimer() {
    if (state.autoTimer) {
      window.clearInterval(state.autoTimer);
      state.autoTimer = 0;
    }
  }

  function syncAutoplay() {
    clearAutoTimer();
    if (!canAutoplay()) return;
    state.autoTimer = window.setInterval(() => {
      if (!canAutoplay()) return;
      state.targetPos = Math.round(state.targetPos) + 1;
      kickLoop();
    }, AUTO_STEP_MS);
  }

  function markManual(ms = 700) {
    state.manualUntil = now() + ms;
  }

  /* ====================================================================== */
  /* 纵向弧形轨道布局计算与 rAF 引擎                                       */
  /* ====================================================================== */
  function hydrateSlideImage(slideEl, eager) {
    const img = slideEl?.querySelector(".hc-slide-img");
    if (!img || img.dataset.loaded === "1") return;
    const src = img.dataset.src;
    if (!src) return;
    img.loading = eager ? "eager" : "lazy";
    img.src = src;
    img.dataset.loaded = "1";
    img.removeAttribute("data-src");
  }

  function layoutSlides() {
    const len = state.cards.length;
    if (!len || !state.slides.length) return;

    const { gapY, arcFactor } = getMetrics();
    const centerIdx = modIndex(Math.round(state.pos), len);

    if (centerIdx !== state.lastCenterIdx) {
      state.lastCenterIdx = centerIdx;
      if (state.navCounterEl) {
        state.navCounterEl.textContent = `${centerIdx + 1}/${len}`;
      }
      if (now() <= state.manualUntil) {
        safeCall(state.options.onSound, "tick");
      }
      safeCall(state.options.onCardFocus, state.cards[centerIdx]);
    }

    for (let i = 0; i < len; i += 1) {
      const el = state.slides[i];
      const d = wrapDiff(i, state.pos, len);
      const absD = Math.abs(d);

      if (!state.paused && absD <= 5.0) {
        hydrateSlideImage(el, absD <= 3.65);
      }

      if (absD > 3.65) {
        el.style.visibility = "hidden";
        el.style.opacity = "0";
        el.style.pointerEvents = "none";
        el.classList.remove("is-center");
        continue;
      }

      const y = d * gapY;
      const arcX = Math.pow(absD, 1.8) * arcFactor;
      const z = -absD * 30;
      const rotX = -d * 10.5;
      const rotY = -absD * 4.5;
      const scale = Math.max(0.75, 1 - absD * 0.085);
      const opacity = Math.max(0, 1 - Math.pow(absD / 3.4, 1.55));
      const zIdx = Math.round(20 - absD * 4);
      const isCenter = i === centerIdx && absD < 0.35;

      el.style.visibility = "visible";
      el.style.zIndex = String(zIdx);
      el.style.opacity = opacity.toFixed(3);
      el.style.pointerEvents = opacity > 0.12 ? "auto" : "none";
      el.style.transform =
        `translate3d(${arcX.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) ` +
        `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      el.classList.toggle("is-center", isCenter);
    }
  }

  function tickLoop() {
    state.rafId = 0;
    if (!state.mounted) return;

    if (state.drag) {
      layoutSlides();
      state.rafId = requestAnimationFrame(tickLoop);
      return;
    }

    const diff = state.targetPos - state.pos;
    if (state.reducedMotion || Math.abs(diff) < 0.0015) {
      state.pos = state.targetPos;
      layoutSlides();
      return;
    }

    state.pos += diff * 0.16;
    layoutSlides();
    state.rafId = requestAnimationFrame(tickLoop);
  }

  function kickLoop() {
    if (!state.mounted || state.rafId) return;
    state.rafId = requestAnimationFrame(tickLoop);
  }

  function stepBy(delta, isManual = true) {
    if (!state.cards.length) return;
    if (isManual) markManual(750);
    state.targetPos = Math.round(state.targetPos) + delta;
    kickLoop();
    syncAutoplay();
  }

  function snapToIndex(index, isManual = true) {
    const len = state.cards.length;
    if (!len) return;
    if (isManual) markManual(750);
    const diff = wrapDiff(index, state.targetPos, len);
    state.targetPos += diff;
    kickLoop();
  }

  /* ====================================================================== */
  /* 放大海报 Lightbox                                                      */
  /* ====================================================================== */
  function ensureLightboxEl() {
    if (state.lightboxEl) return state.lightboxEl;
    const box = document.createElement("div");
    box.className = "hc-lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "城市特色详情");
    box.hidden = true;
    box.innerHTML =
      '<div class="hc-modal">' +
        '<div class="hc-modal-media">' +
          '<img class="hc-modal-img" alt="" />' +
          '<div class="hc-modal-scrim"></div>' +
          '<span class="hc-modal-theme"></span>' +
          `<button type="button" class="hc-modal-close" aria-label="关闭弹窗">${SVG_CLOSE}</button>` +
          `<button type="button" class="hc-modal-arrow hc-modal-arrow--prev" aria-label="上一座城市">${SVG_LEFT}</button>` +
          `<button type="button" class="hc-modal-arrow hc-modal-arrow--next" aria-label="下一座城市">${SVG_RIGHT}</button>` +
        "</div>" +
        '<div class="hc-modal-body">' +
          '<div class="hc-modal-head">' +
            '<h2 class="hc-modal-city"></h2>' +
            '<span class="hc-modal-en"></span>' +
          "</div>" +
          '<p class="hc-modal-desc"></p>' +
          '<ul class="hc-modal-tags"></ul>' +
          '<div class="hc-modal-foot">' +
            '<span class="hc-modal-hint"></span>' +
            `<button type="button" class="hc-modal-pick"><span>设为目的城市</span>${SVG_ARROW}</button>` +
          "</div>" +
        "</div>" +
      "</div>";

    document.body.appendChild(box);
    state.lightboxEl = box;

    box.addEventListener("click", (ev) => {
      if (ev.target === box || ev.target.closest(".hc-modal-close")) {
        safeCall(state.options.onSound, "tap");
        closeLightbox();
        return;
      }
      if (ev.target.closest(".hc-modal-arrow--prev")) {
        openLightbox(state.lightboxIdx - 1, true);
        return;
      }
      if (ev.target.closest(".hc-modal-arrow--next")) {
        openLightbox(state.lightboxIdx + 1, true);
        return;
      }
      if (ev.target.closest(".hc-modal-pick")) {
        const card = state.cards[state.lightboxIdx];
        if (card) {
          safeCall(state.options.onSound, "tap");
          safeCall(state.options.onSelectDestination, card);
          closeLightbox(false);
        }
      }
    });

    return box;
  }

  function renderLightboxContent(idx) {
    const box = ensureLightboxEl();
    const card = state.cards[idx];
    if (!card) return;

    const media = box.querySelector(".hc-modal-media");
    if (media) {
      const fallback = card.fallbackGradient || "#1e293b";
      media.style.background = card.thumb
        ? `center / cover no-repeat url("${card.thumb}"), ${fallback}`
        : fallback;
    }

    const img = box.querySelector(".hc-modal-img");
    if (img) {
      img.hidden = false;
      img.src = card.image;
      img.alt = `${card.city}风景照片`;
      img.onerror = () => {
        img.hidden = true;
      };
    }

    box.querySelector(".hc-modal-theme").textContent = card.theme;
    box.querySelector(".hc-modal-city").textContent = card.city;
    box.querySelector(".hc-modal-en").textContent = card.enName;
    box.querySelector(".hc-modal-desc").textContent = card.description;
    box.querySelector(".hc-modal-tags").innerHTML = (card.highlights || [])
      .map((tag) => `<li class="hc-modal-tag">${escapeHtml(tag)}</li>`)
      .join("");
    box.querySelector(".hc-modal-hint").textContent =
      `${idx + 1} / ${state.cards.length} · ← / → 切换 · ESC 关闭`;
  }

  function openLightbox(rawIdx, fromSwitch = false) {
    const len = state.cards.length;
    if (!len) return;
    const idx = modIndex(rawIdx, len);
    const wasClosed = state.lightboxIdx < 0;

    if (wasClosed) {
      state.prevFocusEl = document.activeElement;
    }

    state.lightboxIdx = idx;
    snapToIndex(idx, !fromSwitch);
    if (fromSwitch) safeCall(state.options.onSound, "tick");
    else safeCall(state.options.onSound, "tap");

    const box = ensureLightboxEl();
    renderLightboxContent(idx);
    box.hidden = false;
    syncAutoplay();

    if (wasClosed) {
      requestAnimationFrame(() => {
        box.querySelector(".hc-modal-pick")?.focus({ preventScroll: true });
      });
    }
  }

  function closeLightbox(restoreFocus = true) {
    if (state.lightboxIdx < 0) return;
    state.lightboxIdx = -1;
    if (state.lightboxEl) {
      state.lightboxEl.hidden = true;
    }
    syncAutoplay();
    if (restoreFocus && state.prevFocusEl && state.prevFocusEl.isConnected) {
      state.prevFocusEl.focus({ preventScroll: true });
    }
    state.prevFocusEl = null;
  }

  /* ====================================================================== */
  /* DOM 构建与事件绑定                                                     */
  /* ====================================================================== */
  function buildSlideEl(card, idx) {
    const el = document.createElement("article");
    el.className = "hc-slide";
    el.setAttribute("role", "button");
    el.setAttribute("tabindex", "0");
    el.setAttribute("data-idx", String(idx));
    el.setAttribute("aria-label", `${card.city}：${card.shortFeature}，点击放大查看城市特色`);
    el.style.background = card.fallbackGradient || "#1e293b";
    const thumbSrc = card.thumb || card.image;
    el.innerHTML =
      `<img class="hc-slide-img" data-src="${escapeHtml(thumbSrc)}" alt="${escapeHtml(card.city)}风景" loading="lazy" decoding="async" />` +
      '<div class="hc-slide-scrim"></div>' +
      `<span class="hc-slide-theme">${escapeHtml(card.theme)}</span>` +
      `<span class="hc-slide-zoom" aria-hidden="true">${SVG_ZOOM}</span>` +
      '<div class="hc-slide-caption">' +
        '<div class="hc-slide-city-row">' +
          `<span class="hc-slide-city">${escapeHtml(card.city)}</span>` +
          `<span class="hc-slide-en">${escapeHtml(card.enName)}</span>` +
        "</div>" +
        `<span class="hc-slide-feat">${escapeHtml(card.shortFeature)}</span>` +
      "</div>";

    const img = el.querySelector(".hc-slide-img");
    if (img) {
      img.addEventListener("error", () => {
        img.hidden = true;
      });
    }
    return el;
  }

  function setupEvents() {
    const rail = state.railEl;
    if (!rail) return;

    listen(rail, "mouseenter", () => {
      state.hovered = true;
      syncAutoplay();
    });
    listen(rail, "mouseleave", () => {
      state.hovered = false;
      syncAutoplay();
    });

    /* 滚轮纵向平滑滑动 + 停滚自动吸附 */
    listen(
      rail,
      "wheel",
      (ev) => {
        const hit = ev.target.closest(".hc-slide, .hc-rail-nav");
        if (!hit) return;
        ev.preventDefault();
        ev.stopPropagation();
        markManual(800);
        const step = Math.max(-1.4, Math.min(1.4, (ev.deltaY || 0) / 115));
        state.targetPos += step;
        kickLoop();
        window.clearTimeout(state.wheelSnapTimer);
        state.wheelSnapTimer = window.setTimeout(() => {
          state.targetPos = Math.round(state.targetPos);
          kickLoop();
        }, WHEEL_SNAP_MS);
        syncAutoplay();
      },
      { passive: false }
    );

    /* 纵向拖拽惯性滑行 & 点击放大判定 */
    listen(rail, "pointerdown", (ev) => {
      if (typeof ev.button === "number" && ev.button !== 0) return;
      if (ev.target.closest(".hc-nav-btn")) return;
      const slide = ev.target.closest(".hc-slide");
      if (!slide) return;

      state.drag = {
        pointerId: ev.pointerId,
        slideEl: slide,
        startY: ev.clientY,
        startPos: state.pos,
        lastY: ev.clientY,
        lastT: now(),
        velocity: 0,
        moved: false,
      };
      syncAutoplay();
      kickLoop();
    });

    listen(
      window,
      "pointermove",
      (ev) => {
        const d = state.drag;
        if (!d || ev.pointerId !== d.pointerId) return;
        const dy = ev.clientY - d.startY;
        if (!d.moved && Math.abs(dy) >= DRAG_CLICK_PX) {
          d.moved = true;
          markManual(900);
        }
        if (!d.moved) return;
        if (ev.cancelable) ev.preventDefault();

        const { gapY } = getMetrics();
        state.pos = d.startPos - dy / gapY;
        state.targetPos = state.pos;

        const t = now();
        const dt = Math.max(8, t - d.lastT);
        d.velocity = (d.lastY - ev.clientY) / dt;
        d.lastY = ev.clientY;
        d.lastT = t;
      },
      { passive: false }
    );

    const endDrag = (ev) => {
      const d = state.drag;
      if (!d || ev.pointerId !== d.pointerId) return;
      state.drag = null;

      if (!d.moved) {
        const idx = parseInt(d.slideEl.dataset.idx, 10);
        if (Number.isInteger(idx)) openLightbox(idx, false);
        syncAutoplay();
        return;
      }

      markManual(900);
      const momentum = Math.max(-2.2, Math.min(2.2, d.velocity * 1.6));
      state.targetPos = Math.round(state.pos + momentum);
      kickLoop();
      syncAutoplay();
    };

    listen(window, "pointerup", endDrag);
    listen(window, "pointercancel", endDrag);

    /* 上下控制按钮 & 键盘回车打开 */
    listen(rail, "click", (ev) => {
      const navBtn = ev.target.closest(".hc-nav-btn");
      if (!navBtn) return;
      const dir = navBtn.dataset.dir === "prev" ? -1 : 1;
      stepBy(dir, true);
    });

    listen(rail, "keydown", (ev) => {
      const slide = ev.target.closest(".hc-slide");
      if (!slide) return;
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        openLightbox(parseInt(slide.dataset.idx, 10) || 0, false);
      } else if (ev.key === "ArrowUp") {
        ev.preventDefault();
        stepBy(-1, true);
      } else if (ev.key === "ArrowDown") {
        ev.preventDefault();
        stepBy(1, true);
      }
    });

    /* 全局键盘（Lightbox 切换与 ESC 关闭） */
    listen(document, "keydown", (ev) => {
      if (state.lightboxIdx < 0) return;
      if (ev.key === "Escape") {
        ev.preventDefault();
        ev.stopPropagation();
        closeLightbox(true);
      } else if (ev.key === "ArrowLeft") {
        ev.preventDefault();
        openLightbox(state.lightboxIdx - 1, true);
      } else if (ev.key === "ArrowRight") {
        ev.preventDefault();
        openLightbox(state.lightboxIdx + 1, true);
      }
    });

    listen(document, "visibilitychange", () => {
      state.docHidden = Boolean(document.hidden);
      syncAutoplay();
    });

    listen(window, "resize", () => {
      layoutSlides();
    });
  }

  function setupReducedMotion() {
    if (typeof window.matchMedia !== "function") return;
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    state.mqlReduced = mql;
    state.reducedMotion = Boolean(mql.matches);
    state.mqlHandler = (evt) => {
      state.reducedMotion = Boolean(evt.matches);
      syncAutoplay();
    };
    if (typeof mql.addEventListener === "function") mql.addEventListener("change", state.mqlHandler);
    else if (typeof mql.addListener === "function") mql.addListener(state.mqlHandler);
  }

  /* ====================================================================== */
  /* 对外生命周期 API                                                       */
  /* ====================================================================== */
  function mount(containerEl, options = {}) {
    if (!containerEl || containerEl.nodeType !== 1) return false;
    destroy();

    const cards = Array.isArray(window.HOME_CITY_CARDS) ? window.HOME_CITY_CARDS.slice() : [];
    if (!cards.length) return false;

    state.container = containerEl;
    state.cards = cards;
    state.options = Object.assign({ autoplay: true, paused: false }, options);
    state.paused = Boolean(state.options.paused);
    state.pos = 0;
    state.targetPos = 0;
    state.lastCenterIdx = 0;
    state.docHidden = Boolean(document.hidden);

    setupReducedMotion();

    const rail = document.createElement("div");
    rail.className = "hc-rail";
    rail.setAttribute("role", "region");
    rail.setAttribute("aria-label", "热门旅游城市弧形画廊");

    const stage = document.createElement("div");
    stage.className = "hc-stage";
    state.slides = cards.map((card, i) => {
      const slide = buildSlideEl(card, i);
      stage.appendChild(slide);
      return slide;
    });

    const nav = document.createElement("div");
    nav.className = "hc-rail-nav";
    nav.innerHTML =
      `<button type="button" class="hc-nav-btn" data-dir="prev" title="上一座城市" aria-label="上一座城市">${SVG_CHEVRON_UP}</button>` +
      `<span class="hc-nav-counter">1/${cards.length}</span>` +
      `<button type="button" class="hc-nav-btn" data-dir="next" title="下一座城市" aria-label="下一座城市">${SVG_CHEVRON_DOWN}</button>`;

    rail.appendChild(stage);
    rail.appendChild(nav);
    containerEl.appendChild(rail);

    state.railEl = rail;
    state.stageEl = stage;
    state.navCounterEl = nav.querySelector(".hc-nav-counter");
    state.mounted = true;

    setupEvents();
    layoutSlides();
    syncAutoplay();
    if (cards[0]) safeCall(state.options.onCardFocus, cards[0]);
    return true;
  }

  function pause() {
    state.paused = true;
    closeLightbox(false);
    syncAutoplay();
  }

  function resume() {
    state.paused = false;
    state.docHidden = Boolean(document.hidden);
    syncAutoplay();
    layoutSlides();
  }

  function destroy() {
    clearAutoTimer();
    window.clearTimeout(state.wheelSnapTimer);
    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = 0;
    }

    state.listeners.forEach(({ target, type, fn, opts }) => {
      try {
        target.removeEventListener(type, fn, opts);
      } catch {
        /* ignore */
      }
    });
    state.listeners = [];

    if (state.mqlReduced && state.mqlHandler) {
      if (typeof state.mqlReduced.removeEventListener === "function") {
        state.mqlReduced.removeEventListener("change", state.mqlHandler);
      } else if (typeof state.mqlReduced.removeListener === "function") {
        state.mqlReduced.removeListener(state.mqlHandler);
      }
    }

    if (state.railEl && state.railEl.parentNode) {
      state.railEl.parentNode.removeChild(state.railEl);
    }
    if (state.lightboxEl && state.lightboxEl.parentNode) {
      state.lightboxEl.parentNode.removeChild(state.lightboxEl);
    }

    state.mounted = false;
    state.container = null;
    state.railEl = null;
    state.stageEl = null;
    state.navCounterEl = null;
    state.lightboxEl = null;
    state.slides = [];
    state.cards = [];
    state.drag = null;
    state.lightboxIdx = -1;
    state.prevFocusEl = null;
    state.mqlReduced = null;
    state.mqlHandler = null;
  }

  function openCity(cityId) {
    if (!state.mounted || !cityId) return false;
    const idx = state.cards.findIndex((c) => c.id === cityId);
    if (idx < 0) return false;
    openLightbox(idx, false);
    return true;
  }

  window.HomeCardsDeck = {
    mount,
    pause,
    resume,
    destroy,
    openCity,
  };
})();
