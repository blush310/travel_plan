(() => {
  const prefersReducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- Offscreen Travel Shape Sampler ---------------- */
  let cachedShapes = null;

  function sampleShapePoints(drawFn, step = 3) {
    const SIZE = 160;
    const off = document.createElement("canvas");
    off.width = SIZE;
    off.height = SIZE;
    const ctx = off.getContext("2d");
    if (!ctx) return [[0, 0]];

    ctx.clearRect(0, 0, SIZE, SIZE);
    ctx.save();
    ctx.translate(SIZE / 2, SIZE / 2);
    ctx.fillStyle = "#000000";
    ctx.strokeStyle = "#000000";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    drawFn(ctx);
    ctx.restore();

    const data = ctx.getImageData(0, 0, SIZE, SIZE).data;
    const raw = [];
    for (let y = 2; y < SIZE - 2; y += step) {
      for (let x = 2; x < SIZE - 2; x += step) {
        const a = data[(y * SIZE + x) * 4 + 3];
        if (a > 110) {
          raw.push([(x - SIZE / 2) / (SIZE * 0.42), (y - SIZE / 2) / (SIZE * 0.42)]);
        }
      }
    }
    if (!raw.length) return [[0, 0]];
    // Sort deterministically by polar angle + radius for organic morph trails
    raw.sort((p, q) => {
      const a1 = Math.atan2(p[1], p[0]);
      const a2 = Math.atan2(q[1], q[0]);
      if (Math.abs(a1 - a2) > 0.08) return a1 - a2;
      return p[0] * p[0] + p[1] * p[1] - (q[0] * q[0] + q[1] * q[1]);
    });
    return raw;
  }

  function resamplePoints(pts, count) {
    if (!pts.length) return [];
    const out = [];
    for (let i = 0; i < count; i++) {
      const idx = Math.floor((i / count) * pts.length) % pts.length;
      const [x, y] = pts[idx];
      // Deterministic tiny sub-grid jitter to keep dense fills natural
      const jx = Math.sin(i * 12.9898) * 0.015;
      const jy = Math.cos(i * 78.233) * 0.015;
      out.push([x + jx, y + jy]);
    }
    return out;
  }

  function getTravelShapes() {
    if (cachedShapes) return cachedShapes;
    cachedShapes = [
      // 1. Pin (定位图钉)
      sampleShapePoints((ctx) => {
        ctx.beginPath();
        ctx.moveTo(0, 44);
        ctx.bezierCurveTo(-24, 16, -34, -4, -34, -18);
        ctx.arc(0, -18, 34, Math.PI, 0, false);
        ctx.bezierCurveTo(34, -4, 24, 16, 0, 44);
        ctx.closePath();
        ctx.fill();

        ctx.globalCompositeOperation = "destination-out";
        ctx.beginPath();
        ctx.arc(0, -18, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalCompositeOperation = "source-over";

        ctx.beginPath();
        ctx.ellipse(0, 56, 20, 4.5, 0, 0, Math.PI * 2);
        ctx.fill();
      }),

      // 2. Plane (起飞飞机)
      sampleShapePoints((ctx) => {
        ctx.rotate(-Math.PI / 4);
        // Fuselage
        ctx.beginPath();
        ctx.moveTo(54, 0);
        ctx.quadraticCurveTo(36, -10, 6, -9);
        ctx.lineTo(-42, -7);
        ctx.lineTo(-50, 0);
        ctx.lineTo(-42, 7);
        ctx.lineTo(6, 9);
        ctx.quadraticCurveTo(36, 10, 54, 0);
        ctx.closePath();
        ctx.fill();

        // Swept main wings
        ctx.beginPath();
        ctx.moveTo(14, -7);
        ctx.lineTo(-14, -48);
        ctx.lineTo(-24, -48);
        ctx.lineTo(-8, -7);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(14, 7);
        ctx.lineTo(-14, 48);
        ctx.lineTo(-24, 48);
        ctx.lineTo(-8, 7);
        ctx.closePath();
        ctx.fill();

        // Tail stabilizers
        ctx.beginPath();
        ctx.moveTo(-30, -5);
        ctx.lineTo(-46, -22);
        ctx.lineTo(-52, -22);
        ctx.lineTo(-42, -5);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(-30, 5);
        ctx.lineTo(-46, 22);
        ctx.lineTo(-52, 22);
        ctx.lineTo(-42, 5);
        ctx.closePath();
        ctx.fill();
      }),

      // 3. Route (顺路折线)
      sampleShapePoints((ctx) => {
        ctx.lineWidth = 11;
        ctx.beginPath();
        ctx.arc(-36, 34, 13, 0, Math.PI * 2);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(-25, 25);
        ctx.bezierCurveTo(-4, 4, -26, -34, 6, -24);
        ctx.bezierCurveTo(30, -16, 10, 22, 34, -22);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(38, -32, 14, 0, Math.PI * 2);
        ctx.fill();
      }),

      // 4. Compass (旅行指南针)
      sampleShapePoints((ctx) => {
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(0, 0, 44, 0, Math.PI * 2);
        ctx.stroke();

        // 4 cardinal ticks
        ctx.lineWidth = 7;
        for (let i = 0; i < 4; i++) {
          const a = (i * Math.PI) / 2;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * 32, Math.sin(a) * 32);
          ctx.lineTo(Math.cos(a) * 42, Math.sin(a) * 42);
          ctx.stroke();
        }

        // Diagonal compass needle
        ctx.rotate(Math.PI / 4);
        ctx.beginPath();
        ctx.moveTo(0, -28);
        ctx.lineTo(12, 0);
        ctx.lineTo(0, 28);
        ctx.lineTo(-12, 0);
        ctx.closePath();
        ctx.fill();

        ctx.globalCompositeOperation = "destination-out";
        ctx.beginPath();
        ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalCompositeOperation = "source-over";
      }),

      // 5. Sun (晴日太阳)
      sampleShapePoints((ctx) => {
        ctx.beginPath();
        ctx.arc(0, 0, 24, 0, Math.PI * 2);
        ctx.fill();

        ctx.lineWidth = 10;
        for (let i = 0; i < 8; i++) {
          const a = (i * Math.PI) / 4;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * 36, Math.sin(a) * 36);
          ctx.lineTo(Math.cos(a) * 50, Math.sin(a) * 50);
          ctx.stroke();
        }
      }),
    ];
    return cachedShapes;
  }

  /* ---------------- Interactive Canvas Particle Stage ---------------- */
  class ParticleStage {
    constructor(canvasId, opts = {}) {
      this.canvasId = canvasId;
      this.count = opts.count || 300;
      this.intervalMs = opts.intervalMs || 1700;
      this.scaleRatio = opts.scaleRatio || 0.42;
      this.repelRadius = opts.repelRadius || 60;
      this.minR = opts.minR || 1.45;
      this.maxR = opts.maxR || 2.35;
      this.burstScale = opts.burstScale || 1.1;

      this.canvas = null;
      this.ctx = null;
      this.width = 0;
      this.height = 0;
      this.dpr = 1;
      this.shapes = null;
      this.shapeIdx = 0;
      this.particles = [];
      this.pointer = { x: -9999, y: -9999, active: false };
      this.running = false;
      this.rafId = 0;
      this.timerId = 0;
      this.bound = false;
      this.ro = null;
    }

    _ensureCanvas() {
      if (!this.canvas) {
        this.canvas = document.getElementById(this.canvasId);
      }
      if (!this.canvas) return false;
      if (!this.ctx) {
        this.ctx = this.canvas.getContext("2d");
      }
      if (!this.bound) {
        this.bound = true;
        this.canvas.addEventListener("pointermove", (e) => {
          const rect = this.canvas.getBoundingClientRect();
          this.pointer.x = e.clientX - rect.left;
          this.pointer.y = e.clientY - rect.top;
          this.pointer.active = true;
        });
        this.canvas.addEventListener("pointerleave", () => {
          this.pointer.active = false;
          this.pointer.x = -9999;
          this.pointer.y = -9999;
        });
        this.canvas.addEventListener("click", () => {
          if (!this.running) return;
          window.LiquidUI?.playSound?.("tap");
          this.next(true);
        });
        if (window.ResizeObserver) {
          this.ro = new ResizeObserver(() => {
            if (this.running) this._resizeAndRetarget(false);
          });
          this.ro.observe(this.canvas);
        }
      }
      return Boolean(this.ctx);
    }

    _measure() {
      if (!this.canvas) return false;
      const w = this.canvas.clientWidth || this.canvas.parentElement?.clientWidth || 0;
      const h = this.canvas.clientHeight || this.canvas.parentElement?.clientHeight || 0;
      if (w <= 0 || h <= 0) return false;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      if (w !== this.width || h !== this.height || dpr !== this.dpr) {
        this.width = w;
        this.height = h;
        this.dpr = dpr;
        this.canvas.width = Math.round(w * dpr);
        this.canvas.height = Math.round(h * dpr);
      }
      return true;
    }

    _ensureShapes() {
      if (!this.shapes) {
        this.shapes = getTravelShapes().map((pts) => resamplePoints(pts, this.count));
      }
    }

    _assignTargets(shapeIdx, withBurst = false) {
      this._ensureShapes();
      const shape = this.shapes[shapeIdx % this.shapes.length];
      const cx = this.width / 2;
      const cy = this.height / 2;
      const minDim = Math.min(this.width, this.height);
      const radius = minDim * this.scaleRatio;
      const dimFactor = Math.max(0.7, Math.min(1.6, minDim / 340));

      if (this.particles.length !== this.count) {
        this.particles = [];
        for (let i = 0; i < this.count; i++) {
          const [nx, ny] = shape[i];
          const tx = cx + nx * radius;
          const ty = cy + ny * radius;
          const ang = (i / this.count) * Math.PI * 2;
          const scatter = minDim * (0.06 + ((i % 7) * 0.014));
          this.particles.push({
            x: tx + Math.cos(ang) * scatter,
            y: ty + Math.sin(ang) * scatter,
            vx: 0,
            vy: 0,
            tx,
            ty,
            r: this.minR + ((i * 37) % 100) / 100 * (this.maxR - this.minR),
            alpha: 0.64 + ((i * 53) % 100) / 100 * 0.32,
            phase: ((i * 19) % 628) / 100,
            accent: i % 10 === 0,
          });
        }
        return;
      }

      for (let i = 0; i < this.count; i++) {
        const p = this.particles[i];
        const [nx, ny] = shape[i];
        p.tx = cx + nx * radius;
        p.ty = cy + ny * radius;
        if (withBurst && !prefersReducedMotion()) {
          const dx = p.x - cx;
          const dy = p.y - cy;
          const dist = Math.hypot(dx, dy) || 1;
          const strength = (5.4 + ((i * 29) % 52) / 10) * this.burstScale * dimFactor;
          const swirl = (i % 2 === 0 ? 1 : -1) * 1.9 * this.burstScale;
          p.vx += (dx / dist) * strength - (dy / dist) * swirl;
          p.vy += (dy / dist) * strength + (dx / dist) * swirl;
        }
      }
    }

    _resizeAndRetarget(withBurst) {
      if (!this._measure()) return false;
      this._assignTargets(this.shapeIdx, withBurst);
      return true;
    }

    _resetTimer() {
      if (this.timerId) {
        clearInterval(this.timerId);
        this.timerId = 0;
      }
      if (!this.running) return;
      this.timerId = setInterval(() => {
        if (!this.running) return;
        this.next(true);
      }, this.intervalMs);
    }

    _drawFrame(ts) {
      if (!this.running || !this.ctx) return;
      const ctx = this.ctx;
      const reduced = prefersReducedMotion();
      const tSec = ts * 0.0022;

      ctx.save();
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      ctx.clearRect(0, 0, this.width, this.height);

      const spring = 0.088;
      const friction = 0.78;
      const repelR = this.repelRadius;
      const px = this.pointer.x;
      const py = this.pointer.y;
      const hasPointer = this.pointer.active && !reduced;

      for (let i = 0; i < this.particles.length; i++) {
        const p = this.particles[i];
        if (reduced) {
          p.x = p.tx;
          p.y = p.ty;
        } else {
          const idleX = Math.sin(tSec + p.phase) * 0.42;
          const idleY = Math.cos(tSec * 0.9 + p.phase) * 0.42;
          let ax = (p.tx + idleX - p.x) * spring;
          let ay = (p.ty + idleY - p.y) * spring;

          if (hasPointer) {
            const dx = p.x - px;
            const dy = p.y - py;
            const d2 = dx * dx + dy * dy;
            if (d2 < repelR * repelR && d2 > 0.01) {
              const d = Math.sqrt(d2);
              const force = ((repelR - d) / repelR) * 3.8;
              ax += (dx / d) * force;
              ay += (dy / d) * force;
            }
          }

          p.vx = (p.vx + ax) * friction;
          p.vy = (p.vy + ay) * friction;
          p.x += p.vx;
          p.y += p.vy;
        }

        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.accent ? "#4b5563" : "#111827";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    _loop(ts) {
      if (!this.running) return;
      this._drawFrame(ts);
      this.rafId = requestAnimationFrame((nextTs) => this._loop(nextTs));
    }

    start() {
      if (!this._ensureCanvas()) return;
      this.running = true;
      this.shapeIdx = 0;
      const initWhenReady = () => {
        if (!this.running) return;
        if (!this._resizeAndRetarget(false)) {
          requestAnimationFrame(initWhenReady);
          return;
        }
        this._resetTimer();
        if (!this.rafId) {
          this.rafId = requestAnimationFrame((ts) => this._loop(ts));
        }
      };
      requestAnimationFrame(initWhenReady);
    }

    next(withBurst = true) {
      if (!this.running) return;
      if (!this._measure()) return;
      this.shapeIdx = (this.shapeIdx + 1) % getTravelShapes().length;
      this._assignTargets(this.shapeIdx, withBurst);
      this._resetTimer();
      if (prefersReducedMotion()) {
        this._drawFrame(performance.now());
      }
    }

    stop() {
      this.running = false;
      this.pointer.active = false;
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = 0;
      }
      if (this.timerId) {
        clearInterval(this.timerId);
        this.timerId = 0;
      }
      if (this.ctx && this.width > 0 && this.height > 0) {
        this.ctx.save();
        this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
        this.ctx.clearRect(0, 0, this.width, this.height);
        this.ctx.restore();
      }
    }
  }

  const stages = {
    main: new ParticleStage("progressParticlesCanvas", {
      count: 680,
      intervalMs: 1700,
      scaleRatio: 0.43,
      repelRadius: 78,
      minR: 1.55,
      maxR: 2.55,
      burstScale: 1.45,
    }),
    refine: new ParticleStage("refineParticlesCanvas", {
      count: 180,
      intervalMs: 1550,
      scaleRatio: 0.42,
      repelRadius: 34,
      minR: 1.15,
      maxR: 1.85,
      burstScale: 0.9,
    }),
  };

  window.BenchoParticles = {
    start(id = "main") {
      stages[id]?.start();
    },
    next(id = "main") {
      stages[id]?.next(true);
    },
    stop(id = "main") {
      stages[id]?.stop();
    },
    stopAll() {
      Object.values(stages).forEach((st) => st.stop());
    },
  };
})();
