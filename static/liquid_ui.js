(() => {
  const LIQ_CONFIG = {
    stroke: false,
    speed: 100,
    stretch: 50,
    volume: 1.0,
  };

  const prefersReducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- Web Audio Liquid Micro-Sounds (volume: 100%) ---------------- */
  let audioCtx = null;
  let lastTickTs = 0;
  function getAudioCtx() {
    if (LIQ_CONFIG.volume <= 0) return null;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
      }
      return audioCtx;
    } catch {
      return null;
    }
  }

  function playSound(type = "tap", isOn = true) {
    const ctx = getAudioCtx();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const vol = Math.max(0, Math.min(1, LIQ_CONFIG.volume));

      osc.type = "sine";
      if (type === "toggle") {
        const dur = 0.052;
        const f0 = isOn ? 320 : 500;
        const f1 = isOn ? 660 : 250;
        osc.frequency.setValueAtTime(f0, now);
        osc.frequency.exponentialRampToValueAtTime(f1, now + dur);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.14 * vol, now + 0.007);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + dur + 0.005);
      } else if (type === "segment") {
        const dur = 0.038;
        osc.frequency.setValueAtTime(420, now);
        osc.frequency.exponentialRampToValueAtTime(590, now + dur);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.10 * vol, now + 0.005);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + dur + 0.005);
      } else if (type === "tick") {
        const perfNow = typeof performance !== "undefined" ? performance.now() : Date.now();
        if (perfNow - lastTickTs < 28) return;
        lastTickTs = perfNow;

        const ratio = typeof isOn === "number" ? Math.max(0, Math.min(1, isOn)) : 0.5;
        const baseFreq = 860 + ratio * 420;
        const dur = 0.015;
        osc.type = "triangle";
        osc.frequency.setValueAtTime(baseFreq, now);
        osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.42, now + dur);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.075 * vol, now + 0.0015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + dur + 0.004);

        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.type = "sine";
        osc2.frequency.setValueAtTime(baseFreq * 2.35, now);
        osc2.frequency.exponentialRampToValueAtTime(baseFreq * 1.1, now + 0.007);
        gain2.gain.setValueAtTime(0.0001, now);
        gain2.gain.linearRampToValueAtTime(0.028 * vol, now + 0.001);
        gain2.gain.exponentialRampToValueAtTime(0.0001, now + 0.007);
        osc2.connect(gain2);
        gain2.connect(ctx.destination);
        osc2.start(now);
        osc2.stop(now + 0.01);
      } else {
        const dur = 0.024;
        osc.frequency.setValueAtTime(380, now);
        osc.frequency.exponentialRampToValueAtTime(460, now + dur);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.055 * vol, now + 0.004);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + dur + 0.005);
      }
    } catch {
      // Ignore Web Audio errors on restricted runtimes
    }
  }

  /* ---------------- Binary Liquid Toggle (speed: 100, stretch: 50, stroke: off) ---------------- */
  const toggleStates = new WeakMap();
  const registeredToggles = new Set();

  function setupToggle(wrap) {
    if (!wrap || toggleStates.has(wrap)) return;
    const input = wrap.querySelector('input[type="checkbox"]');
    const thumb = wrap.querySelector(".liq-thumb");
    if (!input || !thumb) return;

    const TRAVEL = 20; // 44px track - 6px pad - 18px thumb
    const STIFFNESS = 580; // speed: 100
    const DAMPING = 30;
    const MAX_STRETCH = LIQ_CONFIG.stretch / 100; // 0.50

    const state = {
      pos: input.checked ? 1 : 0,
      target: input.checked ? 1 : 0,
      vel: 0,
      sx: 1,
      sy: 1,
      pressed: false,
      dragging: false,
      suppressNextClick: false,
      suppressChangeSound: false,
      rafId: 0,
      lastTs: 0,
    };
    toggleStates.set(wrap, state);
    registeredToggles.add(wrap);

    const applyTransform = (pos, sx, sy) => {
      const x = pos * TRAVEL;
      // Anchor scale bias toward motion direction slightly by keeping centered capsule
      thumb.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
      wrap.classList.toggle("is-on", pos >= 0.5);
    };

    const tick = (ts) => {
      const dt = state.lastTs ? Math.min(0.032, (ts - state.lastTs) / 1000) : 0.016;
      state.lastTs = ts;

      if (prefersReducedMotion()) {
        state.pos = state.target;
        state.vel = 0;
        state.sx = 1;
        state.sy = 1;
        applyTransform(state.pos, 1, 1);
        state.rafId = 0;
        return;
      }

      if (!state.dragging) {
        const force = (state.target - state.pos) * STIFFNESS;
        state.vel = (state.vel + force * dt) * Math.exp(-DAMPING * dt);
        state.pos += state.vel * dt;
      }

      const velStretch = Math.min(MAX_STRETCH, Math.abs(state.vel) * 0.068);
      const pressStretch = state.pressed && !state.dragging ? 0.24 : 0;
      const targetSx = 1 + Math.max(velStretch, pressStretch);
      const targetSy = 1 - (targetSx - 1) * 0.36;

      const blend = 1 - Math.exp(-26 * dt);
      state.sx += (targetSx - state.sx) * blend;
      state.sy += (targetSy - state.sy) * blend;

      const settled =
        !state.dragging &&
        !state.pressed &&
        Math.abs(state.target - state.pos) < 0.002 &&
        Math.abs(state.vel) < 0.01 &&
        Math.abs(state.sx - 1) < 0.004;

      if (settled) {
        state.pos = state.target;
        state.vel = 0;
        state.sx = 1;
        state.sy = 1;
        applyTransform(state.pos, 1, 1);
        state.rafId = 0;
        state.lastTs = 0;
        return;
      }

      applyTransform(state.pos, state.sx, state.sy);
      state.rafId = requestAnimationFrame(tick);
    };

    const ensureAnim = () => {
      if (!state.rafId) {
        state.lastTs = 0;
        state.rafId = requestAnimationFrame(tick);
      }
    };

    applyTransform(state.pos, 1, 1);

    input.addEventListener("change", () => {
      state.target = input.checked ? 1 : 0;
      if (!state.suppressChangeSound) {
        playSound("toggle", input.checked);
      }
      state.suppressChangeSound = false;
      ensureAnim();
    });

    const hostLabel = wrap.closest("label");
    const interceptClick = (ev) => {
      if (state.suppressNextClick) {
        ev.preventDefault();
        ev.stopPropagation();
        state.suppressNextClick = false;
      }
    };
    wrap.addEventListener("click", interceptClick, true);
    if (hostLabel) hostLabel.addEventListener("click", interceptClick, true);

    wrap.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      state.pressed = true;
      state.dragging = false;
      const startX = e.clientX;
      const startPos = input.checked ? 1 : 0;
      let lastX = startX;
      let lastMoveTs = performance.now();
      let moved = false;

      if (wrap.setPointerCapture) {
        try {
          wrap.setPointerCapture(e.pointerId);
        } catch {}
      }
      ensureAnim();

      const onMove = (me) => {
        const dx = me.clientX - startX;
        if (!moved && Math.abs(dx) >= 4) {
          moved = true;
          state.dragging = true;
        }
        if (!state.dragging) return;
        const now = performance.now();
        const dt = Math.max(0.004, (now - lastMoveTs) / 1000);
        const instVel = ((me.clientX - lastX) / TRAVEL) / dt;
        lastX = me.clientX;
        lastMoveTs = now;

        const rawPos = startPos + dx / TRAVEL;
        // Soft rubber-band outside [0, 1]
        if (rawPos < 0) state.pos = rawPos * 0.14;
        else if (rawPos > 1) state.pos = 1 + (rawPos - 1) * 0.14;
        else state.pos = rawPos;

        state.vel = instVel;
        ensureAnim();
      };

      const finishDrag = (ue) => {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", finishDrag);
        window.removeEventListener("pointercancel", finishDrag);
        if (wrap.releasePointerCapture) {
          try {
            wrap.releasePointerCapture(e.pointerId);
          } catch {}
        }

        const wasDragging = state.dragging;
        state.pressed = false;
        state.dragging = false;

        if (wasDragging) {
          state.suppressNextClick = true;
          setTimeout(() => {
            state.suppressNextClick = false;
          }, 80);
          const nextChecked = state.pos >= 0.5;
          state.pos = Math.max(0, Math.min(1, state.pos));
          state.target = nextChecked ? 1 : 0;
          if (input.checked !== nextChecked) {
            input.checked = nextChecked;
            state.suppressChangeSound = true;
            playSound("toggle", nextChecked);
            input.dispatchEvent(new Event("change", { bubbles: true }));
          }
          ensureAnim();
        } else if (ue.type === "pointercancel") {
          ensureAnim();
        }
      };

      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", finishDrag);
      window.addEventListener("pointercancel", finishDrag);
    });
  }

  function syncToggles() {
    registeredToggles.forEach((wrap) => {
      if (!wrap.isConnected) {
        registeredToggles.delete(wrap);
        return;
      }
      const input = wrap.querySelector('input[type="checkbox"]');
      const thumb = wrap.querySelector(".liq-thumb");
      const state = toggleStates.get(wrap);
      if (!input || !thumb || !state) return;
      const target = input.checked ? 1 : 0;
      state.target = target;
      state.pos = target;
      state.vel = 0;
      state.sx = 1;
      state.sy = 1;
      if (state.rafId) {
        cancelAnimationFrame(state.rafId);
        state.rafId = 0;
      }
      thumb.style.transform = `translate3d(${target * 20}px, 0, 0) scale(1, 1)`;
      wrap.classList.toggle("is-on", Boolean(input.checked));
    });
  }

  /* ---------------- Segmented Liquid Capsule Pill ---------------- */
  const segStates = new WeakMap();
  const registeredSegs = new Set();
  const pendingSegPrev = new Map();

  function getSegCacheKey(el) {
    if (el.id) return "id:" + el.id;
    if (el.dataset.legidx !== undefined) return "leg:" + el.dataset.legidx;
    return "";
  }

  function getActiveButton(el) {
    return el.querySelector('button.on, button[aria-selected="true"]');
  }

  function setupSegment(el) {
    if (!el || segStates.has(el)) return;
    let pill = el.querySelector(":scope > .liq-seg-pill");
    if (!pill) {
      pill = document.createElement("span");
      pill.className = "liq-seg-pill";
      pill.setAttribute("aria-hidden", "true");
      el.prepend(pill);
    }

    const STIFFNESS = 560; // speed: 100
    const DAMPING = 32;

    const state = {
      x: 0,
      w: 0,
      tx: 0,
      tw: 0,
      vx: 0,
      vw: 0,
      initialized: false,
      hidden: false,
      rafId: 0,
      lastTs: 0,
    };
    segStates.set(el, state);
    registeredSegs.add(el);

    const applyPill = (x, w, stretch) => {
      if (w <= 0) {
        pill.style.opacity = "0";
        return;
      }
      pill.style.opacity = "1";
      pill.style.width = `${w.toFixed(2)}px`;
      const sx = 1 + stretch;
      const sy = 1 - stretch * 0.28;
      pill.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
    };

    const tick = (ts) => {
      const dt = state.lastTs ? Math.min(0.032, (ts - state.lastTs) / 1000) : 0.016;
      state.lastTs = ts;

      if (prefersReducedMotion()) {
        state.x = state.tx;
        state.w = state.tw;
        state.vx = 0;
        state.vw = 0;
        applyPill(state.x, state.w, 0);
        state.rafId = 0;
        return;
      }

      const fx = (state.tx - state.x) * STIFFNESS;
      const fw = (state.tw - state.w) * STIFFNESS;
      const damp = Math.exp(-DAMPING * dt);
      state.vx = (state.vx + fx * dt) * damp;
      state.vw = (state.vw + fw * dt) * damp;
      state.x += state.vx * dt;
      state.w += state.vw * dt;

      // Equivalent stretch: 50 feel along capsule travel axis
      const stretch = Math.min(0.32, Math.abs(state.vx) * 0.00055);
      const settled =
        Math.abs(state.tx - state.x) < 0.25 &&
        Math.abs(state.tw - state.w) < 0.25 &&
        Math.abs(state.vx) < 2 &&
        Math.abs(state.vw) < 2;

      if (settled) {
        state.x = state.tx;
        state.w = state.tw;
        state.vx = 0;
        state.vw = 0;
        applyPill(state.x, state.w, 0);
        state.rafId = 0;
        state.lastTs = 0;
        return;
      }

      applyPill(state.x, state.w, stretch);
      state.rafId = requestAnimationFrame(tick);
    };

    const syncOne = (animate = true) => {
      const active = getActiveButton(el);
      if (!active || el.offsetWidth === 0 || active.offsetWidth === 0) {
        if (state.rafId) {
          cancelAnimationFrame(state.rafId);
          state.rafId = 0;
          state.lastTs = 0;
        }
        state.hidden = true;
        pill.style.opacity = "0";
        return;
      }
      const nextX = active.offsetLeft;
      const nextW = active.offsetWidth;

      if (!state.initialized) {
        state.hidden = false;
        const key = getSegCacheKey(el);
        const remembered = key ? pendingSegPrev.get(key) : null;
        if (remembered && performance.now() - remembered.ts < 450) {
          pendingSegPrev.delete(key);
          state.x = remembered.x;
          state.w = remembered.w;
          state.tx = nextX;
          state.tw = nextW;
          state.initialized = true;
          applyPill(state.x, state.w, 0);
          if (!state.rafId) {
            state.lastTs = 0;
            state.rafId = requestAnimationFrame(tick);
          }
          return;
        }
        state.x = nextX;
        state.w = nextW;
        state.tx = nextX;
        state.tw = nextW;
        state.initialized = true;
        applyPill(state.x, state.w, 0);
        return;
      }

      if (state.hidden) {
        state.hidden = false;
        state.x = state.tx = nextX;
        state.w = state.tw = nextW;
        state.vx = 0;
        state.vw = 0;
        applyPill(state.x, state.w, 0);
        return;
      }

      if (Math.abs(state.tx - nextX) < 0.5 && Math.abs(state.tw - nextW) < 0.5) {
        if (
          pill.style.opacity !== "1" ||
          (!state.rafId && (Math.abs(state.x - nextX) >= 0.5 || Math.abs(state.w - nextW) >= 0.5))
        ) {
          state.x = nextX;
          state.w = nextW;
          state.vx = 0;
          state.vw = 0;
          applyPill(state.x, state.w, 0);
        }
        return;
      }
      state.tx = nextX;
      state.tw = nextW;
      if (!animate || prefersReducedMotion()) {
        state.x = nextX;
        state.w = nextW;
        state.vx = 0;
        state.vw = 0;
        applyPill(state.x, state.w, 0);
        return;
      }
      if (!state.rafId) {
        state.lastTs = 0;
        state.rafId = requestAnimationFrame(tick);
      }
    };

    state.sync = syncOne;

    // Remember position before any click that might trigger DOM re-render (e.g. leg mode switch)
    el.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      const key = getSegCacheKey(el);
      if (key && state.initialized && state.w > 0) {
        pendingSegPrev.set(key, { x: state.x, w: state.w, ts: performance.now() });
      }
      const startBtn = e.target.closest("button");
      let lastHitBtn = startBtn;

      const onMove = (me) => {
        const hit = document.elementFromPoint(me.clientX, me.clientY)?.closest("button");
        if (hit && el.contains(hit) && hit !== lastHitBtn) {
          lastHitBtn = hit;
          if (!hit.classList.contains("on") && hit.getAttribute("aria-selected") !== "true") {
            hit.click();
          }
        }
      };
      const onUp = () => {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        window.removeEventListener("pointercancel", onUp);
      };
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);
    });

    el.addEventListener(
      "click",
      (e) => {
        const btn = e.target.closest("button");
        if (!btn || !el.contains(btn)) return;
        const key = getSegCacheKey(el);
        if (key && state.initialized && state.w > 0) {
          pendingSegPrev.set(key, { x: state.x, w: state.w, ts: performance.now() });
        }
        playSound("segment");
        requestAnimationFrame(() => syncOne(true));
      },
      true
    );

    if (window.ResizeObserver) {
      const ro = new ResizeObserver(() => syncOne(false));
      ro.observe(el);
    }
    if (window.MutationObserver) {
      const mo = new MutationObserver(() => syncOne(true));
      mo.observe(el, {
        attributes: true,
        subtree: true,
        attributeFilter: ["class", "aria-selected", "hidden"],
      });
    }

    syncOne(false);
  }

  function syncSegments(animate = false) {
    registeredSegs.forEach((el) => {
      if (!el.isConnected) {
        registeredSegs.delete(el);
        return;
      }
      segStates.get(el)?.sync?.(animate);
    });
  }

  /* ---------------- Global Tactile Sound Delegation for Buttons & Chips ---------------- */
  let tapDelegated = false;
  function bindGlobalButtonFeedback() {
    if (tapDelegated) return;
    tapDelegated = true;
    document.addEventListener("click", (e) => {
      const target = e.target.closest("button");
      if (!target || target.disabled) return;
      if (target.closest("[data-liq-seg], [data-liq-toggle]")) return;
      if (
        target.matches(
          ".btn, .chip, .quick-chips button, .topbar-btn, .back-home-btn, .rh-trigger, .rh-pop-pick, .rh-pop-more"
        )
      ) {
        playSound("tap");
      }
    });
  }

  function initAll(root = document) {
    bindGlobalButtonFeedback();
    root.querySelectorAll("[data-liq-toggle]").forEach(setupToggle);
    root.querySelectorAll("[data-liq-seg]").forEach(setupSegment);
  }

  function syncAll() {
    syncToggles();
    syncSegments(false);
  }

  window.LiquidUI = {
    config: LIQ_CONFIG,
    initAll,
    syncAll,
    syncToggles,
    syncSegments,
    playSound,
  };
})();
