/*!
 * landing.js — 智出行 · 第一页（一屏到底沉浸封面 + 底部横向 3D 弧形画廊 + 背景联动）
 * ---------------------------------------------------------------------------
 * 暴露全局控制接口：window.LandingCover = { isOpen, enter, exit }
 */
(() => {
  "use strict";

  const LANDING_CARDS = [
    {
      id: "ganzi",
      city: "甘孜",
      enName: "GANZI · 30.0°N",
      theme: "雪峰圣湖",
      spot: "海子山秘境",
      lng: 100.30,
      lat: 29.05,
      shortFeature: "雪峰冰川 · 苍茫高原与翡翠海子相映",
      description:
        "川西高原深处的海子山群峰矗立，澄澈冰川湖泊在阳光下泛出清冽青蓝，公路蜿蜒穿过苍茫山谷，每一步都是川藏线上的旷野诗意。",
      highlights: ["海子山", "稻城亚丁", "理塘草原"],
      image: "static/landing/hero-2.webp?v=4",
      thumb: "static/landing/thumbs/hero-2.webp?v=4",
    },
    {
      id: "xuancheng",
      city: "宣城",
      enName: "XUANCHENG · 30.6°N",
      theme: "烟岚水墨",
      spot: "桃花潭晨雾",
      lng: 118.42,
      lat: 30.52,
      shortFeature: "诗画皖南 · 轻舟平湖与青瓦岸影",
      description:
        "清晨薄雾浮在碧绿江面，孤舟划开淡淡水纹，沿岸徽派屋檐静立苍翠山峦之下，仿佛走入李白笔下“桃花潭水深千尺”的江南水墨。",
      highlights: ["桃花潭", "查济古村", "敬亭山"],
      image: "static/landing/hero-1.webp?v=4",
      thumb: "static/landing/thumbs/hero-1.webp?v=4",
    },
    {
      id: "jiuzhaigou",
      city: "九寨沟",
      enName: "JIUZHAIGOU · 33.2°N",
      theme: "翡翠瑶池",
      spot: "长海雪山",
      lng: 103.92,
      lat: 33.26,
      shortFeature: "童话世界 · 皑皑雪峰与澄澈高山海子",
      description:
        "海拔三千余米的长海被原始针叶林环抱，远方雪峰倒映在孔雀蓝的冰川湖面，四季流转出截然不同的高饱和自然色彩。",
      highlights: ["长海", "五花海", "诺日朗瀑布"],
      image: "static/landing/hero-3.webp?v=4",
      thumb: "static/landing/thumbs/hero-3.webp?v=4",
    },
    {
      id: "zhangjiajie",
      city: "张家界",
      enName: "ZHANGJIAJIE · 29.3°N",
      theme: "奇峰云岭",
      spot: "武陵源峰林",
      lng: 110.48,
      lat: 29.12,
      shortFeature: "三千奇峰 · 石英砂岩峰林与苍松云海",
      description:
        "亿万年流水剥蚀出拔地而起的石英砂岩峰柱，峰顶古松盘踞、林间烟岚浮动，站在黄石寨极目远眺尽是天地雄浑气象。",
      highlights: ["武陵源", "天门山", "袁家界"],
      image: "static/landing/hero-4.webp?v=4",
      thumb: "static/landing/thumbs/hero-4.webp?v=4",
    },
    {
      id: "beijing",
      city: "北京",
      enName: "BEIJING · 39.9°N",
      theme: "皇城气象",
      spot: "故宫角楼",
      lng: 116.3972,
      lat: 39.9163,
      shortFeature: "古都中轴 · 护城河碧波映九梁角楼",
      description:
        "晴朗午后的护城河水平如镜，九梁十八柱的角楼倒映在澄澈蓝天之下。穿过红墙槐荫、胡同四合院与景山落日，古都的庄严与松弛并行不悖。",
      highlights: ["故宫博物院", "景山公园", "什刹海胡同"],
      image: "static/landing/gallery-beijing.webp?v=4",
      thumb: "static/landing/thumbs/gallery-beijing.webp?v=4",
    },
    {
      id: "huangshan",
      city: "黄山",
      enName: "HUANGSHAN · 30.1°N",
      theme: "云海松涛",
      spot: "绝壁飞云",
      lng: 118.1749,
      lat: 30.1319,
      shortFeature: "天下奇山 · 流岚漫卷绝壁奇松",
      description:
        "五岳归来不看山，黄山归来不看岳。晨间山谷蒸腾起浩渺云雾，苍劲黄山松探出花岗峭壁，云散云聚间尽是东方山水的留白意境。",
      highlights: ["迎客松", "光明顶", "西海大峡谷"],
      image: "static/landing/gallery-huangshan.webp?v=4",
      thumb: "static/landing/thumbs/gallery-huangshan.webp?v=4",
    },
    {
      id: "hangzhou",
      city: "杭州",
      enName: "HANGZHOU · 30.3°N",
      theme: "湖山诗画",
      spot: "西湖落日",
      lng: 120.1551,
      lat: 30.2741,
      shortFeature: "西湖十景 · 夕阳碎金与雷峰远黛",
      description:
        "三面云山一面城，傍晚时分沿苏堤或集贤亭看暮色一点点染红云际。远山如眉、画舫微晃，转身还能步入茶香清冽的龙井山坞。",
      highlights: ["西湖十景", "雷峰塔", "九溪烟树"],
      image: "static/landing/gallery-hangzhou.webp?v=4",
      thumb: "static/landing/thumbs/gallery-hangzhou.webp?v=4",
    },
    {
      id: "lhasa",
      city: "拉萨",
      enName: "LHASA · 29.7°N",
      theme: "雪域日光",
      spot: "布达拉宫",
      lng: 91.1172,
      lat: 29.647,
      shortFeature: "日光之城 · 红白圣殿与宗角禄康倒影",
      description:
        "海拔三千六百米的日光城里，红白宫阙依玛布日山层叠而起。清晨绕八廓街听诵声与酥油茶香，在稀薄清冽的空气里感受时间的宽广。",
      highlights: ["布达拉宫", "大昭寺", "八廓街"],
      image: "static/landing/gallery-lhasa.webp?v=4",
      thumb: "static/landing/thumbs/gallery-lhasa.webp?v=4",
    },
    {
      id: "xining",
      city: "西宁",
      enName: "XINING · 36.6°N",
      theme: "圣湖苍茫",
      spot: "青海湖蓝",
      lng: 100.1904,
      lat: 36.8975,
      shortFeature: "高原蓝海 · 草原尽头铺开无垠湖波",
      description:
        "翻越日月山垭口，一片如海般深邃的湛蓝豁然展开。湖岸铺满青草与碎石，远山在浮云下连绵舒展，适合一场不赶时间的环湖慢旅。",
      highlights: ["青海湖", "茶卡盐湖", "塔尔寺"],
      image: "static/landing/gallery-xining.webp?v=4",
      thumb: "static/landing/thumbs/gallery-xining.webp?v=4",
    },
    {
      id: "jiaxing",
      city: "嘉兴",
      enName: "JIAXING · 30.7°N",
      theme: "枕水江南",
      spot: "乌镇水墨",
      lng: 120.4879,
      lat: 30.745,
      shortFeature: "白墙黛瓦 · 临河木阁与江南晨雾",
      description:
        "清晨尚未喧嚣的乌镇西栅，临水美人靠与老木栈道在淡青色河面投下细密倒影。一碗滚烫羊肉面配一场绵软微雨，便读懂江南筋骨。",
      highlights: ["乌镇西栅", "南湖红船", "月河老街"],
      image: "static/landing/gallery-jiaxing.webp?v=4",
      thumb: "static/landing/thumbs/gallery-jiaxing.webp?v=4",
    },
    {
      id: "lijiang",
      city: "丽江",
      enName: "LIJIANG · 26.9°N",
      theme: "古城灯火",
      spot: "纳西暮色",
      lng: 100.233,
      lat: 26.8721,
      shortFeature: "雪山之下 · 青瓦飞檐与暖金灯河",
      description:
        "夜幕低垂时，狮子山麓层层叠叠的纳西民居亮起暖金色灯火。白日看雪山云影倒映黑龙潭，入夜伴流水穿巷，松弛而丰沛。",
      highlights: ["丽江古城", "玉龙雪山", "束河古镇"],
      image: "static/landing/gallery-lijiang.webp?v=4",
      thumb: "static/landing/thumbs/gallery-lijiang.webp?v=4",
    },
    {
      id: "xian",
      city: "西安",
      enName: "XI'AN · 34.3°N",
      theme: "古都风华",
      spot: "盛唐雁塔",
      lng: 108.9642,
      lat: 34.2186,
      shortFeature: "十三朝古都 · 大雁塔青砖与长安风骨",
      description:
        "十三朝古都的厚重不必喧哗——仰望大雁塔沉稳利落的砖木檐角，再骑车绕明城墙听暮鼓钟声、去洒金桥寻一口地道碳水烟火。",
      highlights: ["大雁塔", "西安城墙", "陕西历史博物馆"],
      image: "static/landing/gallery-xian.webp?v=4",
      thumb: "static/landing/thumbs/gallery-xian.webp?v=4",
    },
    {
      id: "suzhou",
      city: "苏州",
      enName: "SUZHOU · 31.3°N",
      theme: "水巷轻舟",
      spot: "同里水巷",
      lng: 120.7204,
      lat: 31.1586,
      shortFeature: "姑苏慢船 · 乌篷木舟泊石阶古桥",
      description:
        "水陆并行、河街相邻，苏州把东方园林与水乡烟火揉得恰到好处。上午在拙政园听雨赏窗景，午后去同里或平江路乘舟慢摇。",
      highlights: ["拙政园", "同里古镇", "平江路"],
      image: "static/landing/gallery-suzhou.webp?v=4",
      thumb: "static/landing/thumbs/gallery-suzhou.webp?v=4",
    },
    {
      id: "dalian",
      city: "大连",
      enName: "DALIAN · 38.9°N",
      theme: "辽东山海",
      spot: "星海湾岸",
      lng: 121.588,
      lat: 38.878,
      shortFeature: "北方海城 · 海风堤岸与蔚蓝孤屿",
      description:
        "沿滨海路木栈道一路看山海相拥，跨海大桥在雾岚中划出柔和弧线。坐一趟有轨电车穿过老街，吹着微咸海风感受北国海城的清爽。",
      highlights: ["星海广场", "滨海路栈道", "渔人码头"],
      image: "static/landing/gallery-dalian.webp?v=4",
      thumb: "static/landing/thumbs/gallery-dalian.webp?v=4",
    },
    {
      id: "guilin",
      city: "桂林",
      enName: "GUILIN · 25.3°N",
      theme: "梯田云脊",
      spot: "龙脊金浪",
      lng: 110.119,
      lat: 25.8108,
      shortFeature: "山水甲天下 · 盘山梯田与云雾峰林",
      description:
        "除了甲天下的漓江峰林，桂林深山还藏着壮瑶先民耕耘数百年的龙脊梯田。春如明镜、秋若金浪，每一道等高线都长在云雾之中。",
      highlights: ["漓江兴坪", "龙脊梯田", "遇龙河"],
      image: "static/landing/gallery-guilin.webp?v=4",
      thumb: "static/landing/thumbs/gallery-guilin.webp?v=4",
    },
    {
      id: "datong",
      city: "大同",
      enName: "DATONG · 40.1°N",
      theme: "悬崖古建",
      spot: "恒山悬空寺",
      lng: 113.3,
      lat: 40.08,
      shortFeature: "北魏奇迹 · 千仞绝壁凌空木构楼阁",
      description:
        "嵌于恒山金龙峡西侧峭壁之间的悬空寺，以数根铁杉木柱凌空承托四十余间殿宇，千年风霜犹存，尽显古代工匠的惊险奇思。",
      highlights: ["悬空寺", "云冈石窟", "大同古城"],
      image: "static/landing/gallery-datong.webp?v=4",
      thumb: "static/landing/thumbs/gallery-datong.webp?v=4",
    },
  ];

  const AUTO_STEP_MS = 4200;
  const WHEEL_SNAP_MS = 140;
  const DRAG_CLICK_PX = 7;

  const SVG_ZOOM =
    '<svg viewBox="0 0 24 24" aria-hidden="true">' +
    '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>' +
    '<path d="M11 8v6"/><path d="M8 11h6"/></svg>';

  let rootEl = null;
  let stageEl = null;
  let bgLayers = [];
  let lightboxEl = null;

  let slideEls = [];
  let pos = 0;
  let targetPos = 0;
  let lastCenterIdx = -1;
  let activeBgLayer = 0;
  let currentBgSrc = "";
  let rafId = 0;
  let autoTimer = 0;
  let wheelSnapTimer = 0;
  let manualUntil = 0;
  let hovered = false;
  let drag = null;
  let suppressClick = false;
  let lbIndex = -1;
  let isExiting = false;

  const now = () =>
    typeof performance !== "undefined" && typeof performance.now === "function"
      ? performance.now()
      : Date.now();

  const modIndex = (idx, len) => ((idx % len) + len) % len;

  const prefersReducedMotion = () =>
    Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  function escHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function isOpen() {
    return Boolean(document.body.classList.contains("in-landing"));
  }

  function getMetrics() {
    const w = typeof window !== "undefined" ? window.innerWidth : 1440;
    const h = typeof window !== "undefined" ? window.innerHeight : 900;
    if (w <= 768) return { gapX: 252, arcFactor: 11 };
    if (w <= 1359 || h <= 760) return { gapX: 292, arcFactor: 13 };
    return { gapX: 332, arcFactor: 15 };
  }

  function wrapDiff(index, centerPos, len) {
    let d = (index - centerPos) % len;
    if (d > len / 2) d -= len;
    if (d < -len / 2) d += len;
    return d;
  }

  const preloadedUrls = new Set();

  function scheduleIdle(fn) {
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(() => fn(), { timeout: 1500 });
    } else {
      window.setTimeout(fn, 600);
    }
  }

  function preloadImageUrl(url) {
    if (!url || preloadedUrls.has(url)) return;
    preloadedUrls.add(url);
    const img = new Image();
    img.decoding = "async";
    img.src = url;
  }

  function preloadNeighbors(centerIdx) {
    const len = LANDING_CARDS.length;
    [-1, 1].forEach((offset) => {
      const card = LANDING_CARDS[modIndex(centerIdx + offset, len)];
      if (card) preloadImageUrl(card.image);
    });
  }

  function hydrateSlideImage(slideEl, eager) {
    const img = slideEl?.querySelector(".lp-c-img");
    if (!img || img.dataset.loaded === "1") return;
    const src = img.dataset.src;
    if (!src) return;
    img.loading = eager ? "eager" : "lazy";
    img.src = src;
    img.dataset.loaded = "1";
    img.removeAttribute("data-src");
  }

  /* ---------------- 双缓冲全屏背景联动 ---------------- */
  function updateBackdrop(centerIdx) {
    const card = LANDING_CARDS[centerIdx];
    if (!card || bgLayers.length < 2) return;
    if (currentBgSrc === card.image) return;
    currentBgSrc = card.image;

    const nextIdx = activeBgLayer === 0 ? 1 : 0;
    const prevLayer = bgLayers[activeBgLayer];
    const nextLayer = bgLayers[nextIdx];
    const nextImg = nextLayer.querySelector("img");

    const applyCrossfade = () => {
      if (!isOpen() && rootEl?.hidden) return;
      nextLayer.classList.add("is-active");
      prevLayer.classList.remove("is-active");
      activeBgLayer = nextIdx;
    };

    if (nextImg) {
      nextImg.alt = `${card.city} · ${card.spot}`;
      if (nextImg.getAttribute("src") === card.image && nextImg.complete) {
        applyCrossfade();
      } else {
        const loader = new Image();
        loader.onload = () => {
          if (currentBgSrc !== card.image) return;
          nextImg.src = card.image;
          requestAnimationFrame(applyCrossfade);
        };
        loader.onerror = () => {
          nextImg.src = card.image;
          applyCrossfade();
        };
        loader.src = card.image;
      }
    }
    scheduleIdle(() => preloadNeighbors(centerIdx));
  }

  /* ---------------- 底部横向 3D 弧形布局引擎 ---------------- */
  function layoutSlides() {
    const len = LANDING_CARDS.length;
    if (!len || !slideEls.length) return;

    const { gapX, arcFactor } = getMetrics();
    const centerIdx = modIndex(Math.round(pos), len);

    if (centerIdx !== lastCenterIdx) {
      lastCenterIdx = centerIdx;
      if (now() <= manualUntil) {
        window.LiquidUI?.playSound?.("tick", 0.55);
      }
      updateBackdrop(centerIdx);
    }

    for (let i = 0; i < len; i += 1) {
      const el = slideEls[i];
      const d = wrapDiff(i, pos, len);
      const absD = Math.abs(d);

      if (absD <= 4.5) {
        hydrateSlideImage(el, absD <= 3.7);
      }

      if (absD > 3.7) {
        el.style.visibility = "hidden";
        el.style.opacity = "0";
        el.style.pointerEvents = "none";
        el.classList.remove("is-center");
        continue;
      }

      const x = d * gapX;
      const arcY = Math.pow(absD, 1.75) * arcFactor;
      const z = -absD * 36;
      const rotY = -d * 9.5;
      const rotZ = d * 2.2;
      const scale = Math.max(0.75, 1 - absD * 0.085);
      const opacity = Math.max(0, 1 - Math.pow(absD / 3.45, 1.55));
      const zIdx = Math.round(20 - absD * 4);
      const isCenter = i === centerIdx && absD < 0.35;

      el.style.visibility = "visible";
      el.style.zIndex = String(zIdx);
      el.style.opacity = opacity.toFixed(3);
      el.style.pointerEvents = opacity > 0.14 ? "auto" : "none";
      el.style.transform =
        `translate3d(${x.toFixed(1)}px, ${arcY.toFixed(1)}px, ${z.toFixed(1)}px) ` +
        `rotateY(${rotY.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      el.classList.toggle("is-center", isCenter);
    }
  }

  function tickLoop() {
    rafId = 0;
    if (!isOpen() && rootEl?.hidden) return;

    if (drag) {
      layoutSlides();
      rafId = requestAnimationFrame(tickLoop);
      return;
    }

    const diff = targetPos - pos;
    if (prefersReducedMotion() || Math.abs(diff) < 0.0015) {
      pos = targetPos;
      layoutSlides();
      return;
    }

    pos += diff * 0.16;
    layoutSlides();
    rafId = requestAnimationFrame(tickLoop);
  }

  function kickLoop() {
    if (!rafId) rafId = requestAnimationFrame(tickLoop);
  }

  function canAutoplay() {
    return Boolean(
      isOpen() &&
        !isExiting &&
        !document.hidden &&
        !hovered &&
        !drag &&
        !prefersReducedMotion() &&
        lbIndex < 0
    );
  }

  function stopAutoTimer() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = 0;
    }
  }

  function syncAutoplay() {
    stopAutoTimer();
    if (!canAutoplay()) return;
    autoTimer = window.setInterval(() => {
      if (!canAutoplay()) return;
      targetPos = Math.round(targetPos) + 1;
      kickLoop();
    }, AUTO_STEP_MS);
  }

  function markManual(ms = 750) {
    manualUntil = now() + ms;
  }

  function stepBy(delta) {
    markManual();
    targetPos = Math.round(targetPos) + delta;
    kickLoop();
  }

  function focusByIndex(idx) {
    const len = LANDING_CARDS.length;
    const d = wrapDiff(idx, pos, len);
    markManual(900);
    targetPos = Math.round(pos + d);
    kickLoop();
    syncAutoplay();
  }

  /* ---------------- 渲染横向 3D 卡片 ---------------- */
  function renderSlides() {
    if (!stageEl) return;
    const len = LANDING_CARDS.length;
    stageEl.innerHTML = LANDING_CARDS.map((card, i) => {
      const thumbSrc = card.thumb || card.image;
      const isInitial = i <= 3 || i >= len - 3;
      const imgAttr = isInitial
        ? `src="${thumbSrc}" loading="eager" data-loaded="1"`
        : `data-src="${thumbSrc}" loading="lazy"`;
      return `
        <article class="lp-c-slide" data-idx="${i}" role="button" tabindex="0"
                 aria-label="${escHtml(card.city)} · ${escHtml(card.spot)}">
          <img class="lp-c-img" ${imgAttr} alt="${escHtml(card.city)} ${escHtml(card.spot)}" decoding="async" />
          <div class="lp-c-scrim" aria-hidden="true"></div>
          <span class="lp-c-theme">${escHtml(card.theme)}</span>
          <span class="lp-c-zoom" title="查看高清大图" aria-hidden="true">${SVG_ZOOM}</span>
          <div class="lp-c-caption">
            <div class="lp-c-city-row">
              <span class="lp-c-city">${escHtml(card.city)}</span>
              <span class="lp-c-en">${escHtml(card.enName)}</span>
            </div>
            <p class="lp-c-feat">${escHtml(card.shortFeature)}</p>
          </div>
        </article>
      `;
    }).join("");
    slideEls = Array.from(stageEl.querySelectorAll(".lp-c-slide"));
  }

  function handleSlideSelect(idx, clickedZoom = false) {
    const len = LANDING_CARDS.length;
    if (!Number.isFinite(idx) || !len) return;
    const targetCenter = modIndex(Math.round(targetPos), len);
    const isAlreadyCenter =
      idx === targetCenter && Math.abs(wrapDiff(idx, pos, len)) < 0.28;

    if (clickedZoom) {
      if (!isAlreadyCenter) focusByIndex(idx);
      window.LiquidUI?.playSound?.("tap");
      openLightbox(idx);
      return;
    }

    if (!isAlreadyCenter) {
      window.LiquidUI?.playSound?.("tick", 0.6);
      focusByIndex(idx);
      return;
    }

    window.LiquidUI?.playSound?.("tap");
    openLightbox(idx);
  }

  /* ---------------- 拖拽、滚轮、分级点击 ---------------- */
  function bindCarouselEvents() {
    if (!stageEl) return;

    const dockEl = rootEl.querySelector(".lp-dock");

    dockEl?.addEventListener("mouseenter", () => {
      hovered = true;
      syncAutoplay();
    });
    dockEl?.addEventListener("mouseleave", () => {
      hovered = false;
      syncAutoplay();
    });

    stageEl.addEventListener(
      "wheel",
      (e) => {
        if (lbIndex >= 0 || !isOpen()) return;
        const raw = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        if (!raw) return;
        e.preventDefault();
        markManual();
        const { gapX } = getMetrics();
        const delta = Math.max(-1.6, Math.min(1.6, raw / Math.max(220, gapX)));
        pos += delta;
        targetPos = pos;
        kickLoop();
        clearTimeout(wheelSnapTimer);
        wheelSnapTimer = setTimeout(() => {
          targetPos = Math.round(pos);
          kickLoop();
        }, WHEEL_SNAP_MS);
      },
      { passive: false }
    );

    stageEl.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      const slideEl = e.target.closest(".lp-c-slide");
      drag = {
        pointerId: e.pointerId,
        slideEl,
        clickedZoom: Boolean(e.target.closest(".lp-c-zoom")),
        startX: e.clientX,
        startPos: pos,
        lastX: e.clientX,
        lastTime: now(),
        velocity: 0,
        moved: false,
      };
      syncAutoplay();
    });

    window.addEventListener("pointermove", (e) => {
      if (!drag || e.pointerId !== drag.pointerId) return;
      const dx = e.clientX - drag.startX;
      if (!drag.moved && Math.abs(dx) <= DRAG_CLICK_PX) return;
      drag.moved = true;
      const { gapX } = getMetrics();
      const t = now();
      const dt = Math.max(8, t - drag.lastTime);
      drag.velocity = (drag.lastX - e.clientX) / dt;
      drag.lastX = e.clientX;
      drag.lastTime = t;
      markManual();
      pos = drag.startPos - dx / gapX;
      targetPos = pos;
      kickLoop();
    });

    const endDrag = (e, isCancel = false) => {
      if (!drag || (e.pointerId !== undefined && e.pointerId !== drag.pointerId)) return;
      const { moved: wasMoved, velocity: vel, slideEl, clickedZoom } = drag;
      drag = null;

      if (wasMoved) {
        suppressClick = true;
        setTimeout(() => {
          suppressClick = false;
        }, 150);
        markManual(800);
        const momentum = Math.max(-1.8, Math.min(1.8, vel * 2.4));
        targetPos = Math.round(pos + momentum);
        kickLoop();
      } else if (!isCancel && slideEl) {
        const idx = Number(slideEl.dataset.idx);
        if (Number.isFinite(idx)) {
          suppressClick = true;
          setTimeout(() => {
            suppressClick = false;
          }, 150);
          handleSlideSelect(idx, clickedZoom);
        }
      }
      syncAutoplay();
    };

    window.addEventListener("pointerup", (e) => endDrag(e, false));
    window.addEventListener("pointercancel", (e) => endDrag(e, true));

    stageEl.addEventListener("click", (e) => {
      if (suppressClick) return;
      const slide = e.target.closest(".lp-c-slide");
      if (!slide) return;
      const idx = Number(slide.dataset.idx);
      if (!Number.isFinite(idx)) return;
      handleSlideSelect(idx, Boolean(e.target.closest(".lp-c-zoom")));
    });

    stageEl.addEventListener("keydown", (e) => {
      const slide = e.target.closest(".lp-c-slide");
      if (!slide) return;
      const idx = Number(slide.dataset.idx);
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleSlideSelect(idx, false);
      }
    });
  }

  /* ---------------- 高清赏图 Lightbox ---------------- */
  function openLightbox(idx) {
    if (!lightboxEl || !LANDING_CARDS.length) return;
    const total = LANDING_CARDS.length;
    lbIndex = modIndex(idx, total);
    const card = LANDING_CARDS[lbIndex];

    const imgEl = document.getElementById("lpLbImg");
    const badgeEl = document.getElementById("lpLbBadge");
    const cityEl = document.getElementById("lpLbCity");
    const spotEl = document.getElementById("lpLbSpot");
    const descEl = document.getElementById("lpLbDesc");
    const hlEl = document.getElementById("lpLbHighlights");
    const counterEl = document.getElementById("lpLbCounter");

    const mediaEl = lightboxEl.querySelector(".lp-lb-media");
    if (mediaEl && card.thumb) {
      mediaEl.style.background = `center / cover no-repeat url("${card.thumb}"), #0f172a`;
    }
    if (imgEl) {
      imgEl.decoding = "async";
      imgEl.src = card.image;
      imgEl.alt = `${card.city} · ${card.spot}`;
    }
    if (badgeEl) badgeEl.textContent = card.theme;
    if (cityEl) cityEl.textContent = card.city;
    if (spotEl) spotEl.textContent = card.spot;
    if (descEl) descEl.textContent = card.description;
    if (hlEl) {
      hlEl.innerHTML = (card.highlights || []).map((h) => `<span>${escHtml(h)}</span>`).join("");
    }
    if (counterEl) counterEl.textContent = `${lbIndex + 1} / ${total}`;

    const wasHidden = lightboxEl.hidden;
    lightboxEl.hidden = false;
    syncAutoplay();
    if (wasHidden) {
      document.getElementById("lpLbPlanBtn")?.focus({ preventScroll: true });
    }
    scheduleIdle(() => preloadNeighbors(lbIndex));
  }

  function closeLightbox() {
    if (!lightboxEl || lightboxEl.hidden) return;
    lightboxEl.hidden = true;
    lbIndex = -1;
    syncAutoplay();
  }

  function bindLightbox() {
    if (!lightboxEl) return;

    document.getElementById("lpLbClose")?.addEventListener("click", closeLightbox);
    document.getElementById("lpLbPrev")?.addEventListener("click", () => {
      if (lbIndex < 0) return;
      window.LiquidUI?.playSound?.("tick", 0.5);
      openLightbox(lbIndex - 1);
    });
    document.getElementById("lpLbNext")?.addEventListener("click", () => {
      if (lbIndex < 0) return;
      window.LiquidUI?.playSound?.("tick", 0.5);
      openLightbox(lbIndex + 1);
    });
    document.getElementById("lpLbPlanBtn")?.addEventListener("click", () => {
      const card = LANDING_CARDS[lbIndex];
      window.LiquidUI?.playSound?.("tap");
      closeLightbox();
      exit({ cityCard: card || null });
    });

    lightboxEl.addEventListener("click", (e) => {
      if (e.target === lightboxEl) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (!isOpen()) return;
      if (lightboxEl && !lightboxEl.hidden) {
        if (e.key === "Escape") {
          e.preventDefault();
          closeLightbox();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          window.LiquidUI?.playSound?.("tick", 0.5);
          openLightbox(lbIndex - 1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          window.LiquidUI?.playSound?.("tick", 0.5);
          openLightbox(lbIndex + 1);
        }
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepBy(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stepBy(1);
      }
    });
  }

  /* ---------------- 全屏平滑揭幕进入规划页 & 返回第一页 ---------------- */
  function exit(opts = {}) {
    const { cityCard = null, immediate = false } = opts;
    if (!rootEl) return;
    closeLightbox();
    stopAutoTimer();

    if (!isOpen() && rootEl.hidden) {
      if (cityCard) window.enterPlannerFromLanding?.(cityCard);
      return;
    }

    const finalize = () => {
      isExiting = false;
      document.body.classList.remove("in-landing", "landing-scrolled");
      rootEl.classList.remove("is-exiting", "is-entering");
      rootEl.hidden = true;
      window.enterPlannerFromLanding?.(cityCard);
    };

    if (immediate || prefersReducedMotion()) {
      finalize();
      return;
    }

    if (isExiting) return;
    isExiting = true;
    rootEl.classList.add("is-exiting");
    setTimeout(finalize, 420);
  }

  function enter() {
    if (!rootEl) return;
    isExiting = false;
    closeLightbox();

    if (isOpen() && !rootEl.hidden) {
      return;
    }

    rootEl.hidden = false;
    document.body.classList.add("in-landing");
    document.body.classList.remove("landing-scrolled");
    rootEl.classList.remove("is-exiting");
    rootEl.classList.add("is-entering");
    setTimeout(() => rootEl.classList.remove("is-entering"), 380);

    window.HomeCardsDeck?.pause?.();
    layoutSlides();
    syncAutoplay();
  }

  /* ---------------- 初始化 ---------------- */
  function init() {
    rootEl = document.getElementById("landingPage");
    stageEl = document.getElementById("lpCarouselStage");
    lightboxEl = document.getElementById("landingLightbox");
    if (!rootEl || !stageEl) return;

    bgLayers = Array.from(rootEl.querySelectorAll(".lp-bg-layer"));
    const firstCard = LANDING_CARDS[0];
    const firstImg = bgLayers[0]?.querySelector("img") || null;
    if (firstImg && firstCard) {
      if (firstImg.getAttribute("src") !== firstCard.image) {
        firstImg.src = firstCard.image;
      }
      firstImg.alt = `${firstCard.city} · ${firstCard.spot}`;
      currentBgSrc = firstCard.image;
      preloadedUrls.add(firstCard.image);
    }

    renderSlides();
    bindCarouselEvents();
    bindLightbox();
    layoutSlides();

    document.getElementById("landingEnterBtn")?.addEventListener("click", () => {
      window.LiquidUI?.playSound?.("tap");
      exit();
    });

    window.addEventListener("resize", () => {
      if (isOpen()) layoutSlides();
    });

    document.addEventListener("visibilitychange", syncAutoplay);

    if (isOpen()) {
      const queueInitialPreload = () => scheduleIdle(() => preloadNeighbors(0));
      if (!firstImg || firstImg.complete) {
        queueInitialPreload();
      } else {
        firstImg.addEventListener("load", queueInitialPreload, { once: true });
        firstImg.addEventListener("error", queueInitialPreload, { once: true });
      }
      syncAutoplay();
    }
  }

  window.LandingCover = {
    isOpen,
    enter,
    exit,
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
