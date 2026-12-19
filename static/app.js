const DAY_COLORS = ["#0D6E68", "#2563EB", "#7C3AED", "#059669", "#BE185D", "#0284C7", "#4F46E5"];
const HOTEL_ROUTE_COLOR = "#C26510";
const HUB_ROUTE_COLOR = "#007AFF";
const TOTAL_STEPS = 5;
const CN_DAYS = ["一", "二", "三", "四", "五", "六", "七"];

const ICON = {
  check: '<path d="M20 6 9 17l-5-5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  ticket: '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/>',
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>',
  tree: '<path d="M12 3 6 11h3l-4 6h14l-4-6h3z"/><path d="M12 17v4"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  up: '<path d="m18 15-6-6-6 6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  walk: '<circle cx="13" cy="4" r="1.6"/><path d="m9 20 3-6 3 2v5"/><path d="m7 11 3-3 3 1 2 3 3 1"/><path d="M10 8 9 14"/>',
  bus: '<rect width="16" height="15" x="4" y="3" rx="2"/><path d="M4 11h16"/><path d="m8 18-1.5 3"/><path d="m16 18 1.5 3"/><path d="M8 15h.01"/><path d="M16 15h.01"/>',
  train: '<rect width="14" height="15" x="5" y="3" rx="3"/><path d="M5 11h14"/><path d="M9 15h.01"/><path d="M15 15h.01"/><path d="m8 18-2 3"/><path d="m16 18 2 3"/>',
  subway: '<rect width="14" height="15" x="5" y="2.5" rx="3.5"/><path d="M5 10.5h14"/><circle cx="8.5" cy="14" r="0.8"/><circle cx="15.5" cy="14" r="0.8"/><path d="m7.5 17.5-2.5 3.5"/><path d="m16.5 17.5 2.5 3.5"/><path d="M9.5 2.5v2"/><path d="M14.5 2.5v2"/>',
  plane: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
  car: '<path d="M5 17H3v-5l2-5h14l2 5v5h-2"/><circle cx="7.5" cy="17" r="2"/><circle cx="16.5" cy="17" r="2"/><path d="M3 12h18"/>',
  utensils: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
  bed: '<path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>',
  alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  umbrella: '<path d="M22 12a10.06 10.06 1 0 0-20 0Z"/><path d="M12 12v8a2 2 0 0 0 4 0"/><path d="M12 2v1"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
  rain: '<path d="M4 14.9A7 7 0 1 1 15.7 8h1.8a4.5 4.5 0 0 1 2.5 8.2"/><path d="M16 14v6"/><path d="M8 14v6"/><path d="M12 16v6"/>',
  route: '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
  star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  chevronLeft: '<path d="m15 18-6-6 6-6"/>',
  chevronRight: '<path d="m9 18 6-6-6-6"/>',
  arrowRight: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
  calendar: '<rect width="18" height="18" x="3" y="4" rx="2.5"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  sparkles: '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>',
  mapPin: '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  chevronsUpDown: '<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',
  chevronUp: '<path d="m18 15-6-6-6 6"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  navigation: '<polygon points="3 11 22 2 13 21 11 13 3 11"/>',
  externalLink: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
};
const icon = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[name] || ""}</svg>`;

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = (n) => "¥" + Math.round(Number(n) || 0).toLocaleString("zh-CN");
const km = (n) => (Number(n) || 0).toFixed(1) + " km";
const cnDay = (num) => "第" + (CN_DAYS[num - 1] || num) + "天";

function mdLabel(dateStr) {
  const m = String(dateStr || "").match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (!m) return String(dateStr || "");
  return `${String(Number(m[2])).padStart(2, "0")}月${String(Number(m[3])).padStart(2, "0")}日`;
}

let serverConfig = null;
const SHOWCASE_CFG = window.SHOWCASE_CONFIG || {};
let isStaticShowcaseMode = Boolean(SHOWCASE_CFG.staticMode);
let activeShowcaseId = "";
let currentPlan = null;
let historyItems = [];
let activeDayIdx = 0;
let activeView = "day"; // "day" | "outbound" | "inbound"
let activeResultTab = "itinerary"; // "itinerary" | "budget"
let mapScope = "day"; // "day" | "all"
let currentMapStyle = "whitesmoke"; // "whitesmoke" | "normal"
let selectedSpotId = null;
let selectedHotelKey = null;
let selectedHubKey = null;
let viewingIntercityMode = { outbound: "", inbound: "" };
let hotelPickerDayIdx = -1;
let hotelSearchResults = [];
let hotelSearchQuery = "";
let hotelSearchLoading = false;
let amapInstance = null;
let amapLoaded = false;
let homePinMarker = null;
let homeCityMarkers = new Map();
let activeHomeCityId = "";
let selectedHomeCityId = "";
let homeMapEventsBound = false;

const HOME_MAP_PRIORITY = [
  "beijing", "urumqi", "lhasa", "harbin", "hulunbuir", "sanya",
  "shanghai", "xian", "chengdu", "dunhuang", "xining", "taipei",
  "hongkong", "changbaishan", "datong", "yinchuan", "guiyang", "nanchang",
  "guilin", "wuhan", "qingdao", "dali", "xiamen", "shenyang",
  "hangzhou", "chongqing", "nanjing", "changsha", "luoyang", "huangshan",
  "lijiang", "suzhou", "quanzhou", "yanan", "tianjin", "qinhuangdao",
  "macau", "shunde",
];
let returnCityTouched = false;
let recalcController = null;
let recalcSeq = 0;
let workbenchResizedOnce = false;
let amapLayerStore = null;
let lastTimelineAnimKey = "";
let timelineAnimTimer = 0;
let hotelLiveMenuOpenBtn = null;
let hotelLiveMenuBound = false;
let amapPreviewHotelMarker = null;
let legendCollapsed = false;
let showMapLandmarks = true;
let amapInfoWindow = null;
let amapLegRegistry = new Map();
let hoveredLegIdx = -1;
let lastMarkerClickAt = 0;

function getMapFitPadding() {
  if (typeof window !== "undefined" && window.innerWidth < 768) {
    return [58, 46, 88, 46];
  }
  return [78, 76, 110, 76];
}

function buildAmapNavUrl(lng, lat, name) {
  return `https://uri.amap.com/marker?position=${Number(lng).toFixed(6)},${Number(lat).toFixed(6)}&name=${encodeURIComponent(name || "目的地")}&coordinate=gaode&callnative=0`;
}

function closeAmapPopup() {
  if (amapInfoWindow) {
    try {
      amapInfoWindow.close();
    } catch {}
  }
}

function clearPreviewHotelMarker() {
  if (amapPreviewHotelMarker && amapInstance) {
    try {
      amapInstance.remove(amapPreviewHotelMarker);
    } catch {}
  }
  amapPreviewHotelMarker = null;
}

function previewHotelOnMap(hotel) {
  if (!hotel || !Number.isFinite(Number(hotel.lng)) || !Number.isFinite(Number(hotel.lat))) return false;
  const lng = Number(hotel.lng);
  const lat = Number(hotel.lat);
  if (activeView !== "day") {
    activeView = "day";
    renderLeftDetails();
    renderMap({ fitMode: "none" });
  }
  clearPreviewHotelMarker();
  closeAmapPopup();
  if (amapInstance && window.AMap) {
    const k = hotelKey(hotel);
    const inTrip = collectTripHotels().some((entry) => entry.key === k);
    if (!inTrip) {
      const shortName = hotel.name.length > 8 ? hotel.name.slice(0, 8) + "…" : hotel.name;
      amapPreviewHotelMarker = new window.AMap.Marker({
        position: [lng, lat],
        content: `<div class="amap-pin-wrap sel is-preview"><div class="amap-hotel-pin amap-hotel-preview-pin">宿</div><span class="amap-pin-label amap-hotel-label amap-hotel-preview-label">预览 · ${esc(shortName)}</span></div>`,
        offset: new window.AMap.Pixel(0, 0),
        title: `${hotel.name}（位置预览）`,
        zIndex: 170,
      });
      amapInstance.add(amapPreviewHotelMarker);
    }
    amapInstance.setZoomAndCenter(Math.max(amapInstance.getZoom(), 15), [lng, lat]);
  }
  window.LiquidUI?.playSound?.("tap");
  return true;
}

function addDaysStr(dateStr, deltaDays = 1) {
  const m = String(dateStr || "").trim().match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  const base = m
    ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]))
    : new Date();
  base.setDate(base.getDate() + deltaDays);
  const y = base.getFullYear();
  const mon = String(base.getMonth() + 1).padStart(2, "0");
  const d = String(base.getDate()).padStart(2, "0");
  return `${y}-${mon}-${d}`;
}

function isCustomPriceNote(src) {
  return src === "已填实付价" || src === "手动调整";
}

function isLivePriceNote(src) {
  return src === "实时含税价" || src === "飞猪实时价";
}

function renderHotelPlatformLogo(key) {
  if (key === "rollinggo") {
    return `<svg viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient id="rgLogoGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#10b981"/>
          <stop offset="100%" stop-color="#047857"/>
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#rgLogoGrad)"/>
      <path d="M9.5 23V9.5h6.2c3.2 0 5.1 1.7 5.1 4.4 0 2.1-1.2 3.6-3.2 4.1l3.6 5h-3.4l-3.2-4.6h-2.1V23H9.5zm3-7h2.9c1.5 0 2.4-.7 2.4-2s-.9-2-2.4-2h-2.9v4z" fill="#fff"/>
      <path d="M24.2 5.4l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8z" fill="#bbf7d0"/>
    </svg>`;
  }
  if (key === "ctrip") {
    return `<svg viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient id="ctripLogoGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#3ba8ff"/>
          <stop offset="100%" stop-color="#005ce6"/>
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#ctripLogoGrad)"/>
      <path d="M7.5 19.6c1.2-5.4 6.1-9.3 12-9.1 2.2.1 4.1.7 5.8 1.7l-2.6 1.5c1.1 1 1.9 2.3 2.2 3.8-1.6-1-3.4-1.4-5.2-1.1-2.5.4-4.5 1.8-5.9 3.9l2.4 1.6c-2 .9-4.4 1-6.5.2-1.5-.6-2.4-1.4-2.2-2.5z" fill="#fff"/>
      <circle cx="19.8" cy="13.5" r="1.1" fill="#005ce6"/>
      <circle cx="9.6" cy="11.2" r="1.4" fill="#bae6fd" opacity=".9"/>
    </svg>`;
  }
  if (key === "qunar") {
    return `<svg viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient id="qunarLogoGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#19d3c5"/>
          <stop offset="100%" stop-color="#009bb0"/>
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#qunarLogoGrad)"/>
      <path d="M6.8 22.8v-4.7c0-1 .7-1.8 1.6-2l1-.2c.6-2.7 2-4.2 3.4-4.2 1.1 0 1.9.8 2.4 2.1.6-1.4 1.5-2.3 2.7-2.3 1.5 0 2.6 1.4 3.2 3.9.4-.1.9-.4 1.1-1l.9-2.2c.3-.7.9-1.1 1.6-1.1h1.3c.6 0 1 .4 1 1s-.4 1-1 1h-.6l-.8 2.1c-.4 1.1-1.3 1.9-2.5 2.1v5.5h-2.1v-4.2h-1.9v4.2H16v-4.2h-2.6v4.2h-2v-4.2H9.6v4.2H6.8z" fill="#fff"/>
      <circle cx="24.2" cy="12" r=".75" fill="#009bb0"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 32 32" aria-hidden="true">
    <defs>
      <linearGradient id="amapLogoGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#38a6ff"/>
        <stop offset="100%" stop-color="#1565f0"/>
      </linearGradient>
    </defs>
    <rect width="32" height="32" rx="9" fill="url(#amapLogoGrad)"/>
    <path d="M16.2 6.8L8.4 23.6l7.8-3.6 7.8 3.6-7.8-16.8z" fill="#fff"/>
    <path d="M16.2 20l7.8 3.6-2.8-5.9-5 2.3z" fill="#ff5a4f"/>
  </svg>`;
}

function buildHotelLiveLinks(hotel, city, checkInDate) {
  const checkIn = String(checkInDate || "").trim().slice(0, 10) || addDaysStr("", 0);
  const checkOut = addDaysStr(checkIn, 1);
  const name = String(hotel?.name || "").trim();
  const cityClean = String(city || "").trim();
  const items = [];
  if (hotel?.booking_url && /^https?:\/\//i.test(hotel.booking_url)) {
    items.push({
      key: "rollinggo",
      badge: "实",
      name: "RollingGo 实时房源",
      desc: "查看此酒店当日房型、取消政策与含税价",
      url: hotel.booking_url,
    });
  }
  items.push(
    {
      key: "ctrip",
      name: "携程酒店",
      desc: "查看当日房型与实时报价",
      url: `https://hotels.ctrip.com/hotels/list?checkin=${encodeURIComponent(checkIn)}&checkout=${encodeURIComponent(checkOut)}&keyword=${encodeURIComponent(name)}`,
    },
    {
      key: "qunar",
      name: "去哪儿酒店",
      desc: "比对多家渠道实时价格",
      url: `https://hotel.qunar.com/cn/?fromDate=${encodeURIComponent(checkIn)}&toDate=${encodeURIComponent(checkOut)}&q=${encodeURIComponent(`${cityClean} ${name}`.trim())}`,
    },
    {
      key: "amap",
      name: "高德地图详情",
      desc: "看评价、实景与一键预订",
      url: `https://ditu.amap.com/search?query=${encodeURIComponent(name)}&city=${encodeURIComponent(cityClean)}`,
    }
  );
  return { checkIn, checkOut, items };
}

function closeHotelLivePriceMenu(restoreFocus = false) {
  const menu = document.getElementById("hotelLivePriceMenu");
  const prevBtn = hotelLiveMenuOpenBtn;
  if (prevBtn) prevBtn.setAttribute("aria-expanded", "false");
  hotelLiveMenuOpenBtn = null;
  if (menu) {
    menu.hidden = true;
    menu.classList.remove("is-open", "is-up");
    menu.innerHTML = "";
  }
  if (restoreFocus && prevBtn && prevBtn.isConnected) {
    prevBtn.focus({ preventScroll: true });
  }
}

function bindHotelLiveMenuGlobal() {
  if (hotelLiveMenuBound) return;
  hotelLiveMenuBound = true;
  document.addEventListener("pointerdown", (e) => {
    const menu = document.getElementById("hotelLivePriceMenu");
    if (!menu || menu.hidden) return;
    if (menu.contains(e.target)) return;
    if (hotelLiveMenuOpenBtn && hotelLiveMenuOpenBtn.contains(e.target)) return;
    closeHotelLivePriceMenu(false);
  });
  document.addEventListener("keydown", (e) => {
    const menu = document.getElementById("hotelLivePriceMenu");
    if (!menu || menu.hidden) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closeHotelLivePriceMenu(true);
    }
  });
  document.getElementById("panel")?.addEventListener("scroll", () => closeHotelLivePriceMenu(false), { passive: true });
  window.addEventListener("resize", () => closeHotelLivePriceMenu(false), { passive: true });
}

function openHotelLivePriceMenu(triggerBtn, hotel, dayDate) {
  let menu = document.getElementById("hotelLivePriceMenu");
  if (!menu) {
    menu = document.createElement("div");
    menu.id = "hotelLivePriceMenu";
    menu.className = "hotel-live-menu";
    menu.setAttribute("role", "menu");
    menu.hidden = true;
    document.body.appendChild(menu);
  }
  bindHotelLiveMenuGlobal();

  if (hotelLiveMenuOpenBtn === triggerBtn && !menu.hidden) {
    closeHotelLivePriceMenu(false);
    return;
  }
  closeHotelLivePriceMenu(false);

  const city = currentPlan?.city || "";
  const { checkIn, checkOut, items } = buildHotelLiveLinks(hotel, city, dayDate);
  menu.innerHTML = `
    <div class="hotel-live-menu-head">
      <strong>核对 ${esc(checkIn)} 入住 · 1 晚</strong>
      <span>退房 ${esc(checkOut)}</span>
    </div>
    <div class="hotel-live-menu-list">
      ${items
        .map(
          (it) => `
        <a class="hotel-live-menu-item" role="menuitem" href="${esc(it.url)}" target="_blank" rel="noopener noreferrer">
          <span class="hotel-live-badge">${renderHotelPlatformLogo(it.key)}</span>
          <span class="hotel-live-item-body">
            <b>${esc(it.name)}</b>
            <small>${esc(it.desc)}</small>
          </span>
          <span class="hotel-live-arrow">${icon("externalLink")}</span>
        </a>`
        )
        .join("")}
    </div>
    <div class="hotel-live-menu-foot">查到真实底价后，直接改回左侧输入框即可重算预算</div>`;

  menu.querySelectorAll(".hotel-live-menu-item").forEach((a) =>
    a.addEventListener("click", () => {
      window.LiquidUI?.playSound?.("tap");
      setTimeout(() => closeHotelLivePriceMenu(false), 120);
    })
  );

  menu.hidden = false;
  const rect = triggerBtn.getBoundingClientRect();
  const menuW = Math.min(286, window.innerWidth - 16);
  menu.style.width = `${menuW}px`;
  const menuH = menu.offsetHeight || 220;
  const spaceBelow = window.innerHeight - rect.bottom - 10;
  const spaceAbove = rect.top - 10;
  const openUp = spaceBelow < menuH && spaceAbove > spaceBelow;
  const top = openUp
    ? Math.max(8, rect.top - menuH - 6)
    : Math.min(window.innerHeight - menuH - 8, rect.bottom + 6);
  const left = Math.max(8, Math.min(window.innerWidth - menuW - 8, rect.right - menuW));

  menu.style.top = `${Math.round(top)}px`;
  menu.style.left = `${Math.round(left)}px`;
  menu.classList.toggle("is-up", openUp);
  menu.classList.remove("is-open");
  void menu.offsetWidth;
  menu.classList.add("is-open");

  triggerBtn.setAttribute("aria-expanded", "true");
  hotelLiveMenuOpenBtn = triggerBtn;
  window.LiquidUI?.playSound?.("tick");
}

let mapSyncHideTimer = 0;

function setMapSyncBadge(visible, text = "正在匹配真实道路…", opts = {}) {
  const el = document.getElementById("mapSyncBadge");
  if (!el) return;
  if (mapSyncHideTimer) {
    window.clearTimeout(mapSyncHideTimer);
    mapSyncHideTimer = 0;
  }
  const txtEl = document.getElementById("mapSyncText");
  if (txtEl && text) txtEl.textContent = text;
  el.classList.toggle("is-hint", Boolean(visible && opts.hint));
  el.hidden = !visible;
  if (visible && opts.autoHideMs > 0) {
    mapSyncHideTimer = window.setTimeout(() => {
      mapSyncHideTimer = 0;
      el.hidden = true;
      el.classList.remove("is-hint");
    }, opts.autoHideMs);
  }
}

/* ------------------------------------------------------------------ */
/* init                                                                */
/* ------------------------------------------------------------------ */
function getNextMondayStr() {
  const d = new Date();
  const diff = (8 - d.getDay()) % 7 || 7;
  d.setDate(d.getDate() + diff);
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function getRuntimeKeys() {
  try {
    return JSON.parse(sessionStorage.getItem("nodetour_runtime_keys") || "{}");
  } catch {
    return {};
  }
}

async function initApp() {
  document.getElementById("dateInput").value = getNextMondayStr();
  bindEvents();
  syncGroupedControlsUI();
  window.LiquidUI?.initAll();
  initHomeCardsDeck();
  renderHomeVectorMap();
  const repoUrl = SHOWCASE_CFG.projectUrl || "https://gitee.com/wuchuanlei310/travel-planning-assistant";
  const repoLinkEl = document.getElementById("projectHomeLink");
  if (repoLinkEl) repoLinkEl.href = repoUrl;
  const staticRepoEl = document.getElementById("staticNoticeRepoLink");
  if (staticRepoEl) staticRepoEl.href = repoUrl;
  initShowcaseMenu();

  if (!isStaticShowcaseMode) {
    try {
      const res = await fetch("/api/config/status");
      if (res.ok) {
        serverConfig = await res.json();
      } else if (Array.isArray(window.SHOWCASE_PLANS) && window.SHOWCASE_PLANS.length) {
        isStaticShowcaseMode = true;
      }
    } catch (e) {
      if (Array.isArray(window.SHOWCASE_PLANS) && window.SHOWCASE_PLANS.length) {
        isStaticShowcaseMode = true;
      } else {
        console.warn("Failed to load config status", e);
      }
    }
  }

  const rk = getRuntimeKeys();
  if (rk.amap_js_key && rk.amap_js_security_code) {
    loadAmapScript(rk.amap_js_key, rk.amap_js_security_code);
  } else if (!isStaticShowcaseMode && serverConfig?.has_amap_js_key && serverConfig?.amap_js_key) {
    loadAmapScript(serverConfig.amap_js_key);
  } else if (isStaticShowcaseMode && SHOWCASE_CFG.amapJsKey) {
    loadAmapScript(SHOWCASE_CFG.amapJsKey, "", { noProxy: true });
  }
  updateModeBadge();
  await loadHistoryList();
}

function updateModeBadge() {
  const rk = getRuntimeKeys();
  const hasLlm = Boolean(rk.llm_api_key || serverConfig?.has_llm_key);
  const hasAmap = Boolean(rk.amap_web_key || serverConfig?.has_amap_web_key);
  const badge = document.getElementById("modeBadge");
  if (isStaticShowcaseMode) {
    badge.className = "status live";
    badge.querySelector(".status-text").textContent = "在线演示";
    badge.title = "当前为纯静态在线展示版，点击右上角「规划示例」可完整体验";
    return;
  }
  const live = hasLlm && hasAmap;
  badge.className = "status " + (live ? "live" : "demo");
  badge.querySelector(".status-text").textContent = live ? "实时数据" : "演示数据";
  badge.title = live ? "已连接大模型与高德地图" : "未配置接口，使用内置的杭州 / 西安 / 成都数据";
}

function loadAmapScript(jsKey, customSecurityCode = "", opts = {}) {
  if (amapLoaded || !jsKey) return;
  if (customSecurityCode) {
    window._AMapSecurityConfig = { securityJsCode: customSecurityCode };
  } else if (!opts.noProxy) {
    window._AMapSecurityConfig = { serviceHost: window.location.origin + "/_AMapService" };
  } else {
    try {
      delete window._AMapSecurityConfig;
    } catch {
      window._AMapSecurityConfig = undefined;
    }
  }
  const s = document.createElement("script");
  s.src = `https://webapi.amap.com/maps?v=2.0&key=${encodeURIComponent(jsKey)}`;
  s.onload = () => {
    amapLoaded = true;
    ensureAmap();
    if (currentPlan) renderMap();
  };
  document.head.appendChild(s);
}

function syncLandmarkBtnState() {
  const btn = document.getElementById("btnMapLandmarks");
  if (!btn) return;
  btn.classList.toggle("is-on", showMapLandmarks);
  btn.setAttribute("aria-pressed", String(showMapLandmarks));
  const label = showMapLandmarks ? "隐藏底图建筑与地标" : "显示底图建筑与地标";
  btn.title = label;
  btn.setAttribute("aria-label", label);
}

function syncAmapFeatures() {
  if (!amapInstance || typeof amapInstance.setFeatures !== "function") return;
  const inPlan = Boolean(currentPlan) || document.body.classList.contains("has-plan");
  const features =
    inPlan && !showMapLandmarks
      ? ["bg", "road", "building"]
      : ["bg", "road", "building", "point"];
  try {
    amapInstance.setFeatures(features);
  } catch {}
}

function applyAmapStyle(styleKey) {
  currentMapStyle = styleKey === "normal" ? "normal" : "whitesmoke";
  document.querySelectorAll("#mapStyleToggle [data-mapstyle]").forEach((btn) => {
    const on = btn.dataset.mapstyle === currentMapStyle;
    btn.classList.toggle("on", on);
    btn.setAttribute("aria-pressed", String(on));
  });
  if (!amapInstance || !window.AMap) return;
  amapInstance.setMapStyle(`amap://styles/${currentMapStyle}`);
  syncAmapFeatures();
}

function ensureAmap() {
  if (!window.AMap) return;
  if (amapInstance) return;
  const container = document.getElementById("mapContainer");
  container.innerHTML = "";
  amapInstance = new window.AMap.Map(container, {
    zoom: 4.3,
    center: [103.5, 35.5],
    mapStyle: "amap://styles/whitesmoke",
    resizeEnable: true,
  });
  amapInstance.on("click", () => {
    if (performance.now() - lastMarkerClickAt < 140) return;
    if (!currentPlan) return;
    const hadSel = Boolean(selectedSpotId || selectedHotelKey || selectedHubKey);
    closeAmapPopup();
    if (hadSel) {
      selectedSpotId = null;
      selectedHotelKey = null;
      selectedHubKey = null;
      renderLeftDetails();
      renderMap({ fitMode: "none" });
    }
  });
  applyAmapStyle(currentMapStyle);
  if (!currentPlan && !document.body.classList.contains("has-plan")) {
    renderHomeMapCityBadges();
  }
}

function setHomeCardsVisible(visible) {
  const overlay = document.getElementById("homeCardsOverlay");
  if (!overlay) return;
  overlay.hidden = !visible;
  if (visible) {
    window.HomeCardsDeck?.resume();
  } else {
    window.HomeCardsDeck?.pause();
  }
}

function clearHomeMapCityBadges() {
  if (amapInstance && homeCityMarkers.size) {
    try {
      amapInstance.remove(Array.from(homeCityMarkers.values()).map((x) => x.marker));
    } catch (err) {
      console.warn("clearHomeMapCityBadges failed", err);
    }
  }
  homeCityMarkers.clear();
}

function refreshHomeMapCityCollision() {
  if (!amapInstance || !window.AMap || currentPlan || document.body.classList.contains("has-plan")) return;
  if (!homeCityMarkers.size) return;

  const zoom = Number(amapInstance.getZoom?.() || 4.5);
  const vw = window.innerWidth || 1440;
  const vh = window.innerHeight || 900;
  const isDesktop = vw >= 1024;
  const leftSafe = isDesktop ? Math.min(524, vw * 0.44) : 20;
  const rightSafe = isDesktop ? vw - (vw >= 1360 ? 378 : vw >= 1181 ? 308 : 252) : vw - 20;
  const topSafe = 66;
  const botSafe = vh - 24;
  const minDist = zoom >= 7.2 ? 32 : zoom >= 5.8 ? 40 : 48;

  const priorityRank = new Map(HOME_MAP_PRIORITY.map((id, idx) => [id, idx]));
  const entries = Array.from(homeCityMarkers.values()).sort((a, b) => {
    const aKey = a.card.id === activeHomeCityId ? -2 : a.card.id === selectedHomeCityId ? -1 : priorityRank.get(a.card.id) ?? 99;
    const bKey = b.card.id === activeHomeCityId ? -2 : b.card.id === selectedHomeCityId ? -1 : priorityRank.get(b.card.id) ?? 99;
    return aKey - bKey;
  });

  const placed = [];
  entries.forEach((entry) => {
    const { marker, card, el } = entry;
    const pt = amapInstance.lngLatToContainer([card.lng, card.lat]);
    if (!pt || !Number.isFinite(pt.x) || !Number.isFinite(pt.y)) {
      marker.hide();
      return;
    }

    const isPriority = card.id === activeHomeCityId || card.id === selectedHomeCityId;
    const outOfBounds = pt.x < leftSafe || pt.x > rightSafe || pt.y < topSafe || pt.y > botSafe;
    const collides = placed.some((p) => Math.hypot(p.x - pt.x, p.y - pt.y) < minDist);

    if ((outOfBounds || collides) && !isPriority) {
      marker.hide();
      el.classList.remove("is-active");
      return;
    }

    placed.push({ x: pt.x, y: pt.y });
    if (!document.body.classList.contains("in-landing")) {
      const avatarImg = el.querySelector(".mcb-avatar");
      if (avatarImg && avatarImg.dataset.src && avatarImg.dataset.loaded !== "1") {
        avatarImg.src = avatarImg.dataset.src;
        avatarImg.dataset.loaded = "1";
        avatarImg.removeAttribute("data-src");
      }
    }
    marker.show();
    const isActive = card.id === activeHomeCityId || card.id === selectedHomeCityId;
    el.classList.toggle("is-active", isActive);
    marker.setzIndex(isActive ? 160 : 100);
  });
}

function renderHomeMapCityBadges() {
  if (!amapInstance || !window.AMap || currentPlan || document.body.classList.contains("has-plan")) return;
  clearHomeMapCityBadges();

  const cards = Array.isArray(window.HOME_CITY_CARDS) ? window.HOME_CITY_CARDS : [];
  if (!cards.length) return;

  const markers = [];
  cards.forEach((card) => {
    if (!Number.isFinite(card.lng) || !Number.isFinite(card.lat)) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "map-city-badge";
    btn.setAttribute("aria-label", `${card.city}：点击查看城市特色海报`);
    const thumbSrc = card.thumb || card.image;
    btn.innerHTML =
      `<span class="mcb-avatar-wrap" style="background:${card.fallbackGradient || "#ffffff"}">` +
        `<i class="mcb-ring" aria-hidden="true"></i>` +
        `<img class="mcb-avatar" data-src="${esc(thumbSrc)}" alt="${esc(card.city)}" loading="lazy" decoding="async" />` +
      `</span>` +
      `<span class="mcb-label">${esc(card.city)}</span>`;

    const img = btn.querySelector(".mcb-avatar");
    if (img) {
      img.addEventListener("error", () => {
        img.hidden = true;
      });
    }

    const marker = new window.AMap.Marker({
      position: [card.lng, card.lat],
      content: btn,
      anchor: "bottom-center",
      zIndex: 100,
    });

    btn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      window.HomeCardsDeck?.openCity(card.id);
    });
    btn.addEventListener("mouseenter", () => {
      marker.setzIndex(190);
      window.LiquidUI?.playSound?.("tick", 0.7);
    });
    btn.addEventListener("mouseleave", () => {
      const isAct = card.id === activeHomeCityId || card.id === selectedHomeCityId;
      marker.setzIndex(isAct ? 160 : 100);
    });

    homeCityMarkers.set(card.id, { marker, card, el: btn });
    markers.push(marker);
  });

  if (markers.length) {
    amapInstance.add(markers);
  }

  if (!homeMapEventsBound) {
    homeMapEventsBound = true;
    amapInstance.on("zoomend", refreshHomeMapCityCollision);
    amapInstance.on("moveend", refreshHomeMapCityCollision);
    window.addEventListener("resize", refreshHomeMapCityCollision);
  }

  refreshHomeMapCityCollision();
}

function setActiveHomeMapCity(card) {
  if (!card?.id) return;
  activeHomeCityId = card.id;
  if (homeCityMarkers.size && !currentPlan && !document.body.classList.contains("has-plan")) {
    refreshHomeMapCityCollision();
  }
}

function focusHomeMapCity(card) {
  if (!card || !amapInstance || !window.AMap) return;
  if (!Number.isFinite(card.lng) || !Number.isFinite(card.lat)) return;
  try {
    if (homePinMarker) {
      amapInstance.remove(homePinMarker);
      homePinMarker = null;
    }
    amapInstance.setZoomAndCenter(10, [card.lng, card.lat], false, 700);
    if (homeCityMarkers.has(card.id)) {
      selectedHomeCityId = card.id;
      activeHomeCityId = card.id;
      refreshHomeMapCityCollision();
      return;
    }
    homePinMarker = new window.AMap.Marker({
      position: [card.lng, card.lat],
      content: `<div class="home-city-pin"><i></i><span>${esc(card.city)}</span></div>`,
      offset: new window.AMap.Pixel(-8, -8),
      zIndex: 120,
    });
    amapInstance.add(homePinMarker);
  } catch (err) {
    console.warn("focusHomeMapCity failed", err);
  }
}

function applyHomeCardDestination(card) {
  if (!card) return;

  const cityEl = document.getElementById("cityInput");
  if (cityEl) {
    cityEl.value = card.city || "";
    setFieldInvalid(cityEl, false);
  }

  const hint = document.getElementById("formValidationHint");
  if (hint && !hint.hidden) validatePlanForm(true);

  const destCell = document.querySelector(".route-cell-dest");
  if (destCell) {
    destCell.classList.remove("is-flash");
    void destCell.offsetWidth;
    destCell.classList.add("is-flash");
    setTimeout(() => destCell.classList.remove("is-flash"), 650);
  }

  const cb = document.getElementById("composerBody");
  if (cb) {
    cb.scrollTo({ top: 0, behavior: "smooth" });
  }
  requestAnimationFrame(updateComposerScrollEdges);

  focusHomeMapCity(card);
}

function initHomeCardsDeck() {
  const overlay = document.getElementById("homeCardsOverlay");
  if (!overlay || !window.HomeCardsDeck) return;
  const inLanding = document.body.classList.contains("in-landing");
  window.HomeCardsDeck.mount(overlay, {
    autoplay: true,
    paused: inLanding,
    onSelectDestination: (card) => applyHomeCardDestination(card),
    onCardFocus: (card) => setActiveHomeMapCity(card),
    onSound: (type) => {
      if (type === "tick") window.LiquidUI?.playSound?.("tick", 0.55);
      else if (type === "tap") window.LiquidUI?.playSound?.("tap");
    },
  });
}

window.enterPlannerFromLanding = function enterPlannerFromLanding(cityCard = null) {
  if (!currentPlan && !document.body.classList.contains("has-plan")) {
    setHomeCardsVisible(true);
    refreshHomeMapCityCollision();
  }
  if (amapInstance) {
    setTimeout(() => {
      try {
        amapInstance.resize();
        refreshHomeMapCityCollision();
      } catch (_) {}
    }, 60);
  }
  requestAnimationFrame(() => {
    updateComposerScrollEdges();
    window.LiquidUI?.syncAll?.();
  });
  if (cityCard) {
    setTimeout(() => {
      applyHomeCardDestination(cityCard);
    }, 90);
  }
};

function renderHomeVectorMap() {
  if (amapInstance) return;
  const container = document.getElementById("mapContainer");
  const hubs = [
    { name: "北京", lng: 116.4, lat: 39.9 },
    { name: "上海", lng: 121.47, lat: 31.23 },
    { name: "杭州", lng: 120.16, lat: 30.27 },
    { name: "南京", lng: 118.8, lat: 32.06 },
    { name: "西安", lng: 108.94, lat: 34.34 },
    { name: "成都", lng: 104.07, lat: 30.57 },
    { name: "重庆", lng: 106.55, lat: 29.56 },
    { name: "武汉", lng: 114.3, lat: 30.59 },
    { name: "广州", lng: 113.26, lat: 23.13 },
    { name: "三亚", lng: 109.51, lat: 18.25 },
    { name: "昆明", lng: 102.83, lat: 24.88 },
  ];
  const routes = [
    ["北京", "西安"], ["上海", "杭州"], ["重庆", "成都"], ["上海", "西安"],
    ["武汉", "杭州"], ["西安", "成都"], ["广州", "三亚"], ["成都", "昆明"],
  ];
  const W = 1200, H = 760;
  const minLng = 94, maxLng = 128, minLat = 15, maxLat = 45;
  const proj = (lng, lat) => [
    +(80 + ((lng - minLng) / (maxLng - minLng)) * (W - 160)).toFixed(1),
    +(H - 70 - ((lat - minLat) / (maxLat - minLat)) * (H - 140)).toFixed(1),
  ];
  const byName = Object.fromEntries(hubs.map((h) => [h.name, proj(h.lng, h.lat)]));
  let grid = "";
  for (let i = 1; i < 12; i++) grid += `<line x1="${(W / 12) * i}" y1="0" x2="${(W / 12) * i}" y2="${H}" stroke="#dde5ec" stroke-width="1"/>`;
  for (let i = 1; i < 8; i++) grid += `<line x1="0" y1="${(H / 8) * i}" x2="${W}" y2="${(H / 8) * i}" stroke="#dde5ec" stroke-width="1"/>`;
  const arcs = routes
    .map(([a, b], idx) => {
      const p1 = byName[a], p2 = byName[b];
      if (!p1 || !p2) return "";
      const mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2;
      const dx = p2[0] - p1[0], dy = p2[1] - p1[1];
      const cx = mx - dy * (idx % 2 ? 0.18 : -0.18);
      const cy = my + dx * (idx % 2 ? 0.18 : -0.18);
      return `<path d="M ${p1[0]} ${p1[1]} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${p2[0]} ${p2[1]}" fill="none" stroke="#0d6e68" stroke-width="2" stroke-dasharray="5 5" opacity="0.32"/>`;
    })
    .join("");
  const dots = hubs
    .map((h) => {
      const [x, y] = byName[h.name];
      const hi = ["杭州", "西安", "成都", "上海", "北京"].includes(h.name);
      return `<g>
        ${hi ? `<circle cx="${x}" cy="${y}" r="12" fill="#0d6e68" opacity="0.12"/>` : ""}
        <circle cx="${x}" cy="${y}" r="${hi ? 5.5 : 4}" fill="${hi ? "#0d6e68" : "#64748b"}" stroke="#fff" stroke-width="2"/>
        <text x="${x + 10}" y="${y + 4}" fill="#475569" font-size="12" font-weight="${hi ? "600" : "500"}">${esc(h.name)}</text>
      </g>`;
    })
    .join("");
  container.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%;display:block;background:#eef3f7;stroke:none">${grid}${arcs}${dots}</svg>`;
}

/* ------------------------------------------------------------------ */
/* events                                                              */
/* ------------------------------------------------------------------ */
function syncCompanionInput() {
  const active = Array.from(document.querySelectorAll("#companionTags .chip.on")).map((el) => el.dataset.val);
  document.getElementById("companionInput").value = active.length ? active.join(" · ") : "常规自由行";
}

function setCompanion(val) {
  const s = String(val || "");
  document.querySelectorAll("#companionTags .chip").forEach((el) => {
    const key = el.dataset.val;
    const on = Boolean(key && s.includes(key));
    el.classList.toggle("on", on);
    el.setAttribute("aria-pressed", String(on));
  });
  syncCompanionInput();
}

function setPace(val) {
  const safe = ["relaxed", "balanced", "packed"].includes(val) ? val : "balanced";
  document.getElementById("paceInput").value = safe;
  document.querySelectorAll("#paceSeg button").forEach((b) => {
    const on = b.dataset.pace === safe;
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", String(on));
  });
  window.LiquidUI?.syncSegments(true);
}

function setResultTab(tabKey) {
  activeResultTab = tabKey === "budget" ? "budget" : "itinerary";
  const tabIt = document.getElementById("tabBtnItinerary");
  const tabBg = document.getElementById("tabBtnBudget");
  const panIt = document.getElementById("panelItinerary");
  const panBg = document.getElementById("panelBudget");
  const isIt = activeResultTab === "itinerary";
  if (tabIt && tabBg && panIt && panBg) {
    tabIt.setAttribute("aria-selected", String(isIt));
    tabIt.setAttribute("tabindex", isIt ? "0" : "-1");
    tabBg.setAttribute("aria-selected", String(!isIt));
    tabBg.setAttribute("tabindex", isIt ? "-1" : "0");
    panIt.hidden = !isIt;
    panBg.hidden = isIt;
  }
  window.LiquidUI?.syncSegments(true);
  updateBackBtnLabel();
}

function getBackStep() {
  if (!currentPlan) {
    return { label: "返回主页", run: () => returnToHome() };
  }
  if ((activeView === "outbound" || activeView === "inbound") && currentPlan.intercity) {
    return {
      label: "返回当日行程",
      run: () => {
        activeView = "day";
        selectedSpotId = null;
        selectedHotelKey = null;
        selectedHubKey = null;
        renderRibbon();
        renderLeftDetails();
        renderMap();
      },
    };
  }
  if (activeResultTab === "budget") {
    return {
      label: "返回时间轴",
      run: () => setResultTab("itinerary"),
    };
  }
  if (mapScope === "all") {
    return {
      label: "返回当天",
      run: () => document.getElementById("btnScopeDay")?.click(),
    };
  }
  if (activeDayIdx > 0) {
    return {
      label: "返回第1天",
      run: () => activateDayTab(0),
    };
  }
  return {
    label: "返回主页",
    run: () => returnToHome(),
  };
}

function updateBackBtnLabel() {
  const btn = document.getElementById("backHomeBtn");
  if (!btn) return;
  const { label } = getBackStep();
  const span = btn.querySelector("span");
  if (span) span.textContent = label;
  btn.title = label;
  btn.setAttribute("aria-label", label);
}

function splitPlaceList(raw) {
  return String(raw || "")
    .split(/[、,，;；\n]+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 2);
}

function syncDateDisplay() {
  const input = document.getElementById("dateInput");
  const mainEl = document.getElementById("dateMainText");
  const weekEl = document.getElementById("dateWeekText");
  if (!input || !mainEl || !weekEl) return;
  const val = String(input.value || "").trim();
  const m = val.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) {
    mainEl.textContent = "选择日期";
    weekEl.textContent = "";
    return;
  }
  const y = Number(m[1]);
  const mon = Number(m[2]);
  const day = Number(m[3]);
  const dt = new Date(y, mon - 1, day);
  if (Number.isNaN(dt.getTime())) {
    mainEl.textContent = val;
    weekEl.textContent = "";
    return;
  }
  const weeks = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
  const nowYear = new Date().getFullYear();
  const p = (n) => String(n).padStart(2, "0");
  mainEl.textContent = y !== nowYear ? `${y}年${mon}月${p(day)}日` : `${mon}月${p(day)}日`;
  weekEl.textContent = `· ${weeks[dt.getDay()]}`;
}

function syncSelectDisplay(inputId) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const min = Number(input.dataset.min || 1);
  const max = Number(input.dataset.max || 7);
  const raw = Math.round(Number(input.value) || min);
  const val = Math.max(min, Math.min(max, raw));
  input.value = String(val);

  const valElId = inputId === "daysInput" ? "daysValText" : "travelersValText";
  const valEl = document.getElementById(valElId);
  if (valEl) valEl.textContent = String(val);
}

function syncGroupedControlsUI() {
  syncDateDisplay();
  syncSelectDisplay("daysInput");
  syncSelectDisplay("travelersInput");
}

const appleSelectState = { openBtn: null, inputId: "", activeIdx: 0 };

function getAppleSelectOptions() {
  const menu = document.getElementById("appleSelectMenu");
  return menu ? Array.from(menu.querySelectorAll(".apple-select-opt")) : [];
}

function setAppleSelectActiveIdx(idx, options = {}) {
  const { playTick = false } = options;
  const opts = getAppleSelectOptions();
  if (!opts.length) return;
  const next = Math.max(0, Math.min(opts.length - 1, idx));
  const changed = next !== appleSelectState.activeIdx;
  appleSelectState.activeIdx = next;
  opts.forEach((opt, i) => opt.classList.toggle("is-active", i === next));
  opts[next]?.scrollIntoView({ block: "nearest" });
  if (playTick && changed) {
    const ratio = opts.length > 1 ? next / (opts.length - 1) : 0.5;
    window.LiquidUI?.playSound?.("tick", ratio);
  }
}

function bindAppleSelectMenuInteractions(menu) {
  if (!menu || menu.dataset.bound === "1") return;
  menu.dataset.bound = "1";

  menu.addEventListener("pointermove", (ev) => {
    if (ev.pointerType === "touch") return;
    const opt = ev.target.closest(".apple-select-opt");
    if (!opt || !menu.contains(opt)) return;
    const opts = getAppleSelectOptions();
    const idx = opts.indexOf(opt);
    if (idx >= 0) setAppleSelectActiveIdx(idx, { playTick: true });
  });

  menu.addEventListener(
    "touchmove",
    (ev) => {
      const t = ev.touches?.[0];
      if (!t) return;
      const opt = document.elementFromPoint(t.clientX, t.clientY)?.closest(".apple-select-opt");
      if (!opt || !menu.contains(opt)) return;
      const opts = getAppleSelectOptions();
      const idx = opts.indexOf(opt);
      if (idx >= 0) setAppleSelectActiveIdx(idx, { playTick: true });
    },
    { passive: true }
  );

  menu.addEventListener("click", (ev) => {
    const opt = ev.target.closest(".apple-select-opt");
    if (!opt || !menu.contains(opt)) return;
    ev.stopPropagation();
    selectAppleOption(opt.dataset.optVal);
  });
}

function closeAppleSelect(restoreFocus = false) {
  const menu = document.getElementById("appleSelectMenu");
  const prevBtn = appleSelectState.openBtn;
  if (prevBtn) prevBtn.setAttribute("aria-expanded", "false");
  appleSelectState.openBtn = null;
  appleSelectState.inputId = "";
  appleSelectState.activeIdx = 0;
  if (menu) {
    menu.hidden = true;
    menu.classList.remove("is-open", "is-up");
    menu.innerHTML = "";
  }
  if (restoreFocus && prevBtn && prevBtn.isConnected) {
    prevBtn.focus({ preventScroll: true });
  }
}

function selectAppleOption(val) {
  const inputId = appleSelectState.inputId;
  const input = inputId ? document.getElementById(inputId) : null;
  if (input) {
    input.value = String(val);
    syncSelectDisplay(inputId);
    setFieldInvalid(input, false);
    const hint = document.getElementById("formValidationHint");
    if (hint && !hint.hidden) validatePlanForm(true);
  }
  window.LiquidUI?.playSound?.("tap");
  closeAppleSelect(true);
}

function openAppleSelect(triggerBtn) {
  const menu = document.getElementById("appleSelectMenu");
  if (!triggerBtn || !menu) return;
  if (appleSelectState.openBtn === triggerBtn && !menu.hidden) {
    closeAppleSelect(false);
    return;
  }
  closeAppleSelect(false);

  const inputId = triggerBtn.dataset.selectInput;
  const unit = triggerBtn.dataset.selectUnit || "";
  const input = document.getElementById(inputId);
  if (!input) return;

  const min = Number(triggerBtn.dataset.min || input.dataset.min || 1);
  const max = Number(triggerBtn.dataset.max || input.dataset.max || 7);
  const cur = Math.max(min, Math.min(max, Math.round(Number(input.value) || min)));

  let html = "";
  let selectedIdx = 0;
  for (let v = min; v <= max; v += 1) {
    const isSel = v === cur;
    if (isSel) selectedIdx = v - min;
    html += `<button type="button" class="apple-select-opt${isSel ? " is-active" : ""}" role="option" data-opt-val="${v}" aria-selected="${isSel}">
      <span>${v} ${esc(unit)}</span>
      ${icon("check")}
    </button>`;
  }
  menu.innerHTML = html;

  const cellRect = (triggerBtn.closest(".grouped-cell") || triggerBtn).getBoundingClientRect();
  const menuW = Math.max(150, Math.round(cellRect.width));
  menu.style.width = `${menuW}px`;
  menu.hidden = false;

  const menuH = Math.min(268, menu.scrollHeight || 220);
  const spaceBelow = window.innerHeight - cellRect.bottom - 10;
  const spaceAbove = cellRect.top - 10;
  const openUp = spaceBelow < menuH && spaceAbove > spaceBelow;

  const top = openUp
    ? Math.max(8, cellRect.top - menuH - 6)
    : Math.min(window.innerHeight - menuH - 8, cellRect.bottom + 6);
  const left = Math.max(8, Math.min(window.innerWidth - menuW - 8, cellRect.left));

  menu.style.top = `${Math.round(top)}px`;
  menu.style.left = `${Math.round(left)}px`;
  menu.classList.toggle("is-up", openUp);
  menu.classList.remove("is-open");
  void menu.offsetWidth;
  menu.classList.add("is-open");

  triggerBtn.setAttribute("aria-expanded", "true");
  appleSelectState.openBtn = triggerBtn;
  appleSelectState.inputId = inputId;
  appleSelectState.activeIdx = selectedIdx;

  bindAppleSelectMenuInteractions(menu);

  requestAnimationFrame(() => {
    const opts = getAppleSelectOptions();
    opts[selectedIdx]?.scrollIntoView({ block: "nearest" });
  });
}

function updateComposerScrollEdges() {
  const composer = document.getElementById("composer");
  const body = document.getElementById("composerBody");
  if (!composer || !body || document.body.classList.contains("has-plan") || composer.hidden) {
    composer?.classList.remove("has-scroll-top", "has-scroll-bottom");
    return;
  }
  const canScroll = body.scrollHeight - body.clientHeight > 4;
  composer.classList.toggle("has-scroll-top", canScroll && body.scrollTop > 4);
  composer.classList.toggle("has-scroll-bottom", canScroll && body.scrollTop + body.clientHeight < body.scrollHeight - 4);
}

function setFieldInvalid(el, bad) {
  el?.closest(".route-cell, .grouped-cell")?.classList.toggle("is-invalid", Boolean(bad));
}

function validatePlanForm(showMessage = true) {
  const depEl = document.getElementById("departureCityInput");
  const destEl = document.getElementById("cityInput");
  const dateEl = document.getElementById("dateInput");
  const budgetEl = document.getElementById("budgetInput");
  const travelersEl = document.getElementById("travelersInput");
  const hintEl = document.getElementById("formValidationHint");

  const errors = [];
  const depBad = !depEl.value.trim();
  const destBad = !destEl.value.trim();
  const dateBad = !dateEl.value;
  const budgetVal = Number(budgetEl.value);
  const budgetBad = !Number.isFinite(budgetVal) || budgetVal < 100;
  const travVal = Number(travelersEl.value);
  const travBad = !Number.isInteger(travVal) || travVal < 1 || travVal > 7;

  setFieldInvalid(depEl, depBad);
  setFieldInvalid(destEl, destBad);
  setFieldInvalid(dateEl, dateBad);
  setFieldInvalid(budgetEl, budgetBad);
  setFieldInvalid(travelersEl, travBad);

  if (depBad) errors.push({ el: depEl, msg: "请填写出发城市" });
  if (destBad) errors.push({ el: destEl, msg: "请填写目的城市" });
  if (dateBad) errors.push({ el: dateEl, msg: "请选择出发日期" });
  if (budgetBad) errors.push({ el: budgetEl, msg: "总预算需不少于 ¥100" });
  if (travBad) errors.push({ el: travelersEl, msg: "出行人数需为 1–7 位整数" });

  if (hintEl) {
    if (showMessage && errors.length > 0) {
      hintEl.textContent = errors[0].msg;
      hintEl.hidden = false;
    } else if (errors.length === 0) {
      hintEl.hidden = true;
      hintEl.textContent = "";
    }
  }
  if (showMessage && errors.length > 0) {
    const first = errors[0].el;
    const focusEl =
      first.type === "hidden"
        ? document.querySelector(`.cell-select-trigger[data-select-input="${first.id}"]`) || first
        : first;
    focusEl.closest(".route-cell, .grouped-cell")?.scrollIntoView?.({ block: "nearest", behavior: "smooth" });
    focusEl.focus?.();
  }
  return errors.length === 0;
}

function bindEvents() {
  const depInput = document.getElementById("departureCityInput");
  const destInput = document.getElementById("cityInput");
  const retInput = document.getElementById("returnCityInput");
  const dateInput = document.getElementById("dateInput");
  const budgetInput = document.getElementById("budgetInput");
  const travelersInput = document.getElementById("travelersInput");
  const composerBody = document.getElementById("composerBody");

  // 返回城市独立填写：不再随出发城市自动同步，留空时提交阶段按「同出发」处理
  [depInput, destInput, dateInput, budgetInput, travelersInput].forEach((el) => {
    el?.addEventListener("input", () => {
      if (el === dateInput) syncDateDisplay();
      setFieldInvalid(el, false);
      const hint = document.getElementById("formValidationHint");
      if (hint && !hint.hidden) validatePlanForm(true);
    });
  });

  dateInput?.addEventListener("change", () => {
    syncDateDisplay();
    setFieldInvalid(dateInput, false);
    const hint = document.getElementById("formValidationHint");
    if (hint && !hint.hidden) validatePlanForm(true);
  });

  document.getElementById("dateCell")?.addEventListener("click", () => {
    if (typeof dateInput?.showPicker === "function") {
      try {
        dateInput.showPicker();
      } catch {}
    } else {
      dateInput?.focus();
    }
  });

  document.querySelectorAll(".cell-select-trigger[data-select-input]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      openAppleSelect(btn);
    });
    btn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter" || e.key === " ") {
        if (appleSelectState.openBtn !== btn) {
          e.preventDefault();
          openAppleSelect(btn);
        }
      }
    });
  });

  document.addEventListener("pointerdown", (e) => {
    if (!appleSelectState.openBtn) return;
    const menu = document.getElementById("appleSelectMenu");
    if (menu?.contains(e.target) || appleSelectState.openBtn.contains(e.target)) return;
    closeAppleSelect(false);
  });

  composerBody?.addEventListener("scroll", () => {
    if (appleSelectState.openBtn) closeAppleSelect(false);
  }, { passive: true });

  window.addEventListener("resize", () => {
    if (appleSelectState.openBtn) closeAppleSelect(false);
  });

  document.querySelectorAll("#prefTags .chip").forEach((el) =>
    el.addEventListener("click", () => {
      const on = !el.classList.contains("on");
      el.classList.toggle("on", on);
      el.setAttribute("aria-pressed", String(on));
    })
  );
  document.querySelectorAll("#companionTags .chip").forEach((el) =>
    el.addEventListener("click", () => {
      const turningOn = !el.classList.contains("on");
      el.classList.toggle("on", turningOn);
      el.setAttribute("aria-pressed", String(turningOn));
      if (turningOn) {
        const val = el.dataset.val;
        if (val === "特种兵") {
          const r = document.querySelector('#companionTags .chip[data-val="松弛"]');
          r?.classList.remove("on");
          r?.setAttribute("aria-pressed", "false");
        } else if (val === "松弛") {
          const r = document.querySelector('#companionTags .chip[data-val="特种兵"]');
          r?.classList.remove("on");
          r?.setAttribute("aria-pressed", "false");
        }
      }
      syncCompanionInput();
    })
  );
  document.querySelectorAll("#paceSeg button").forEach((b) => b.addEventListener("click", () => setPace(b.dataset.pace)));

  // Toggle interruptible spring collapse for advanced constraint fields
  const advBox = document.getElementById("advancedFields");
  const advBtn = document.getElementById("toggleAdvancedBtn");
  advBtn.addEventListener("click", () => {
    const willOpen = !advBox.classList.contains("is-open");
    advBox.classList.toggle("is-open", willOpen);
    advBox.setAttribute("aria-hidden", String(!willOpen));
    advBox.inert = !willOpen;
    advBtn.setAttribute("aria-expanded", String(willOpen));
    const lbl = advBtn.querySelector("span");
    if (lbl) lbl.textContent = willOpen ? "收起细项" : "精准细项";
    if (willOpen) {
      requestAnimationFrame(() => window.LiquidUI?.syncSegments(false));
    }
    setTimeout(updateComposerScrollEdges, 360);
  });
  advBox?.addEventListener("transitionend", (e) => {
    if (e.target === advBox && advBox.classList.contains("is-open")) {
      window.LiquidUI?.syncSegments(false);
    }
    updateComposerScrollEdges();
  });

  if (composerBody) {
    composerBody.addEventListener("scroll", updateComposerScrollEdges, { passive: true });
    if (window.ResizeObserver) {
      new ResizeObserver(updateComposerScrollEdges).observe(composerBody);
    }
    requestAnimationFrame(updateComposerScrollEdges);
  }

  // Result tabs (itinerary vs budget) + Arrow key navigation
  const tabBtns = [document.getElementById("tabBtnItinerary"), document.getElementById("tabBtnBudget")];
  tabBtns.forEach((tb) => {
    tb?.addEventListener("click", () => setResultTab(tb.dataset.rtab));
    tb?.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        const next = tb.dataset.rtab === "itinerary" ? "budget" : "itinerary";
        setResultTab(next);
        document.getElementById(next === "itinerary" ? "tabBtnItinerary" : "tabBtnBudget")?.focus();
      }
    });
  });

  // Quick-fill custom note chips
  document.querySelectorAll("#customQuickChips button").forEach((btn) =>
    btn.addEventListener("click", () => {
      const ta = document.getElementById("customNoteInput");
      const snippet = btn.dataset.note || "";
      const cur = ta.value.trim();
      if (!cur) ta.value = snippet;
      else if (!cur.includes(snippet)) ta.value = cur + "；" + snippet;
      ta.focus();
    })
  );

  // Post-generation inline refine bar
  const refineForm = document.getElementById("refineForm");
  const refineInputEl = document.getElementById("refineInput");
  refineInputEl?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      refineForm?.requestSubmit();
    }
  });
  refineForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const txt = refineInputEl?.value.trim() || "";
    if (!txt || !currentPlan) return;
    await runRefine(txt);
  });
  document.querySelectorAll("#refineQuickChips button").forEach((btn) =>
    btn.addEventListener("click", async () => {
      if (!currentPlan) return;
      const val = btn.dataset.refine;
      const instruction = val === "day_relaxed" ? `第${activeDayIdx + 1}天轻松点，少排一个景点` : val;
      document.getElementById("refineInput").value = instruction;
      await runRefine(instruction);
    })
  );

  document.getElementById("planForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!validatePlanForm(true)) return;
    await runPlanStream();
  });

  document.getElementById("brandHomeLink").addEventListener("click", (e) => {
    e.preventDefault();
    if (window.LandingCover?.isOpen?.()) {
      window.LandingCover.enter();
      return;
    }
    if (currentPlan || document.body.classList.contains("has-plan")) {
      returnToHome();
    }
    window.LandingCover?.enter?.();
  });

  document.getElementById("backHomeBtn").addEventListener("click", () => {
    const step = getBackStep();
    step.run();
    updateBackBtnLabel();
  });

  document.getElementById("editTripBtn").addEventListener("click", () => {
    document.getElementById("resultArea").hidden = true;
    document.getElementById("composer").hidden = false;
    document.getElementById("editModeBar").hidden = !currentPlan;
    const cb = document.getElementById("composerBody");
    if (cb) cb.scrollTop = 0;
    document.getElementById("panel").scrollTo({ top: 0, behavior: "smooth" });
    requestAnimationFrame(updateComposerScrollEdges);
  });

  document.getElementById("cancelEditBtn").addEventListener("click", () => {
    if (!currentPlan) {
      returnToHome();
      return;
    }
    renderAll();
    document.getElementById("panel").scrollTo({ top: 0, behavior: "smooth" });
  });

  const setScope = (scope) => {
    mapScope = scope === "all" ? "all" : "day";
    const bDay = document.getElementById("btnScopeDay");
    const bAll = document.getElementById("btnScopeAll");
    bDay.classList.toggle("on", mapScope === "day");
    bDay.setAttribute("aria-pressed", String(mapScope === "day"));
    bAll.classList.toggle("on", mapScope === "all");
    bAll.setAttribute("aria-pressed", String(mapScope === "all"));
    selectedSpotId = null;
    selectedHotelKey = null;
    selectedHubKey = null;
    closeAmapPopup();
    renderLeftDetails();
    renderMap();
    updateBackBtnLabel();
  };
  document.getElementById("btnScopeDay").addEventListener("click", () => setScope("day"));
  document.getElementById("btnScopeAll").addEventListener("click", () => setScope("all"));

  document.getElementById("btnMapLandmarks")?.addEventListener("click", () => {
    showMapLandmarks = !showMapLandmarks;
    syncLandmarkBtnState();
    syncAmapFeatures();
    window.LiquidUI?.playSound?.("tap");
  });
  document.getElementById("btnMapFit")?.addEventListener("click", () => fitCurrentMapView());
  document.getElementById("btnMapZoomIn")?.addEventListener("click", () => {
    amapInstance?.zoomIn();
    window.LiquidUI?.playSound?.("tap");
  });
  document.getElementById("btnMapZoomOut")?.addEventListener("click", () => {
    amapInstance?.zoomOut();
    window.LiquidUI?.playSound?.("tap");
  });

  const mapLegendEl = document.getElementById("mapLegend");
  if (mapLegendEl) {
    mapLegendEl.addEventListener("click", (e) => {
      const toggleBtn = e.target.closest("[data-legend-toggle]");
      if (toggleBtn) {
        e.stopPropagation();
        legendCollapsed = !legendCollapsed;
        window.LiquidUI?.playSound?.("tap");
        renderMapLegend();
        return;
      }
      const dayBtn = e.target.closest("[data-legend-day]");
      if (dayBtn) {
        e.stopPropagation();
        const idx = parseInt(dayBtn.dataset.legendDay, 10);
        if (Number.isFinite(idx)) activateDayTab(idx);
      }
    });
  }

  const timelineEl = document.getElementById("timeline");
  if (timelineEl) {
    timelineEl.addEventListener("mouseover", (e) => {
      const row = e.target.closest(".leg-connector[data-leg-idx]");
      if (!row || !timelineEl.contains(row)) return;
      const idx = parseInt(row.dataset.legIdx, 10);
      if (Number.isFinite(idx)) setHoveredLeg(idx);
    });
    timelineEl.addEventListener("mouseout", (e) => {
      const row = e.target.closest(".leg-connector[data-leg-idx]");
      if (!row) return;
      const related = e.relatedTarget;
      if (related && row.contains(related)) return;
      setHoveredLeg(-1);
    });
  }

  let winResizeTimer = null;
  window.addEventListener("resize", () => {
    if (!amapInstance) return;
    clearTimeout(winResizeTimer);
    winResizeTimer = setTimeout(() => amapInstance?.resize(), 120);
  });

  document.querySelectorAll("#mapStyleToggle [data-mapstyle]").forEach((btn) =>
    btn.addEventListener("click", () => applyAmapStyle(btn.dataset.mapstyle))
  );

  document.getElementById("exportIcsBtn").addEventListener("click", exportIcsFile);
  document.getElementById("printPdfBtn").addEventListener("click", () => {
    renderPrintSheet();
    window.print();
  });
  window.addEventListener("beforeprint", () => {
    if (currentPlan) renderPrintSheet();
  });

  document.addEventListener("keydown", (e) => {
    if (appleSelectState.openBtn) {
      const opts = getAppleSelectOptions();
      if (e.key === "Escape") {
        e.preventDefault();
        closeAppleSelect(true);
        return;
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setAppleSelectActiveIdx(appleSelectState.activeIdx + 1, { playTick: true });
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setAppleSelectActiveIdx(appleSelectState.activeIdx - 1, { playTick: true });
        return;
      }
      if (e.key === "Home") {
        e.preventDefault();
        setAppleSelectActiveIdx(0, { playTick: true });
        return;
      }
      if (e.key === "End") {
        e.preventDefault();
        setAppleSelectActiveIdx(opts.length - 1, { playTick: true });
        return;
      }
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        const opt = opts[appleSelectState.activeIdx];
        if (opt) selectAppleOption(opt.dataset.optVal);
        return;
      }
      if (e.key === "Tab") {
        closeAppleSelect(false);
      }
    }
    if (e.key === "Escape") {
      closeAmapPopup();
      closeShowcasePopover(false);
      window.closeStaticNoticeModal?.();
      window.closeSettingsModal?.();
      document.getElementById("historyModal")?.classList.remove("open");
    }
  });

  // showcase popover & static notice modal
  const showcaseBtn = document.getElementById("openShowcaseBtn");
  const showcasePop = document.getElementById("showcasePopover");
  showcaseBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (showcasePop && !showcasePop.hidden) {
      closeShowcasePopover();
    } else {
      openShowcasePopover();
    }
  });
  document.addEventListener("pointerdown", (e) => {
    if (!showcasePop || showcasePop.hidden) return;
    if (showcasePop.contains(e.target) || showcaseBtn?.contains(e.target)) return;
    closeShowcasePopover(false);
  });
  window.addEventListener("resize", () => {
    if (showcasePop && !showcasePop.hidden) positionShowcasePopover();
  });

  const staticNoticeModal = document.getElementById("staticNoticeModal");
  const closeStaticNotice = () => staticNoticeModal?.classList.remove("open");
  window.closeStaticNoticeModal = closeStaticNotice;
  document.getElementById("closeStaticNoticeBtn")?.addEventListener("click", closeStaticNotice);
  document.getElementById("closeStaticNoticeXBtn")?.addEventListener("click", closeStaticNotice);
  staticNoticeModal?.addEventListener("click", (e) => {
    if (e.target === staticNoticeModal) closeStaticNotice();
  });

  // settings modal
  const modal = document.getElementById("settingsModal");
  const resetSettingsSecretVisibility = () => {
    modal?.querySelectorAll("[data-toggle-secret]").forEach((btn) => {
      const targetId = btn.dataset.toggleSecret;
      const inp = targetId ? document.getElementById(targetId) : null;
      if (inp) inp.type = "password";
      btn.classList.remove("is-revealed");
      btn.setAttribute("aria-pressed", "false");
      if (btn.dataset.defaultLabel) btn.setAttribute("aria-label", btn.dataset.defaultLabel);
    });
  };
  const closeSettings = () => {
    modal?.classList.remove("open");
    resetSettingsSecretVisibility();
  };
  window.closeSettingsModal = closeSettings;

  modal?.querySelectorAll("[data-toggle-secret]").forEach((btn) => {
    if (!btn.dataset.defaultLabel) btn.dataset.defaultLabel = btn.getAttribute("aria-label") || "显示密钥";
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.toggleSecret;
      const inp = targetId ? document.getElementById(targetId) : null;
      if (!inp) return;
      const show = inp.type === "password";
      inp.type = show ? "text" : "password";
      btn.classList.toggle("is-revealed", show);
      btn.setAttribute("aria-pressed", String(show));
      const baseLabel = btn.dataset.defaultLabel.replace(/^显示/, "");
      btn.setAttribute("aria-label", show ? `隐藏${baseLabel}` : btn.dataset.defaultLabel);
      window.LiquidUI?.playSound?.("tap");
    });
  });

  const renderSettingsModal = () => {
    resetSettingsSecretVisibility();
    const rk = getRuntimeKeys();
    const setSecretField = (id, configured, emptyPlaceholder) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.value = "";
      el.placeholder = configured ? "已配置（留空保持不变）" : emptyPlaceholder;
    };

    const hasLlm = Boolean(serverConfig?.has_llm_key || rk.llm_api_key);
    const hasAmapWeb = Boolean(serverConfig?.has_amap_web_key || rk.amap_web_key);
    const hasAmapJsKey = Boolean(serverConfig?.has_amap_js_key_raw ?? serverConfig?.has_amap_js_key ?? rk.amap_js_key);
    const hasAmapJsSecret = Boolean(serverConfig?.has_amap_js_secret ?? serverConfig?.has_amap_js_key ?? rk.amap_js_security_code);
    const hasAmapJs = Boolean(serverConfig?.has_amap_js_key || (rk.amap_js_key && rk.amap_js_security_code));
    const hasRollinggo = Boolean(serverConfig?.has_rollinggo_key || rk.rollinggo_api_key);

    setSecretField("cfgLlmKey", hasLlm, "请输入大模型 API Key（sk-...）");
    setSecretField("cfgAmapWebKey", hasAmapWeb, "请输入高德 Web 服务 Key");
    setSecretField("cfgAmapJsKey", hasAmapJsKey, "请输入高德 JS API Key");
    setSecretField("cfgAmapJsSecret", hasAmapJsSecret, "请输入配对安全密钥");
    setSecretField("cfgRollinggoKey", hasRollinggo, "可选，开启酒店实时含税价");

    document.getElementById("cfgLlmUrl").value = serverConfig?.llm_base_url || rk.llm_base_url || "";
    document.getElementById("cfgLlmModel").value = serverConfig?.llm_model || rk.llm_model || "";

    const rawModel = serverConfig?.llm_model || rk.llm_model || "";
    const modelVal = rawModel === "deepseek-flash" ? "DeepSeek-V4.1-Flash" : (rawModel || "已配置");

    const card = (ok, label, okText, noText) => {
      const val = ok ? okText : noText;
      return `<div class="env-card ${ok ? "is-ok" : "is-off"}">
        <div class="env-card-top"><i class="env-dot" aria-hidden="true"></i><span class="env-card-name">${label}</span></div>
        <div class="env-card-val" title="${esc(val)}">${esc(val)}</div>
      </div>`;
    };
    document.getElementById("envStatusText").innerHTML =
      card(hasLlm, "大模型", modelVal, "未配置") +
      card(hasAmapWeb, "高德 Web 服务", "已配置", "未配置") +
      card(hasAmapJs, "高德地图底图", "已启用", "坐标示意图") +
      card(hasRollinggo, "酒店实时价", "RollingGo 已启用", "高德估价");
  };

  document.getElementById("openSettingsBtn").addEventListener("click", async () => {
    if (!isStaticShowcaseMode) {
      try {
        const res = await fetch("/api/config/status");
        if (res.ok) serverConfig = await res.json();
      } catch {}
    }
    renderSettingsModal();
    modal.classList.add("open");
  });
  document.getElementById("closeSettingsBtn").addEventListener("click", closeSettings);
  document.getElementById("closeSettingsXBtn")?.addEventListener("click", closeSettings);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeSettings(); });
  document.getElementById("saveSettingsBtn").addEventListener("click", async () => {
    if (isStaticShowcaseMode) {
      closeSettings();
      showStaticNoticeModal("保存密钥配置到本地 .env");
      return;
    }
    const saveBtn = document.getElementById("saveSettingsBtn");
    const v = (id) => document.getElementById(id)?.value.trim() || null;
    const payload = {
      llm_api_key: v("cfgLlmKey"),
      llm_base_url: v("cfgLlmUrl"),
      llm_model: v("cfgLlmModel"),
      amap_web_key: v("cfgAmapWebKey"),
      amap_js_key: v("cfgAmapJsKey"),
      amap_js_security_code: v("cfgAmapJsSecret"),
      rollinggo_api_key: v("cfgRollinggoKey"),
    };
    const jsTouched = Boolean(payload.amap_js_key || payload.amap_js_security_code);

    saveBtn.disabled = true;
    const origText = saveBtn.textContent;
    saveBtn.textContent = "保存中…";
    try {
      const resp = await fetch("/api/config/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      serverConfig = await resp.json();
      sessionStorage.removeItem("nodetour_runtime_keys");
      updateModeBadge();
      closeSettings();

      if (jsTouched && serverConfig?.has_amap_js_key && serverConfig?.amap_js_key) {
        if (!amapLoaded) {
          loadAmapScript(serverConfig.amap_js_key);
        } else {
          window.location.reload();
        }
      }
    } catch (err) {
      alert("保存配置到 .env 失败：" + (err?.message || "请检查后端服务是否正常运行"));
    } finally {
      saveBtn.disabled = false;
      saveBtn.textContent = origText;
    }
  });

  // history modal
  const hModal = document.getElementById("historyModal");
  const openHistory = async () => {
    await loadHistoryList();
    hModal.classList.add("open");
  };
  const closeHistory = () => hModal.classList.remove("open");
  document.getElementById("openHistoryBtn").addEventListener("click", openHistory);
  document.getElementById("viewAllHistoryBtn").addEventListener("click", openHistory);
  document.getElementById("closeHistoryBtn").addEventListener("click", closeHistory);
  document.getElementById("closeHistoryFooterBtn").addEventListener("click", closeHistory);
  hModal.addEventListener("click", (e) => { if (e.target === hModal) closeHistory(); });
  document.getElementById("clearHistoryBtn").addEventListener("click", async () => {
    if (!confirm("确定清空所有历史规划记录吗？此操作不可撤销。")) return;
    const resp = await fetch("/api/history", { method: "DELETE" });
    if (resp.ok) {
      if (currentPlan) currentPlan.history_id = null;
      await loadHistoryList();
    }
  });
}

/* ------------------------------------------------------------------ */
/* history                                                             */
/* ------------------------------------------------------------------ */
function formatHistoryTime(ts) {
  if (!ts) return "";
  return ts.slice(5, 16);
}

async function loadHistoryList() {
  if (isStaticShowcaseMode) {
    historyItems = [];
    renderHistoryUI();
    return;
  }
  try {
    const resp = await fetch("/api/history");
    if (!resp.ok) return;
    const data = await resp.json();
    historyItems = data.items || [];
    renderHistoryUI();
  } catch (e) {
    console.warn("Failed to load history", e);
  }
}

function renderHistoryUI() {
  const countEl = document.getElementById("historyCount");
  if (historyItems.length > 0) {
    countEl.textContent = historyItems.length;
    countEl.hidden = false;
  } else {
    countEl.hidden = true;
  }

  const recentSec = document.getElementById("recentHistorySection");
  const recentList = document.getElementById("recentHistoryList");
  const viewAllBtn = document.getElementById("viewAllHistoryBtn");
  if (historyItems.length === 0) {
    recentSec.hidden = true;
    if (viewAllBtn) viewAllBtn.textContent = "查看全部";
  } else {
    recentSec.hidden = false;
    if (viewAllBtn) {
      viewAllBtn.textContent = historyItems.length > 1 ? `查看全部 (${historyItems.length})` : "查看全部";
    }
    recentList.innerHTML = historyItems
      .slice(0, 1)
      .map(
        (it) => `<button type="button" class="recent-item" data-hid="${esc(it.id)}">
          <div class="recent-item-main">
            <b>${esc(it.city)} · ${it.days_count} 天</b>
            <small>${esc(it.start_date)} · ${esc(it.companion)} · 预计 ${money(it.estimated_total)}</small>
          </div>
          <span class="recent-item-right">
            <span class="recent-time">${esc(formatHistoryTime(it.updated_at || it.created_at))}</span>
            ${icon("chevronRight")}
          </span>
        </button>`
      )
      .join("");
    recentList.querySelectorAll("[data-hid]").forEach((btn) =>
      btn.addEventListener("click", () => restoreHistoryRecord(btn.dataset.hid))
    );
  }
  requestAnimationFrame(updateComposerScrollEdges);

  const listEl = document.getElementById("historyList");
  const clearBtn = document.getElementById("clearHistoryBtn");
  clearBtn.hidden = isStaticShowcaseMode || historyItems.length === 0;
  if (isStaticShowcaseMode) {
    const showcaseLen = getShowcasePlans().length;
    listEl.innerHTML = `<div class="history-empty">当前为在线静态展示版，未连接本地数据库；请点击右上角「规划示例」直接体验 ${showcaseLen} 份完整行程，或本地部署后自动保存你的规划记录。</div>`;
    return;
  }
  if (historyItems.length === 0) {
    listEl.innerHTML = `<div class="history-empty">还没有保存的规划记录，生成一次行程后会自动保存在这里。</div>`;
    return;
  }

  const curId = currentPlan?.history_id || "";
  listEl.innerHTML = historyItems
    .map((it) => {
      const isCur = curId && it.id === curId;
      return `<div class="history-item ${isCur ? "current" : ""}">
        <div class="history-main" data-restore="${esc(it.id)}">
          <div class="history-title-row">
            <div class="history-title">
              <span>${esc(it.city)} · ${it.days_count} 天</span>
              ${isCur ? '<span class="history-tag">当前查看</span>' : ""}
              ${it.mode_used === "demo" ? '<span class="history-tag history-tag-demo">演示</span>' : ""}
            </div>
            <span class="history-time">${esc(formatHistoryTime(it.updated_at || it.created_at))}</span>
          </div>
          <div class="history-meta">
            <span>${esc(it.start_date)} 出发</span>
            <span>${it.travelers} 人 · ${esc(it.companion)}</span>
            <span class="history-cost">预计 ${money(it.estimated_total)}</span>
          </div>
        </div>
        <button type="button" class="history-del" title="删除此条记录" aria-label="删除此条记录" data-hdel="${esc(it.id)}">${icon("x")}</button>
      </div>`;
    })
    .join("");

  listEl.querySelectorAll("[data-restore]").forEach((el) =>
    el.addEventListener("click", () => restoreHistoryRecord(el.dataset.restore))
  );
  listEl.querySelectorAll("[data-hdel]").forEach((btn) =>
    btn.addEventListener("click", async (e) => {
      e.stopPropagation();
      const id = btn.dataset.hdel;
      const resp = await fetch(`/api/history/${encodeURIComponent(id)}`, { method: "DELETE" });
      if (resp.ok) {
        if (currentPlan && currentPlan.history_id === id) currentPlan.history_id = null;
        await loadHistoryList();
      }
    })
  );
}

function applyPlanSnapshot(rawPlan, opts = {}) {
  const plan = JSON.parse(JSON.stringify(rawPlan));
  if (window.LandingCover?.isOpen?.() || document.body.classList.contains("in-landing")) {
    window.LandingCover?.exit?.({ immediate: true });
  }
  closeShowcasePopover(false);
  window.closeStaticNoticeModal?.();
  document.getElementById("historyModal")?.classList.remove("open");

  currentPlan = plan;
  activeShowcaseId = opts.showcaseId || "";
  resetDayTabsSliderState?.();
  activeDayIdx = 0;
  activeView = "day";
  activeResultTab = "itinerary";
  mapScope = "day";
  selectedSpotId = null;
  selectedHotelKey = null;
  selectedHubKey = null;
  viewingIntercityMode = { outbound: "", inbound: "" };
  hotelPickerDayIdx = -1;
  hotelSearchResults = [];
  hotelSearchQuery = "";
  applyAmapStyle("whitesmoke");
  document.getElementById("btnScopeDay").classList.add("on");
  document.getElementById("btnScopeDay").setAttribute("aria-pressed", "true");
  document.getElementById("btnScopeAll").classList.remove("on");
  document.getElementById("btnScopeAll").setAttribute("aria-pressed", "false");

  document.getElementById("departureCityInput").value = plan.departure_city || plan.intercity?.departure_city || "";
  document.getElementById("cityInput").value = plan.city || "";
  document.getElementById("returnCityInput").value = plan.return_city || plan.intercity?.return_city || "";
  returnCityTouched =
    Boolean(plan.return_city) && Boolean(plan.departure_city) && plan.return_city !== plan.departure_city;
  document.getElementById("daysInput").value = String(Math.min(7, Math.max(1, plan.days_count || 2)));
  if (plan.start_date) document.getElementById("dateInput").value = plan.start_date;
  if (plan.budget?.total_budget) document.getElementById("budgetInput").value = String(Math.round(plan.budget.total_budget));
  if (plan.travelers) document.getElementById("travelersInput").value = String(plan.travelers);
  syncGroupedControlsUI();
  document.getElementById("studentTicketToggle").checked = Boolean(
    plan.student_ticket !== undefined && plan.student_ticket !== null ? plan.student_ticket : plan.is_student
  );
  document.getElementById("studentRailToggle").checked = Boolean(
    plan.student_rail !== undefined && plan.student_rail !== null ? plan.student_rail : plan.is_student
  );
  document.getElementById("customNoteInput").value = plan.custom_note || "";
  setPace(plan.pace || "balanced");
  setCompanion(plan.companion || "");
  window.LiquidUI?.syncAll();

  if (recalcController) {
    recalcController.abort();
    recalcController = null;
  }
  recalcSeq += 1;
  setMapSyncBadge(false);
  amapLayerStore = null;
  budgetMeterState.lockedKey = null;
  budgetMeterState.hoveredKey = null;
  rememberPlanRealLegs(currentPlan);
  optimisticRecomputeBudgetAndMetrics(currentPlan);
  renderAll();
  renderHistoryUI();
  renderShowcaseCards();
  if (amapInstance) {
    setTimeout(() => {
      try {
        amapInstance.resize();
      } catch {}
    }, 80);
  }
  document.getElementById("panel").scrollTo({ top: 0, behavior: "smooth" });
}

function getShowcasePlans() {
  return Array.isArray(window.SHOWCASE_PLANS) ? window.SHOWCASE_PLANS : [];
}

function renderShowcaseCards() {
  const list = getShowcasePlans();
  const countEl = document.getElementById("showcaseCount");
  if (countEl) {
    countEl.textContent = String(list.length);
    countEl.hidden = list.length === 0;
  }
  const noticeCountEl = document.getElementById("staticNoticeCount");
  if (noticeCountEl) {
    noticeCountEl.textContent = String(list.length);
  }
  const popList = document.getElementById("showcasePopoverList");
  if (popList) {
    if (!list.length) {
      popList.innerHTML = `<div class="history-empty">暂无预置规划示例。</div>`;
    } else {
      popList.innerHTML = list
        .map((item) => {
          const isCur = Boolean(activeShowcaseId && activeShowcaseId === item.id);
          const route =
            item.departure_city && item.departure_city !== item.city
              ? `${esc(item.departure_city)} → ${esc(item.city)}`
              : esc(item.city);
          const tags = (item.highlights || []).map((t) => `<span>${esc(t)}</span>`).join("");
          return `<button type="button" class="showcase-card ${isCur ? "is-current" : ""}" data-showcase-id="${esc(item.id)}" role="menuitem">
            <div class="showcase-card-main">
              <div class="showcase-card-top">
                <span class="showcase-route">${route}</span>
                <span class="showcase-days-badge">${item.days_count} 天</span>
                ${isCur ? '<span class="showcase-cur-badge">当前示例</span>' : ""}
              </div>
              <div class="showcase-card-meta">${esc(item.start_date)} 出发 · ${item.travelers} 人 · 实估 ${money(item.estimated_total)} / 预算 ${money(item.budget_total)}</div>
              ${tags ? `<div class="showcase-card-tags">${tags}</div>` : ""}
            </div>
            <span class="showcase-card-arrow" aria-hidden="true">${icon("chevronRight")}</span>
          </button>`;
        })
        .join("");
      popList.querySelectorAll("[data-showcase-id]").forEach((btn) => {
        btn.addEventListener("click", () => openShowcasePlan(btn.dataset.showcaseId));
      });
    }
  }

  const noticeEx = document.getElementById("staticNoticeExamples");
  if (noticeEx) {
    noticeEx.innerHTML = list
      .map((item) => {
        const route =
          item.departure_city && item.departure_city !== item.city
            ? `${esc(item.departure_city)} → ${esc(item.city)}`
            : esc(item.city);
        return `<button type="button" class="static-notice-ex-btn" data-notice-showcase="${esc(item.id)}">
          <b>${route} · ${item.days_count}天</b>
          <small>${item.travelers}人 · 预计 ${money(item.estimated_total)}</small>
          <em>立即体验 →</em>
        </button>`;
      })
      .join("");
    noticeEx.querySelectorAll("[data-notice-showcase]").forEach((btn) => {
      btn.addEventListener("click", () => openShowcasePlan(btn.dataset.noticeShowcase));
    });
  }
}

function initShowcaseMenu() {
  renderShowcaseCards();
}

function positionShowcasePopover() {
  const pop = document.getElementById("showcasePopover");
  const btn = document.getElementById("openShowcaseBtn");
  if (!pop || !btn || pop.hidden) return;
  const rect = btn.getBoundingClientRect();
  const vw = window.innerWidth;
  const popW = Math.min(376, vw - 24);
  const rightPx = Math.max(12, vw - rect.right);
  const maxRight = Math.max(12, vw - popW - 12);
  const topPx = Math.round(rect.bottom + 8);
  pop.style.top = `${topPx}px`;
  pop.style.right = `${Math.min(Math.round(rightPx), maxRight)}px`;
  pop.style.maxHeight = `${Math.max(240, window.innerHeight - topPx - 14)}px`;
}

function openShowcasePopover() {
  const pop = document.getElementById("showcasePopover");
  const btn = document.getElementById("openShowcaseBtn");
  if (!pop || !btn) return;
  renderShowcaseCards();
  pop.hidden = false;
  btn.setAttribute("aria-expanded", "true");
  positionShowcasePopover();
  window.LiquidUI?.playSound?.("tap");
}

function closeShowcasePopover(restoreFocus = false) {
  const pop = document.getElementById("showcasePopover");
  const btn = document.getElementById("openShowcaseBtn");
  if (!pop || pop.hidden) return;
  pop.hidden = true;
  btn?.setAttribute("aria-expanded", "false");
  if (restoreFocus) btn?.focus();
}

function openShowcasePlan(showcaseId) {
  const item = getShowcasePlans().find((x) => x.id === showcaseId);
  if (!item || !item.plan) return;
  window.LiquidUI?.playSound?.("tap");
  applyPlanSnapshot(item.plan, { showcaseId: item.id });
  if (isStaticShowcaseMode) {
    ensureShowcaseRoutesLoaded();
  }
}

function showStaticNoticeModal(actionLabel) {
  const modal = document.getElementById("staticNoticeModal");
  const desc = document.getElementById("staticNoticeDesc");
  if (desc) {
    desc.textContent = actionLabel
      ? `GitHub Pages 纯静态展示版暂不支持「${actionLabel}」（需连接本地后端大模型与实时接口）。`
      : "GitHub Pages 纯静态展示版未连接后端大模型与实时接口。";
  }
  renderShowcaseCards();
  modal?.classList.add("open");
}

async function restoreHistoryRecord(recordId) {
  try {
    const resp = await fetch(`/api/history/${encodeURIComponent(recordId)}`);
    if (!resp.ok) {
      alert("无法读取该历史记录，可能已被删除。");
      await loadHistoryList();
      return;
    }
    const plan = await resp.json();
    applyPlanSnapshot(plan, { showcaseId: "" });
  } catch (e) {
    alert("恢复历史记录失败：" + e.message);
  }
}

/* ------------------------------------------------------------------ */
/* planning stream                                                     */
/* ------------------------------------------------------------------ */
function renderProgress(steps, activeStep, detail) {
  const list = document.getElementById("progressSteps");
  let html = "";
  for (let i = 1; i <= TOTAL_STEPS; i++) {
    const label = steps[i] || "";
    if (!label && i > activeStep) continue;
    const state = i < activeStep ? "done" : i === activeStep ? "active" : "";
    html += `<li class="${state}"><span class="mark">${state === "done" ? icon("check") : ""}</span><span>${esc(label)}</span></li>`;
  }
  list.innerHTML = html;
  document.getElementById("progressDetail").textContent = detail || "";
}

async function runPlanStream() {
  if (isStaticShowcaseMode) {
    showStaticNoticeModal("实时生成新行程");
    return;
  }
  const submitBtn = document.getElementById("submitBtn");
  const progressBox = document.getElementById("progressBox");
  const composer = document.getElementById("composer");
  submitBtn.disabled = true;
  submitBtn.textContent = "规划中…";
  homePinMarker = null;
  selectedHomeCityId = "";
  clearHomeMapCityBadges();
  setHomeCardsVisible(false);
  document.body.classList.add("has-plan");
  if (amapInstance) setTimeout(() => amapInstance.resize(), 90);
  document.getElementById("editModeBar").hidden = true;
  composer.hidden = true;
  progressBox.hidden = false;
  window.BenchoParticles?.start("main");
  document.getElementById("resultArea").hidden = true;
  document.getElementById("tripRibbon").hidden = true;
  document.getElementById("mapToggle").hidden = true;
  document.getElementById("mapStyleToggle").hidden = true;
  document.getElementById("mapLegend").hidden = true;
  const mapToolsEl = document.getElementById("mapTools");
  if (mapToolsEl) mapToolsEl.hidden = true;
  document.getElementById("panel").scrollTo({ top: 0, behavior: "smooth" });
  const steps = { 1: "连接规划服务" };
  let lastProgressStep = 1;
  renderProgress(steps, 1, "");

  const prefs = Array.from(document.querySelectorAll("#prefTags .chip.on")).map((el) => el.dataset.val);
  const depVal = document.getElementById("departureCityInput").value.trim();
  const retVal = document.getElementById("returnCityInput").value.trim() || depVal;
  const studentTicket = document.getElementById("studentTicketToggle").checked;
  const studentRail = document.getElementById("studentRailToggle").checked;
  const maxSpotsRaw = document.getElementById("maxSpotsInput").value.trim();
  const maxSpotsNum = maxSpotsRaw ? parseInt(maxSpotsRaw, 10) : null;
  const payload = {
    departure_city: depVal,
    city: document.getElementById("cityInput").value.trim(),
    return_city: retVal,
    days: parseInt(document.getElementById("daysInput").value, 10),
    start_date: document.getElementById("dateInput").value,
    budget: parseFloat(document.getElementById("budgetInput").value),
    travelers: parseInt(document.getElementById("travelersInput").value, 10),
    companion: document.getElementById("companionInput").value,
    is_student: studentTicket || studentRail,
    student_ticket: studentTicket,
    student_rail: studentRail,
    preferences: prefs,
    custom_note: document.getElementById("customNoteInput").value.trim(),
    must_visit: splitPlaceList(document.getElementById("mustVisitInput").value),
    avoid_spots: splitPlaceList(document.getElementById("avoidSpotsInput").value),
    pace: document.getElementById("paceInput").value || "balanced",
    max_spots: maxSpotsNum && maxSpotsNum >= 1 && maxSpotsNum <= 24 ? maxSpotsNum : null,
    demo_mode: false,
    runtime_keys: getRuntimeKeys(),
  };

  try {
    const resp = await fetch("/api/plan/stream", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!resp.ok) throw new Error(`服务返回 ${resp.status}`);
    const reader = resp.body.getReader();
    const decoder = new TextDecoder("utf-8");
    let buffer = "";

    let receivedDone = false;
    const processChunk = (chunk) => {
      let evName = "message";
      let dataLine = "";
      for (const line of chunk.split("\n")) {
        if (line.startsWith("event:")) evName = line.slice(6).trim();
        else if (line.startsWith("data:")) dataLine += line.slice(5).trim();
      }
      if (!dataLine) return;
      const parsed = JSON.parse(dataLine);
      if (evName === "progress") {
        steps[parsed.step] = parsed.label;
        renderProgress(steps, parsed.step, parsed.detail);
        if (parsed.step > lastProgressStep) {
          lastProgressStep = parsed.step;
          window.BenchoParticles?.next("main");
        }
      } else if (evName === "done") {
        receivedDone = true;
        if (recalcController) {
          recalcController.abort();
          recalcController = null;
        }
        recalcSeq += 1;
        setMapSyncBadge(false);
        amapLayerStore = null;
        currentPlan = parsed;
        resetDayTabsSliderState?.();
        activeDayIdx = 0;
        activeView = "day";
        activeResultTab = "itinerary";
        mapScope = "day";
        selectedSpotId = null;
        selectedHotelKey = null;
        selectedHubKey = null;
        viewingIntercityMode = { outbound: "", inbound: "" };
        hotelPickerDayIdx = -1;
        hotelSearchResults = [];
        hotelSearchQuery = "";
        applyAmapStyle("whitesmoke");
        document.getElementById("btnScopeDay").classList.add("on");
        document.getElementById("btnScopeDay").setAttribute("aria-pressed", "true");
        document.getElementById("btnScopeAll").classList.remove("on");
        document.getElementById("btnScopeAll").setAttribute("aria-pressed", "false");
        renderAll();
        loadHistoryList();
      }
    };

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true }).replace(/\r\n/g, "\n");
      const chunks = buffer.split("\n\n");
      buffer = chunks.pop() || "";
      for (const chunk of chunks) {
        if (chunk.trim()) processChunk(chunk);
      }
    }
    if (buffer.trim()) processChunk(buffer);
    if (!receivedDone) {
      throw new Error("服务端未返回完整行程，请重试");
    }
  } catch (err) {
    composer.hidden = false;
    document.getElementById("editModeBar").hidden = !currentPlan;
    alert("规划失败：" + err.message);
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "生成顺路行程";
    progressBox.hidden = true;
    window.BenchoParticles?.stop("main");
    if (!currentPlan) {
      document.body.classList.remove("has-plan");
      selectedHomeCityId = "";
      setHomeCardsVisible(true);
      renderHomeMapCityBadges();
      composer.hidden = false;
      document.getElementById("editModeBar").hidden = true;
      document.getElementById("mapStyleToggle").hidden = true;
      if (amapInstance) setTimeout(() => amapInstance.resize(), 90);
    }
  }
}

/* ------------------------------------------------------------------ */
/* rendering                                                           */
/* ------------------------------------------------------------------ */
function modeIcon(mode, modeKey = "") {
  const s = mode || "";
  const k = modeKey || "";
  if (s.includes("飞") || s.includes("航")) return icon("plane");
  if (k === "subway" || /地铁|轻轨|号线/.test(s)) return icon("subway");
  if (s.includes("高铁") || s.includes("火车") || s.includes("普速") || s.includes("动车")) return icon("train");
  if (k === "drive" || s.includes("自驾") || s.includes("打车")) return icon("car");
  if (k === "walk" || s.includes("步行")) return icon("walk");
  return icon("bus");
}

function weatherIcon(text) {
  if (/雨|雪|雷/.test(text || "")) return `<svg class="w-rain" viewBox="0 0 24 24" aria-hidden="true">${ICON.rain}</svg>`;
  if (/晴/.test(text || "")) return `<svg class="w-sun" viewBox="0 0 24 24" aria-hidden="true">${ICON.sun}</svg>`;
  return `<svg class="w-cloud" viewBox="0 0 24 24" aria-hidden="true">${ICON.cloud}</svg>`;
}

function returnToHome() {
  closeAppleSelect(false);
  closeShowcasePopover(false);
  activeShowcaseId = "";
  renderShowcaseCards();
  if (recalcController) {
    recalcController.abort();
    recalcController = null;
  }
  recalcSeq += 1;
  setMapSyncBadge(false);
  window.BenchoParticles?.stopAll();
  const refineWait = document.getElementById("refineWaitCard");
  if (refineWait) refineWait.hidden = true;
  workbenchResizedOnce = false;
  amapLayerStore = null;
  if (budgetMeterState.rafId) {
    cancelAnimationFrame(budgetMeterState.rafId);
    budgetMeterState.rafId = 0;
  }
  budgetMeterState = {
    rafId: 0,
    displayedVal: 0,
    hoveredKey: null,
    lockedKey: null,
    renderedDetailKey: null,
    lastKeysSig: "",
    justActivatedStudent: false,
    meta: null,
    itemsMap: new Map(),
  };
  const meterRoot = document.getElementById("budgetMeterRoot");
  if (meterRoot) meterRoot.innerHTML = "";

  resetDayTabsSliderState?.();
  currentPlan = null;
  activeDayIdx = 0;
  activeView = "day";
  activeResultTab = "itinerary";
  mapScope = "day";
  selectedSpotId = null;
  selectedHotelKey = null;
  selectedHubKey = null;
  lastTimelineAnimKey = "";
  clearTimeout(timelineAnimTimer);
  closeHotelLivePriceMenu?.(false);
  clearPreviewHotelMarker();
  closeAmapPopup();
  setHoveredLeg(-1);
  amapLegRegistry.clear();
  legendCollapsed = false;
  showMapLandmarks = true;
  syncLandmarkBtnState();
  viewingIntercityMode = { outbound: "", inbound: "" };
  hotelPickerDayIdx = -1;
  hotelSearchResults = [];
  hotelSearchQuery = "";

  homePinMarker = null;
  selectedHomeCityId = "";
  setHomeCardsVisible(true);
  document.body.classList.remove("has-plan");
  document.getElementById("editModeBar").hidden = true;
  document.getElementById("composer").hidden = false;
  document.getElementById("progressBox").hidden = true;
  document.getElementById("resultArea").hidden = true;
  document.getElementById("intercityDetail").hidden = true;
  document.getElementById("tripRibbon").hidden = true;
  document.getElementById("mapToggle").hidden = true;
  document.getElementById("mapStyleToggle").hidden = true;
  document.getElementById("mapLegend").hidden = true;
  const mapToolsEl = document.getElementById("mapTools");
  if (mapToolsEl) mapToolsEl.hidden = true;
  document.getElementById("btnScopeDay").classList.add("on");
  document.getElementById("btnScopeDay").setAttribute("aria-pressed", "true");
  document.getElementById("btnScopeAll").classList.remove("on");
  document.getElementById("btnScopeAll").setAttribute("aria-pressed", "false");

  document.getElementById("intercityDiagram").innerHTML = "";
  const rh = document.getElementById("ribbonHotels");
  if (rh) {
    rh.hidden = true;
    rh.innerHTML = "";
  }
  document.getElementById("dayTabs").innerHTML = "";
  document.getElementById("timeline").innerHTML = "";
  document.getElementById("dayAlerts").innerHTML = "";
  document.getElementById("refineInput").value = "";
  const ps = document.getElementById("printSheet");
  if (ps) ps.innerHTML = "";

  applyAmapStyle("whitesmoke");
  if (amapInstance) {
    clearHomeMapCityBadges();
    amapInstance.clearMap();
    amapInstance.setZoomAndCenter(4.3, [103.5, 35.5]);
    renderHomeMapCityBadges();
    setTimeout(() => amapInstance.resize(), 90);
  } else {
    renderHomeVectorMap();
  }

  const cb = document.getElementById("composerBody");
  if (cb) cb.scrollTop = 0;
  document.getElementById("panel").scrollTo({ top: 0, behavior: "smooth" });
  requestAnimationFrame(updateComposerScrollEdges);
  loadHistoryList();
  updateBackBtnLabel();
}

function renderAll(mapOpts = {}) {
  if (!currentPlan) return;
  window.LandingCover?.exit?.({ immediate: true });
  homePinMarker = null;
  selectedHomeCityId = "";
  clearHomeMapCityBadges();
  setHomeCardsVisible(false);
  document.body.classList.add("has-plan");
  document.getElementById("editModeBar").hidden = true;
  document.getElementById("composer").hidden = true;
  document.getElementById("resultArea").hidden = false;
  document.getElementById("tripRibbon").hidden = false;
  document.getElementById("mapLegend").hidden = false;
  const hasLiveMap = Boolean(amapLoaded && window.AMap);
  document.getElementById("mapStyleToggle").hidden = !hasLiveMap;
  const mapToolsEl = document.getElementById("mapTools");
  if (mapToolsEl) mapToolsEl.hidden = !hasLiveMap;
  syncAmapFeatures();

  const p = currentPlan;
  const last = p.days[p.days.length - 1];
  const titleEl = document.getElementById("planTitle");
  if (titleEl) {
    const routeHtml = p.intercity
      ? `<span class="trip-route-text">${esc(p.intercity.departure_city)}<span class="trip-route-arrow" aria-hidden="true">${icon("arrowRight")}</span>${esc(p.city)}${
          p.intercity.return_city && p.intercity.return_city !== p.intercity.departure_city
            ? `<span class="trip-route-arrow" aria-hidden="true">${icon("arrowRight")}</span>${esc(p.intercity.return_city)}`
            : ""
        }</span>`
      : `<span class="trip-route-text">${esc(p.city)}</span>`;
    titleEl.innerHTML = `${routeHtml}<span class="trip-days-pill">${p.days_count} 天</span>`;
  }

  const datesEl = document.getElementById("planDates");
  if (datesEl) {
    const dateSpan = `${p.start_date.replaceAll("-", ".")} – ${(last?.date || p.start_date).slice(5).replace("-", ".")}`;
    const traits = String(p.companion || "")
      .split(/[·、,，/+]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    const traitHtml = traits.map((t) => `<span class="trip-trait-pill">${esc(t)}</span>`).join("");
    const demoHtml = p.mode_used === "demo" ? `<span class="trip-trait-pill is-demo">演示数据</span>` : "";
    datesEl.innerHTML = `
      <span class="trip-meta-item">${icon("calendar")}<span>${esc(dateSpan)}</span></span>
      <span class="trip-meta-sep" aria-hidden="true"></span>
      <span class="trip-meta-item">${icon("users")}<span>${p.travelers} 人</span></span>
      ${traitHtml}${demoHtml}`;
  }

  const overviewEl = document.getElementById("overviewTip");
  if (overviewEl) {
    const tip = String(p.overview_tip || "").trim();
    if (tip) {
      overviewEl.hidden = false;
      overviewEl.innerHTML = `<span class="overview-icon" aria-hidden="true">${icon("sparkles")}</span><span class="overview-text">${esc(tip)}</span>`;
    } else {
      overviewEl.hidden = true;
      overviewEl.innerHTML = "";
    }
  }
  document.getElementById("aigcFooter").textContent = String(p.aigc_notice || "")
    .replace(/部分\s*AI\s*生成/g, "规划由 AI 生成")
    .replace(/[（(]\s*演示模式下使用内置实测坐标库\s*[）)]/g, "")
    .trim();

  renderMetrics();
  renderRibbon();
  renderLeftDetails();
  renderBudget();
  renderPrintSheet();
  renderMap(mapOpts);
  window.LiquidUI?.syncSegments(false);
  if (amapInstance && !workbenchResizedOnce) {
    workbenchResizedOnce = true;
    setTimeout(() => amapInstance?.resize(), 90);
  }
}

function renderMetrics() {
  const m = currentPlan.metrics;
  const b = currentPlan.budget;
  const useTicket = currentPlan.student_ticket ?? currentPlan.is_student;
  const useRail = currentPlan.student_rail ?? currentPlan.is_student;
  const studentSub =
    !useTicket && !useRail
      ? "未使用优惠"
      : b.student_saved <= 0
      ? "暂无半价项"
      : useTicket && useRail
      ? "铁路 + 景区"
      : useTicket
      ? "景区半价"
      : "铁路学生票";

  const totalBudget = Math.max(1, Number(b.total_budget) || 0);
  const estTotal = Math.max(0, Number(b.estimated_total) || 0);
  const ratioPct = Math.round((estTotal / totalBudget) * 100);
  const barPct = Math.max(4, Math.min(100, ratioPct));
  const barCls = b.over_budget ? "is-over" : ratioPct >= 90 ? "is-near" : "is-ok";
  const remainText = b.over_budget
    ? `超 ${Math.max(1, ratioPct - 100)}%`
    : `余 ${money(Math.max(0, totalBudget - estTotal))}`;

  const hasSaved = Number(b.student_saved) > 0;
  const studentEnabled = Boolean(useTicket || useRail);
  const studentPill = hasSaved ? "优惠" : studentEnabled ? "查看" : "去开启";

  document.getElementById("metricsBanner").innerHTML = `
    <button type="button" class="stat stat-budget stat-clickable ${barCls}" id="statJumpBudget" title="点击查看详细预算拆解">
      <div class="stat-label">
        <span>预计总花费</span>
        <span class="stat-jump-hint ${barCls}"><span>明细</span>${icon("chevronRight")}</span>
      </div>
      <div class="stat-val ${b.over_budget ? "bad" : ""}">${money(b.estimated_total)}</div>
      <div class="stat-progress-track" aria-hidden="true">
        <span class="stat-progress-fill ${barCls}" style="width:${barPct}%"></span>
      </div>
      <div class="stat-sub">
        <span>${b.over_budget ? `超出 ${money(b.over_amount)}` : `预算 ${money(b.total_budget)} 内`}</span>
        <span class="stat-sub-right ${b.over_budget ? "is-bad" : ""}">${remainText}</span>
      </div>
    </button>
    <button type="button" class="stat stat-student stat-clickable ${hasSaved ? "has-saved" : ""}" id="statJumpStudent" title="点击查看优惠明细或切换学生优惠">
      <div class="stat-label">
        <span>学生证节省</span>
        <span class="stat-jump-hint ${hasSaved ? "is-good" : ""}"><span>${studentPill}</span>${icon("chevronRight")}</span>
      </div>
      <div class="stat-val ${hasSaved ? "good" : studentEnabled ? "" : "muted"}">${money(b.student_saved)}</div>
      <div class="stat-sub">
        ${
          hasSaved
            ? `<span class="stat-sub-badge is-good">${icon("check")}<span>${esc(studentSub)}</span></span>`
            : `<span>${esc(studentSub)}</span>`
        }
      </div>
    </button>`;

  const jumpToBudget = () => {
    window.LiquidUI?.playSound?.("tap");
    if (activeView !== "day") {
      activeView = "day";
      renderRibbon();
      renderLeftDetails();
      renderMap();
    }
    setResultTab("budget");
  };
  document.getElementById("statJumpBudget")?.addEventListener("click", jumpToBudget);
  document.getElementById("statJumpStudent")?.addEventListener("click", jumpToBudget);

  const box = document.getElementById("fakeNotice");
  const mirror = document.getElementById("budgetFilterMirror");
  const list = m.filtered_invalid_spots || [];
  const hasMustConflict = list.some((s) => String(s).includes("必去地点闭馆冲突"));
  box.innerHTML = list.length
    ? `<details class="callout ${hasMustConflict ? "warn" : ""}" ${hasMustConflict ? "open" : ""}>
         <summary>${icon("shield")}<span>已自动避开/排除 ${list.length} 个时间冲突或无效地点</span></summary>
         <ul>${list
           .map((s) => `<li class="${String(s).includes("必去地点闭馆冲突") ? "callout-must-conflict" : ""}">${esc(s)}</li>`)
           .join("")}</ul>
       </details>`
    : "";
  if (mirror) {
    if (list.length) {
      mirror.hidden = false;
      mirror.innerHTML = `<h4>防幻觉与闭馆冲突拦截记录（${list.length} 条）</h4><ul>${list.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>`;
    } else {
      mirror.hidden = true;
      mirror.innerHTML = "";
    }
  }
}

/* ---------- Right Top Ribbon: Left (出->目的->返) + Center (Hotels) + Right (Day Tabs) ---------- */
function renderRibbon() {
  renderIntercityDiagram();
  renderRibbonHotels();
  renderDayTabs();
}

function renderRibbonHotels() {
  const ribbon = document.getElementById("tripRibbon");
  const box = document.getElementById("ribbonHotels");
  if (!ribbon || !box || !currentPlan) return;
  const days = currentPlan.days || [];
  if (days.length <= 1) {
    box.hidden = true;
    box.innerHTML = "";
    ribbon.classList.add("no-hotels");
    return;
  }

  const isCheckoutDay = activeDayIdx >= days.length - 1;
  const targetNightIdx = isCheckoutDay ? days.length - 2 : activeDayIdx;
  const targetDay = days[targetNightIdx];
  if (!targetDay) {
    box.hidden = true;
    box.innerHTML = "";
    ribbon.classList.add("no-hotels");
    return;
  }

  const cur = targetDay.selected_hotel || null;
  const seen = new Set();
  const pool = [];
  if (cur) {
    seen.add(hotelKey(cur));
    pool.push(cur);
  }
  (targetDay.hotel_options || []).forEach((ht) => {
    if (!ht) return;
    const k = hotelKey(ht);
    if (!seen.has(k)) {
      seen.add(k);
      pool.push(ht);
    }
  });
  if (!pool.length) {
    box.hidden = true;
    box.innerHTML = "";
    ribbon.classList.add("no-hotels");
    return;
  }

  const activeHotel = cur || pool[0];
  const activeLoc = activeHotel.area || activeHotel.distance_hint || activeHotel.address || "城区便利位置";
  const activePrice = `¥${Math.round(activeHotel.nightly_price || 0)}/晚`;
  const activeIsLive = isLivePriceNote(activeHotel.price_source);
  const nightNum = CN_DAYS[targetNightIdx] || targetNightIdx + 1;
  const nightTitle = isCheckoutDay ? `退房前晚（第${nightNum}晚）` : `第${nightNum}晚住宿`;
  const curKey = hotelKey(activeHotel);
  const isMultiNight = days.length > 2;
  const supportsPopover = Object.hasOwn(HTMLElement.prototype, "popover");

  ribbon.classList.remove("no-hotels");
  box.hidden = false;

  let curIdx = 0;
  const listHtml = pool
    .map((ht, i) => {
      const isOn = Boolean(curKey && hotelKey(ht) === curKey);
      if (isOn) curIdx = i;
      const loc = ht.area || ht.distance_hint || ht.address || "城区便利位置";
      const price = Math.round(ht.nightly_price || 0);
      const isLive = isLivePriceNote(ht.price_source);
      return `<div id="rhOpt-${i}" class="rh-option${isOn ? " is-active" : ""}" role="option" tabindex="-1" data-rhotel="${i}" aria-selected="${isOn}">
        <div class="rh-opt-body">
          <div class="rh-opt-top">
            <span class="rh-opt-name">${esc(ht.name)}</span>
            ${isOn ? `<span class="rh-opt-picked" title="当前已选" aria-hidden="true">${icon("check")}</span>` : ""}
          </div>
          <div class="rh-opt-sub">
            ${ht.rating ? `<span class="rh-opt-rating">${icon("star")}<span>${esc(ht.rating)}</span></span>` : ""}
            ${loc ? `<span class="rh-opt-loc">${esc(loc)}</span>` : ""}
            ${ht.tag ? `<span class="rh-opt-tag">${esc(ht.tag)}</span>` : ""}
            ${isLive ? `<span class="rh-opt-live">实时价</span>` : ""}
          </div>
        </div>
        <div class="rh-opt-side">
          <span class="rh-opt-price">¥${price}<small>/晚</small></span>
          <button type="button" class="rh-detail-btn" data-rh-detail="${i}" aria-label="查看${esc(ht.name)}详情">
            <span>详情</span>${icon("chevronRight")}
          </button>
        </div>
      </div>`;
    })
    .join("");

  const scopeToggleHtml = isMultiNight
    ? `<div class="rh-scope-toggle liq-seg" data-liq-seg role="group" aria-label="酒店应用范围">
        <button type="button" class="rh-scope-btn on" data-rh-scope="single" aria-pressed="true">仅第${nightNum}晚</button>
        <button type="button" class="rh-scope-btn" data-rh-scope="all" aria-pressed="false">全程连住</button>
      </div>`
    : `<span class="rh-pop-subhint">选定后重算路线</span>`;

  box.innerHTML = `
    <div class="rh-head">
      <span class="rh-title">${esc(nightTitle)}</span>
      <span class="rh-hint">${pool.length > 1 ? `共 ${pool.length} 家可选` : "已核验住宿"}</span>
    </div>
    <button type="button" class="rh-trigger" id="rhTriggerBtn" ${supportsPopover ? 'popovertarget="rhPopover"' : ""} aria-haspopup="listbox" aria-expanded="false" aria-controls="rhPopover" title="${esc(activeHotel.name)} · ${esc(activeLoc)} · ${activePrice}">
      <span class="rh-trigger-badge" aria-hidden="true">宿</span>
      <span class="rh-trigger-main">
        <span class="rh-name">${esc(activeHotel.name)}</span>
        <span class="rh-foot">
          <span class="rh-loc">${esc(activeLoc)}</span>
          <span class="rh-price">${activeIsLive ? `<i class="rh-live-dot" title="实时含税价" aria-hidden="true"></i>` : ""}${activePrice}</span>
        </span>
      </span>
      <svg class="rh-trigger-caret" viewBox="0 0 24 24" aria-hidden="true">${ICON.chevronsUpDown}</svg>
    </button>
    <div id="rhPopover" ${supportsPopover ? 'popover="auto"' : ""} class="rh-popover" aria-label="${esc(nightTitle)}选择列表">
      <div class="rh-views" id="rhViews" data-view="list">
        <div class="rh-view rh-view-list is-current" id="rhListView">
          <div class="rh-pop-head">
            <b>${esc(nightTitle)}</b>
            ${scopeToggleHtml}
          </div>
          <div class="rh-pop-list" id="rhListbox" role="listbox" aria-label="${esc(nightTitle)}酒店选项" aria-activedescendant="rhOpt-${curIdx}">${listHtml}</div>
          <div class="rh-pop-foot">
            <button type="button" class="rh-pop-more" id="rhSearchMoreBtn">
              <span class="rh-pop-more-left">${icon("search")}<span>搜索更多酒店 / 自定义房价</span></span>
              ${icon("chevronRight")}
            </button>
          </div>
        </div>
        <div class="rh-view rh-view-detail" id="rhDetailView" aria-hidden="true" inert></div>
      </div>
    </div>`;

  const triggerBtn = document.getElementById("rhTriggerBtn");
  const popoverEl = document.getElementById("rhPopover");
  const viewsEl = document.getElementById("rhViews");
  const listViewEl = document.getElementById("rhListView");
  const detailViewEl = document.getElementById("rhDetailView");
  const listboxEl = document.getElementById("rhListbox");
  let applyAllScope = false;

  window.LiquidUI?.initAll(popoverEl);

  const syncScopeButtons = () => {
    popoverEl?.querySelectorAll("[data-rh-scope]").forEach((btn) => {
      const isAll = btn.dataset.rhScope === "all";
      const on = isAll === applyAllScope;
      btn.classList.toggle("on", on);
      btn.setAttribute("aria-pressed", String(on));
    });
    requestAnimationFrame(() => window.LiquidUI?.syncSegments(false));
  };

  const positionPopoverFallback = () => {
    if (!triggerBtn || !popoverEl) return;
    if (CSS.supports("position-area: block-end")) return;
    const rect = triggerBtn.getBoundingClientRect();
    const popW = Math.min(428, window.innerWidth - 24);
    const left = Math.max(12, Math.min(rect.left, window.innerWidth - popW - 12));
    const top = Math.min(rect.bottom + 6, window.innerHeight - 280);
    popoverEl.style.left = `${left}px`;
    popoverEl.style.top = `${top}px`;
    popoverEl.style.width = `${popW}px`;
  };

  const isPopoverOpen = () => {
    if (!popoverEl) return false;
    return supportsPopover ? popoverEl.matches(":popover-open") : popoverEl.classList.contains(":popover-open");
  };

  const showListView = (animate = true) => {
    if (!viewsEl || !listViewEl || !detailViewEl) return;
    viewsEl.dataset.view = "list";
    listViewEl.classList.add("is-current");
    detailViewEl.classList.remove("is-current");
    listViewEl.removeAttribute("aria-hidden");
    listViewEl.inert = false;
    detailViewEl.setAttribute("aria-hidden", "true");
    detailViewEl.inert = true;
    viewsEl.classList.remove("is-entering-detail", "is-entering-list");
    if (animate) {
      void viewsEl.offsetWidth;
      viewsEl.classList.add("is-entering-list");
    }
    requestAnimationFrame(() => window.LiquidUI?.syncSegments(false));
  };

  const closePopover = (restoreFocus = false) => {
    if (!popoverEl) return;
    if (supportsPopover && popoverEl.matches(":popover-open")) {
      popoverEl.hidePopover();
    } else {
      popoverEl.classList.remove(":popover-open");
    }
    triggerBtn?.setAttribute("aria-expanded", "false");
    showListView(false);
    if (restoreFocus) triggerBtn?.focus({ preventScroll: true });
  };

  const setActiveOpt = (idx) => {
    const opts = listboxEl ? Array.from(listboxEl.querySelectorAll(".rh-option")) : [];
    if (!opts.length) return;
    const next = ((idx % opts.length) + opts.length) % opts.length;
    opts.forEach((opt, i) => opt.classList.toggle("is-active", i === next));
    const activeOpt = opts[next];
    if (activeOpt) {
      listboxEl.setAttribute("aria-activedescendant", activeOpt.id);
      activeOpt.scrollIntoView({ block: "nearest" });
    }
  };

  const pickHotelFromPopover = (idx, applyAll) => {
    const picked = pool[idx];
    if (!picked) return;
    window.LiquidUI?.playSound?.("tap");
    closePopover(false);
    if (!applyAll && curKey && hotelKey(picked) === curKey) {
      focusHotel(picked, true);
      return;
    }
    applyHotelToDay(targetNightIdx, picked, applyAll);
  };

  const openDetailView = (idx) => {
    const ht = pool[idx];
    if (!ht || !viewsEl || !listViewEl || !detailViewEl) return;
    setActiveOpt(idx);
    const isCur = Boolean(curKey && hotelKey(ht) === curKey);
    const { checkIn, checkOut, items } = buildHotelLiveLinks(ht, currentPlan.city, targetDay.date);
    const checkInShort = checkIn.slice(5).replace("-", "/");
    const checkOutShort = checkOut.slice(5).replace("-", "/");
    const price = Math.round(ht.nightly_price || 0);
    const srcText =
      ht.price_source === "实时含税价"
        ? "● RollingGo 实时含税价"
        : ht.price_source === "飞猪实时价"
          ? "● 飞猪实时价"
          : ht.price_source || "参考均价";
    const srcCls = isCustomPriceNote(ht.price_source)
      ? "is-custom-price"
      : isLivePriceNote(ht.price_source)
        ? "is-live-price"
        : "";
    const pills = [
      ht.tier ? `<span class="rh-d-pill">${esc(ht.tier)}</span>` : "",
      ht.rating ? `<span class="rh-d-pill is-rating">${icon("star")}<span>${esc(ht.rating)}</span></span>` : "",
      ht.distance_hint ? `<span class="rh-d-pill">${esc(ht.distance_hint)}</span>` : "",
      ht.tag ? `<span class="rh-d-pill is-tag">${esc(ht.tag)}</span>` : "",
    ]
      .filter(Boolean)
      .join("");
    const addrText = ht.address || ht.area || ht.distance_hint || "点击右侧定位查看酒店在地图上的位置";

    detailViewEl.innerHTML = `
      <div class="rh-detail-head">
        <button type="button" class="rh-back-btn" id="rhBackListBtn">${icon("chevronLeft")}<span>返回列表</span></button>
        <span class="rh-detail-date">${esc(checkInShort)} - ${esc(checkOutShort)} · 1晚</span>
      </div>
      <div class="rh-detail-card">
        <div class="rh-detail-title-row">
          <div class="rh-detail-name">
            <span>${esc(ht.name)}</span>
            ${ht.verified_by_amap ? `<span class="verified-dot" title="高德坐标已核验" aria-label="高德坐标已核验">${icon("check")}</span>` : ""}
          </div>
          <div class="rh-detail-price">¥${price}<small>/晚</small></div>
        </div>
        <div class="rh-detail-source ${srcCls}">${esc(srcText)}</div>
        ${pills ? `<div class="rh-detail-pills">${pills}</div>` : ""}
        <div class="rh-detail-addr-row">
          <span class="rh-detail-addr" title="${esc(addrText)}">${esc(addrText)}</span>
          <button type="button" class="rh-map-preview-btn" id="rhMapPreviewBtn">${icon("mapPin")}<span>地图位置</span></button>
        </div>
      </div>
      <div class="rh-detail-channels">
        <div class="rh-detail-ch-title">查看房型与实时详情（新标签打开）</div>
        <div class="rh-detail-ch-list">
          ${items
            .map(
              (it) => `<a class="rh-channel-item" href="${esc(it.url)}" target="_blank" rel="noopener noreferrer">
                <span class="hotel-live-badge">${renderHotelPlatformLogo(it.key)}</span>
                <span class="hotel-live-item-body">
                  <b>${esc(it.name)}</b>
                  <small>${esc(it.desc)}</small>
                </span>
                <span class="hotel-live-arrow">${icon("externalLink")}</span>
              </a>`
            )
            .join("")}
        </div>
      </div>
      <div class="rh-detail-foot">
        ${
          isCur
            ? `<span class="rh-detail-cur-tag">${icon("check")}<span>当前第${nightNum}晚已选</span></span>`
            : `<button type="button" class="rh-detail-pick-btn is-primary" data-rh-detail-pick="single">选为第${nightNum}晚</button>`
        }
        ${
          isMultiNight
            ? `<button type="button" class="rh-detail-pick-btn ${isCur ? "is-primary" : "is-secondary"}" data-rh-detail-pick="all">全程住这家</button>`
            : ""
        }
      </div>`;

    viewsEl.dataset.view = "detail";
    listViewEl.classList.remove("is-current");
    detailViewEl.classList.add("is-current");
    listViewEl.setAttribute("aria-hidden", "true");
    listViewEl.inert = true;
    detailViewEl.removeAttribute("aria-hidden");
    detailViewEl.inert = false;
    viewsEl.classList.remove("is-entering-detail", "is-entering-list");
    void viewsEl.offsetWidth;
    viewsEl.classList.add("is-entering-detail");
    popoverEl.scrollTop = 0;
    window.LiquidUI?.playSound?.("tick");

    document.getElementById("rhBackListBtn")?.addEventListener("click", (e) => {
      e.stopPropagation();
      window.LiquidUI?.playSound?.("tick");
      showListView(true);
    });
    document.getElementById("rhMapPreviewBtn")?.addEventListener("click", (e) => {
      e.stopPropagation();
      const btn = e.currentTarget;
      const ok = previewHotelOnMap(ht);
      if (ok && btn) {
        btn.classList.add("is-located");
        btn.innerHTML = `${icon("check")}<span>已定位</span>`;
        setTimeout(() => {
          if (btn.isConnected) {
            btn.classList.remove("is-located");
            btn.innerHTML = `${icon("mapPin")}<span>地图位置</span>`;
          }
        }, 1600);
      }
    });
    detailViewEl.querySelectorAll(".rh-channel-item").forEach((a) =>
      a.addEventListener("click", () => {
        window.LiquidUI?.playSound?.("tap");
      })
    );
    detailViewEl.querySelectorAll("[data-rh-detail-pick]").forEach((btn) =>
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        pickHotelFromPopover(idx, btn.dataset.rhDetailPick === "all");
      })
    );
  };

  const onPopoverOpen = () => {
    showListView(false);
    applyAllScope = false;
    syncScopeButtons();
    setActiveOpt(curIdx);
    positionPopoverFallback();
    requestAnimationFrame(() => window.LiquidUI?.syncSegments(false));
  };

  if (supportsPopover && popoverEl) {
    popoverEl.addEventListener("toggle", (e) => {
      const isOpen = e.newState === "open";
      triggerBtn?.setAttribute("aria-expanded", String(isOpen));
      if (isOpen) onPopoverOpen();
      else showListView(false);
    });
  } else if (triggerBtn && popoverEl) {
    triggerBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !popoverEl.classList.contains(":popover-open");
      if (willOpen) {
        popoverEl.classList.add(":popover-open");
        onPopoverOpen();
      } else {
        popoverEl.classList.remove(":popover-open");
        showListView(false);
      }
      triggerBtn.setAttribute("aria-expanded", String(willOpen));
    });
    if (!window._rhOutsideBound) {
      window._rhOutsideBound = true;
      document.addEventListener("click", (ev) => {
        const b = document.getElementById("ribbonHotels");
        const pop = document.getElementById("rhPopover");
        const trig = document.getElementById("rhTriggerBtn");
        if (b && pop && !b.contains(ev.target)) {
          pop.classList.remove(":popover-open");
          trig?.setAttribute("aria-expanded", "false");
        }
      });
    }
  }

  triggerBtn?.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      if (!isPopoverOpen()) {
        e.preventDefault();
        if (supportsPopover && popoverEl) popoverEl.showPopover();
        else if (popoverEl) {
          popoverEl.classList.add(":popover-open");
          triggerBtn.setAttribute("aria-expanded", "true");
          onPopoverOpen();
        }
      }
    }
  });

  if (!window._rhKeyBound) {
    window._rhKeyBound = true;
    document.addEventListener("keydown", (e) => {
      const pop = document.getElementById("rhPopover");
      const trig = document.getElementById("rhTriggerBtn");
      const list = document.getElementById("rhListbox");
      const views = document.getElementById("rhViews");
      if (!pop || !list) return;
      const open = Object.hasOwn(HTMLElement.prototype, "popover")
        ? pop.matches(":popover-open")
        : pop.classList.contains(":popover-open");
      if (!open) return;

      if (e.key === "Escape") {
        e.preventDefault();
        if (Object.hasOwn(HTMLElement.prototype, "popover") && pop.matches(":popover-open")) {
          pop.hidePopover();
        } else {
          pop.classList.remove(":popover-open");
        }
        trig?.setAttribute("aria-expanded", "false");
        trig?.focus({ preventScroll: true });
        return;
      }

      if (views?.dataset.view === "detail") {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          document.getElementById("rhBackListBtn")?.click();
        }
        return;
      }

      const opts = Array.from(list.querySelectorAll(".rh-option"));
      if (!opts.length) return;
      const curActive = Math.max(0, opts.findIndex((o) => o.classList.contains("is-active")));

      if (e.key === "ArrowRight") {
        e.preventDefault();
        pop.querySelector(`.rh-detail-btn[data-rh-detail="${curActive}"]`)?.click();
        return;
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        const next = (curActive + 1) % opts.length;
        opts.forEach((o, i) => o.classList.toggle("is-active", i === next));
        list.setAttribute("aria-activedescendant", opts[next].id);
        opts[next].scrollIntoView({ block: "nearest" });
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        const next = (curActive - 1 + opts.length) % opts.length;
        opts.forEach((o, i) => o.classList.toggle("is-active", i === next));
        list.setAttribute("aria-activedescendant", opts[next].id);
        opts[next].scrollIntoView({ block: "nearest" });
        return;
      }
      if (e.key === "Home") {
        e.preventDefault();
        opts.forEach((o, i) => o.classList.toggle("is-active", i === 0));
        list.setAttribute("aria-activedescendant", opts[0].id);
        opts[0].scrollIntoView({ block: "nearest" });
        return;
      }
      if (e.key === "End") {
        e.preventDefault();
        const last = opts.length - 1;
        opts.forEach((o, i) => o.classList.toggle("is-active", i === last));
        list.setAttribute("aria-activedescendant", opts[last].id);
        opts[last].scrollIntoView({ block: "nearest" });
        return;
      }
      if (e.key === "Enter" || e.key === " ") {
        if (document.activeElement?.closest(".rh-scope-toggle, #rhSearchMoreBtn, .rh-detail-btn")) return;
        e.preventDefault();
        opts[curActive]?.click();
      }
    });
  }

  box.querySelectorAll("[data-rh-scope]").forEach((btn) =>
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      applyAllScope = btn.dataset.rhScope === "all";
      syncScopeButtons();
      window.LiquidUI?.playSound?.("tap");
    })
  );
  box.querySelectorAll(".rh-detail-btn[data-rh-detail]").forEach((btn) =>
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      openDetailView(parseInt(btn.dataset.rhDetail, 10));
    })
  );
  box.querySelectorAll(".rh-option[data-rhotel]").forEach((opt, i) => {
    opt.addEventListener("mouseenter", () => setActiveOpt(i));
    opt.addEventListener("click", (e) => {
      if (e.target.closest(".rh-detail-btn")) return;
      pickHotelFromPopover(parseInt(opt.dataset.rhotel, 10), applyAllScope);
    });
  });
  document.getElementById("rhSearchMoreBtn")?.addEventListener("click", () => {
    closePopover(false);
    activeView = "day";
    activeDayIdx = targetNightIdx;
    activeResultTab = "itinerary";
    hotelPickerDayIdx = targetNightIdx;
    renderRibbon();
    renderLeftDetails();
    renderMap();
    setTimeout(() => {
      const input = document.getElementById("hotelSearchInput");
      if (input) {
        input.scrollIntoView({ behavior: "smooth", block: "center" });
        input.focus();
      }
    }, 60);
  });
}

function formatRibbonLegPill(leg) {
  const code = String(leg.selected_schedule_code || "").trim();
  if (!code || code.includes("参考")) return leg.selected_short_label || "";
  return `${leg.selected_short_label} ${code}`;
}

function formatRibbonLegSub(leg) {
  if (leg.departure_time && leg.arrival_time) {
    return `${leg.departure_time}-${leg.arrival_time.replace("次日 ", "+1 ")} ${money(leg.total_cost)}`;
  }
  return `${leg.duration_text} ${money(leg.total_cost)}`;
}

function renderIntercityDiagram() {
  const wrap = document.getElementById("intercityDiagram");
  const ic = currentPlan.intercity;
  if (!ic) {
    wrap.innerHTML = `
      <div class="ic-flow">
        <span class="ic-node"><span class="ic-circle">出</span><span class="ic-city">未填写</span></span>
        <span class="ic-arrow-btn" style="cursor:default"><span class="ic-arrow-line"></span></span>
        <span class="ic-node ic-node-dest"><span class="ic-circle">目的</span><span class="ic-city">${esc(currentPlan.city)}</span></span>
        <span class="ic-arrow-btn" style="cursor:default"><span class="ic-arrow-line"></span></span>
        <span class="ic-node"><span class="ic-circle">返</span><span class="ic-city">未填写</span></span>
      </div>`;
    return;
  }

  const out = ic.outbound;
  const inb = ic.inbound;
  const outPill = formatRibbonLegPill(out);
  const inbPill = formatRibbonLegPill(inb);
  const outSub = formatRibbonLegSub(out);
  const inbSub = formatRibbonLegSub(inb);
  const outTimeFull = out.departure_time && out.arrival_time ? ` ${out.departure_time}-${out.arrival_time}` : "";
  const inbTimeFull = inb.departure_time && inb.arrival_time ? ` ${inb.departure_time}-${inb.arrival_time}` : "";
  wrap.innerHTML = `
    <div class="ic-flow">
      <button type="button" class="ic-node" data-icview="outbound" title="点击查看/切换去程班次与车站">
        <span class="ic-circle">出</span>
        <span class="ic-city">${esc(ic.departure_city)}</span>
      </button>
      <button type="button" class="ic-arrow-btn ${activeView === "outbound" ? "active" : ""}" data-icview="outbound" title="去程 ${esc(out.selected_mode)} ${esc(out.selected_schedule_code || "")}${esc(outTimeFull)}：${esc(out.departure_hub || "")} → ${esc(out.arrival_hub || "")}（点击切换）">
        <span class="ic-mode-pill">${modeIcon(out.selected_mode)}<span class="ic-pill-txt">${esc(outPill)}</span></span>
        <span class="ic-arrow-line"></span>
        <span class="ic-sub">${esc(outSub)}</span>
      </button>
      <button type="button" class="ic-node ic-node-dest" data-icview="day" title="返回目的城市当日行程">
        <span class="ic-circle">目的</span>
        <span class="ic-city">${esc(ic.destination_city)}</span>
      </button>
      <button type="button" class="ic-arrow-btn ${activeView === "inbound" ? "active" : ""}" data-icview="inbound" title="返程 ${esc(inb.selected_mode)} ${esc(inb.selected_schedule_code || "")}${esc(inbTimeFull)}：${esc(inb.departure_hub || "")} → ${esc(inb.arrival_hub || "")}（点击切换）">
        <span class="ic-mode-pill">${modeIcon(inb.selected_mode)}<span class="ic-pill-txt">${esc(inbPill)}</span></span>
        <span class="ic-arrow-line"></span>
        <span class="ic-sub">${esc(inbSub)}</span>
      </button>
      <button type="button" class="ic-node" data-icview="inbound" title="点击查看/切换返程班次与车站">
        <span class="ic-circle">返</span>
        <span class="ic-city">${esc(ic.return_city)}</span>
      </button>
    </div>`;

  wrap.querySelectorAll("[data-icview]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const target = btn.dataset.icview;
      activeView = target === activeView && target !== "day" ? "day" : target;
      selectedSpotId = null;
      selectedHotelKey = null;
      selectedHubKey = null;
      renderRibbon();
      renderLeftDetails();
      renderMap();
    })
  );
}

const dayTabsSliderState = {
  x: 0,
  w: 0,
  tx: 0,
  tw: 0,
  vx: 0,
  vw: 0,
  initialized: false,
  visible: false,
  rafId: 0,
  lastTs: 0,
  pendingAnimate: false,
  pendingFocusIdx: -1,
  ro: null,
};

function resetDayTabsSliderState() {
  if (dayTabsSliderState.rafId) {
    cancelAnimationFrame(dayTabsSliderState.rafId);
    dayTabsSliderState.rafId = 0;
  }
  dayTabsSliderState.x = 0;
  dayTabsSliderState.w = 0;
  dayTabsSliderState.tx = 0;
  dayTabsSliderState.tw = 0;
  dayTabsSliderState.vx = 0;
  dayTabsSliderState.vw = 0;
  dayTabsSliderState.initialized = false;
  dayTabsSliderState.visible = false;
  dayTabsSliderState.lastTs = 0;
  dayTabsSliderState.pendingAnimate = false;
  dayTabsSliderState.pendingFocusIdx = -1;
}

function applyDayTabsIndicatorFrame(indicator, x, w, stretch = 0) {
  if (!indicator || w <= 0) return;
  indicator.style.opacity = "1";
  indicator.style.width = `${w.toFixed(2)}px`;
  const sx = 1 + stretch;
  const sy = 1 - stretch * 0.24;
  indicator.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
}

function syncDayTabsIndicator(wrap, animate = false) {
  if (!wrap) return;
  const indicator = wrap.querySelector(".day-tabs-indicator");
  if (!indicator) return;

  const activeBtn = wrap.querySelector('[role="tab"][data-selected]');
  if (!activeBtn || wrap.offsetWidth === 0 || activeBtn.offsetWidth === 0) {
    if (dayTabsSliderState.rafId) {
      cancelAnimationFrame(dayTabsSliderState.rafId);
      dayTabsSliderState.rafId = 0;
    }
    indicator.style.opacity = "0";
    dayTabsSliderState.visible = false;
    return;
  }

  const nextX = activeBtn.offsetLeft;
  const nextW = activeBtn.offsetWidth;
  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!animate || !dayTabsSliderState.initialized || !dayTabsSliderState.visible || reducedMotion) {
    if (dayTabsSliderState.rafId) {
      cancelAnimationFrame(dayTabsSliderState.rafId);
      dayTabsSliderState.rafId = 0;
    }
    dayTabsSliderState.x = nextX;
    dayTabsSliderState.w = nextW;
    dayTabsSliderState.tx = nextX;
    dayTabsSliderState.tw = nextW;
    dayTabsSliderState.vx = 0;
    dayTabsSliderState.vw = 0;
    dayTabsSliderState.initialized = true;
    dayTabsSliderState.visible = true;
    dayTabsSliderState.lastTs = 0;
    applyDayTabsIndicatorFrame(indicator, nextX, nextW, 0);
    return;
  }

  // Place indicator at prior position immediately after DOM re-render, then spring to target
  applyDayTabsIndicatorFrame(indicator, dayTabsSliderState.x, dayTabsSliderState.w, 0);
  dayTabsSliderState.tx = nextX;
  dayTabsSliderState.tw = nextW;
  dayTabsSliderState.visible = true;

  if (Math.abs(dayTabsSliderState.tx - dayTabsSliderState.x) < 0.4 && Math.abs(dayTabsSliderState.tw - dayTabsSliderState.w) < 0.4) {
    dayTabsSliderState.x = nextX;
    dayTabsSliderState.w = nextW;
    applyDayTabsIndicatorFrame(indicator, nextX, nextW, 0);
    return;
  }

  if (dayTabsSliderState.rafId) {
    cancelAnimationFrame(dayTabsSliderState.rafId);
    dayTabsSliderState.rafId = 0;
  }
  dayTabsSliderState.lastTs = 0;

  const STIFFNESS = 560;
  const DAMPING = 32;
  const tick = (ts) => {
    const curIndicator = wrap.querySelector(".day-tabs-indicator");
    if (!curIndicator || !dayTabsSliderState.visible) {
      dayTabsSliderState.rafId = 0;
      dayTabsSliderState.lastTs = 0;
      return;
    }
    const dt = dayTabsSliderState.lastTs ? Math.min(0.032, (ts - dayTabsSliderState.lastTs) / 1000) : 0.016;
    dayTabsSliderState.lastTs = ts;

    const fx = (dayTabsSliderState.tx - dayTabsSliderState.x) * STIFFNESS;
    const fw = (dayTabsSliderState.tw - dayTabsSliderState.w) * STIFFNESS;
    const damp = Math.exp(-DAMPING * dt);
    dayTabsSliderState.vx = (dayTabsSliderState.vx + fx * dt) * damp;
    dayTabsSliderState.vw = (dayTabsSliderState.vw + fw * dt) * damp;
    dayTabsSliderState.x += dayTabsSliderState.vx * dt;
    dayTabsSliderState.w += dayTabsSliderState.vw * dt;

    const stretch = Math.min(0.18, Math.abs(dayTabsSliderState.vx) * 0.00038);
    const settled =
      Math.abs(dayTabsSliderState.tx - dayTabsSliderState.x) < 0.25 &&
      Math.abs(dayTabsSliderState.tw - dayTabsSliderState.w) < 0.25 &&
      Math.abs(dayTabsSliderState.vx) < 2 &&
      Math.abs(dayTabsSliderState.vw) < 2;

    if (settled) {
      dayTabsSliderState.x = dayTabsSliderState.tx;
      dayTabsSliderState.w = dayTabsSliderState.tw;
      dayTabsSliderState.vx = 0;
      dayTabsSliderState.vw = 0;
      applyDayTabsIndicatorFrame(curIndicator, dayTabsSliderState.x, dayTabsSliderState.w, 0);
      dayTabsSliderState.rafId = 0;
      dayTabsSliderState.lastTs = 0;
      return;
    }

    applyDayTabsIndicatorFrame(curIndicator, dayTabsSliderState.x, dayTabsSliderState.w, stretch);
    dayTabsSliderState.rafId = requestAnimationFrame(tick);
  };

  dayTabsSliderState.rafId = requestAnimationFrame(tick);
}

function activateDayTab(idx, options = {}) {
  if (!currentPlan?.days?.length) return;
  const { focusTab = false } = options;
  const len = currentPlan.days.length;
  const nextIdx = Math.max(0, Math.min(len - 1, Number(idx) || 0));
  const dayChanged = activeView !== "day" || activeDayIdx !== nextIdx;
  const tabChanged = activeResultTab !== "itinerary";
  const changed = dayChanged || tabChanged;

  if (!changed) {
    if (focusTab) {
      document.getElementById(`dayTab-${nextIdx}`)?.focus({ preventScroll: true });
    }
    return;
  }

  dayTabsSliderState.pendingAnimate = dayChanged;
  if (focusTab) dayTabsSliderState.pendingFocusIdx = nextIdx;
  window.LiquidUI?.playSound?.("segment");

  activeView = "day";
  activeResultTab = "itinerary";
  activeDayIdx = nextIdx;
  selectedSpotId = null;
  selectedHotelKey = null;
  selectedHubKey = null;
  lastTimelineAnimKey = "";
  clearTimeout(timelineAnimTimer);
  closeHotelLivePriceMenu?.(false);
  clearPreviewHotelMarker();
  closeAmapPopup();
  setHoveredLeg(-1);
  viewingIntercityMode = { outbound: "", inbound: "" };
  hotelPickerDayIdx = -1;
  hotelSearchResults = [];
  renderRibbon();
  renderLeftDetails();
  if (dayChanged) renderMap();
}

function bindDayTabsEvents(wrap) {
  if (!wrap || wrap.dataset.tabsBound === "1") return;
  wrap.dataset.tabsBound = "1";

  wrap.addEventListener("click", (ev) => {
    const btn = ev.target.closest(".ribbon-day-tab");
    if (!btn || !wrap.contains(btn)) return;
    activateDayTab(parseInt(btn.dataset.idx, 10), { focusTab: false });
  });

  wrap.addEventListener("keydown", (ev) => {
    const btn = ev.target.closest('[role="tab"]');
    if (!btn || !wrap.contains(btn)) return;
    const tabs = Array.from(wrap.querySelectorAll('[role="tab"]'));
    if (!tabs.length) return;
    const cur = tabs.indexOf(btn);
    if (cur < 0) return;

    if (ev.key === "ArrowRight") {
      ev.preventDefault();
      activateDayTab((cur + 1) % tabs.length, { focusTab: true });
    } else if (ev.key === "ArrowLeft") {
      ev.preventDefault();
      activateDayTab((cur - 1 + tabs.length) % tabs.length, { focusTab: true });
    } else if (ev.key === "Home") {
      ev.preventDefault();
      activateDayTab(0, { focusTab: true });
    } else if (ev.key === "End") {
      ev.preventDefault();
      activateDayTab(tabs.length - 1, { focusTab: true });
    } else if (ev.key === "Enter" || ev.key === " ") {
      ev.preventDefault();
      activateDayTab(cur, { focusTab: true });
    }
  });

  if (window.ResizeObserver && !dayTabsSliderState.ro) {
    dayTabsSliderState.ro = new ResizeObserver(() => syncDayTabsIndicator(wrap, false));
    dayTabsSliderState.ro.observe(wrap);
  }
}

function renderDayTabs() {
  const wrap = document.getElementById("dayTabs");
  if (!wrap || !currentPlan?.days?.length) return;

  const tabsHtml = currentPlan.days
    .map((d, idx) => {
      const c = DAY_COLORS[idx % DAY_COLORS.length];
      const isActive = activeView === "day" && idx === activeDayIdx;
      const tabIdx = activeView === "day" ? (isActive ? "0" : "-1") : idx === 0 ? "0" : "-1";
      const tipTitle = `${cnDay(d.day_index)} · ${d.date} ${d.weekday_name} · ${d.weather}${d.temp_range ? ` ${d.temp_range}` : ""}`;
      return `<button type="button" id="dayTab-${idx}" class="ribbon-day-tab${isActive ? " active" : ""}" role="tab" aria-selected="${isActive ? "true" : "false"}" aria-controls="dayDetailSection" tabindex="${tabIdx}"${isActive ? " data-selected" : ""} data-idx="${idx}" style="--tab-c:${c}" title="${esc(tipTitle)}">
        <span class="ribbon-day-top">
          <i class="ribbon-day-dot" aria-hidden="true"></i>
          <span>${cnDay(d.day_index)}</span>
          ${weatherIcon(d.weather)}
        </span>
        <span class="ribbon-day-sub">${d.date.slice(5).replace("-", "/")} ${esc(d.weekday_name)}</span>
        ${d.alerts.length ? '<i class="flag" aria-hidden="true"></i>' : ""}
      </button>`;
    })
    .join("");

  wrap.innerHTML = `<span class="day-tabs-indicator" aria-hidden="true"></span>${tabsHtml}`;

  bindDayTabsEvents(wrap);

  const shouldAnimate = dayTabsSliderState.pendingAnimate;
  const focusIdx = dayTabsSliderState.pendingFocusIdx;
  dayTabsSliderState.pendingAnimate = false;
  dayTabsSliderState.pendingFocusIdx = -1;

  syncDayTabsIndicator(wrap, shouldAnimate);

  if (focusIdx >= 0) {
    document.getElementById(`dayTab-${focusIdx}`)?.focus({ preventScroll: true });
  }

  const activeTabEl = wrap.querySelector('[role="tab"][data-selected]');
  if (activeTabEl && typeof activeTabEl.scrollIntoView === "function") {
    activeTabEl.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
  }
}

/* ---------- Left Column: Detailed Information ---------- */
function renderLeftDetails() {
  const icBox = document.getElementById("intercityDetail");
  const tabBar = document.getElementById("resultTabBar");
  const panIt = document.getElementById("panelItinerary");
  const panBg = document.getElementById("panelBudget");
  const dayBox = document.getElementById("dayDetailSection");

  if ((activeView === "outbound" || activeView === "inbound") && currentPlan.intercity) {
    tabBar.hidden = true;
    panIt.hidden = true;
    panBg.hidden = true;
    icBox.hidden = false;
    renderIntercityDetail();
  } else {
    icBox.hidden = true;
    tabBar.hidden = false;
    dayBox.hidden = false;
    setResultTab(activeResultTab);
    renderActiveDay();
  }
  updateBackBtnLabel();
}

function splitTicketTime(raw) {
  const s = String(raw || "").trim();
  if (s.startsWith("次日")) {
    return { main: s.slice(2).trim(), nextDay: true };
  }
  if (s.startsWith("+1")) {
    return { main: s.slice(2).trim(), nextDay: true };
  }
  return { main: s, nextDay: false };
}

function renderIntercityDetail() {
  const ic = currentPlan.intercity;
  const isOut = activeView === "outbound";
  const dirKey = isOut ? "outbound" : "inbound";
  const leg = isOut ? ic.outbound : ic.inbound;
  const useRail = currentPlan.student_rail !== undefined && currentPlan.student_rail !== null ? Boolean(currentPlan.student_rail) : Boolean(currentPlan.is_student);
  const travelers = Math.max(1, Number(currentPlan.travelers) || 1);

  const options = leg.options || [];
  const viewingMode = options.some((o) => o.mode === viewingIntercityMode[dirKey])
    ? viewingIntercityMode[dirKey]
    : leg.selected_mode;
  const viewOpt = options.find((o) => o.mode === viewingMode) || options[0];
  if (!viewOpt) return;

  const scheds = viewOpt.schedules || [];
  const hasStudentOpt = useRail && viewOpt.student_discount_note && viewOpt.effective_unit_price < viewOpt.unit_price;
  const isViewOptChosen = viewOpt.mode === leg.selected_mode;

  const ticketsBodyHtml = scheds.length
    ? `<div class="ic-tickets-wrap">
        <div class="ic-tickets-head">
          <span>可选班次（${scheds.length}）${hasStudentOpt ? `<span class="ic-opt-discount"> · ${esc(viewOpt.student_discount_note)}</span>` : ""}</span>
          <span>点击票面即选用</span>
        </div>
        <div class="ic-tickets">
          ${scheds
            .map((sc) => {
              const scActive = isViewOptChosen && sc.code === (leg.selected_schedule_code || viewOpt.selected_schedule_code);
              const isVerified = (sc.source_tag || "").includes("高德实测");
              const depT = splitTicketTime(sc.departure_time);
              const arrT = splitTicketTime(sc.arrival_time);
              const showCarrier = sc.carrier && !viewOpt.mode.includes(sc.carrier);
              const totalFare = +(Number(sc.effective_price) * travelers).toFixed(1);
              return `<button type="button" class="ic-ticket ${scActive ? "is-selected" : ""}" data-pick-mode="${esc(viewOpt.mode)}" data-pick-code="${esc(sc.code)}">
                <div class="ic-ticket-top">
                  <div class="ic-ticket-meta">
                    <span class="ic-ticket-code">${esc(sc.code)}</span>
                    ${showCarrier ? `<span class="ic-ticket-carrier">${esc(sc.carrier)}</span>` : ""}
                    ${isVerified ? `<span class="ic-sched-src verified">高德实测</span>` : ""}
                  </div>
                  ${scActive ? `<span class="ic-ticket-badge">${icon("check")}已选</span>` : ""}
                </div>
                <div class="ic-ticket-body">
                  <div class="ic-ticket-leg">
                    <div class="ic-ticket-end">
                      <div class="ic-ticket-time">${esc(depT.main)}</div>
                      <div class="ic-ticket-station" title="${esc(sc.departure_station)}">${esc(sc.departure_station)}</div>
                    </div>
                    <div class="ic-ticket-mid">
                      <div class="ic-ticket-dur">${esc(sc.duration_text)}</div>
                      <div class="ic-ticket-arc" aria-hidden="true"></div>
                    </div>
                    <div class="ic-ticket-end is-arr">
                      <div class="ic-ticket-time">${esc(arrT.main)}${arrT.nextDay ? "<sup>+1</sup>" : ""}</div>
                      <div class="ic-ticket-station" title="${esc(sc.arrival_station)}">${esc(sc.arrival_station)}</div>
                    </div>
                  </div>
                  <div class="ic-ticket-fare">
                    ${sc.effective_price < sc.price ? `<s>${money(sc.price)}</s>` : ""}
                    <div class="ic-ticket-unit"><strong>${money(sc.effective_price)}</strong><small>/人</small></div>
                    ${travelers > 1 ? `<div class="ic-ticket-total">${travelers}人 ${money(totalFare)}</div>` : ""}
                  </div>
                </div>
              </button>`;
            })
            .join("")}
        </div>
      </div>`
    : `<div class="ic-tickets-wrap">
        <div class="ic-drive-ticket ${isViewOptChosen ? "is-selected" : ""}">
          <div class="ic-drive-top">
            <div class="ic-drive-route">
              <strong>${esc(viewOpt.departure_hub || leg.from_city)} → ${esc(viewOpt.arrival_hub || leg.to_city)}</strong>
              <span>约 ${esc(viewOpt.duration_text)}${(viewOpt.mode || "").includes("自驾") ? ` · 按 ${Math.ceil(travelers / 4)} 辆车过路及油费估算` : ""}</span>
            </div>
            <div class="ic-drive-price">
              ${viewOpt.effective_unit_price < viewOpt.unit_price ? `<s>${money(viewOpt.unit_price * travelers)}</s>` : ""}
              <strong>${money(viewOpt.total_cost)}</strong>
            </div>
          </div>
          <div class="ic-drive-foot">
            <span class="ic-drive-note">${esc(viewOpt.student_discount_note || "门到门自由停靠")}</span>
            ${
              isViewOptChosen
                ? `<span class="ic-drive-chosen">${icon("check")}当前已选用</span>`
                : `<button type="button" class="ic-drive-pick" data-choose-mode="${esc(viewOpt.mode)}">选用此方案</button>`
            }
          </div>
        </div>
      </div>`;

  const box = document.getElementById("intercityDetail");
  box.innerHTML = `
    <div class="ic-detail-head">
      <div>
        <h3>${esc(leg.from_city)} → ${esc(leg.to_city)}</h3>
        <p class="ic-detail-sub">${isOut ? "去程" : "返程"} · 直线约 ${leg.distance_km} km · ${travelers} 人出行${useRail ? '<span class="ic-student-pill">含学生票</span>' : ""}</p>
      </div>
      <div class="ic-dir-seg liq-seg" id="icDirSeg" data-liq-seg role="tablist" aria-label="切换去程与返程">
        <button type="button" class="${isOut ? "on" : ""}" role="tab" aria-selected="${isOut}" data-icdir="outbound">去程</button>
        <button type="button" class="${!isOut ? "on" : ""}" role="tab" aria-selected="${!isOut}" data-icdir="inbound">返程</button>
      </div>
    </div>
    <div class="ic-mode-strip" role="tablist" aria-label="对比交通方式">
      ${options
        .map((opt) => {
          const isViewing = opt.mode === viewOpt.mode;
          const isChosen = opt.mode === leg.selected_mode;
          return `<button type="button" class="ic-mode-tile ${isViewing ? "is-viewing" : ""} ${isChosen ? "is-chosen" : ""}" data-view-mode="${esc(opt.mode)}" role="tab" aria-selected="${isViewing}">
            <div class="ic-tile-top">
              ${modeIcon(opt.mode)}
              <span class="ic-tile-name">${esc(opt.mode)}</span>
              ${isChosen ? '<span class="ic-tile-chosen">已选</span>' : opt.recommended ? '<span class="ic-badge-rec">推荐</span>' : ""}
            </div>
            <div class="ic-tile-price">
              <strong>${money(opt.total_cost)}</strong>
              ${opt.effective_unit_price < opt.unit_price ? `<s>${money(opt.unit_price * travelers)}</s>` : ""}
            </div>
            <div class="ic-tile-dur">约 ${esc(opt.duration_text)}</div>
          </button>`;
        })
        .join("")}
    </div>
    ${ticketsBodyHtml}
    <div class="ic-detail-foot">余票与实时时刻以 12306 / 航司官网为准</div>`;

  window.LiquidUI?.initAll(box);
  requestAnimationFrame(() => window.LiquidUI?.syncSegments(false));

  box.querySelectorAll("[data-icdir]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const nextDir = btn.dataset.icdir === "inbound" ? "inbound" : "outbound";
      if (activeView === nextDir) return;
      activeView = nextDir;
      selectedSpotId = null;
      selectedHotelKey = null;
      selectedHubKey = null;
      renderRibbon();
      renderLeftDetails();
      renderMap();
    })
  );
  box.querySelectorAll("[data-view-mode]").forEach((tile, idx) =>
    tile.addEventListener("click", () => {
      const mode = tile.dataset.viewMode;
      if (!mode || viewingIntercityMode[dirKey] === mode || (!viewingIntercityMode[dirKey] && mode === leg.selected_mode)) return;
      viewingIntercityMode[dirKey] = mode;
      const ratio = options.length > 1 ? idx / (options.length - 1) : 0.5;
      window.LiquidUI?.playSound("tick", ratio);
      renderIntercityDetail();
    })
  );

  const commitIntercityChoice = (mode, code = "") => {
    viewingIntercityMode[dirKey] = mode;
    leg.selected_mode = mode;
    leg.selected_schedule_code = code;
    window.LiquidUI?.playSound("tap");
    optimisticSyncIntercity(currentPlan);
    const icDays = currentPlan.days || [];
    let hasPendingHub = false;
    if (icDays[0]) hasPendingHub = optimisticRebuildDayLegs(icDays[0]) || hasPendingHub;
    if (icDays.length > 1) hasPendingHub = optimisticRebuildDayLegs(icDays[icDays.length - 1]) || hasPendingHub;
    optimisticRecomputeBudgetAndMetrics(currentPlan);
    renderMetrics();
    renderRibbon();
    renderIntercityDetail();
    renderBudget();
    renderMap({ fitMode: mode === "自驾出行" ? "auto" : "none" });
    triggerRecalculate({
      fitMode: "none",
      showSyncBadge: (mode === "自驾出行" || hasPendingHub) && currentPlan.mode_used === "live",
    });
  };

  box.querySelectorAll("[data-pick-code]").forEach((btn) =>
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const mode = btn.dataset.pickMode;
      const code = btn.dataset.pickCode;
      if (leg.selected_mode === mode && leg.selected_schedule_code === code) return;
      commitIntercityChoice(mode, code);
    })
  );
  box.querySelectorAll("[data-choose-mode]").forEach((btn) =>
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const mode = btn.dataset.chooseMode;
      if (leg.selected_mode === mode) return;
      commitIntercityChoice(mode, "");
    })
  );
}

function priceMeta(sp) {
  if (sp.effective_ticket_price === 0) return `<span>${icon("ticket")}免费</span>`;
  if (sp.effective_ticket_price < sp.ticket_price)
    return `<span class="price-student">${icon("ticket")}学生票 ¥${sp.effective_ticket_price} <s>¥${sp.ticket_price}</s></span>`;
  return `<span>${icon("ticket")}约 ¥${sp.effective_ticket_price}</span>`;
}

function hotelKey(h) {
  if (!h) return "";
  return `${h.name}|${Number(h.lng).toFixed(4)}|${Number(h.lat).toFixed(4)}`;
}

function hubKey(h) {
  if (!h) return "";
  return `${h.role || "arrive"}|${h.name}|${Number(h.lng).toFixed(4)}|${Number(h.lat).toFixed(4)}`;
}

function splitDayLegs(day) {
  const legs = day.legs || [];
  let arriveHubLeg = null;
  let departLeg = null;
  let returnLeg = null;
  let departHubLeg = null;
  const spotLegs = [];
  for (const lg of legs) {
    if (lg.leg_type === "hub_arrive") arriveHubLeg = lg;
    else if (lg.leg_type === "hotel_depart") departLeg = lg;
    else if (lg.leg_type === "hotel_return") returnLeg = lg;
    else if (lg.leg_type === "hub_depart") departHubLeg = lg;
    else spotLegs.push(lg);
  }
  return { arriveHubLeg, departLeg, spotLegs, returnLeg, departHubLeg };
}

function renderHubCard(hub, isSel) {
  const isArrive = hub.role !== "depart";
  const badgeTxt = isArrive ? "抵" : "返";
  const roleTag = [hub.schedule_code, hub.time_text].filter(Boolean).join(" · ") || hub.mode || (isArrive ? "抵达站" : "返程站");
  const icDir = isArrive ? "outbound" : "inbound";
  const subHint = isArrive ? "抵站后直接前往首站 · 点击站点可在地图定位" : "游览结束后前往车站/机场返程";
  return `
    <li class="stop stop-card hub-stop ${isSel ? "selected" : ""}" data-hub-key="${esc(hubKey(hub))}" data-hub-role="${esc(hub.role || "arrive")}">
      <div class="stop-card-head">
        <span class="hub-badge-pin">${badgeTxt}</span>
        <div class="stop-card-title-wrap">
          <div class="stop-top">
            <button type="button" class="stop-title-btn" data-focus-hub="${esc(hub.role || "arrive")}">${esc(hub.name)}<span class="hub-pill-tag">${esc(roleTag)}</span></button>
            <button type="button" class="hub-switch-btn" data-open-ic="${icDir}" title="切换${isArrive ? "去程" : "返程"}班次或交通方式">换班次</button>
          </div>
          <p class="stop-addr">${esc(subHint)}</p>
        </div>
      </div>
    </li>`;
}

function renderDayAlertsHtml(day) {
  const alerts = day.alerts || [];
  if (!alerts.length) return "";
  const buckets = new Map();
  alerts.forEach((al, aIdx) => {
    const k = `${al.level || "warning"}|${al.type || "other"}`;
    if (!buckets.has(k)) buckets.set(k, []);
    buckets.get(k).push({ al, aIdx });
  });
  return Array.from(buckets.values())
    .map((group) => {
      if (group.length === 1) {
        const { al, aIdx } = group[0];
        const isWarn = al.level === "warning";
        const swap = al.backup_spot
          ? `<button type="button" class="link-btn swap-btn" data-spot="${esc(al.spot_id)}" data-aidx="${aIdx}">换成「${esc(al.backup_spot.name)}」</button>`
          : "";
        return `<div class="callout ${isWarn ? "warn" : "rain"}">${icon(isWarn ? "alert" : "umbrella")}<div class="callout-body"><div>${esc(al.message)}</div>${swap ? `<div class="callout-swaps">${swap}</div>` : ""}</div></div>`;
      }
      const first = group[0].al;
      const isWarn = first.level === "warning";
      const summaryMsg =
        first.type === "rainy_day"
          ? `预报当天有雨（${day.weather || "降水"}），${group.length} 处户外地点建议带伞或一键替换为室内备选：`
          : first.type === "monday_closed"
          ? `当天为周一，${group.length} 处场馆可能闭馆，建议调整或一键替换为备选：`
          : `${group.length} 项行程提醒：`;
      const swaps = group
        .map(({ al, aIdx }) =>
          al.backup_spot
            ? `<button type="button" class="callout-swap-pill swap-btn" data-spot="${esc(al.spot_id)}" data-aidx="${aIdx}">${esc(al.spot_name)} → 换成「${esc(al.backup_spot.name)}」</button>`
            : `<span class="callout-swap-note">${esc(al.spot_name)}</span>`
        )
        .join("");
      return `<div class="callout callout-group ${isWarn ? "warn" : "rain"}">${icon(isWarn ? "alert" : "umbrella")}<div class="callout-body"><div>${esc(summaryMsg)}</div><div class="callout-swaps">${swaps}</div></div></div>`;
    })
    .join("");
}

function renderLegRow(lg, legIdx) {
  const isHotel = lg.leg_type === "hotel_depart" || lg.leg_type === "hotel_return";
  const isHub = lg.leg_type === "hub_arrive" || lg.leg_type === "hub_depart";
  const activeKey = effectiveLegModeKey(lg);
  const showSubway = legHasSubway(lg);
  const summary = lg.transit_summary || lg.mode;
  const distDurCost = `${lg.duration_min} 分钟 · ${lg.distance_km} km${lg.cost_yuan > 0 ? ` · ¥${lg.cost_yuan}` : ""}`;
  return `
    <li class="leg leg-connector ${isHotel ? "leg-hotel" : ""} ${isHub ? "leg-hub" : ""}" data-leg-mode="${esc(activeKey)}" data-leg-idx="${legIdx}">
      <div class="leg-arrow-col" aria-hidden="true">
        <span class="leg-arrow-line"></span>
        <svg class="leg-arrow-svg" width="12" height="10" viewBox="0 0 14 12" fill="none">
          <path d="M2 2l5 7 5-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <div class="leg-card">
        <div class="leg-card-top">
          <span class="leg-card-mode"><span class="leg-mode-icon mode-${esc(activeKey)}">${modeIcon(lg.mode, activeKey)}</span><strong>${esc(summary)}</strong>${lg.is_real_amap ? '<span class="src">高德</span>' : ""}</span>
          <span class="leg-mode-switch liq-seg" data-liq-seg data-legidx="${legIdx}">
            <button type="button" class="${activeKey === "walk" ? "on" : ""}" data-mkey="walk" title="切换为步行">步行</button>
            <button type="button" class="${activeKey === "bus" ? "on" : ""}" data-mkey="bus" title="切换为公交">公交</button>
            ${showSubway ? `<button type="button" class="${activeKey === "subway" ? "on" : ""}" data-mkey="subway" title="切换为地铁">地铁</button>` : ""}
            <button type="button" class="${activeKey === "drive" ? "on" : ""}" data-mkey="drive" title="切换为打车/驾车">打车</button>
          </span>
        </div>
        <div class="leg-card-meta">${distDurCost}</div>
      </div>
    </li>`;
}

function renderHotelCandCard(ht, idx, listType, currentSelected, isMultiNight) {
  const isCur = currentSelected && hotelKey(ht) === hotelKey(currentSelected);
  const priceLabel = `¥${Math.round(ht.nightly_price || 0)}/晚`;
  const isLive = isLivePriceNote(ht.price_source);
  return `
    <div class="hotel-cand ${isCur ? "active" : ""}">
      <div class="hotel-cand-top">
        <div class="hotel-cand-name">${esc(ht.name)}${ht.tag ? `<span class="hotel-pill-tag">${esc(ht.tag)}</span>` : ""}</div>
        <div class="hotel-cand-price-wrap">
          ${isLive ? `<span class="hotel-cand-live">实时价</span>` : ""}
          <div class="hotel-cand-price">${priceLabel}</div>
        </div>
      </div>
      <div class="hotel-cand-meta">
        <span>${esc(ht.tier || "舒适型")}</span>
        ${ht.rating ? `<span class="hotel-rating">${icon("star")}<span>${esc(ht.rating)}</span></span>` : ""}
        ${ht.distance_hint ? `<span>${esc(ht.distance_hint)}</span>` : ""}
        ${ht.address ? `<span>${esc(ht.address)}</span>` : ""}
      </div>
      <div class="hotel-cand-acts">
        <button type="button" class="${isCur ? "" : "primary"}" data-pick-hotel="${listType}:${idx}" data-all="0">${isCur ? "当前已选" : "选这一晚"}</button>
        ${isMultiNight ? `<button type="button" data-pick-hotel="${listType}:${idx}" data-all="1">全行程住这家</button>` : ""}
        <button type="button" class="hotel-cand-detail-btn" data-cand-detail="${listType}:${idx}" aria-haspopup="menu" aria-expanded="false"><span>查看详情</span>${icon("externalLink")}</button>
      </div>
    </div>`;
}

function renderActiveDay() {
  const day = currentPlan.days[activeDayIdx];
  if (!day) return;
  const color = DAY_COLORS[activeDayIdx % DAY_COLORS.length];
  const isMultiNight = currentPlan.days.length > 2;
  const isLastDay = activeDayIdx === currentPlan.days.length - 1;
  const dayBox = document.getElementById("dayDetailSection");
  if (dayBox) dayBox.style.setProperty("--day-accent", color);
  const spotCount = day.spots?.length || 0;

  document.getElementById("detailDayTitle").textContent = `${cnDay(day.day_index)} · ${day.date.slice(5).replace("-", "/")} ${day.weekday_name}`;
  document.getElementById("dayMeta").innerHTML = `
    <span class="day-meta-pill pill-weather">${weatherIcon(day.weather)}<b>${esc(day.weather)}</b><span>${esc(day.temp_range)}</span></span>
    <span class="day-meta-pill pill-route">${icon("route")}<span>当天路程</span><b>${km(day.day_distance_km)}</b><span>· 约 <b>${day.day_commute_min}</b> 分钟</span></span>
    <span class="day-meta-pill pill-count"><b>${spotCount}</b> 站</span>`;

  const alertsEl = document.getElementById("dayAlerts");
  alertsEl.innerHTML = renderDayAlertsHtml(day);
  alertsEl.querySelectorAll(".swap-btn").forEach((btn) =>
    btn.addEventListener("click", () => {
      const bk = day.alerts[parseInt(btn.dataset.aidx, 10)]?.backup_spot;
      const spotId = btn.dataset.spot;
      const pos = day.spots.findIndex((s) => s.id === spotId);
      if (!bk || pos === -1) return;
      day.spots[pos] = JSON.parse(JSON.stringify(bk));
      day.alerts = (day.alerts || []).filter((al) => al.spot_id !== spotId);
      const hasPending = optimisticRebuildDayLegs(day);
      optimisticRecomputeBudgetAndMetrics(currentPlan);
      renderMetrics();
      renderRibbon();
      renderActiveDay();
      renderBudget();
      renderMap({ fitMode: "none" });
      triggerRecalculate({
        fitMode: "none",
        showSyncBadge: hasPending && currentPlan.mode_used === "live",
      });
    })
  );

  const { arriveHubLeg, departLeg, spotLegs, returnLeg, departHubLeg } = splitDayLegs(day);
  const tl = document.getElementById("timeline");
  if (!day.spots.length) {
    tl.innerHTML = `<li class="stop-addr">这一天还没有安排地点</li>`;
  } else {
    let html = "";

    // 1. Day 1 arrival hub OR morning departure from last night's hotel
    if (day.arrive_hub) {
      const ah = day.arrive_hub;
      const aSel = Boolean(selectedHubKey && selectedHubKey === hubKey(ah));
      html += renderHubCard(ah, aSel);
      if (arriveHubLeg) {
        html += renderLegRow(arriveHubLeg, day.legs.indexOf(arriveHubLeg));
      }
    } else if (day.depart_hotel) {
      const dh = day.depart_hotel;
      const dSel = selectedHotelKey && selectedHotelKey === hotelKey(dh);
      html += `
        <li class="stop stop-card hotel-stop hotel-depart-stop ${dSel ? "selected" : ""}" data-hotel-key="${esc(hotelKey(dh))}" data-hotel-role="depart">
          <div class="stop-card-head">
            <span class="hotel-badge-pin depart">${isLastDay ? "退" : "宿"}</span>
            <div class="stop-card-title-wrap">
              <button type="button" class="stop-title-btn" data-focus-hotel="depart">${esc(dh.name)}<span class="hotel-pill-tag">${isLastDay ? "退房出发" : "酒店出发"}</span></button>
              ${dh.address ? `<p class="stop-addr">${esc(dh.address)}</p>` : ""}
            </div>
          </div>
        </li>`;
      if (departLeg) {
        html += renderLegRow(departLeg, day.legs.indexOf(departLeg));
      }
    }

    // 2. Day attractions & spot-to-spot legs
    day.spots.forEach((sp, sIdx) => {
      const verifiedDot = sp.verified_by_amap
        ? `<span class="verified-dot" title="${esc(sp.source_tag || "高德坐标已核验")}" aria-label="高德坐标已核验">${icon("check")}</span>`
        : "";
      html += `
        <li class="stop stop-card spot-card ${selectedSpotId === sp.id ? "selected" : ""}" data-id="${esc(sp.id)}">
          <div class="stop-card-head">
            <span class="stop-num" style="--c:${color}">${sIdx + 1}</span>
            <div class="stop-card-title-wrap">
              <div class="stop-top">
                <button type="button" class="stop-title-btn" data-focus="${esc(sp.id)}">${esc(sp.name)}${verifiedDot}</button>
                <div class="stop-actions">
                  <button type="button" title="上移" aria-label="上移 ${esc(sp.name)}" data-move="${sIdx}" data-delta="-1" ${sIdx === 0 ? "disabled" : ""}>${icon("up")}</button>
                  <button type="button" title="下移" aria-label="下移 ${esc(sp.name)}" data-move="${sIdx}" data-delta="1" ${sIdx === day.spots.length - 1 ? "disabled" : ""}>${icon("down")}</button>
                  <button type="button" title="删除" aria-label="删除 ${esc(sp.name)}" class="del" data-del="${sIdx}">${icon("x")}</button>
                </div>
              </div>
              <div class="stop-meta">
                <span>${icon("clock")}${sp.duration_hours} 小时</span>
                ${sp.open_hours ? `<span>开放 ${esc(sp.open_hours)}</span>` : ""}
                ${priceMeta(sp)}
                <span>${icon(sp.is_indoor ? "home" : "tree")}${sp.is_indoor ? "室内" : "户外"}</span>
              </div>
            </div>
          </div>
          ${sp.address ? `<p class="stop-addr stop-card-subaddr">${esc(sp.address)}</p>` : ""}
          ${sp.tips ? `<p class="stop-tip">${esc(sp.tips)}</p>` : ""}
        </li>`;
      const lg = spotLegs[sIdx];
      if (lg && sIdx < day.spots.length - 1) {
        html += renderLegRow(lg, day.legs.indexOf(lg));
      }
    });

    // 3. Night stay hotel card & interactive switcher
    if (day.selected_hotel) {
      if (returnLeg) {
        html += renderLegRow(returnLeg, day.legs.indexOf(returnLeg));
      }
      const sh = day.selected_hotel;
      const sSel = selectedHotelKey && selectedHotelKey === hotelKey(sh);
      const pickerOpen = hotelPickerDayIdx === activeDayIdx;
      const cands = day.hotel_options || [];
      const shVerifiedDot = sh.verified_by_amap
        ? `<span class="verified-dot" title="高德坐标已核验" aria-label="高德坐标已核验">${icon("check")}</span>`
        : "";
      html += `
        <li class="stop stop-card hotel-stop hotel-card-stay ${sSel ? "selected" : ""}" data-hotel-key="${esc(hotelKey(sh))}" data-hotel-role="stay">
          <div class="stop-card-head">
            <span class="hotel-badge-pin">宿</span>
            <div class="stop-card-title-wrap">
              <div class="stop-top">
                <button type="button" class="stop-title-btn" data-focus-hotel="stay">${esc(sh.name)}${shVerifiedDot}<span class="hotel-pill-tag">第${day.day_index}晚入住</span></button>
                <button type="button" class="card-pill-btn" id="toggleHotelPickerBtn" aria-expanded="${pickerOpen}"><span>${pickerOpen ? "收起" : "换酒店"}</span>${icon(pickerOpen ? "up" : "down")}</button>
              </div>
              <div class="stop-meta">
                <span>${icon("bed")}${esc(sh.tier || "舒适型")}</span>
                ${sh.rating ? `<span class="hotel-rating">${icon("star")}<span>${esc(sh.rating)}</span></span>` : ""}
                ${sh.distance_hint ? `<span>${esc(sh.distance_hint)}</span>` : ""}
                ${sh.tag ? `<span>${esc(sh.tag)}</span>` : ""}
              </div>
            </div>
          </div>
          ${sh.address ? `<p class="stop-addr stop-card-subaddr">${esc(sh.address)}</p>` : ""}
          ${day.hotel_move_tip ? `<div class="hotel-move-tip">${esc(day.hotel_move_tip)}</div>` : ""}
          <div class="hotel-price-bar">
            <div class="hotel-price-main">
              <div class="hotel-price-left">
                <span class="hotel-price-label">每晚房价</span>
                <span class="hotel-price-edit">¥<input id="hotelPriceInput" type="number" min="20" max="20000" step="10" value="${Math.round(sh.nightly_price || 0)}" />/晚</span>
              </div>
              <div class="hotel-price-actions">
                <button type="button" class="hotel-live-price-btn" id="checkLiveHotelPriceBtn" aria-haspopup="menu" aria-expanded="false"><span>查看酒店详情</span>${icon("externalLink")}</button>
                ${isMultiNight ? `<button type="button" class="hotel-sync-pill" id="syncHotelPriceAllBtn">全程住这家</button>` : ""}
              </div>
            </div>
            <div class="hotel-price-note ${isCustomPriceNote(sh.price_source) ? "is-custom-price" : isLivePriceNote(sh.price_source) ? "is-live-price" : ""}">${sh.price_source === "实时含税价" ? "● RollingGo 实时含税价" : sh.price_source === "飞猪实时价" ? "● 飞猪实时价" : esc(sh.price_source || "参考均价")}</div>
          </div>
          ${
            pickerOpen
              ? `<div class="hotel-picker">
                  <div class="hotel-search-row">
                    <input id="hotelSearchInput" type="text" value="${esc(hotelSearchQuery)}" placeholder="搜索自己已订或心仪酒店，如：全季、亚朵…" />
                    <button type="button" class="btn btn-outline btn-sm" id="hotelSearchBtn" ${hotelSearchLoading ? "disabled" : ""}>${hotelSearchLoading ? "搜索中…" : "搜酒店"}</button>
                  </div>
                  ${
                    hotelSearchResults.length
                      ? `<div class="hotel-cand-list">
                          <div class="hotel-cand-title">酒店搜索结果</div>
                          ${hotelSearchResults.map((ht, i) => renderHotelCandCard(ht, i, "search", sh, isMultiNight)).join("")}
                        </div>`
                      : ""
                  }
                  <div class="hotel-cand-list">
                    <div class="hotel-cand-title">推荐候选酒店（点击即可切换并重算路线）</div>
                    ${cands.map((ht, i) => renderHotelCandCard(ht, i, "cand", sh, isMultiNight)).join("")}
                  </div>
                </div>`
              : ""
          }
        </li>`;
    }

    // 4. Last day return hub card
    if (day.depart_hub) {
      if (departHubLeg) {
        html += renderLegRow(departHubLeg, day.legs.indexOf(departHubLeg));
      }
      const dhub = day.depart_hub;
      const dhSel = Boolean(selectedHubKey && selectedHubKey === hubKey(dhub));
      html += renderHubCard(dhub, dhSel);
    }

    tl.innerHTML = html;
    closeHotelLivePriceMenu(false);
    const animKey = `${currentPlan.plan_id || currentPlan.city || ""}|${activeDayIdx}|${day.date || ""}`;
    if (animKey !== lastTimelineAnimKey) {
      lastTimelineAnimKey = animKey;
      clearTimeout(timelineAnimTimer);
      tl.classList.remove("is-entering");
      Array.from(tl.children).forEach((el, idx) => {
        el.style.setProperty("--stagger-i", String(Math.min(idx, 9)));
      });
      void tl.offsetWidth;
      tl.classList.add("is-entering");
      timelineAnimTimer = setTimeout(() => {
        tl.classList.remove("is-entering");
      }, 560);
    }
    window.LiquidUI?.initAll(tl);
    tl.querySelectorAll("[data-focus]").forEach((el) => el.addEventListener("click", () => focusSpot(el.dataset.focus)));
    tl.querySelectorAll(".spot-card[data-id]").forEach((card) =>
      card.addEventListener("click", (e) => {
        if (e.target.closest("button, a, input, select, textarea, summary")) return;
        focusSpot(card.dataset.id);
      })
    );
    tl.querySelectorAll("[data-focus-hub]").forEach((el) =>
      el.addEventListener("click", () => {
        const target = el.dataset.focusHub === "depart" ? day.depart_hub : day.arrive_hub;
        if (target) focusHub(target);
      })
    );
    tl.querySelectorAll(".hub-stop[data-hub-role]").forEach((card) =>
      card.addEventListener("click", (e) => {
        if (e.target.closest("button, a, input, select, textarea")) return;
        const target = card.dataset.hubRole === "depart" ? day.depart_hub : day.arrive_hub;
        if (target) focusHub(target);
      })
    );
    tl.querySelectorAll("[data-open-ic]").forEach((btn) =>
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        activeView = btn.dataset.openIc === "inbound" ? "inbound" : "outbound";
        selectedSpotId = null;
        selectedHotelKey = null;
        selectedHubKey = null;
        renderRibbon();
        renderLeftDetails();
        renderMap();
      })
    );
    tl.querySelectorAll("[data-focus-hotel]").forEach((el) =>
      el.addEventListener("click", () => {
        const target = el.dataset.focusHotel === "depart" ? day.depart_hotel : day.selected_hotel;
        if (target) focusHotel(target);
      })
    );
    tl.querySelectorAll(".hotel-stop[data-hotel-role]").forEach((card) =>
      card.addEventListener("click", (e) => {
        if (e.target.closest("button, a, input, select, textarea, .hotel-picker")) return;
        const target = card.dataset.hotelRole === "depart" ? day.depart_hotel : day.selected_hotel;
        if (target) focusHotel(target);
      })
    );
    tl.querySelectorAll("[data-move]").forEach((el) =>
      el.addEventListener("click", () => moveSpot(parseInt(el.dataset.move, 10), parseInt(el.dataset.delta, 10)))
    );
    tl.querySelectorAll("[data-del]").forEach((el) => el.addEventListener("click", () => deleteSpot(parseInt(el.dataset.del, 10))));

    // Per-leg travel mode switchers
    tl.querySelectorAll(".leg-mode-switch button").forEach((btn) =>
      btn.addEventListener("click", () => {
        const wrap = btn.closest(".leg-mode-switch");
        const legIdx = parseInt(wrap.dataset.legidx, 10);
        const mkey = btn.dataset.mkey;
        const lg = day.legs?.[legIdx];
        if (!lg || !mkey) return;
        const curKey = effectiveLegModeKey(lg);
        if (curKey === mkey && lg.preferred_mode === mkey) return;
        const hadSubway = legHasSubway(lg);
        lg.preferred_mode = mkey;
        if (hadSubway) lg.has_subway = true;
        const hasPending = optimisticRebuildDayLegs(day);
        optimisticRecomputeBudgetAndMetrics(currentPlan);
        renderMetrics();
        renderActiveDay();
        renderBudget();
        renderMap({ fitMode: "none" });
        triggerRecalculate({
          fitMode: "none",
          showSyncBadge: hasPending && currentPlan.mode_used === "live",
        });
      })
    );

    // Hotel card interactive controls
    document.getElementById("toggleHotelPickerBtn")?.addEventListener("click", () => {
      hotelPickerDayIdx = hotelPickerDayIdx === activeDayIdx ? -1 : activeDayIdx;
      hotelSearchResults = [];
      renderActiveDay();
    });
    const priceInput = document.getElementById("hotelPriceInput");
    if (priceInput) {
      priceInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          priceInput.blur();
        }
      });
      priceInput.addEventListener("change", () => updateHotelPrice(activeDayIdx, priceInput.value, false));
    }
    document.getElementById("syncHotelPriceAllBtn")?.addEventListener("click", () => {
      if (!day?.selected_hotel) return;
      const rawVal = document.getElementById("hotelPriceInput")?.value;
      const parsed = Math.round(Number(rawVal));
      if (
        Number.isFinite(parsed) &&
        parsed >= 20 &&
        parsed <= 20000 &&
        parsed !== Math.round(day.selected_hotel.nightly_price || 0)
      ) {
        day.selected_hotel.nightly_price = parsed;
        day.selected_hotel.price_source = "已填实付价";
      }
      window.LiquidUI?.playSound?.("tap");
      applyHotelToDay(activeDayIdx, day.selected_hotel, true);
      const syncedBtn = document.getElementById("syncHotelPriceAllBtn");
      if (syncedBtn) {
        syncedBtn.textContent = "已全程入住 ✓";
        syncedBtn.classList.add("is-synced");
        setTimeout(() => {
          if (syncedBtn.isConnected) {
            syncedBtn.textContent = "全程住这家";
            syncedBtn.classList.remove("is-synced");
          }
        }, 1400);
      }
    });
    document.getElementById("checkLiveHotelPriceBtn")?.addEventListener("click", (e) => {
      e.stopPropagation();
      openHotelLivePriceMenu(e.currentTarget, day.selected_hotel, day.date);
    });
    const hsInput = document.getElementById("hotelSearchInput");
    const hsBtn = document.getElementById("hotelSearchBtn");
    if (hsInput && hsBtn) {
      hsInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          searchCustomHotelsApi(hsInput.value);
        }
      });
      hsBtn.addEventListener("click", () => searchCustomHotelsApi(hsInput.value));
    }
    tl.querySelectorAll("[data-pick-hotel]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const [type, idxStr] = btn.dataset.pickHotel.split(":");
        const idx = parseInt(idxStr, 10);
        const applyAll = btn.dataset.all === "1";
        const pool = type === "search" ? hotelSearchResults : day.hotel_options || [];
        const picked = pool[idx];
        if (picked) applyHotelToDay(activeDayIdx, picked, applyAll);
      })
    );
    tl.querySelectorAll("[data-cand-detail]").forEach((btn) =>
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const [type, idxStr] = btn.dataset.candDetail.split(":");
        const idx = parseInt(idxStr, 10);
        const pool = type === "search" ? hotelSearchResults : day.hotel_options || [];
        const picked = pool[idx];
        if (picked) openHotelLivePriceMenu(btn, picked, day.date);
      })
    );
  }

  document.getElementById("dayExtra").innerHTML = `
    ${day.meals_suggestion ? `<div>${icon("utensils")}<span><b>吃什么</b>　${esc(day.meals_suggestion)}</span></div>` : ""}
    ${!day.selected_hotel && day.hotel_suggestion ? `<div>${icon("bed")}<span><b>住哪里</b>　${esc(day.hotel_suggestion)}</span></div>` : ""}`;
}

function openAmapPopup(payload) {
  if (!amapInstance || !window.AMap || !payload) return;
  if (!amapInfoWindow) {
    amapInfoWindow = new window.AMap.InfoWindow({
      isCustom: true,
      autoMove: true,
      avoid: getMapFitPadding(),
      offset: new window.AMap.Pixel(0, -18),
      closeWhenClickMap: false,
    });
  } else if (typeof amapInfoWindow.setAvoid === "function") {
    try {
      amapInfoWindow.setAvoid(getMapFitPadding());
    } catch {}
  }

  let lng = 0;
  let lat = 0;
  let badgeHtml = "";
  let titleText = "";
  let metaHtml = "";
  let addrText = "";
  let tipText = "";
  let locateSelector = "";

  if (payload.kind === "spot" && payload.spot) {
    const sp = payload.spot;
    const dIdx = Number.isFinite(payload.dayIdx) ? payload.dayIdx : activeDayIdx;
    const color = DAY_COLORS[dIdx % DAY_COLORS.length];
    lng = Number(sp.lng);
    lat = Number(sp.lat);
    titleText = sp.name;
    badgeHtml = `<span class="amap-popup-badge is-spot" style="background:${color}">${payload.spotOrder || 1}</span>`;
    metaHtml = `
      <span>${icon("clock")}${sp.duration_hours} 小时</span>
      ${sp.open_hours ? `<span>开放 ${esc(sp.open_hours)}</span>` : ""}
      ${priceMeta(sp)}
      <span>${icon(sp.is_indoor ? "home" : "tree")}${sp.is_indoor ? "室内" : "户外"}</span>`;
    addrText = sp.address || "";
    tipText = sp.tips || "";
    locateSelector = `#timeline .stop[data-id="${CSS.escape(sp.id)}"]`;
  } else if (payload.kind === "hotel" && payload.hotel) {
    const h = payload.hotel;
    const entry = payload.hotelEntry || collectTripHotels().find((it) => it.key === hotelKey(h));
    lng = Number(h.lng);
    lat = Number(h.lat);
    titleText = h.name;
    badgeHtml = `<span class="amap-popup-badge is-hotel">宿</span>`;
    const priceTxt = `¥${Math.round(Number(h.nightly_price) || 0)}/晚`;
    metaHtml = `
      ${entry?.nightsLabel ? `<span class="amap-popup-pill is-amber">${esc(entry.nightsLabel)}</span>` : ""}
      <span>${esc(h.tier || "舒适型")}</span>
      ${h.rating ? `<span class="amap-popup-rating">${icon("star")}${esc(h.rating)}</span>` : ""}
      <span class="amap-popup-price">${esc(priceTxt)}</span>`;
    addrText = h.address || "";
    locateSelector = `#timeline .hotel-stop[data-hotel-key="${CSS.escape(hotelKey(h))}"]`;
  } else if (payload.kind === "hub" && payload.hub) {
    const hb = payload.hub;
    lng = Number(hb.lng);
    lat = Number(hb.lat);
    titleText = hb.name;
    const roleTxt = hb.role === "depart" ? "返" : "抵";
    badgeHtml = `<span class="amap-popup-badge is-hub">${roleTxt}</span>`;
    const tagParts = [hb.mode, hb.schedule_code, hb.time_text].filter(Boolean);
    metaHtml = `<span>${esc(tagParts.join(" · ") || "交通枢纽站")}</span>`;
    locateSelector = `#timeline .hub-stop[data-hub-key="${CSS.escape(hubKey(hb))}"]`;
  } else {
    return;
  }

  if (!Number.isFinite(lng) || !Number.isFinite(lat)) return;
  const navUrl = buildAmapNavUrl(lng, lat, titleText);

  const cardEl = document.createElement("div");
  cardEl.className = "amap-popup-card";
  cardEl.innerHTML = `
    <div class="amap-popup-head">
      ${badgeHtml}
      <strong class="amap-popup-title">${esc(titleText)}</strong>
      <button type="button" class="amap-popup-close" data-popup-close title="关闭卡片" aria-label="关闭卡片">${icon("x")}</button>
    </div>
    <div class="amap-popup-meta">${metaHtml}</div>
    ${addrText ? `<div class="amap-popup-addr">${icon("mapPin")}<span>${esc(addrText)}</span></div>` : ""}
    ${tipText ? `<div class="amap-popup-tip">${esc(tipText)}</div>` : ""}
    <div class="amap-popup-actions">
      ${locateSelector ? `<button type="button" class="amap-popup-btn" data-popup-locate>时间轴查看</button>` : ""}
      <a class="amap-popup-btn is-primary" href="${esc(navUrl)}" target="_blank" rel="noopener noreferrer">
        ${icon("navigation")}<span>高德导航</span>${icon("externalLink")}
      </a>
    </div>`;

  cardEl.addEventListener("click", (e) => e.stopPropagation());
  cardEl.addEventListener("dblclick", (e) => e.stopPropagation());

  cardEl.querySelector("[data-popup-close]")?.addEventListener("click", (e) => {
    e.stopPropagation();
    selectedSpotId = null;
    selectedHotelKey = null;
    selectedHubKey = null;
    closeAmapPopup();
    renderLeftDetails();
    renderMap({ fitMode: "none" });
  });

  cardEl.querySelector("[data-popup-locate]")?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (activeResultTab !== "itinerary") {
      activeResultTab = "itinerary";
      renderLeftDetails();
    }
    requestAnimationFrame(() => {
      const target = locateSelector ? document.querySelector(locateSelector) : null;
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  });

  amapInfoWindow.setContent(cardEl);
  amapInfoWindow.open(amapInstance, [lng, lat]);
}

function focusSpot(spotId, scrollToCard = false) {
  activeView = "day";
  activeResultTab = "itinerary";
  selectedHotelKey = null;
  selectedHubKey = null;
  selectedSpotId = selectedSpotId === spotId ? null : spotId;
  renderRibbon();
  renderLeftDetails();
  renderMap({ fitMode: "none" });
  if (selectedSpotId) {
    if (scrollToCard) {
      const card = document.querySelector(`#timeline .stop[data-id="${CSS.escape(selectedSpotId)}"]`);
      if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    const daySpots = currentPlan.days[activeDayIdx]?.spots || [];
    const sIdx = daySpots.findIndex((s) => s.id === selectedSpotId);
    const sp = sIdx >= 0 ? daySpots[sIdx] : null;
    if (sp && amapInstance) {
      if (!scrollToCard || amapInstance.getZoom() < 12.8) {
        amapInstance.setZoomAndCenter(Math.max(amapInstance.getZoom(), 14), [sp.lng, sp.lat]);
      }
      openAmapPopup({ kind: "spot", spot: sp, spotOrder: sIdx + 1, dayIdx: activeDayIdx });
    }
  } else {
    closeAmapPopup();
  }
}

function focusHotel(hotel, scrollToCard = false) {
  activeView = "day";
  activeResultTab = "itinerary";
  selectedSpotId = null;
  selectedHubKey = null;
  const k = hotelKey(hotel);
  selectedHotelKey = selectedHotelKey === k ? null : k;
  renderRibbon();
  renderLeftDetails();
  renderMap({ fitMode: "none" });
  if (selectedHotelKey) {
    if (scrollToCard) {
      const card = document.querySelector(`#timeline .hotel-stop[data-hotel-key="${CSS.escape(selectedHotelKey)}"]`);
      if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    if (amapInstance) {
      if (!scrollToCard || amapInstance.getZoom() < 12.8) {
        amapInstance.setZoomAndCenter(Math.max(amapInstance.getZoom(), 14), [hotel.lng, hotel.lat]);
      }
      openAmapPopup({ kind: "hotel", hotel });
    }
  } else {
    closeAmapPopup();
  }
}

function focusHub(hub, scrollToCard = false) {
  activeView = "day";
  activeResultTab = "itinerary";
  selectedSpotId = null;
  selectedHotelKey = null;
  const k = hubKey(hub);
  selectedHubKey = selectedHubKey === k ? null : k;
  renderRibbon();
  renderLeftDetails();
  renderMap({ fitMode: "none" });
  if (selectedHubKey) {
    if (scrollToCard) {
      const card = document.querySelector(`#timeline .hub-stop[data-hub-key="${CSS.escape(selectedHubKey)}"]`);
      if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    if (amapInstance) {
      if (!scrollToCard || amapInstance.getZoom() < 12.2) {
        amapInstance.setZoomAndCenter(Math.max(amapInstance.getZoom(), 13.5), [hub.lng, hub.lat]);
      }
      openAmapPopup({ kind: "hub", hub });
    }
  } else {
    closeAmapPopup();
  }
}

/* ---------- Client-side 0ms Optimistic Engine ---------- */
function coordStr(lng, lat) {
  return `${Number(lng).toFixed(6)},${Number(lat).toFixed(6)}`;
}

function clientHaversineKm(lng1, lat1, lng2, lat2) {
  const r = 6371.0;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const phi1 = toRad(lat1);
  const phi2 = toRad(lat2);
  const dphi = toRad(lat2 - lat1);
  const dlam = toRad(lng2 - lng1);
  const a = Math.sin(dphi / 2) ** 2 + Math.cos(phi1) * Math.cos(phi2) * Math.sin(dlam / 2) ** 2;
  return 2 * r * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

const CLIENT_SUBWAY_CITIES = [
  "北京", "上海", "广州", "深圳", "杭州", "西安", "成都", "南京", "重庆", "武汉",
  "苏州", "长沙", "天津", "郑州", "青岛", "宁波", "厦门", "福州", "合肥", "昆明",
  "沈阳", "大连", "哈尔滨", "长春", "南昌", "南宁", "贵阳", "石家庄", "无锡", "常州",
  "佛山", "东莞", "徐州", "济南", "太原", "兰州", "乌鲁木齐", "呼和浩特", "洛阳",
  "绍兴", "芜湖", "香港", "台北",
];
const VALID_LEG_MODES = ["walk", "bus", "subway", "drive", "transit"];
const SHOWCASE_ROUTES_URL = "static/showcase_routes.js?v=2";
const SHORT_TO_KIND = { w: "walk", t: "transit", d: "drive" };
const clientRouteCache = new Map();
const clientSubwayKnown = new Set();
let showcaseRoutesPromise = null;
let showcaseRoutesState = "idle"; // "idle" | "loading" | "ready" | "error"

function legHasGeometry(lg) {
  return Boolean(
    lg &&
      Array.isArray(lg.segments) &&
      lg.segments.some((s) => Array.isArray(s?.points) && s.points.length >= 2)
  );
}

function rememberRealLeg(lg) {
  if (!lg || !lg.is_real_amap || !lg.origin_coord || !lg.dest_coord || !legHasGeometry(lg)) return;
  const pairKey = `${lg.origin_coord}|${lg.dest_coord}`;
  if (legHasSubway(lg)) clientSubwayKnown.add(pairKey);
  const mkey = effectiveLegModeKey(lg);
  if (["walk", "bus", "subway", "drive"].includes(mkey)) {
    clientRouteCache.set(`${pairKey}|${mkey}`, JSON.parse(JSON.stringify(lg)));
  }
}

function rememberPlanRealLegs(plan) {
  (plan?.days || []).forEach((d) => {
    (d?.legs || []).forEach(rememberRealLeg);
  });
}

function unpackShowcaseLeg(packed, hasSubway, spec, pref, fallbackModeKey) {
  if (!packed || !Array.isArray(packed.g)) return null;
  const segments = [];
  for (const item of packed.g) {
    if (!Array.isArray(item) || item.length < 3 || !Array.isArray(item[2])) continue;
    const flat = item[2];
    const points = [];
    for (let i = 0; i + 1 < flat.length; i += 2) {
      points.push([Number(flat[i]), Number(flat[i + 1])]);
    }
    if (points.length >= 2) {
      segments.push({
        kind: SHORT_TO_KIND[item[0]] || "transit",
        label: String(item[1] || ""),
        points,
      });
    }
  }
  if (!segments.length) return null;
  const oCoord = coordStr(spec.flng, spec.flat);
  const dCoord = coordStr(spec.tlng, spec.tlat);
  const modeKey = packed.k || fallbackModeKey || "bus";
  return {
    from_name: spec.fn,
    to_name: spec.tn,
    distance_km: Number(packed.d) || 0,
    duration_min: Math.max(1, Math.round(Number(packed.t) || 0)),
    mode: packed.m || (modeKey === "walk" ? "步行" : modeKey === "drive" ? "打车/驾车" : modeKey === "subway" ? "地铁" : "公交"),
    cost_yuan: Number(packed.c) || 0,
    is_real_amap: true,
    leg_type: spec.leg_type || "spot",
    mode_key: modeKey,
    preferred_mode: pref,
    has_subway: Boolean(hasSubway || modeKey === "subway"),
    transit_summary: packed.u || "",
    origin_coord: oCoord,
    dest_coord: dCoord,
    segments,
  };
}

function lookupCachedRealLeg(spec, pref, expectedModeKey, knownHasSubway) {
  const oCoord = coordStr(spec.flng, spec.flat);
  const dCoord = coordStr(spec.tlng, spec.tlat);
  const pairKey = `${oCoord}|${dCoord}`;
  const isExplicit = pref === "walk" || pref === "bus" || pref === "subway" || pref === "drive";

  const hitMem = clientRouteCache.get(`${pairKey}|${expectedModeKey}`);
  if (hitMem && legHasGeometry(hitMem)) {
    const clone = JSON.parse(JSON.stringify(hitMem));
    clone.from_name = spec.fn;
    clone.to_name = spec.tn;
    clone.leg_type = spec.leg_type || "spot";
    clone.preferred_mode = pref;
    if (knownHasSubway === true || clientSubwayKnown.has(pairKey)) clone.has_subway = true;
    return clone;
  }

  const table = window.SHOWCASE_ROUTES;
  if (!table || typeof table !== "object") return null;
  const entry = table[pairKey];
  if (!entry || !entry.m) return null;

  const hasSub = Boolean(entry.s) || clientSubwayKnown.has(pairKey) || knownHasSubway === true;
  let chosenKey = "";
  let packed = null;

  if (isExplicit) {
    if (entry.m[pref]) {
      chosenKey = pref;
      packed = entry.m[pref];
    } else if (pref === "subway" && entry.m.bus && !entry.s) {
      return null;
    }
  } else {
    const candidates = [expectedModeKey];
    if (expectedModeKey === "subway") candidates.push("bus", "drive", "walk");
    else if (expectedModeKey === "bus") candidates.push("subway", "drive", "walk");
    else if (expectedModeKey === "walk") candidates.push("bus", "drive");
    else candidates.push("bus", "walk");
    for (const ck of candidates) {
      if (ck && entry.m[ck]) {
        chosenKey = ck;
        packed = entry.m[ck];
        break;
      }
    }
  }

  if (!packed) return null;
  const leg = unpackShowcaseLeg(packed, hasSub, spec, pref, chosenKey);
  if (leg) {
    if (hasSub) clientSubwayKnown.add(pairKey);
    const effKey = effectiveLegModeKey(leg);
    if (effKey) clientRouteCache.set(`${pairKey}|${effKey}`, JSON.parse(JSON.stringify(leg)));
    if (chosenKey && chosenKey !== effKey) {
      clientRouteCache.set(`${pairKey}|${chosenKey}`, JSON.parse(JSON.stringify(leg)));
    }
  }
  return leg;
}

function activeDayHasEstimatedLeg() {
  const day = currentPlan?.days?.[activeDayIdx];
  return Boolean(day && Array.isArray(day.legs) && day.legs.some((lg) => lg && !lg.is_real_amap));
}

function syncStaticRouteHintBadge() {
  if (!isStaticShowcaseMode) return;
  if (activeDayHasEstimatedLeg()) {
    setMapSyncBadge(true, "静态演示未预存该组合道路，当前为直线估算", { hint: true, autoHideMs: 4200 });
  } else {
    setMapSyncBadge(false);
  }
}

function hydrateStaticPlanRoutes() {
  if (!isStaticShowcaseMode || !currentPlan || !window.SHOWCASE_ROUTES) return;
  let changed = false;
  for (const day of currentPlan.days || []) {
    const hasEst = Array.isArray(day.legs) && day.legs.some((lg) => lg && !lg.is_real_amap);
    if (!hasEst) continue;
    const beforeReal = day.legs.filter((lg) => lg?.is_real_amap).length;
    optimisticRebuildDayLegs(day);
    const afterReal = day.legs.filter((lg) => lg?.is_real_amap).length;
    if (afterReal > beforeReal) changed = true;
  }
  if (changed) {
    optimisticRecomputeBudgetAndMetrics(currentPlan);
    const panelEl = document.getElementById("panel");
    const prevScroll = panelEl ? panelEl.scrollTop : 0;
    renderMetrics();
    renderActiveDay();
    renderBudget();
    renderMap({ fitMode: "none" });
    if (panelEl) panelEl.scrollTop = prevScroll;
  }
  syncStaticRouteHintBadge();
}

function ensureShowcaseRoutesLoaded() {
  if (!isStaticShowcaseMode) return Promise.resolve(false);
  if (window.SHOWCASE_ROUTES && typeof window.SHOWCASE_ROUTES === "object") {
    showcaseRoutesState = "ready";
    return Promise.resolve(true);
  }
  if (showcaseRoutesPromise) return showcaseRoutesPromise;

  showcaseRoutesState = "loading";
  showcaseRoutesPromise = new Promise((resolve) => {
    const s = document.createElement("script");
    s.src = SHOWCASE_ROUTES_URL;
    s.async = true;
    s.onload = () => {
      if (window.SHOWCASE_ROUTES && typeof window.SHOWCASE_ROUTES === "object") {
        showcaseRoutesState = "ready";
        hydrateStaticPlanRoutes();
        resolve(true);
      } else {
        showcaseRoutesState = "error";
        showcaseRoutesPromise = null;
        syncStaticRouteHintBadge();
        resolve(false);
      }
    };
    s.onerror = () => {
      showcaseRoutesState = "error";
      showcaseRoutesPromise = null;
      syncStaticRouteHintBadge();
      resolve(false);
    };
    document.head.appendChild(s);
  });
  return showcaseRoutesPromise;
}

function effectiveLegModeKey(lg) {
  if (!lg) return "bus";
  if (lg.mode_key === "walk" || lg.mode_key === "bus" || lg.mode_key === "subway" || lg.mode_key === "drive") {
    return lg.mode_key;
  }
  const m = lg.mode || "";
  const s = lg.transit_summary || "";
  if (m.includes("步行")) return "walk";
  if (m.includes("打车") || m.includes("驾")) return "drive";
  const subText = m === "公交/地铁" ? s : `${m} ${s}`;
  if (/地铁|轻轨|号线/.test(subText)) return "subway";
  return "bus";
}

function legHasSubway(lg) {
  if (!lg) return false;
  if (lg.has_subway === true) return true;
  if (effectiveLegModeKey(lg) === "subway") return true;
  return /地铁|轻轨|号线/.test(lg.transit_summary || "");
}

function estimateClientLeg(
  fromName,
  fLng,
  fLat,
  toName,
  tLng,
  tLat,
  legType = "spot",
  prefMode = null,
  knownHasSubway = null
) {
  const straight = clientHaversineKm(fLng, fLat, tLng, tLat);
  const roadKm = +Math.max(0.3, straight * 1.28).toFixed(2);
  const validPref = VALID_LEG_MODES.includes(prefMode) ? prefMode : null;
  const walkLimit = currentPlan?.mode_used === "live" ? 1.3 : 1.2;
  const cityName = currentPlan?.city || "";
  const citySubwayHint = CLIENT_SUBWAY_CITIES.some((c) => cityName.includes(c)) && straight >= 2.2;
  let hasSubway = typeof knownHasSubway === "boolean" ? knownHasSubway : citySubwayHint;

  let modeKey;
  if (validPref === "subway") {
    modeKey = "subway";
    hasSubway = true;
  } else if (validPref === "bus") {
    modeKey = "bus";
  } else if (validPref === "walk" || (!validPref && straight <= walkLimit)) {
    modeKey = "walk";
  } else if (validPref === "drive") {
    modeKey = "drive";
  } else {
    modeKey = hasSubway ? "subway" : "bus";
  }

  let mode = "公交";
  let durationMin = Math.max(12, Math.round(roadKm * 3.4 + 9));
  let costYuan = 2.0;
  let summary = "公交";

  if (modeKey === "walk") {
    mode = "步行";
    durationMin = Math.max(4, Math.round(roadKm / 0.075));
    costYuan = 0.0;
    summary = "步行";
  } else if (modeKey === "drive") {
    mode = "打车/驾车";
    durationMin = Math.max(6, Math.round(roadKm * 1.85 + 5));
    costYuan = +Math.max(11.0, 11.0 + Math.max(0, roadKm - 3.0) * 2.4).toFixed(1);
    summary = `打车约${durationMin}分`;
  } else if (modeKey === "subway") {
    mode = "地铁";
    durationMin = Math.max(10, Math.round(roadKm * 2.2 + 8));
    costYuan = roadKm < 6 ? 2.0 : roadKm < 12 ? 4.0 : 6.0;
    summary = "地铁";
  }

  const segKind = modeKey === "walk" ? "walk" : modeKey === "drive" ? "drive" : "transit";
  return {
    from_name: fromName,
    to_name: toName,
    distance_km: roadKm,
    duration_min: durationMin,
    mode,
    cost_yuan: costYuan,
    is_real_amap: false,
    leg_type: legType,
    mode_key: modeKey,
    preferred_mode: validPref,
    has_subway: hasSubway,
    transit_summary: summary,
    origin_coord: coordStr(fLng, fLat),
    dest_coord: coordStr(tLng, tLat),
    segments: [{ kind: segKind, label: summary, points: [[Number(fLng), Number(fLat)], [Number(tLng), Number(tLat)]] }],
  };
}

function syncDayHotelsClient(days) {
  if (!Array.isArray(days) || !days.length) return;
  if (days.length === 1) {
    days[0].depart_hotel = null;
    days[0].selected_hotel = null;
    return;
  }
  days[0].depart_hotel = null;
  for (let i = 0; i < days.length - 1; i++) {
    const stay = days[i].selected_hotel;
    days[i + 1].depart_hotel = stay ? JSON.parse(JSON.stringify(stay)) : null;
  }
  days[days.length - 1].selected_hotel = null;
}

function canReuseClientLeg(ex, spec, pref, expectedModeKey) {
  if ((ex.leg_type || "spot") !== spec.leg_type || ex.from_name !== spec.fn || ex.to_name !== spec.tn) return false;
  const exPref = VALID_LEG_MODES.includes(ex.preferred_mode) ? ex.preferred_mode : null;
  if (exPref !== pref) return false;
  if ((pref === "walk" || pref === "bus" || pref === "subway" || pref === "drive") && effectiveLegModeKey(ex) !== expectedModeKey) {
    return false;
  }

  const oCoord = coordStr(spec.flng, spec.flat);
  const dCoord = coordStr(spec.tlng, spec.tlat);
  if (ex.origin_coord && ex.dest_coord) {
    return ex.origin_coord === oCoord && ex.dest_coord === dCoord;
  }
  if (Array.isArray(ex.segments) && ex.segments.length) {
    const firstPts = ex.segments[0]?.points;
    const lastPts = ex.segments[ex.segments.length - 1]?.points;
    if (Array.isArray(firstPts) && firstPts.length && Array.isArray(lastPts) && lastPts.length) {
      const sp = firstPts[0];
      const ep = lastPts[lastPts.length - 1];
      return clientHaversineKm(spec.flng, spec.flat, sp[0], sp[1]) <= 0.6 && clientHaversineKm(spec.tlng, spec.tlat, ep[0], ep[1]) <= 0.6;
    }
  }
  return false;
}

function optimisticRebuildDayLegs(day) {
  const spots = day.spots || [];
  if (!spots.length) {
    day.legs = [];
    day.day_distance_km = 0;
    day.day_commute_min = 0;
    return false;
  }

  const specs = [];
  if (day.arrive_hub) {
    specs.push({
      leg_type: "hub_arrive",
      fn: day.arrive_hub.name,
      flng: day.arrive_hub.lng,
      flat: day.arrive_hub.lat,
      tn: spots[0].name,
      tlng: spots[0].lng,
      tlat: spots[0].lat,
    });
  } else if (day.depart_hotel) {
    specs.push({
      leg_type: "hotel_depart",
      fn: day.depart_hotel.name,
      flng: day.depart_hotel.lng,
      flat: day.depart_hotel.lat,
      tn: spots[0].name,
      tlng: spots[0].lng,
      tlat: spots[0].lat,
    });
  }
  for (let i = 0; i < spots.length - 1; i++) {
    const a = spots[i];
    const b = spots[i + 1];
    specs.push({ leg_type: "spot", fn: a.name, flng: a.lng, flat: a.lat, tn: b.name, tlng: b.lng, tlat: b.lat });
  }
  if (day.selected_hotel) {
    const last = spots[spots.length - 1];
    specs.push({
      leg_type: "hotel_return",
      fn: last.name,
      flng: last.lng,
      flat: last.lat,
      tn: day.selected_hotel.name,
      tlng: day.selected_hotel.lng,
      tlat: day.selected_hotel.lat,
    });
  }
  if (day.depart_hub) {
    const last = spots[spots.length - 1];
    specs.push({
      leg_type: "hub_depart",
      fn: last.name,
      flng: last.lng,
      flat: last.lat,
      tn: day.depart_hub.name,
      tlng: day.depart_hub.lng,
      tlat: day.depart_hub.lat,
    });
  }

  const prevLegs = day.legs || [];
  prevLegs.forEach(rememberRealLeg);
  const overrides = new Map();
  const subwayHints = new Map();
  prevLegs.forEach((l) => {
    if (VALID_LEG_MODES.includes(l.preferred_mode)) {
      overrides.set(`${l.leg_type || "spot"}|${l.from_name}|${l.to_name}`, l.preferred_mode);
    }
    if (legHasSubway(l)) {
      subwayHints.set(`${l.leg_type || "spot"}|${l.from_name}|${l.to_name}`, true);
      if (l.origin_coord && l.dest_coord) {
        subwayHints.set(`${l.origin_coord}|${l.dest_coord}`, true);
      }
    }
  });

  const walkLimit = currentPlan?.mode_used === "live" ? 1.3 : 1.2;
  const nextLegs = [];
  let hasPendingReal = false;

  for (const spec of specs) {
    const legKey = `${spec.leg_type}|${spec.fn}|${spec.tn}`;
    const coordKey = `${coordStr(spec.flng, spec.flat)}|${coordStr(spec.tlng, spec.tlat)}`;
    const staticEntry = window.SHOWCASE_ROUTES?.[coordKey];
    let knownHasSubway = subwayHints.has(coordKey) || subwayHints.has(legKey) || clientSubwayKnown.has(coordKey) ? true : null;
    if (knownHasSubway === null && staticEntry && typeof staticEntry.s === "number") {
      knownHasSubway = staticEntry.s === 1;
    }
    const pref = overrides.get(legKey) || null;
    const straight = clientHaversineKm(spec.flng, spec.flat, spec.tlng, spec.tlat);
    const expectedModeKey =
      pref === "walk" || pref === "bus" || pref === "subway" || pref === "drive"
        ? pref
        : straight <= walkLimit
        ? "walk"
        : knownHasSubway
        ? "subway"
        : "bus";
    const reused = prevLegs.find((ex) => canReuseClientLeg(ex, spec, pref, expectedModeKey));
    if (reused) {
      if (knownHasSubway) reused.has_subway = true;
      nextLegs.push(reused);
      if (!reused.is_real_amap) hasPendingReal = true;
    } else {
      const cached = lookupCachedRealLeg(spec, pref, expectedModeKey, knownHasSubway);
      if (cached) {
        nextLegs.push(cached);
      } else {
        hasPendingReal = true;
        nextLegs.push(
          estimateClientLeg(spec.fn, spec.flng, spec.flat, spec.tn, spec.tlng, spec.tlat, spec.leg_type, pref, knownHasSubway)
        );
      }
    }
  }

  day.legs = nextLegs;
  day.day_distance_km = +nextLegs.reduce((acc, l) => acc + (Number(l.distance_km) || 0), 0).toFixed(2);
  day.day_commute_min = nextLegs.reduce((acc, l) => acc + (Number(l.duration_min) || 0), 0);
  return hasPendingReal;
}

function optimisticSyncIntercity(plan) {
  const ic = plan?.intercity;
  if (!ic) return;
  const travelers = Math.max(1, Number(plan.travelers) || 1);
  const useRail = plan.student_rail !== undefined && plan.student_rail !== null ? Boolean(plan.student_rail) : Boolean(plan.is_student);
  [ic.outbound, ic.inbound].forEach((leg) => {
    if (!leg) return;
    (leg.options || []).forEach((opt) => {
      const m = opt.mode || "";
      let disc = null;
      if (m.includes("高铁") || m.includes("动车")) {
        disc = useRail ? 0.75 : 1.0;
        opt.student_discount_note = useRail ? "学生证享二等座 7.5 折" : "按二等座票价计算";
      } else if (m.includes("火车") || m.includes("普速")) {
        const isSleeper = m.includes("卧") || (opt.short_label || "").includes("卧");
        disc = useRail ? (isSleeper ? 0.75 : 0.5) : 1.0;
        opt.student_discount_note = useRail ? (isSleeper ? "学生证享硬卧优惠" : "学生证享硬座半价") : "性价比之选";
      }
      if (disc !== null) {
        (opt.schedules || []).forEach((s) => {
          s.effective_price = +(Number(s.price || 0) * disc).toFixed(1);
        });
        if ((opt.unit_price || 0) > 0) {
          opt.effective_unit_price = +(Number(opt.unit_price) * disc).toFixed(1);
          opt.total_cost = +(opt.effective_unit_price * travelers).toFixed(1);
        }
      }
    });
    const chosen = (leg.options || []).find((o) => o.mode === leg.selected_mode) || leg.options?.[0];
    if (!chosen) return;
    leg.selected_mode = chosen.mode;
    let sched = null;
    if (Array.isArray(chosen.schedules) && chosen.schedules.length) {
      const targetCode = leg.selected_schedule_code || chosen.selected_schedule_code;
      sched = chosen.schedules.find((s) => s.code === targetCode) || chosen.schedules[0];
      chosen.selected_schedule_code = sched.code;
      chosen.departure_hub = sched.departure_station;
      chosen.arrival_hub = sched.arrival_station;
      chosen.duration_text = sched.duration_text;
      chosen.unit_price = sched.price;
      chosen.effective_unit_price = sched.effective_price;
      chosen.total_cost = +(sched.effective_price * travelers).toFixed(1);
    }
    leg.selected_short_label = chosen.short_label;
    leg.selected_schedule_code = sched ? sched.code : "";
    leg.departure_hub = sched ? sched.departure_station : chosen.departure_hub;
    leg.arrival_hub = sched ? sched.arrival_station : chosen.arrival_hub;
    leg.departure_time = sched ? sched.departure_time : "";
    leg.arrival_time = sched ? sched.arrival_time : "";
    leg.duration_min = chosen.duration_min;
    leg.duration_text = chosen.duration_text;
    leg.unit_price = chosen.unit_price;
    leg.effective_unit_price = chosen.effective_unit_price;
    leg.total_cost = chosen.mode !== "自驾出行" ? +(chosen.effective_unit_price * travelers).toFixed(1) : chosen.total_cost;
    leg.student_saved = +Math.max(0, (chosen.unit_price - chosen.effective_unit_price) * travelers).toFixed(1);
    leg.reason = chosen.reason;
    if (chosen.mode !== "自驾出行") leg.road_polyline = [];
  });
  ic.total_cost = +((ic.outbound?.total_cost || 0) + (ic.inbound?.total_cost || 0)).toFixed(1);
  ic.total_student_saved = +((ic.outbound?.student_saved || 0) + (ic.inbound?.student_saved || 0)).toFixed(1);
  syncDayHubsClient(plan);
}

function isPublicIntercityModeClient(mode) {
  const m = String(mode || "");
  if (m.includes("自驾")) return false;
  return ["高铁", "动车", "火车", "普速", "飞", "航", "大巴", "客运"].some((k) => m.includes(k));
}

function buildHubStopClient(ic, role) {
  if (!ic) return null;
  const leg = role === "arrive" ? ic.outbound : ic.inbound;
  if (!leg || !isPublicIntercityModeClient(leg.selected_mode)) return null;
  const name = String(role === "arrive" ? leg.arrival_hub || "" : leg.departure_hub || "").trim();
  const lng = role === "arrive" ? (leg.arrival_hub_lng != null ? leg.arrival_hub_lng : leg.to_lng) : (leg.departure_hub_lng != null ? leg.departure_hub_lng : leg.from_lng);
  const lat = role === "arrive" ? (leg.arrival_hub_lat != null ? leg.arrival_hub_lat : leg.to_lat) : (leg.departure_hub_lat != null ? leg.departure_hub_lat : leg.from_lat);
  if (!name || lng == null || lat == null) return null;
  const tRaw = String(role === "arrive" ? leg.arrival_time || "" : leg.departure_time || "").trim();
  const timeText = tRaw ? (role === "arrive" ? `${tRaw} 抵达` : `${tRaw} 出发`) : "";
  const m = `${leg.selected_mode || ""} ${name}`;
  const hubKind = ["飞", "航", "机场"].some((k) => m.includes(k))
    ? "airport"
    : ["大巴", "客运"].some((k) => m.includes(k))
    ? "bus"
    : "train";
  return {
    role,
    name,
    lng: Number(lng),
    lat: Number(lat),
    mode: leg.selected_mode || "",
    schedule_code: leg.selected_schedule_code || "",
    time_text: timeText,
    hub_kind: hubKind,
  };
}

function syncDayHubsClient(plan) {
  const days = plan?.days || [];
  if (!days.length) return;
  days.forEach((d) => {
    d.arrive_hub = null;
    d.depart_hub = null;
  });
  days[0].arrive_hub = buildHubStopClient(plan.intercity, "arrive");
  days[days.length - 1].depart_hub = buildHubStopClient(plan.intercity, "depart");
}

function traitRateDefaults(plan) {
  const traitHotelRates = {
    穷游: 120,
    特种兵: 140,
    松弛: 220,
    情侣: 260,
    带小孩: 300,
    带父母: 320,
  };
  const matched = Object.entries(traitHotelRates)
    .filter(([k]) => (plan?.companion || "").includes(k))
    .map(([, v]) => v);
  const foodPerDay = 60.0;
  const hotelPerNight = matched.length ? +(matched.reduce((s, r) => s + r, 0) / matched.length).toFixed(1) : 180.0;
  return { foodPerDay, hotelPerNight };
}

function optimisticRecomputeBudgetAndMetrics(plan) {
  if (!plan || !plan.budget) return;
  const days = plan.days || [];
  const daysCount = Math.max(1, days.length);
  const nights = Math.max(0, daysCount - 1);
  const travelers = Math.max(1, Number(plan.travelers) || 1);
  const useTicket = plan.student_ticket !== undefined && plan.student_ticket !== null ? plan.student_ticket : plan.is_student;
  const useRail = plan.student_rail !== undefined && plan.student_rail !== null ? plan.student_rail : plan.is_student;

  const { foodPerDay, hotelPerNight } = traitRateDefaults(plan);

  let rawTicketsSingle = 0;
  let effTicketsSingle = 0;
  let localTransportSingle = 0;
  let optSpotKm = 0;

  for (const d of days) {
    for (const sp of d.spots || []) {
      const eff = useTicket && sp.student_half_price && sp.ticket_price > 0 ? +(sp.ticket_price * 0.5).toFixed(1) : +(Number(sp.ticket_price) || 0).toFixed(1);
      sp.effective_ticket_price = eff;
      rawTicketsSingle += Number(sp.ticket_price) || 0;
      effTicketsSingle += eff;
    }
    let hasAnchorLeg = false;
    for (const lg of d.legs || []) {
      localTransportSingle += Number(lg.cost_yuan) || 0;
      if (["hotel_depart", "hotel_return", "hub_arrive", "hub_depart"].includes(lg.leg_type)) hasAnchorLeg = true;
      if (!lg.leg_type || lg.leg_type === "spot") optSpotKm += Number(lg.distance_km) || 0;
    }
    if (!hasAnchorLeg) localTransportSingle += 8.0;
  }
  optSpotKm = +optSpotKm.toFixed(2);

  const intercityCost = plan.intercity ? Math.max(0, Number(plan.intercity.total_cost) || 0) : 0;
  const intercityRailSaved = plan.intercity && useRail ? Math.max(0, Number(plan.intercity.total_student_saved) || 0) : 0;
  const ticketsTotal = +(effTicketsSingle * travelers).toFixed(1);
  const ticketSaved = +((rawTicketsSingle - effTicketsSingle) * travelers).toFixed(1);
  const studentSaved = +(ticketSaved + intercityRailSaved).toFixed(1);
  const transportTotal = +(localTransportSingle * travelers).toFixed(1);
  const foodTotal = +(foodPerDay * daysCount * travelers).toFixed(1);

  const rooms = Math.ceil(travelers / 2);
  let accTotal = 0;
  for (let i = 0; i < nights; i++) {
    const sh = days[i]?.selected_hotel;
    accTotal += +(Number(sh ? sh.nightly_price : hotelPerNight) * rooms).toFixed(1);
  }
  accTotal = +accTotal.toFixed(1);

  const totalBudget = Number(plan.budget.total_budget) || 0;
  const estTotal = +(intercityCost + ticketsTotal + transportTotal + foodTotal + accTotal).toFixed(1);
  const overBudget = estTotal > totalBudget;
  const overAmount = +Math.max(0, estTotal - totalBudget).toFixed(1);

  const savingTips = [];
  if ((useTicket || useRail) && studentSaved > 0) {
    const partsTxt = [];
    if (useTicket && ticketSaved > 0) partsTxt.push(`景区门票 ¥${Math.round(ticketSaved)}`);
    if (useRail && intercityRailSaved > 0) partsTxt.push(`铁路车票 ¥${Math.round(intercityRailSaved)}`);
    const detail = partsTxt.length ? `（含${partsTxt.join(" + ")}）` : "";
    savingTips.push(`已按所选学生优惠测算，预计节省 ¥${Math.round(studentSaved)}${detail}，出行请带好实体学生证+身份证。`);
  }
  if (overBudget) {
    savingTips.push(`当前预估总花费（含往返大交通）超出预算 ¥${Math.round(overAmount)}，可点击上方去程/返程切换更省钱的交通方式，或调整住宿与收费景点。`);
  } else {
    savingTips.push(`预算控制良好，还留有约 ¥${Math.round(totalBudget - estTotal)} 机动金，可用于特色小吃、文创伴手礼或突发打车。`);
  }

  Object.assign(plan.budget, {
    intercity_transport: +intercityCost.toFixed(1),
    tickets: ticketsTotal,
    transport: transportTotal,
    food: foodTotal,
    accommodation: accTotal,
    estimated_total: estTotal,
    student_saved: studentSaved,
    over_budget: overBudget,
    over_amount: overAmount,
    saving_tips: savingTips,
  });

  if (plan.metrics) {
    const rawKm = Math.max(Number(plan.metrics.raw_total_distance_km) || 0, optSpotKm);
    const savedKm = +Math.max(0, rawKm - optSpotKm).toFixed(2);
    plan.metrics.optimized_total_distance_km = optSpotKm;
    plan.metrics.saved_distance_km = savedKm;
    plan.metrics.saved_distance_pct = rawKm > 0 ? +((savedKm / rawKm) * 100).toFixed(1) : 0.0;
    plan.metrics.estimated_saved_minutes = Math.round(savedKm * 2.8);
  }
}

function applyHotelToDay(dayIdx, hotel, applyAll = false) {
  if (!currentPlan) return;
  const cloneHotel = (src) => JSON.parse(JSON.stringify(src));
  const ensureInOptions = (d, ht) => {
    d.hotel_options = d.hotel_options || [];
    if (!d.hotel_options.some((o) => hotelKey(o) === hotelKey(ht))) {
      d.hotel_options.unshift(cloneHotel(ht));
    }
  };
  const keepPerNightLive = !isCustomPriceNote(hotel.price_source);
  if (applyAll) {
    const targetKey = hotelKey(hotel);
    for (let i = 0; i < currentPlan.days.length - 1; i++) {
      let chosen = cloneHotel(hotel);
      if (keepPerNightLive && i !== dayIdx) {
        const matched = (currentPlan.days[i].hotel_options || []).find(
          (o) => hotelKey(o) === targetKey || o.name === hotel.name
        );
        if (matched && isLivePriceNote(matched.price_source)) {
          chosen = cloneHotel(matched);
        }
      }
      currentPlan.days[i].selected_hotel = chosen;
      ensureInOptions(currentPlan.days[i], chosen);
      if (!keepPerNightLive) {
        (currentPlan.days[i].hotel_options || []).forEach((o) => {
          if (hotelKey(o) === targetKey || o.name === hotel.name) {
            o.nightly_price = chosen.nightly_price;
            o.price_source = chosen.price_source;
          }
        });
      }
    }
  } else {
    const copy = cloneHotel(hotel);
    currentPlan.days[dayIdx].selected_hotel = copy;
    ensureInOptions(currentPlan.days[dayIdx], copy);
  }
  syncDayHotelsClient(currentPlan.days);

  let hasPendingReal = false;
  if (applyAll) {
    currentPlan.days.forEach((d) => {
      if (optimisticRebuildDayLegs(d)) hasPendingReal = true;
    });
  } else {
    if (currentPlan.days[dayIdx] && optimisticRebuildDayLegs(currentPlan.days[dayIdx])) hasPendingReal = true;
    if (currentPlan.days[dayIdx + 1] && optimisticRebuildDayLegs(currentPlan.days[dayIdx + 1])) hasPendingReal = true;
  }
  optimisticRecomputeBudgetAndMetrics(currentPlan);

  hotelPickerDayIdx = -1;
  hotelSearchResults = [];
  selectedHotelKey = hotelKey(hotel);

  const panelEl = document.getElementById("panel");
  const prevScroll = panelEl ? panelEl.scrollTop : 0;
  renderMetrics();
  renderRibbon();
  renderLeftDetails();
  renderBudget();
  if (panelEl) panelEl.scrollTop = prevScroll;
  renderMap({ fitMode: "ensureHotel", focusCoord: [Number(hotel.lng), Number(hotel.lat)] });

  triggerRecalculate({
    fitMode: "none",
    showSyncBadge: hasPendingReal && currentPlan.mode_used === "live",
  });
}

function updateHotelPrice(dayIdx, rawVal, applyAll = false) {
  const price = Math.round(Number(rawVal));
  if (!Number.isFinite(price) || price < 20 || price > 20000) return;
  const day = currentPlan.days[dayIdx];
  if (!day?.selected_hotel) return;
  if (applyAll) {
    for (let i = 0; i < currentPlan.days.length - 1; i++) {
      const sh = currentPlan.days[i].selected_hotel;
      if (sh) {
        sh.nightly_price = price;
        sh.price_source = "已填实付价";
      }
    }
  } else {
    day.selected_hotel.nightly_price = price;
    day.selected_hotel.price_source = "已填实付价";
  }
  syncDayHotelsClient(currentPlan.days);
  optimisticRecomputeBudgetAndMetrics(currentPlan);

  renderMetrics();
  renderRibbonHotels();
  renderBudget();
  const sourceNote = document.querySelector(".hotel-price-note");
  if (sourceNote) {
    sourceNote.textContent = "已填实付价";
    sourceNote.classList.remove("is-live-price");
    sourceNote.classList.add("is-custom-price");
  }

  triggerRecalculate({
    fitMode: "none",
    skipMapUpdate: true,
    skipTimelineIfEditing: true,
    showSyncBadge: false,
  });
}

async function searchCustomHotelsApi(rawKw) {
  const kw = String(rawKw || "").trim();
  if (!kw || !currentPlan) return;
  if (isStaticShowcaseMode) {
    showStaticNoticeModal("高德实时搜索自定义酒店");
    return;
  }
  hotelSearchQuery = kw;
  hotelSearchLoading = true;
  renderActiveDay();
  try {
    const rk = getRuntimeKeys();
    const headers = {};
    if (rk.amap_web_key) headers["X-Amap-Key"] = rk.amap_web_key;
    if (rk.rollinggo_api_key) headers["X-Rollinggo-Key"] = rk.rollinggo_api_key;
    const activeDay = currentPlan.days?.[activeDayIdx];
    const checkInParam = activeDay?.date ? `&check_in=${encodeURIComponent(activeDay.date)}` : "";
    const url = `/api/hotels/search?city=${encodeURIComponent(currentPlan.city)}&keyword=${encodeURIComponent(kw)}&demo_mode=${currentPlan.mode_used === "demo"}${checkInParam}`;
    const resp = await fetch(url, { headers });
    if (resp.ok) {
      const data = await resp.json();
      hotelSearchResults = data.items || [];
      if (!hotelSearchResults.length) {
        alert("未在当前城市搜到匹配的酒店，可换个关键词试试。");
      }
    }
  } catch (e) {
    console.warn("Hotel search failed", e);
  } finally {
    hotelSearchLoading = false;
    renderActiveDay();
  }
}

function moveSpot(idx, delta) {
  const day = currentPlan.days[activeDayIdx];
  const spots = day.spots;
  const target = idx + delta;
  if (target < 0 || target >= spots.length) return;

  const movingId = spots[idx]?.id;
  const displacedId = spots[target]?.id;
  const tl = document.getElementById("timeline");
  const prevTops = new Map();
  if (tl) {
    [movingId, displacedId].forEach((id) => {
      if (!id) return;
      const el = tl.querySelector(`.stop[data-id="${CSS.escape(id)}"]`);
      if (el) prevTops.set(id, el.getBoundingClientRect().top);
    });
  }

  [spots[idx], spots[target]] = [spots[target], spots[idx]];
  const hasPending = optimisticRebuildDayLegs(day);
  optimisticRecomputeBudgetAndMetrics(currentPlan);
  renderMetrics();
  renderActiveDay();
  renderBudget();
  renderMap({ fitMode: "none" });
  window.LiquidUI?.syncSegments(false);

  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  if (!reduceMotion && tl && typeof Element.prototype.animate === "function") {
    const applySwapAnim = (id, isFront) => {
      if (!id || !prevTops.has(id)) return;
      const el = tl.querySelector(`.stop[data-id="${CSS.escape(id)}"]`);
      if (!el) return;
      const dy = prevTops.get(id) - el.getBoundingClientRect().top;
      if (Math.abs(dy) < 2) return;
      const cls = isFront ? "is-swapping-front" : "is-swapping-back";
      el.classList.add(cls);
      const frames = isFront
        ? [
            { transform: `translateY(${dy}px) scale(1.018)` },
            { transform: `translateY(${(dy * 0.42).toFixed(1)}px) translateX(4px) rotate(0.35deg) scale(1.022)`, offset: 0.45 },
            { transform: "translateY(0) scale(1)" },
          ]
        : [
            { transform: `translateY(${dy}px) scale(0.985)` },
            { transform: "translateY(0) scale(1)" },
          ];
      const anim = el.animate(frames, {
        duration: isFront ? 380 : 350,
        easing: isFront ? "cubic-bezier(0.22, 1.24, 0.36, 1)" : "cubic-bezier(0.22, 1.12, 0.36, 1)",
      });
      const cleanup = () => el.classList.remove(cls);
      anim.onfinish = cleanup;
      anim.oncancel = cleanup;
    };
    applySwapAnim(movingId, true);
    applySwapAnim(displacedId, false);
  }

  triggerRecalculate({
    fitMode: "none",
    showSyncBadge: hasPending && currentPlan.mode_used === "live",
  });
}

function deleteSpot(idx) {
  const day = currentPlan.days[activeDayIdx];
  const spots = day.spots;
  if (spots.length <= 1) {
    alert("每天至少保留 1 个地点。");
    return;
  }
  const removed = spots.splice(idx, 1)[0];
  if (removed?.id) {
    if (selectedSpotId === removed.id) selectedSpotId = null;
    day.alerts = (day.alerts || []).filter((al) => al.spot_id !== removed.id);
  }
  const hasPending = optimisticRebuildDayLegs(day);
  optimisticRecomputeBudgetAndMetrics(currentPlan);
  renderMetrics();
  renderRibbon();
  renderActiveDay();
  renderBudget();
  renderMap({ fitMode: "none" });
  triggerRecalculate({
    fitMode: "none",
    showSyncBadge: hasPending && currentPlan.mode_used === "live",
  });
}

async function triggerRecalculate(opts = {}) {
  if (!currentPlan) return;
  if (isStaticShowcaseMode) {
    if (activeDayHasEstimatedLeg()) {
      if (showcaseRoutesState === "ready") {
        syncStaticRouteHintBadge();
      } else {
        setMapSyncBadge(true, "正在加载示例真实道路…");
        ensureShowcaseRoutesLoaded();
      }
    } else {
      setMapSyncBadge(false);
    }
    return;
  }
  if (recalcController) {
    recalcController.abort();
  }
  recalcController = new AbortController();
  const seq = ++recalcSeq;
  if (opts.showSyncBadge) setMapSyncBadge(true, opts.syncText || "正在匹配真实道路…");

  try {
    const resp = await fetch("/api/plan/recalculate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: recalcController.signal,
      body: JSON.stringify({ plan: currentPlan, runtime_keys: getRuntimeKeys() }),
    });
    if (!resp.ok || seq !== recalcSeq) return;
    const updated = await resp.json();
    if (seq !== recalcSeq) return;
    currentPlan = updated;
    rememberPlanRealLegs(currentPlan);
    setMapSyncBadge(false);

    const panelEl = document.getElementById("panel");
    const prevScroll = panelEl ? panelEl.scrollTop : 0;
    const activeElId = document.activeElement?.id || "";
    const isEditingInput =
      opts.skipTimelineIfEditing &&
      (activeElId === "hotelPriceInput" || activeElId === "hotelSearchInput" || activeElId === "refineInput");
    const popOpen = Boolean(document.getElementById("rhPopover")?.matches(":popover-open") || document.getElementById("rhPopover")?.classList.contains(":popover-open"));

    renderMetrics();
    if (!popOpen) renderRibbon();
    if (!isEditingInput) renderLeftDetails();
    renderBudget();
    if (panelEl) panelEl.scrollTop = prevScroll;
    if (!opts.skipMapUpdate) renderMap({ fitMode: opts.fitMode || "none" });
  } catch (e) {
    if (e?.name === "AbortError") return;
    if (seq === recalcSeq) setMapSyncBadge(false);
    console.error("Recalculate failed", e);
  }
}

async function runRefine(instruction) {
  if (!currentPlan || !instruction) return;
  if (isStaticShowcaseMode) {
    showStaticNoticeModal("AI 对话微调行程");
    return;
  }
  const btn = document.getElementById("refineBtn");
  const input = document.getElementById("refineInput");
  const waitCard = document.getElementById("refineWaitCard");
  btn.disabled = true;
  btn.textContent = "微调中…";
  input.disabled = true;
  if (waitCard) {
    waitCard.hidden = false;
    window.BenchoParticles?.start("refine");
  }
  try {
    const resp = await fetch("/api/plan/refine", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        plan: currentPlan,
        instruction,
        runtime_keys: getRuntimeKeys(),
      }),
    });
    if (!resp.ok) throw new Error(`微调服务返回 ${resp.status}`);
    if (recalcController) {
      recalcController.abort();
      recalcController = null;
    }
    recalcSeq += 1;
    setMapSyncBadge(false);
    currentPlan = await resp.json();
    activeView = "day";
    if (activeDayIdx >= currentPlan.days.length) activeDayIdx = 0;
    selectedSpotId = null;
    input.value = "";
    renderAll();
    loadHistoryList();
  } catch (e) {
    alert("行程微调失败：" + e.message);
  } finally {
    btn.disabled = false;
    btn.textContent = "微调";
    input.disabled = false;
    if (waitCard) waitCard.hidden = true;
    window.BenchoParticles?.stop("refine");
  }
}

let budgetMeterState = {
  rafId: 0,
  displayedVal: 0,
  hoveredKey: null,
  lockedKey: null,
  renderedDetailKey: null,
  lastKeysSig: "",
  justActivatedStudent: false,
  meta: null,
  itemsMap: new Map(),
};

function animateBudgetNum(targetVal, animate = true) {
  const numEl = document.querySelector("#budgetMeterRoot .ctx-num");
  if (!numEl) return;
  const target = Math.round(Number(targetVal) || 0);
  if (budgetMeterState.rafId) {
    cancelAnimationFrame(budgetMeterState.rafId);
    budgetMeterState.rafId = 0;
  }
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  const start = Math.round(budgetMeterState.displayedVal || 0);
  if (!animate || reduceMotion || start === target) {
    budgetMeterState.displayedVal = target;
    numEl.textContent = money(target);
    return;
  }
  const startTime = performance.now();
  const duration = 260;
  const step = (now) => {
    const t = Math.min(1, (now - startTime) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    const cur = Math.round(start + (target - start) * eased);
    budgetMeterState.displayedVal = cur;
    numEl.textContent = money(cur);
    if (t < 1) {
      budgetMeterState.rafId = requestAnimationFrame(step);
    } else {
      budgetMeterState.displayedVal = target;
      numEl.textContent = money(target);
      budgetMeterState.rafId = 0;
    }
  };
  budgetMeterState.rafId = requestAnimationFrame(step);
}

function applyBudgetHoverState(animate = true) {
  const root = document.getElementById("budgetMeterRoot");
  const meta = budgetMeterState.meta;
  if (!root || !meta) return;
  const numEl = root.querySelector(".ctx-num");
  const ofEl = root.querySelector(".ctx-of");
  if (!numEl || !ofEl) return;

  const activeKey = budgetMeterState.lockedKey;
  const activeItem = activeKey ? budgetMeterState.itemsMap.get(activeKey) : null;

  if (activeItem) {
    animateBudgetNum(activeItem.val, animate);
    numEl.classList.remove("is-over");
    ofEl.classList.remove("is-over");
    if (activeItem.key === "unused") {
      const pct = meta.totalBudget > 0 ? Math.round((activeItem.val / meta.totalBudget) * 100) : 0;
      ofEl.textContent = `剩余预算 · 占预算 ${pct}%`;
    } else {
      const pct = meta.estTotal > 0 ? Math.round((activeItem.val / meta.estTotal) * 100) : 0;
      ofEl.textContent = `${activeItem.label} · 占总花费 ${pct}%`;
    }
    root.querySelectorAll(".ctx-seg").forEach((seg) => {
      const k = seg.dataset.key;
      if (k === activeItem.key) {
        seg.setAttribute("data-on", "true");
        seg.removeAttribute("data-dim");
      } else {
        seg.removeAttribute("data-on");
        seg.setAttribute("data-dim", "true");
      }
    });
    root.querySelectorAll(".ctx-chip").forEach((chip) => {
      const k = chip.dataset.key;
      const on = k === activeItem.key;
      chip.setAttribute("aria-pressed", on ? "true" : "false");
      if (on) {
        chip.setAttribute("data-on", "true");
        chip.removeAttribute("data-dim");
      } else {
        chip.removeAttribute("data-on");
        chip.setAttribute("data-dim", "true");
      }
    });
  } else {
    animateBudgetNum(meta.estTotal, animate);
    numEl.classList.toggle("is-over", meta.overBudget);
    ofEl.classList.toggle("is-over", meta.overBudget);
    ofEl.textContent = meta.overBudget
      ? `超出 ${money(meta.overAmount)} · 预算 ${money(meta.totalBudget)}`
      : `预算 ${money(meta.totalBudget)}`;
    root.querySelectorAll(".ctx-seg").forEach((seg) => {
      seg.removeAttribute("data-on");
      seg.removeAttribute("data-dim");
    });
    root.querySelectorAll(".ctx-chip").forEach((chip) => {
      const isAll = chip.dataset.key === "all";
      chip.setAttribute("aria-pressed", isAll ? "true" : "false");
      chip.removeAttribute("data-dim");
      if (isAll) chip.setAttribute("data-on", "true");
      else chip.removeAttribute("data-on");
    });
  }
}

function toggleStudentBudgetDiscount() {
  if (!currentPlan) return;
  const curTicket = currentPlan.student_ticket !== undefined && currentPlan.student_ticket !== null ? Boolean(currentPlan.student_ticket) : Boolean(currentPlan.is_student);
  const curRail = currentPlan.student_rail !== undefined && currentPlan.student_rail !== null ? Boolean(currentPlan.student_rail) : Boolean(currentPlan.is_student);
  const nextOn = !(curTicket || curRail);

  currentPlan.student_ticket = nextOn;
  currentPlan.student_rail = nextOn;
  currentPlan.is_student = nextOn;
  budgetMeterState.justActivatedStudent = nextOn;

  const ticketEl = document.getElementById("studentTicketToggle");
  const railEl = document.getElementById("studentRailToggle");
  if (ticketEl) ticketEl.checked = nextOn;
  if (railEl) railEl.checked = nextOn;
  window.LiquidUI?.syncToggles();
  window.LiquidUI?.playSound("tap");

  optimisticSyncIntercity(currentPlan);
  optimisticRecomputeBudgetAndMetrics(currentPlan);
  renderMetrics();
  renderRibbon();
  renderActiveDay();
  renderBudget({ animate: true });
  triggerRecalculate({ fitMode: "none", showSyncBadge: false });
}

function buildBudgetDetail(plan, key) {
  if (!plan || !plan.budget || !key || key === "unused") return null;
  const b = plan.budget;
  const days = plan.days || [];
  const daysCount = Math.max(1, days.length);
  const nights = Math.max(0, days.length - 1);
  const travelers = Math.max(1, Number(plan.travelers) || 1);
  const useTicket = plan.student_ticket !== undefined && plan.student_ticket !== null ? Boolean(plan.student_ticket) : Boolean(plan.is_student);
  const useRail = plan.student_rail !== undefined && plan.student_rail !== null ? Boolean(plan.student_rail) : Boolean(plan.is_student);
  const { hotelPerNight } = traitRateDefaults(plan);

  let note = "";
  let groups = [];
  let total = 0;

  if (key === "intercity") {
    total = Number(b.intercity_transport) || 0;
    const ic = plan.intercity;
    const rows = [];
    if (ic) {
      for (const [dirLabel, leg] of [
        ["去程", ic.outbound],
        ["返程", ic.inbound],
      ]) {
        if (!leg) continue;
        const codePart = leg.selected_schedule_code || leg.selected_short_label || leg.selected_mode || "交通";
        const label = `${dirLabel} · ${codePart}`;
        const dep = [leg.departure_hub || leg.from_city, leg.departure_time].filter(Boolean).join(" ");
        const arr = [leg.arrival_hub || leg.to_city, leg.arrival_time].filter(Boolean).join(" ");
        const sub = dep && arr ? `${dep} → ${arr}` : dep || arr || "";
        const effUnit = Number(leg.effective_unit_price) || 0;
        const legTotal = Number(leg.total_cost) || 0;
        const isPerPerson = Math.abs(effUnit * travelers - legTotal) <= 1;
        const calc = isPerPerson ? `${money(effUnit)} × ${travelers}人` : `${leg.selected_mode || "自驾"} 合计`;
        const saved = Number(leg.student_saved) || 0;
        let strike = null;
        let tag = "";
        let tagTone = "";
        if (useRail && saved > 0) {
          strike = legTotal + saved;
          tag = `学生票 省${money(saved)}`;
          tagTone = "student";
        }
        rows.push({ label, sub, calc, amount: legTotal, strike, tag, tagTone });
      }
    }
    groups = [{ title: "", subtotal: rows.reduce((s, r) => s + r.amount, 0), rows }];
  } else if (key === "accommodation") {
    total = Number(b.accommodation) || 0;
    const rooms = Math.ceil(travelers / 2);
    const rows = [];
    for (let i = 0; i < nights; i++) {
      const d = days[i];
      const sh = d?.selected_hotel;
      const name = sh?.name || "参考住宿";
      const price = Number(sh ? sh.nightly_price : hotelPerNight) || 0;
      const dateTxt = mdLabel(d?.date);
      const label = [`第${i + 1}晚`, dateTxt, name].filter(Boolean).join(" · ");
      const amount = +(price * rooms).toFixed(1);
      rows.push({
        label,
        sub: sh?.area ? sh.area : "",
        calc: `${money(price)} × ${rooms}间`,
        amount,
      });
    }
    if (!rows.length) {
      note = "当前为 1 日行程，无需住宿。";
    }
    groups = [{ title: "", subtotal: rows.reduce((s, r) => s + r.amount, 0), rows }];
  } else if (key === "food") {
    total = Number(b.food) || 0;
    note = "按统一参考标准估算：人均 ¥60/天";
    const perDay = total / (daysCount * travelers);
    const rows = days.map((d) => {
      const dateTxt = mdLabel(d.date);
      const dayTitle = [cnDay(d.day_index), dateTxt, d.weekday_name].filter(Boolean).join(" · ");
      const amount = +(perDay * travelers).toFixed(1);
      return {
        label: dayTitle,
        sub: "",
        calc: `${money(perDay)}/天 × ${travelers}人`,
        amount,
      };
    });
    groups = [{ title: "", subtotal: rows.reduce((s, r) => s + r.amount, 0), rows }];
  } else if (key === "tickets") {
    total = Number(b.tickets) || 0;
    groups = days.map((d) => {
      const dateTxt = mdLabel(d.date);
      const title = [cnDay(d.day_index), dateTxt].filter(Boolean).join(" · ");
      const rows = (d.spots || []).map((sp) => {
        const rawUnit = Number(sp.ticket_price) || 0;
        const effUnit =
          sp.effective_ticket_price !== undefined && sp.effective_ticket_price !== null
            ? Number(sp.effective_ticket_price) || 0
            : useTicket && sp.student_half_price && rawUnit > 0
            ? +(rawUnit * 0.5).toFixed(1)
            : +rawUnit.toFixed(1);
        const amount = +(effUnit * travelers).toFixed(1);
        if (rawUnit <= 0) {
          return {
            label: sp.name || "景点",
            sub: "",
            calc: "",
            amount: 0,
            tag: "免费",
            tagTone: "free",
          };
        }
        const isHalf = useTicket && sp.student_half_price && effUnit < rawUnit;
        return {
          label: sp.name || "景点",
          sub: "",
          calc: `${money(effUnit)} × ${travelers}人`,
          amount,
          strike: isHalf ? +(rawUnit * travelers).toFixed(1) : null,
          tag: isHalf ? "学生半价" : "",
          tagTone: isHalf ? "student" : "",
        };
      });
      if (!rows.length) {
        rows.push({ label: "当日暂无景区门票", sub: "", calc: "", amount: 0 });
      }
      return { title, subtotal: rows.reduce((s, r) => s + r.amount, 0), rows };
    });
  } else if (key === "transport") {
    total = Number(b.transport) || 0;
    groups = days.map((d) => {
      const dateTxt = mdLabel(d.date);
      const title = [cnDay(d.day_index), dateTxt].filter(Boolean).join(" · ");
      const rows = [];
      let hasAnchorLeg = false;
      for (const lg of d.legs || []) {
        if (["hotel_depart", "hotel_return", "hub_arrive", "hub_depart"].includes(lg.leg_type)) hasAnchorLeg = true;
        const unit = Number(lg.cost_yuan) || 0;
        const amount = +(unit * travelers).toFixed(1);
        const modeTxt = lg.mode || "通勤";
        const distTxt = km(lg.distance_km);
        rows.push({
          label: `${lg.from_name || "起点"} → ${lg.to_name || "终点"}`,
          sub: `${modeTxt} · ${distTxt}`,
          calc: unit > 0 ? `${money(unit)} × ${travelers}人` : "步行 ¥0",
          amount,
        });
      }
      if (!hasAnchorLeg) {
        const fallbackUnit = 8;
        rows.push({
          label: "市内机动（无酒店往返）",
          sub: "按常规早出晚归估算",
          calc: `${money(fallbackUnit)} × ${travelers}人`,
          amount: +(fallbackUnit * travelers).toFixed(1),
        });
      }
      return { title, subtotal: rows.reduce((s, r) => s + r.amount, 0), rows };
    });
  }

  const sumRows = groups.reduce((s, g) => s + g.rows.reduce((rs, r) => rs + r.amount, 0), 0);
  const diff = +(total - sumRows).toFixed(1);
  if (Math.abs(diff) >= 1 && groups.length) {
    const lastGroup = groups[groups.length - 1];
    lastGroup.rows.push({ label: "取整差额", sub: "", calc: "", amount: diff });
    lastGroup.subtotal = +(lastGroup.subtotal + diff).toFixed(1);
  }

  return { note, groups, total };
}

function budgetDetailHtml(detail, item, opts = {}) {
  if (!detail) return "";
  const label = item?.label || "明细";
  const color = item?.color || "#1d1d1f";
  const isPrint = Boolean(opts.isPrint);
  const barHtml = isPrint
    ? ""
    : `<div class="ctx-detail-bar">
        <span class="ctx-detail-bar-title">
          <i class="ctx-swatch-dot" style="background:${esc(color)}" aria-hidden="true"></i>
          <span>${esc(label)}</span>
        </span>
        <button type="button" class="ctx-pin-btn" data-action="close-detail" title="收起明细并返回总花费">收起</button>
      </div>`;
  const noteHtml = detail.note ? `<div class="ctx-detail-note">${esc(detail.note)}</div>` : "";
  const groupsHtml = detail.groups
    .map((g) => {
      const headHtml = g.title
        ? `<div class="ctx-dgroup-head"><span>${esc(g.title)}</span><span class="ctx-dgroup-sub">${money(g.subtotal)}</span></div>`
        : "";
      const rowsHtml = g.rows
        .map((r) => {
          const tagHtml = r.tag ? `<span class="ctx-tag ${r.tagTone === "student" ? "is-student" : r.tagTone === "free" ? "is-free" : ""}">${esc(r.tag)}</span>` : "";
          const subHtml = r.sub ? `<div class="ctx-drow-sub">${esc(r.sub)}</div>` : "";
          const strikeHtml = r.strike !== null && r.strike !== undefined && r.strike > r.amount ? `<s class="ctx-drow-strike">${money(r.strike)}</s>` : "";
          const calcHtml = r.calc ? `<span class="ctx-drow-calc">${esc(r.calc)}</span>` : "";
          return `
            <div class="ctx-drow">
              <div class="ctx-drow-main">
                <div class="ctx-drow-title"><span>${esc(r.label)}</span>${tagHtml}</div>
                ${subHtml}
              </div>
              <div class="ctx-drow-amt">
                <div class="ctx-drow-val">${strikeHtml}<span>${money(r.amount)}</span></div>
                ${calcHtml}
              </div>
            </div>`;
        })
        .join("");
      return `<div class="ctx-dgroup">${headHtml}<div class="ctx-drows">${rowsHtml}</div></div>`;
    })
    .join("");

  return `
    <div class="ctx-detail-box${isPrint ? " is-print" : ""}">
      ${barHtml}
      ${noteHtml}
      <div class="ctx-detail-scroll">
        ${groupsHtml}
      </div>
      <div class="ctx-dtotal">
        <span>合计</span>
        <strong>${money(detail.total)}</strong>
      </div>
    </div>`;
}

function syncBudgetDetailScrollEdges(scrollEl) {
  if (!scrollEl) return;
  const canTop = scrollEl.scrollTop > 2;
  const canBottom = scrollEl.scrollTop + scrollEl.clientHeight < scrollEl.scrollHeight - 2;
  scrollEl.toggleAttribute("data-fade-top", canTop);
  scrollEl.toggleAttribute("data-fade-bottom", canBottom);
}

function renderBudgetDetail() {
  const detailEl = document.getElementById("budgetDetail");
  if (!detailEl) return;
  const innerEl = detailEl.querySelector(".ctx-detail-inner");
  if (!innerEl) return;
  const activeKey = budgetMeterState.lockedKey;
  if (!activeKey || activeKey === "unused" || !currentPlan) {
    detailEl.classList.remove("is-open");
    budgetMeterState.renderedDetailKey = null;
    return;
  }
  const item = budgetMeterState.itemsMap.get(activeKey);
  const detail = buildBudgetDetail(currentPlan, activeKey);
  if (!item || !detail) {
    detailEl.classList.remove("is-open");
    budgetMeterState.renderedDetailKey = null;
    return;
  }
  const isSwapping =
    detailEl.classList.contains("is-open") &&
    Boolean(budgetMeterState.renderedDetailKey) &&
    budgetMeterState.renderedDetailKey !== activeKey;

  innerEl.innerHTML = budgetDetailHtml(detail, item);

  const closeBtn = innerEl.querySelector('[data-action="close-detail"]');
  closeBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    budgetMeterState.lockedKey = null;
    window.LiquidUI?.playSound("tap");
    applyBudgetHoverState(true);
    renderBudgetDetail();
  });

  const scrollEl = innerEl.querySelector(".ctx-detail-scroll");
  if (scrollEl) {
    if (isSwapping) {
      scrollEl.classList.add("is-swapping");
    }
    scrollEl.addEventListener("scroll", () => syncBudgetDetailScrollEdges(scrollEl), { passive: true });
    requestAnimationFrame(() => syncBudgetDetailScrollEdges(scrollEl));
  }

  detailEl.classList.add("is-open");
  budgetMeterState.renderedDetailKey = activeKey;
}

function renderBudget(opts = {}) {
  const b = currentPlan.budget;
  const parts = [];
  if ((b.intercity_transport || 0) > 0 || currentPlan.intercity) {
    parts.push({ key: "intercity", label: "往返大交通", val: Number(b.intercity_transport) || 0, color: "#007AFF" });
  }
  parts.push(
    { key: "accommodation", label: "酒店住宿", val: Number(b.accommodation) || 0, color: "#AF52DE" },
    { key: "food", label: "餐饮美食", val: Number(b.food) || 0, color: "#FF9500" },
    { key: "tickets", label: "景区门票", val: Number(b.tickets) || 0, color: "#F5B700" },
    { key: "transport", label: "市内交通", val: Number(b.transport) || 0, color: "#34C759" }
  );

  const totalBudget = Math.max(0, Number(b.total_budget) || 0);
  const estTotal = Math.max(0, Number(b.estimated_total) || 0);
  const unusedVal = Math.max(0, totalBudget - estTotal);
  const cap = Math.max(1, totalBudget, estTotal);

  const useTicket = currentPlan.student_ticket !== undefined && currentPlan.student_ticket !== null ? Boolean(currentPlan.student_ticket) : Boolean(currentPlan.is_student);
  const useRail = currentPlan.student_rail !== undefined && currentPlan.student_rail !== null ? Boolean(currentPlan.student_rail) : Boolean(currentPlan.is_student);
  const hasAnyStudent = useTicket || useRail;

  const allSegItems = [...parts, { key: "unused", label: "剩余预算", val: unusedVal, color: "#E5E5EA" }];
  const itemsMap = new Map(allSegItems.map((it) => [it.key, it]));
  budgetMeterState.itemsMap = itemsMap;
  budgetMeterState.meta = {
    estTotal,
    totalBudget,
    overBudget: Boolean(b.over_budget),
    overAmount: Number(b.over_amount) || 0,
  };
  budgetMeterState.hoveredKey = null;
  if (budgetMeterState.lockedKey && !itemsMap.has(budgetMeterState.lockedKey)) {
    budgetMeterState.lockedKey = null;
  }

  const keysSig = parts.map((p) => p.key).join("|") + "|unused";
  const root = document.getElementById("budgetMeterRoot");
  if (root) {
    const canReuse = Boolean(root.querySelector(".ctx-card")) && budgetMeterState.lastKeysSig === keysSig;
    if (!canReuse) {
      budgetMeterState.lastKeysSig = keysSig;
      budgetMeterState.displayedVal = estTotal;
      root.innerHTML = `
        <div class="ctx-card">
          <div class="ctx-head">
            <h3 class="ctx-title">预计花费</h3>
            <button type="button" id="budgetStudentCompactBtn" class="ctx-compact-btn ${hasAnyStudent ? "is-active" : ""}" aria-pressed="${hasAnyStudent}" title="一键试算景区半价与铁路学生票">${hasAnyStudent ? "恢复原价" : "学生优惠"}</button>
          </div>
          <div class="ctx-figure">
            <span class="ctx-num">${money(estTotal)}</span>
            <span class="ctx-of"></span>
          </div>
          <div class="ctx-bar" role="group" aria-label="各项花费占总预算比例">
            ${allSegItems
              .map((it) => {
                const grow = it.val > 0 ? Math.max(0.01, (it.val / cap) * 100) : 0;
                const emptyCls = it.val > 0 ? "" : " is-empty";
                return `<button type="button" class="ctx-seg${emptyCls}" data-key="${it.key}" style="flex-grow:${grow.toFixed(3)};background:${it.color}" aria-label="${esc(it.label)} ${money(it.val)}"></button>`;
              })
              .join("")}
          </div>
          <div class="ctx-chips" role="group" aria-label="按分类查看花费">
            <button type="button" class="ctx-chip ctx-chip-all" data-key="all" aria-pressed="true"><span>全部</span></button>
            ${parts
              .map(
                (p) => `<button type="button" class="ctx-chip" data-key="${p.key}" aria-pressed="false"><span class="ctx-swatch" style="background:${p.color}" aria-hidden="true"></span><span>${esc(p.label)}</span></button>`
              )
              .join("")}
          </div>
          <div class="ctx-detail" id="budgetDetail" aria-live="polite"><div class="ctx-detail-inner"></div></div>
        </div>`;

      const card = root.querySelector(".ctx-card");
      card?.querySelector("#budgetStudentCompactBtn")?.addEventListener("click", toggleStudentBudgetDiscount);
      const detailBox = card?.querySelector("#budgetDetail");
      detailBox?.addEventListener("transitionend", (e) => {
        if (e.propertyName === "grid-template-rows" && !detailBox.classList.contains("is-open")) {
          const inner = detailBox.querySelector(".ctx-detail-inner");
          if (inner) inner.innerHTML = "";
        }
      });
      card?.querySelectorAll(".ctx-seg, .ctx-chip").forEach((el) => {
        const key = el.dataset.key;
        el.addEventListener("click", () => {
          if (key === "all") {
            if (budgetMeterState.lockedKey === null) return;
            budgetMeterState.lockedKey = null;
          } else {
            budgetMeterState.lockedKey = budgetMeterState.lockedKey === key ? null : key;
          }
          window.LiquidUI?.playSound("tap");
          applyBudgetHoverState(true);
          renderBudgetDetail();
        });
      });
    } else {
      const compactBtn = root.querySelector("#budgetStudentCompactBtn");
      if (compactBtn) {
        compactBtn.classList.toggle("is-active", hasAnyStudent);
        compactBtn.setAttribute("aria-pressed", hasAnyStudent ? "true" : "false");
        compactBtn.textContent = hasAnyStudent ? "恢复原价" : "学生优惠";
      }
      root.querySelectorAll(".ctx-seg").forEach((seg) => {
        const it = itemsMap.get(seg.dataset.key);
        if (!it) return;
        const grow = it.val > 0 ? Math.max(0.01, (it.val / cap) * 100) : 0;
        seg.style.flexGrow = grow.toFixed(3);
        seg.style.background = it.color;
        seg.classList.toggle("is-empty", it.val <= 0);
        seg.setAttribute("aria-label", `${it.label} ${money(it.val)}`);
      });
      root.querySelectorAll(".ctx-chip").forEach((chip) => {
        const it = itemsMap.get(chip.dataset.key);
        const swatch = chip.querySelector(".ctx-swatch");
        if (it && swatch) swatch.style.background = it.color;
      });
    }
    applyBudgetHoverState(opts.animate !== false);
    renderBudgetDetail();
  }

  const tips = [...(b.saving_tips || [])];
  if (budgetMeterState.justActivatedStudent) {
    budgetMeterState.justActivatedStudent = false;
    if (hasAnyStudent && (Number(b.student_saved) || 0) <= 0) {
      tips.unshift("当前行程中暂无支持学生半价的收费景点或铁路车次，暂按原价计入预算。");
    }
  }
  document.getElementById("budgetTips").innerHTML = tips
    .map((t) => `<div class="${b.over_budget && t.includes("超出") ? "bad" : ""}">${esc(t)}</div>`)
    .join("");
  renderPrintSheet();
}

/* ------------------------------------------------------------------ */
/* map                                                                 */
/* ------------------------------------------------------------------ */
function fitCurrentMapView() {
  if (!currentPlan) return;
  closeAmapPopup();
  setHoveredLeg(-1);
  const hadSel = Boolean(selectedSpotId || selectedHotelKey || selectedHubKey);
  selectedSpotId = null;
  selectedHotelKey = null;
  selectedHubKey = null;
  if (hadSel) renderLeftDetails();
  renderMap({ fitMode: "auto" });
  window.LiquidUI?.playSound?.("tap");
}

function getPathMidpoint(path) {
  if (!Array.isArray(path) || !path.length) return null;
  if (path.length === 1) return path[0];
  const segLens = [];
  let total = 0;
  for (let i = 0; i < path.length - 1; i++) {
    const a = path[i];
    const b = path[i + 1];
    const d = clientHaversineKm(a[0], a[1], b[0], b[1]);
    segLens.push(d);
    total += d;
  }
  if (total <= 1e-6) return path[Math.floor(path.length / 2)];
  const half = total * 0.5;
  let acc = 0;
  for (let i = 0; i < segLens.length; i++) {
    const len = segLens[i];
    if (acc + len >= half && len > 1e-6) {
      const t = (half - acc) / len;
      return [
        path[i][0] + (path[i + 1][0] - path[i][0]) * t,
        path[i][1] + (path[i + 1][1] - path[i][1]) * t,
      ];
    }
    acc += len;
  }
  return path[Math.floor(path.length / 2)];
}

function setHoveredLeg(nextIdx) {
  const norm = Number.isFinite(nextIdx) && nextIdx >= 0 ? nextIdx : -1;
  if (norm === hoveredLegIdx) return;

  if (hoveredLegIdx >= 0) {
    const prev = amapLegRegistry.get(hoveredLegIdx);
    if (prev) {
      try {
        prev.halo?.setOptions({ strokeWeight: prev.haloWeight, zIndex: prev.haloZ });
        prev.line?.setOptions({
          strokeWeight: prev.baseWeight,
          strokeOpacity: prev.baseOpacity,
          zIndex: prev.lineZ,
        });
        prev.pillMarker?.setzIndex(118);
      } catch {}
      if (prev.pillEl) {
        prev.pillEl.classList.remove("is-active");
        if (!prev.autoVisible) prev.pillEl.classList.add("is-hidden");
        const txt = prev.pillEl.querySelector(".amap-leg-pill-text");
        if (txt) txt.textContent = prev.shortText;
      }
    }
    document
      .querySelectorAll("#timeline .leg-connector.is-map-hover")
      .forEach((el) => el.classList.remove("is-map-hover"));
  }

  hoveredLegIdx = norm;
  if (hoveredLegIdx >= 0) {
    const cur = amapLegRegistry.get(hoveredLegIdx);
    if (cur) {
      try {
        cur.halo?.setOptions({ strokeWeight: cur.haloWeight + 4, zIndex: 96 });
        cur.line?.setOptions({
          strokeWeight: cur.baseWeight + 2.4,
          strokeOpacity: 1,
          zIndex: 97,
        });
        cur.pillMarker?.setzIndex(168);
      } catch {}
      if (cur.pillEl) {
        cur.pillEl.classList.remove("is-hidden");
        cur.pillEl.classList.add("is-active");
        const txt = cur.pillEl.querySelector(".amap-leg-pill-text");
        if (txt) txt.textContent = cur.fullText;
      }
    }
    const row = document.querySelector(`#timeline .leg-connector[data-leg-idx="${hoveredLegIdx}"]`);
    if (row) row.classList.add("is-map-hover");
  }
}

function scrollToTimelineLeg(legIdx) {
  if (!Number.isFinite(legIdx) || legIdx < 0) return;
  if (activeResultTab !== "itinerary") {
    activeResultTab = "itinerary";
    renderLeftDetails();
  }
  requestAnimationFrame(() => {
    const row = document.querySelector(`#timeline .leg-connector[data-leg-idx="${legIdx}"]`);
    if (!row) return;
    row.scrollIntoView({ behavior: "smooth", block: "center" });
    row.classList.remove("is-map-flash");
    void row.offsetWidth;
    row.classList.add("is-map-flash");
    setTimeout(() => row.classList.remove("is-map-flash"), 1100);
  });
}

function renderMapLegend() {
  const legend = document.getElementById("mapLegend");
  if (!legend || !currentPlan) return;

  if ((activeView === "outbound" || activeView === "inbound") && currentPlan.intercity) {
    legend.classList.remove("is-collapsed");
    const ic = currentPlan.intercity;
    legend.innerHTML = `
      <div class="legend-ic-list">
        <span><i class="ln" style="border-color:#0D6E68"></i>去程：${esc(ic.departure_city)} → ${esc(ic.destination_city)}（${esc(ic.outbound.selected_short_label)} · ${money(ic.outbound.total_cost)}）</span>
        <span><i class="ln dash" style="border-color:#2563EB"></i>返程：${esc(ic.destination_city)} → ${esc(ic.return_city)}（${esc(ic.inbound.selected_short_label)} · ${money(ic.inbound.total_cost)}）</span>
      </div>`;
    return;
  }

  const days = currentPlan.days || [];
  const curDay = days[activeDayIdx] || days[0];
  const curDayColor = DAY_COLORS[activeDayIdx % DAY_COLORS.length];
  const isAll = mapScope === "all";

  if (legendCollapsed) {
    legend.classList.add("is-collapsed");
    const summaryLabel = isAll
      ? `全程图例 · ${days.length} 天`
      : `${cnDay(curDay?.day_index || activeDayIdx + 1)} · ${km(curDay?.day_distance_km || 0)}`;
    legend.innerHTML = `
      <button type="button" class="legend-collapsed-pill" data-legend-toggle title="展开地图图例" aria-expanded="false">
        <i class="legend-dot" style="background:${curDayColor}"></i>
        <span>${esc(summaryLabel)}</span>
        ${icon("chevronUp")}
      </button>`;
    return;
  }

  legend.classList.remove("is-collapsed");

  if (!isAll) {
    const hasCurHotel = Boolean(curDay?.depart_hotel || curDay?.selected_hotel);
    const hasCurHub = Boolean(curDay?.arrive_hub || curDay?.depart_hub);
    const dayChips =
      days.length > 1
        ? `<div class="legend-day-chips" role="group" aria-label="快捷切换天数">
            ${days
              .map((d, i) => {
                const c = DAY_COLORS[i % DAY_COLORS.length];
                const isCur = i === activeDayIdx;
                return `<button type="button" class="leg-day-chip ${isCur ? "cur" : ""}" data-legend-day="${i}" title="切换到${cnDay(d.day_index)}（${km(d.day_distance_km)}）">
                  <i style="background:${c}"></i><span>D${d.day_index}</span>
                </button>`;
              })
              .join("")}
          </div>`
        : "";

    legend.innerHTML = `
      <div class="legend-head">
        <span class="legend-title">
          <i class="legend-dot" style="background:${curDayColor}"></i>
          <strong>${cnDay(curDay?.day_index || 1)} · ${km(curDay?.day_distance_km || 0)}</strong>
        </span>
        <button type="button" class="legend-toggle-btn" data-legend-toggle title="收起图例" aria-expanded="true">
          <span>收起</span>${icon("chevronDown")}
        </button>
      </div>
      ${dayChips}
      <div class="legend-hint">
        <span class="legend-key"><i class="ln" style="border-color:${curDayColor}"></i>景点路线</span>
        ${hasCurHotel ? `<span class="legend-key"><i class="ln" style="border-color:${HOTEL_ROUTE_COLOR}"></i>酒店往返</span>` : ""}
        ${hasCurHub ? `<span class="legend-key"><i class="ln" style="border-color:${HUB_ROUTE_COLOR}"></i>车站/机场接驳</span>` : ""}
      </div>`;
    return;
  }

  const hasTripHub = days.some((d) => d.arrive_hub || d.depart_hub);
  const hasTripHotel = days.some((d) => d.depart_hotel || d.selected_hotel);
  const dayRowsHtml = days
    .map((d, i) => {
      const isCur = i === activeDayIdx;
      const c = DAY_COLORS[i % DAY_COLORS.length];
      return `<button type="button" class="leg-day-btn ${isCur ? "cur" : "dim"}" data-legend-day="${i}" title="点击切换到${cnDay(d.day_index)}">
        <i class="ln ${isCur ? "" : "dash"}" style="border-color:${c};border-width:${isCur ? 4 : 2.5}px"></i>
        <span>${cnDay(d.day_index)}</span>
        <span class="leg-day-km">${km(d.day_distance_km)}</span>
      </button>`;
    })
    .join("");

  legend.innerHTML = `
    <div class="legend-head">
      <span class="legend-title"><strong>全程路线</strong><small>点击切天</small></span>
      <button type="button" class="legend-toggle-btn" data-legend-toggle title="收起图例" aria-expanded="true">
        <span>收起</span>${icon("chevronDown")}
      </button>
    </div>
    <div class="legend-days-list">${dayRowsHtml}</div>
    <div class="legend-hint">
      <span class="legend-key"><i class="ln" style="border-color:${curDayColor}"></i>当天实线 / 他日虚线</span>
      ${hasTripHotel ? `<span class="legend-key"><i class="ln" style="border-color:${HOTEL_ROUTE_COLOR}"></i>酒店往返</span>` : ""}
      ${hasTripHub ? `<span class="legend-key"><i class="ln" style="border-color:${HUB_ROUTE_COLOR}"></i>枢纽接驳</span>` : ""}
    </div>`;
}

function renderMap(opts = {}) {
  if (!currentPlan) return;
  const toggle = document.getElementById("mapToggle");
  const styleToggle = document.getElementById("mapStyleToggle");
  const tools = document.getElementById("mapTools");
  const hasLiveMap = Boolean(amapLoaded && window.AMap);
  if (styleToggle) styleToggle.hidden = !hasLiveMap;
  if (tools) tools.hidden = !hasLiveMap;

  if ((activeView === "outbound" || activeView === "inbound") && currentPlan.intercity) {
    toggle.hidden = true;
    window.LiquidUI?.syncSegments(false);
    renderMapLegend();
    if (hasLiveMap) {
      ensureAmap();
      syncAmapFeatures();
      renderLiveIntercityMap(opts);
    } else {
      renderVectorIntercityMap(document.getElementById("mapContainer"));
    }
    return;
  }

  toggle.hidden = false;
  window.LiquidUI?.syncSegments(false);
  renderMapLegend();

  if (hasLiveMap) {
    ensureAmap();
    syncAmapFeatures();
    renderLiveAmap(opts);
  } else {
    renderVectorCoordMap(document.getElementById("mapContainer"));
  }
}

function buildCurvedArc(p1, p2, curvature = 0.16, steps = 32) {
  const [x1, y1] = p1;
  const [x2, y2] = p2;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const cx = mx - dy * curvature;
  const cy = my + dx * curvature;
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const u = 1 - t;
    pts.push([u * u * x1 + 2 * u * t * cx + t * t * x2, u * u * y1 + 2 * u * t * cy + t * t * y2]);
  }
  return pts;
}

function getIntercityEndpoints(leg) {
  const oLng = leg.departure_hub_lng != null ? leg.departure_hub_lng : leg.from_lng;
  const oLat = leg.departure_hub_lat != null ? leg.departure_hub_lat : leg.from_lat;
  const dLng = leg.arrival_hub_lng != null ? leg.arrival_hub_lng : leg.to_lng;
  const dLat = leg.arrival_hub_lat != null ? leg.arrival_hub_lat : leg.to_lat;
  return { oLng, oLat, dLng, dLat };
}

function renderLiveIntercityMap(opts = {}) {
  const map = amapInstance;
  const ic = currentPlan.intercity;
  clearPreviewHotelMarker();
  closeAmapPopup();
  setHoveredLeg(-1);
  amapLegRegistry.clear();
  amapLayerStore = null;
  map.clearMap();
  const overlays = [];

  const drawLeg = (leg, color, isActive, isDashed, curvature) => {
    const { oLng, oLat, dLng, dLat } = getIntercityEndpoints(leg);
    if (oLng == null || dLng == null) return;
    const hasRoad = Array.isArray(leg.road_polyline) && leg.road_polyline.length >= 2;
    const path = hasRoad ? leg.road_polyline : buildCurvedArc([oLng, oLat], [dLng, dLat], curvature, 32);
    overlays.push(
      new window.AMap.Polyline({
        path,
        strokeColor: color,
        strokeStyle: !hasRoad && isDashed ? "dashed" : "solid",
        strokeDasharray: !hasRoad && isDashed ? [10, 6] : undefined,
        strokeWeight: isActive ? 5 : 3,
        strokeOpacity: isActive ? 0.95 : 0.48,
        lineJoin: "round",
        lineCap: "round",
        showDir: true,
        zIndex: isActive ? 70 : 50,
      })
    );
  };

  drawLeg(ic.outbound, "#0D6E68", activeView === "outbound", false, 0.16);
  drawLeg(ic.inbound, "#2563EB", activeView === "inbound", true, -0.16);

  const cityPin = (lng, lat, badge, name, color) => {
    if (lng == null || lat == null) return;
    overlays.push(
      new window.AMap.Marker({
        position: [lng, lat],
        content: `<div class="amap-pin-wrap sel"><div class="amap-pin" style="background:${color}">${esc(badge)}</div><span class="amap-pin-label">${esc(name)}</span></div>`,
        offset: new window.AMap.Pixel(0, 0),
        zIndex: 130,
      })
    );
  };

  const outEp = getIntercityEndpoints(ic.outbound);
  const inEp = getIntercityEndpoints(ic.inbound);
  cityPin(outEp.oLng, outEp.oLat, "出", ic.outbound.departure_hub || ic.departure_city, "#475569");
  cityPin(outEp.dLng, outEp.dLat, "目", ic.outbound.arrival_hub || ic.destination_city, "#0D6E68");
  if (ic.return_city !== ic.departure_city) {
    cityPin(inEp.dLng, inEp.dLat, "返", ic.inbound.arrival_hub || ic.return_city, "#2563EB");
  }

  if (overlays.length) {
    map.add(overlays);
    if (opts.fitMode !== "none") {
      map.setFitView(overlays, false, getMapFitPadding());
    }
  }
}

function renderVectorIntercityMap(container) {
  const ic = currentPlan.intercity;
  const outEp = getIntercityEndpoints(ic.outbound);
  const inEp = getIntercityEndpoints(ic.inbound);
  const pts = [];
  if (outEp.oLng != null) pts.push({ label: `出 · ${ic.outbound.departure_hub || ic.departure_city}`, lng: outEp.oLng, lat: outEp.oLat, c: "#475569" });
  if (outEp.dLng != null) pts.push({ label: `目的 · ${ic.outbound.arrival_hub || ic.destination_city}`, lng: outEp.dLng, lat: outEp.dLat, c: "#0B6E5F" });
  if (ic.return_city !== ic.departure_city && inEp.dLng != null) {
    pts.push({ label: `返 · ${ic.inbound.arrival_hub || ic.return_city}`, lng: inEp.dLng, lat: inEp.dLat, c: "#2F5DA8" });
  }
  if (pts.length < 2) {
    renderVectorCoordMap(container);
    return;
  }
  const allCoords = [
    ...pts.map((p) => [p.lng, p.lat]),
    ...(ic.outbound.road_polyline || []),
    ...(ic.inbound.road_polyline || []),
  ];
  const lngs = allCoords.map((p) => p[0]), lats = allCoords.map((p) => p[1]);
  const minLng = Math.min(...lngs), maxLng = Math.max(...lngs);
  const minLat = Math.min(...lats), maxLat = Math.max(...lats);
  const padLng = Math.max(1.2, (maxLng - minLng) * 0.25);
  const padLat = Math.max(1.0, (maxLat - minLat) * 0.3);
  const W = 800, H = 540;
  const proj = (lng, lat) => [
    +(80 + ((lng - (minLng - padLng)) / (maxLng - minLng + 2 * padLng)) * (W - 160)).toFixed(1),
    +(H - 80 - ((lat - (minLat - padLat)) / (maxLat - minLat + 2 * padLat)) * (H - 160)).toFixed(1),
  ];

  const legToSvgPath = (leg, ep, color, isDashed, curvature) => {
    if (ep.oLng == null || ep.dLng == null) return "";
    const hasRoad = Array.isArray(leg.road_polyline) && leg.road_polyline.length >= 2;
    const rawPts = hasRoad ? leg.road_polyline : buildCurvedArc([ep.oLng, ep.oLat], [ep.dLng, ep.dLat], curvature, 32);
    const polyStr = rawPts.map((pt) => proj(pt[0], pt[1]).join(",")).join(" ");
    return `<polyline points="${polyStr}" fill="none" stroke="${color}" stroke-width="${hasRoad ? 4 : 3.5}" ${!hasRoad && isDashed ? 'stroke-dasharray="8 6"' : ""} stroke-linecap="round" stroke-linejoin="round" />`;
  };

  container.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" style="width:100%;height:100%;display:block;background:#eef3f7;stroke:none">
      ${legToSvgPath(ic.outbound, outEp, "#0D6E68", false, 0.16)}
      ${legToSvgPath(ic.inbound, inEp, "#2563EB", true, -0.16)}
      ${pts
        .map((p) => {
          const [x, y] = proj(p.lng, p.lat);
          return `<circle cx="${x}" cy="${y}" r="12" fill="${p.c}" stroke="#fff" stroke-width="2.5"/><text x="${x + 16}" y="${y + 4}" fill="#0f172a" font-size="13" font-weight="600">${esc(p.label)}</text>`;
        })
        .join("")}
    </svg>`;
}

function collectTripHotels() {
  const map = new Map();
  const addRef = (ht, dayIdx, isStay) => {
    if (!ht) return;
    const k = hotelKey(ht);
    if (!map.has(k)) {
      map.set(k, { key: k, hotel: ht, stayDays: [], allDays: [] });
    }
    const entry = map.get(k);
    if (!entry.allDays.includes(dayIdx)) entry.allDays.push(dayIdx);
    if (isStay && !entry.stayDays.includes(dayIdx)) entry.stayDays.push(dayIdx);
  };
  currentPlan.days.forEach((d, idx) => {
    addRef(d.depart_hotel, idx, false);
    addRef(d.selected_hotel, idx, true);
  });
  return Array.from(map.values()).map((entry) => {
    const sd = entry.stayDays.slice().sort((a, b) => a - b);
    let nightsLabel = "住宿";
    if (sd.length === 1) nightsLabel = `第${sd[0] + 1}晚`;
    else if (sd.length > 1) {
      const contiguous = sd.every((v, i) => i === 0 || v === sd[i - 1] + 1);
      nightsLabel = contiguous ? `第${sd[0] + 1}-${sd[sd.length - 1] + 1}晚` : `第${sd.map((v) => v + 1).join("、")}晚`;
    }
    return { ...entry, nightsLabel };
  });
}

function fallbackEndpointsForLeg(day, lg, spotCursor) {
  if (lg.leg_type === "hub_arrive" && day.arrive_hub && day.spots.length) {
    return [[day.arrive_hub.lng, day.arrive_hub.lat], [day.spots[0].lng, day.spots[0].lat]];
  }
  if (lg.leg_type === "hub_depart" && day.depart_hub && day.spots.length) {
    const last = day.spots[day.spots.length - 1];
    return [[last.lng, last.lat], [day.depart_hub.lng, day.depart_hub.lat]];
  }
  if (lg.leg_type === "hotel_depart" && day.depart_hotel && day.spots.length) {
    return [[day.depart_hotel.lng, day.depart_hotel.lat], [day.spots[0].lng, day.spots[0].lat]];
  }
  if (lg.leg_type === "hotel_return" && day.selected_hotel && day.spots.length) {
    const last = day.spots[day.spots.length - 1];
    return [[last.lng, last.lat], [day.selected_hotel.lng, day.selected_hotel.lat]];
  }
  if (spotCursor < day.spots.length - 1) {
    const a = day.spots[spotCursor];
    const b = day.spots[spotCursor + 1];
    return [[a.lng, a.lat], [b.lng, b.lat]];
  }
  return null;
}

function buildMergedLegPath(day, lg, spotCursor) {
  const segs = Array.isArray(lg?.segments) ? lg.segments.filter((s) => Array.isArray(s.points) && s.points.length >= 2) : [];
  let merged = [];
  segs.forEach((seg) => {
    seg.points.forEach((pt) => {
      if (!Array.isArray(pt) || pt.length < 2) return;
      const lng = Number(pt[0]);
      const lat = Number(pt[1]);
      if (!Number.isFinite(lng) || !Number.isFinite(lat)) return;
      const last = merged[merged.length - 1];
      if (!last || Math.abs(last[0] - lng) >= 1e-6 || Math.abs(last[1] - lat) >= 1e-6) {
        merged.push([lng, lat]);
      }
    });
  });

  const expected = fallbackEndpointsForLeg(day, lg, spotCursor);
  if (merged.length < 2) {
    return expected;
  }

  if (expected && expected.length === 2) {
    const [expStart, expEnd] = expected;
    const first = merged[0];
    const last = merged[merged.length - 1];
    const dForward = clientHaversineKm(first[0], first[1], expStart[0], expStart[1]) + clientHaversineKm(last[0], last[1], expEnd[0], expEnd[1]);
    const dReverse = clientHaversineKm(first[0], first[1], expEnd[0], expEnd[1]) + clientHaversineKm(last[0], last[1], expStart[0], expStart[1]);
    if (dReverse + 0.05 < dForward) {
      merged.reverse();
    }
  }
  return merged;
}

function isCoordInComfortableBounds(map, lngLat) {
  if (!map || !Array.isArray(lngLat) || lngLat.length < 2) return true;
  try {
    const b = map.getBounds?.();
    const sw = b?.getSouthWest?.();
    const ne = b?.getNorthEast?.();
    if (!sw || !ne) return true;
    const minLng = typeof sw.getLng === "function" ? sw.getLng() : sw.lng;
    const minLat = typeof sw.getLat === "function" ? sw.getLat() : sw.lat;
    const maxLng = typeof ne.getLng === "function" ? ne.getLng() : ne.lng;
    const maxLat = typeof ne.getLat === "function" ? ne.getLat() : ne.lat;
    if ([minLng, minLat, maxLng, maxLat].some((v) => typeof v !== "number")) return true;
    const padLng = (maxLng - minLng) * 0.08;
    const padLat = (maxLat - minLat) * 0.08;
    const [lng, lat] = lngLat;
    return lng >= minLng + padLng && lng <= maxLng - padLng && lat >= minLat + padLat && lat <= maxLat - padLat;
  } catch {
    return true;
  }
}

function renderLiveAmap(opts = {}) {
  const map = amapInstance;
  clearPreviewHotelMarker();
  hoveredLegIdx = -1;
  amapLegRegistry.clear();

  const prevOverlays = Array.isArray(amapLayerStore) ? amapLayerStore : null;
  if (!prevOverlays) map.clearMap();
  const overlays = [];
  const focusOverlays = [];
  const isLiveMode = currentPlan.mode_used === "live";
  const showAllDays = mapScope === "all";

  // Pre-collect current day anchor coordinates to prevent route pills overlapping stops
  const curDayObj = currentPlan.days[activeDayIdx];
  const anchorCoords = [];
  if (curDayObj) {
    (curDayObj.spots || []).forEach((s) => anchorCoords.push([s.lng, s.lat]));
    if (curDayObj.arrive_hub) anchorCoords.push([curDayObj.arrive_hub.lng, curDayObj.arrive_hub.lat]);
    if (curDayObj.depart_hub) anchorCoords.push([curDayObj.depart_hub.lng, curDayObj.depart_hub.lat]);
    if (curDayObj.depart_hotel) anchorCoords.push([curDayObj.depart_hotel.lng, curDayObj.depart_hotel.lat]);
    if (curDayObj.selected_hotel) anchorCoords.push([curDayObj.selected_hotel.lng, curDayObj.selected_hotel.lat]);
  }
  const placedPillCoords = [];

  const pushStyledPolyline = (
    path,
    { color, isCurrent, isSideLeg, isHotelDepart = false, showDir = false, isPreview = false, legIdx = -1, lg = null }
  ) => {
    if (isSideLeg && !isCurrent) return null;
    const haloZ = !isSideLeg ? 68 : isHotelDepart ? 64 : 61;
    const lineZ = !isSideLeg ? 72 : isHotelDepart ? 67 : 63;
    const haloWeight = isSideLeg ? 8.5 : 10.5;
    const baseWeight = isCurrent ? (isSideLeg ? 5.2 : 7) : 3;
    const baseOpacity = isCurrent ? (isPreview ? 0.72 : 1.0) : 0.52;
    let halo = null;

    if (isCurrent) {
      halo = new window.AMap.Polyline({
        path,
        strokeColor: "#ffffff",
        strokeStyle: "solid",
        strokeWeight: haloWeight,
        strokeOpacity: isPreview ? 0.72 : 0.94,
        lineJoin: "round",
        lineCap: "round",
        cursor: legIdx >= 0 ? "pointer" : "default",
        zIndex: haloZ,
      });
      overlays.push(halo);
    }
    const line = new window.AMap.Polyline({
      path,
      strokeColor: color,
      strokeStyle: isCurrent ? "solid" : "dashed",
      strokeDasharray: isCurrent ? undefined : [7, 6],
      strokeWeight: baseWeight,
      strokeOpacity: baseOpacity,
      lineJoin: "round",
      lineCap: "round",
      cursor: isCurrent && legIdx >= 0 ? "pointer" : "default",
      showDir: Boolean(isCurrent && !isPreview && showDir),
      dirColor: "#ffffff",
      zIndex: isCurrent ? lineZ : 30,
    });
    overlays.push(line);
    if (isCurrent) focusOverlays.push(line);

    if (isCurrent && legIdx >= 0 && lg) {
      const bindPolyHover = (poly) => {
        if (!poly) return;
        poly.on("mouseover", () => setHoveredLeg(legIdx));
        poly.on("mouseout", () => setHoveredLeg(-1));
        poly.on("click", () => {
          lastMarkerClickAt = performance.now();
          scrollToTimelineLeg(legIdx);
        });
      };
      bindPolyHover(line);
      bindPolyHover(halo);

      const midCoord = getPathMidpoint(path);
      let pillMarker = null;
      let pillEl = null;
      let autoVisible = false;
      const rawSummary = String(lg.transit_summary || lg.mode || "通勤").trim();
      const shortSummary = rawSummary.length > 9 ? rawSummary.slice(0, 9) + "…" : rawSummary;
      const shortText = `${shortSummary} · ${lg.duration_min}分`;
      const fullText = `${rawSummary} · ${lg.duration_min}分钟 · ${lg.distance_km} km${lg.cost_yuan > 0 ? ` · ¥${lg.cost_yuan}` : ""}`;

      if (midCoord) {
        const totalLegsToday = curDayObj?.legs?.length || 0;
        const meetsLength =
          Number(lg.distance_km) >= 1.1 ||
          Number(lg.duration_min) >= 14 ||
          (totalLegsToday <= 3 && Number(lg.distance_km) >= 0.5);
        const clearOfStops = anchorCoords.every(
          (pt) => clientHaversineKm(midCoord[0], midCoord[1], pt[0], pt[1]) >= 0.26
        );
        const clearOfPills = placedPillCoords.every(
          (pt) => clientHaversineKm(midCoord[0], midCoord[1], pt[0], pt[1]) >= 0.4
        );
        autoVisible = !showAllDays && meetsLength && clearOfStops && clearOfPills;
        if (autoVisible) placedPillCoords.push(midCoord);

        const activeKey = effectiveLegModeKey(lg);
        const toneCls =
          lg.leg_type === "hub_arrive" || lg.leg_type === "hub_depart"
            ? "is-hub"
            : lg.leg_type === "hotel_depart" || lg.leg_type === "hotel_return"
            ? "is-hotel"
            : "is-spot";

        pillEl = document.createElement("div");
        pillEl.className = `amap-leg-pill ${toneCls}${autoVisible ? "" : " is-hidden"}`;
        pillEl.style.setProperty("--leg-accent", color);
        pillEl.innerHTML = `<span class="amap-leg-pill-ico">${modeIcon(lg.mode, activeKey)}</span><span class="amap-leg-pill-text">${esc(shortText)}</span>`;
        pillEl.addEventListener("mouseenter", () => setHoveredLeg(legIdx));
        pillEl.addEventListener("mouseleave", () => setHoveredLeg(-1));
        pillEl.addEventListener("click", (e) => {
          e.stopPropagation();
          lastMarkerClickAt = performance.now();
          scrollToTimelineLeg(legIdx);
        });

        pillMarker = new window.AMap.Marker({
          position: midCoord,
          content: pillEl,
          offset: new window.AMap.Pixel(0, 0),
          zIndex: 118,
          bubble: false,
        });
        overlays.push(pillMarker);
      }

      amapLegRegistry.set(legIdx, {
        line,
        halo,
        pillMarker,
        pillEl,
        baseWeight,
        baseOpacity,
        lineZ,
        haloWeight,
        haloZ,
        autoVisible,
        shortText,
        fullText,
      });
    }

    return line;
  };

  currentPlan.days.forEach((day, dIdx) => {
    const isCurrent = dIdx === activeDayIdx;
    if (!showAllDays && !isCurrent) return;

    const color = DAY_COLORS[dIdx % DAY_COLORS.length];
    const legs = day.legs || [];

    if (legs.length > 0) {
      let spotCursor = 0;
      legs.forEach((lg, legIdx) => {
        const isSpot = !lg.leg_type || lg.leg_type === "spot";
        const isHotelDepart = lg.leg_type === "hotel_depart";
        const isHubLeg = lg.leg_type === "hub_arrive" || lg.leg_type === "hub_depart";
        const isSideLeg = !isSpot;
        const isPreview = isLiveMode && !lg.is_real_amap;
        if (!(isSideLeg && !isCurrent)) {
          const path = buildMergedLegPath(day, lg, spotCursor);
          if (path && path.length >= 2) {
            pushStyledPolyline(path, {
              color: isHubLeg ? HUB_ROUTE_COLOR : isSideLeg ? HOTEL_ROUTE_COLOR : color,
              isCurrent,
              isSideLeg,
              isHotelDepart: isHotelDepart || lg.leg_type === "hub_arrive",
              showDir: isSpot || isHotelDepart || isHubLeg,
              isPreview,
              legIdx: isCurrent ? legIdx : -1,
              lg: isCurrent ? lg : null,
            });
          }
        }
        if (isSpot) spotCursor += 1;
      });
    } else if (day.spots.length >= 2) {
      pushStyledPolyline(
        day.spots.map((s) => [s.lng, s.lat]),
        { color, isCurrent, isSideLeg: false, showDir: true }
      );
    }

    day.spots.forEach((sp, sIdx) => {
      const cls = sp.id === selectedSpotId ? "sel" : isCurrent ? "" : "dim";
      const shortName = sp.name.length > 11 ? sp.name.slice(0, 11) + "…" : sp.name;
      const marker = new window.AMap.Marker({
        position: [sp.lng, sp.lat],
        content: `<div class="amap-pin-wrap ${cls}"><div class="amap-pin" style="background:${color}">${sIdx + 1}</div><span class="amap-pin-label">${esc(shortName)}</span></div>`,
        offset: new window.AMap.Pixel(0, 0),
        title: sp.name,
        zIndex: sp.id === selectedSpotId ? 155 : isCurrent ? 128 : 85,
      });
      marker.on("click", () => {
        lastMarkerClickAt = performance.now();
        if (dIdx !== activeDayIdx) {
          activeDayIdx = dIdx;
        }
        focusSpot(sp.id, true);
      });
      overlays.push(marker);
      if (isCurrent) focusOverlays.push(marker);
    });
  });

  // Render hotel markers
  const hotels = collectTripHotels();
  hotels.forEach((entry) => {
    const h = entry.hotel;
    const isRelevant = entry.allDays.includes(activeDayIdx);
    if (!showAllDays && !isRelevant) return;
    const isSel = selectedHotelKey && selectedHotelKey === entry.key;
    const cls = isSel ? "sel" : isRelevant ? "" : "dim";
    const shortName = h.name.length > 10 ? h.name.slice(0, 10) + "…" : h.name;
    const marker = new window.AMap.Marker({
      position: [h.lng, h.lat],
      content: `<div class="amap-pin-wrap ${cls}"><div class="amap-hotel-pin">宿</div><span class="amap-pin-label amap-hotel-label">${esc(shortName)} · ${esc(entry.nightsLabel)}</span></div>`,
      offset: new window.AMap.Pixel(0, 0),
      title: `${h.name} (${entry.nightsLabel})`,
      zIndex: isSel ? 158 : isRelevant ? 132 : 80,
    });
    marker.on("click", () => {
      lastMarkerClickAt = performance.now();
      if (!entry.allDays.includes(activeDayIdx)) {
        activeDayIdx = entry.stayDays.length ? entry.stayDays[0] : entry.allDays[0];
      }
      focusHotel(h, true);
    });
    overlays.push(marker);
    if (isRelevant) focusOverlays.push(marker);
  });

  // Render station/airport hub markers for days that carry arrive_hub / depart_hub
  const curDayForHub = currentPlan.days[activeDayIdx];
  const hubEntries = [];
  if (curDayForHub?.arrive_hub) hubEntries.push(curDayForHub.arrive_hub);
  if (curDayForHub?.depart_hub) hubEntries.push(curDayForHub.depart_hub);
  if (
    hubEntries.length === 2 &&
    Math.abs(hubEntries[0].lng - hubEntries[1].lng) < 1e-4 &&
    Math.abs(hubEntries[0].lat - hubEntries[1].lat) < 1e-4 &&
    hubEntries[0].name === hubEntries[1].name
  ) {
    const h = hubEntries[0];
    const isSel = Boolean(selectedHubKey && (selectedHubKey === hubKey(hubEntries[0]) || selectedHubKey === hubKey(hubEntries[1])));
    const shortName = h.name.length > 12 ? h.name.slice(0, 12) + "…" : h.name;
    const marker = new window.AMap.Marker({
      position: [h.lng, h.lat],
      content: `<div class="amap-pin-wrap ${isSel ? "sel" : ""}"><div class="amap-hub-pin">抵/返</div><span class="amap-pin-label amap-hub-label">${esc(shortName)}</span></div>`,
      offset: new window.AMap.Pixel(0, 0),
      title: `${h.name}（抵达 / 返程枢纽）`,
      zIndex: isSel ? 160 : 134,
    });
    marker.on("click", () => {
      lastMarkerClickAt = performance.now();
      focusHub(h, true);
    });
    overlays.push(marker);
    focusOverlays.push(marker);
  } else {
    hubEntries.forEach((h) => {
      const isSel = Boolean(selectedHubKey && selectedHubKey === hubKey(h));
      const badge = h.role === "depart" ? "返" : "抵";
      const shortName = h.name.length > 12 ? h.name.slice(0, 12) + "…" : h.name;
      const marker = new window.AMap.Marker({
        position: [h.lng, h.lat],
        content: `<div class="amap-pin-wrap ${isSel ? "sel" : ""}"><div class="amap-hub-pin">${badge}</div><span class="amap-pin-label amap-hub-label">${esc(shortName)}</span></div>`,
        offset: new window.AMap.Pixel(0, 0),
        title: `${h.name}${h.time_text ? ` (${h.time_text})` : ""}`,
        zIndex: isSel ? 160 : 134,
      });
      marker.on("click", () => {
        lastMarkerClickAt = performance.now();
        focusHub(h, true);
      });
      overlays.push(marker);
      focusOverlays.push(marker);
    });
  }

  // Double-buffered swap: add new layers before removing previous layers to avoid flicker
  if (overlays.length) map.add(overlays);
  if (prevOverlays && prevOverlays.length) {
    try {
      map.remove(prevOverlays);
    } catch (_) {}
  }
  amapLayerStore = overlays;

  const fitMode = opts.fitMode || "auto";
  if (fitMode === "ensureHotel" && Array.isArray(opts.focusCoord)) {
    if (!isCoordInComfortableBounds(map, opts.focusCoord)) {
      map.panTo(opts.focusCoord);
    }
  } else if (fitMode === "auto" && !selectedSpotId && !selectedHotelKey && !selectedHubKey && overlays.length) {
    const fitTargets = showAllDays ? overlays : focusOverlays.length ? focusOverlays : overlays;
    map.setFitView(fitTargets, false, getMapFitPadding());
  }
}

function renderVectorCoordMap(container) {
  const showAllDays = mapScope === "all";
  const allCoords = [];
  currentPlan.days.forEach((d, dIdx) => {
    if (!showAllDays && dIdx !== activeDayIdx) return;
    d.spots.forEach((s) => allCoords.push([s.lng, s.lat]));
    if (d.arrive_hub) allCoords.push([d.arrive_hub.lng, d.arrive_hub.lat]);
    if (d.depart_hub) allCoords.push([d.depart_hub.lng, d.depart_hub.lat]);
    if (d.depart_hotel) allCoords.push([d.depart_hotel.lng, d.depart_hotel.lat]);
    if (d.selected_hotel) allCoords.push([d.selected_hotel.lng, d.selected_hotel.lat]);
    (d.legs || []).forEach((lg) => {
      (lg.segments || []).forEach((seg) => {
        (seg.points || []).forEach((pt) => allCoords.push(pt));
      });
    });
  });
  if (!allCoords.length) return;

  const lngs = allCoords.map((p) => p[0]);
  const lats = allCoords.map((p) => p[1]);
  const minLng = Math.min(...lngs), maxLng = Math.max(...lngs);
  const minLat = Math.min(...lats), maxLat = Math.max(...lats);
  const padLng = Math.max(0.015, (maxLng - minLng) * 0.18);
  const padLat = Math.max(0.012, (maxLat - minLat) * 0.2);
  const W = 800, H = 600;
  const proj = (lng, lat) => [
    +(60 + ((lng - (minLng - padLng)) / (maxLng - minLng + 2 * padLng)) * (W - 120)).toFixed(1),
    +(H - 60 - ((lat - (minLat - padLat)) / (maxLat - minLat + 2 * padLat)) * (H - 120)).toFixed(1),
  ];

  let grid = "";
  for (let i = 1; i < 8; i++) grid += `<line x1="${(W / 8) * i}" y1="0" x2="${(W / 8) * i}" y2="${H}" stroke="#dde5ec" />`;
  for (let i = 1; i < 6; i++) grid += `<line x1="0" y1="${(H / 6) * i}" x2="${W}" y2="${(H / 6) * i}" stroke="#dde5ec" />`;

  let lines = "", pins = "";
  const drawSvgDirChevrons = (projPts) => {
    if (projPts.length < 2) return "";
    let totalLen = 0;
    const segLens = [];
    for (let i = 0; i < projPts.length - 1; i++) {
      const len = Math.hypot(projPts[i + 1][0] - projPts[i][0], projPts[i + 1][1] - projPts[i][1]);
      segLens.push(len);
      totalLen += len;
    }
    if (totalLen < 22) return "";
    const fractions = totalLen > 120 ? [0.34, 0.66] : [0.5];
    let out = "";
    for (const frac of fractions) {
      const target = totalLen * frac;
      let acc = 0;
      for (let i = 0; i < segLens.length; i++) {
        const len = segLens[i];
        if (acc + len >= target && len > 1e-3) {
          const t = (target - acc) / len;
          const [x1, y1] = projPts[i];
          const [x2, y2] = projPts[i + 1];
          const mx = x1 + (x2 - x1) * t;
          const my = y1 + (y2 - y1) * t;
          const deg = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
          out += `<path d="M-3.5,-3 L2.5,0 L-3.5,3" transform="translate(${mx.toFixed(1)},${my.toFixed(1)}) rotate(${deg.toFixed(1)})" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
          break;
        }
        acc += len;
      }
    }
    return out;
  };

  const drawSvgPoly = (ptsArr, { color, cur, isSideLeg, showDir = false }) => {
    if (isSideLeg && !cur) return;
    const projPts = ptsArr.map((pt) => proj(pt[0], pt[1]));
    const ptsStr = projPts.map((p) => p.join(",")).join(" ");
    const stroke = color;
    const dash = cur ? "" : 'stroke-dasharray="7 5"';
    const width = cur ? (isSideLeg ? 4.8 : 6) : 2.6;
    const op = cur ? 1 : 0.55;
    if (cur) {
      lines += `<polyline points="${ptsStr}" fill="none" stroke="#ffffff" stroke-width="${width + 3}" opacity="0.92" stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    lines += `<polyline points="${ptsStr}" fill="none" stroke="${stroke}" stroke-width="${width}" ${dash} opacity="${op}" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (cur && showDir) {
      lines += drawSvgDirChevrons(projPts);
    }
  };

  const orderedDays = currentPlan.days
    .map((day, dIdx) => ({ day, dIdx }))
    .sort((a, b) => (a.dIdx === activeDayIdx ? 1 : b.dIdx === activeDayIdx ? -1 : a.dIdx - b.dIdx));

  orderedDays.forEach(({ day, dIdx }) => {
    const cur = dIdx === activeDayIdx;
    if (!showAllDays && !cur) return;
    const color = DAY_COLORS[dIdx % DAY_COLORS.length];
    const legs = day.legs || [];
    if (legs.length > 0) {
      let spotCursor = 0;
      const svgDrawItems = [];
      legs.forEach((lg) => {
        const isSpot = !lg.leg_type || lg.leg_type === "spot";
        const isHotelDepart = lg.leg_type === "hotel_depart";
        const isHubLeg = lg.leg_type === "hub_arrive" || lg.leg_type === "hub_depart";
        const isSideLeg = !isSpot;
        if (!(isSideLeg && !cur)) {
          const pts = buildMergedLegPath(day, lg, spotCursor);
          if (pts && pts.length >= 2) {
            svgDrawItems.push({
              pts,
              color: isHubLeg ? HUB_ROUTE_COLOR : isSideLeg ? HOTEL_ROUTE_COLOR : color,
              cur,
              isSideLeg,
              showDir: isSpot || isHotelDepart || isHubLeg,
              order: !isSideLeg ? 2 : isHotelDepart || isHubLeg ? 1 : 0,
            });
          }
        }
        if (isSpot) spotCursor += 1;
      });
      svgDrawItems
        .sort((a, b) => a.order - b.order)
        .forEach((item) => drawSvgPoly(item.pts, item));
    } else if (day.spots.length >= 2) {
      drawSvgPoly(
        day.spots.map((s) => [s.lng, s.lat]),
        { color, cur, isSideLeg: false, showDir: true }
      );
    }

    day.spots.forEach((sp, sIdx) => {
      const [x, y] = proj(sp.lng, sp.lat);
      const sel = selectedSpotId === sp.id;
      const name = sp.name.length > 9 ? sp.name.slice(0, 9) + "…" : sp.name;
      pins += `<g style="cursor:pointer" data-spot="${esc(sp.id)}" data-day="${dIdx}" opacity="${cur ? 1 : 0.26}">
        <circle cx="${x}" cy="${y}" r="${sel ? 15 : cur ? 12 : 10}" fill="${color}" stroke="#fff" stroke-width="2.5"/>
        <text x="${x}" y="${y + 4}" text-anchor="middle" fill="#fff" font-size="11" font-weight="600">${sIdx + 1}</text>
        ${cur ? `<text x="${x + 18}" y="${y + 4}" fill="#0f172a" font-size="12" font-weight="600" stroke="#eef3f7" stroke-width="4" paint-order="stroke">${esc(name)}</text>` : ""}
      </g>`;
    });
  });

  const hotels = collectTripHotels();
  hotels.forEach((entry, idx) => {
    const h = entry.hotel;
    const [x, y] = proj(h.lng, h.lat);
    const isRelevant = entry.allDays.includes(activeDayIdx);
    if (!showAllDays && !isRelevant) return;
    const isSel = selectedHotelKey && selectedHotelKey === entry.key;
    const shortName = h.name.length > 8 ? h.name.slice(0, 8) + "…" : h.name;
    const sz = isSel ? 26 : 22;
    pins += `<g style="cursor:pointer" data-hotel-idx="${idx}" opacity="${isRelevant ? 1 : 0.26}">
      <rect x="${x - sz / 2}" y="${y - sz / 2}" width="${sz}" height="${sz}" rx="6" fill="#c26510" stroke="#fff" stroke-width="2.5"/>
      <text x="${x}" y="${y + 4}" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">宿</text>
      ${isRelevant ? `<text x="${x + 16}" y="${y + 4}" fill="#8a4308" font-size="11.5" font-weight="600" stroke="#eef3f7" stroke-width="4" paint-order="stroke">${esc(shortName)} · ${esc(entry.nightsLabel)}</text>` : ""}
    </g>`;
  });

  const curDaySvg = currentPlan.days[activeDayIdx];
  const svgHubs = [];
  if (curDaySvg?.arrive_hub) svgHubs.push(curDaySvg.arrive_hub);
  if (curDaySvg?.depart_hub) svgHubs.push(curDaySvg.depart_hub);
  svgHubs.forEach((h, hIdx) => {
    const [x, y] = proj(h.lng, h.lat);
    const isSel = Boolean(selectedHubKey && selectedHubKey === hubKey(h));
    const badge = h.role === "depart" ? "返" : "抵";
    const shortName = h.name.length > 9 ? h.name.slice(0, 9) + "…" : h.name;
    const sz = isSel ? 26 : 22;
    pins += `<g style="cursor:pointer" data-hub-idx="${hIdx}">
      <rect x="${x - sz / 2}" y="${y - sz / 2}" width="${sz}" height="${sz}" rx="6" fill="${HUB_ROUTE_COLOR}" stroke="#fff" stroke-width="2.5"/>
      <text x="${x}" y="${y + 4}" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">${badge}</text>
      <text x="${x + 16}" y="${y + 4}" fill="#0051b3" font-size="11.5" font-weight="600" stroke="#eef3f7" stroke-width="4" paint-order="stroke">${esc(shortName)}</text>
    </g>`;
  });

  container.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" style="width:100%;height:100%;display:block;background:#eef3f7;stroke:none">
      ${grid}${lines}${pins}
      <text x="${W - 16}" y="${H - 16}" text-anchor="end" font-size="11" fill="#64748b">坐标示意图 · 配置高德 JS Key 后显示真实地图</text>
    </svg>`;
  container.querySelectorAll("g[data-hub-idx]").forEach((g) =>
    g.addEventListener("click", () => {
      const h = svgHubs[parseInt(g.dataset.hubIdx, 10)];
      if (h) focusHub(h, true);
    })
  );
  container.querySelectorAll("g[data-spot]").forEach((g) =>
    g.addEventListener("click", () => {
      const d = parseInt(g.dataset.day, 10);
      if (d !== activeDayIdx) {
        activeDayIdx = d;
      }
      focusSpot(g.dataset.spot, true);
    })
  );
  container.querySelectorAll("g[data-hotel-idx]").forEach((g) =>
    g.addEventListener("click", () => {
      const entry = hotels[parseInt(g.dataset.hotelIdx, 10)];
      if (!entry) return;
      if (!entry.allDays.includes(activeDayIdx)) {
        activeDayIdx = entry.stayDays.length ? entry.stayDays[0] : entry.allDays[0];
      }
      focusHotel(entry.hotel, true);
    })
  );
}

/* ------------------------------------------------------------------ */
/* unified A4 print / PDF sheet                                        */
/* ------------------------------------------------------------------ */
function renderPrintLeg(lg) {
  if (!lg) return "";
  const summary = lg.transit_summary || lg.mode || "通勤";
  const costTxt = lg.cost_yuan > 0 ? ` · ¥${lg.cost_yuan}` : "";
  return `<div class="ps-leg"><span class="ps-leg-arrow" aria-hidden="true">↓</span><span class="ps-leg-mode">${esc(summary)}</span><span class="ps-leg-meta">${lg.duration_min} 分钟 · ${lg.distance_km} km${costTxt}</span></div>`;
}

function renderPrintSheet() {
  const sheet = document.getElementById("printSheet");
  if (!sheet) return;
  if (!currentPlan) {
    sheet.innerHTML = "";
    return;
  }

  const p = currentPlan;
  const days = p.days || [];
  const lastDay = days[days.length - 1];
  const dateSpan = `${p.start_date.replaceAll("-", ".")} – ${(lastDay?.date || p.start_date).slice(5).replace("-", ".")}`;
  const todayNow = new Date();
  const generatedStamp = `${todayNow.getFullYear()}.${String(todayNow.getMonth() + 1).padStart(2, "0")}.${String(todayNow.getDate()).padStart(2, "0")}`;

  const traits = String(p.companion || "")
    .split(/[·、,，/+]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const traitHtml = traits.map((t) => `<span class="ps-trait">${esc(t)}</span>`).join("");

  const routeLine = p.intercity
    ? `${esc(p.intercity.departure_city)} → ${esc(p.city)}${
        p.intercity.return_city && p.intercity.return_city !== p.intercity.departure_city
          ? ` → ${esc(p.intercity.return_city)}`
          : ""
      }`
    : esc(p.city);
  const tipText = String(p.overview_tip || "").trim();

  // 1. Header
  const headerHtml = `
    <header class="ps-header">
      <div class="ps-brand-row">
        <div class="ps-brand">
          <img src="static/logo.png?v=9" width="22" height="22" alt="" />
          <span class="ps-brand-name">智出行</span>
          <span class="ps-brand-sub">让你的出行不再烧心</span>
        </div>
        <span class="ps-gen-date">行程路书 · ${generatedStamp}</span>
      </div>
      <div class="ps-route-row">
        <h1>${routeLine}</h1>
        <span class="ps-days-pill">${p.days_count} 天</span>
      </div>
      <div class="ps-meta-line">
        <span class="ps-meta-item">${icon("calendar")}<span>${esc(dateSpan)}</span></span>
        <span class="ps-meta-sep">·</span>
        <span class="ps-meta-item">${icon("users")}<span>${p.travelers} 人</span></span>
        ${traitHtml}
      </div>
      ${tipText ? `<p class="ps-overview">${esc(tipText)}</p>` : ""}
    </header>`;

  // 2. Intercity summary
  let intercityHtml = "";
  if (p.intercity) {
    const ic = p.intercity;
    const renderIcCard = (leg, dirLabel) => {
      if (!leg) return "";
      const rawCode = String(leg.selected_schedule_code || "").trim();
      const code = rawCode && !rawCode.includes("参考") ? ` ${rawCode}` : "";
      const timeRange =
        leg.departure_time && leg.arrival_time
          ? `${leg.departure_time} - ${leg.arrival_time}`
          : leg.duration_text || "";
      const hubSpan =
        leg.departure_hub && leg.arrival_hub
          ? `${leg.departure_hub} → ${leg.arrival_hub}`
          : `${leg.from_city} → ${leg.to_city}`;
      return `
        <div class="ps-ic-card">
          <div class="ps-ic-top">
            <span class="ps-ic-dir">${dirLabel}</span>
            <strong>${esc(leg.selected_short_label || "")}${esc(code)}</strong>
            <span class="ps-ic-cost">${money(leg.total_cost)}</span>
          </div>
          <div class="ps-ic-sub">
            <span>${esc(hubSpan)}</span>
            <span>${esc(timeRange)}${leg.duration_text && leg.departure_time ? ` · ${esc(leg.duration_text)}` : ""}</span>
          </div>
        </div>`;
    };
    intercityHtml = `
      <section class="ps-intercity">
        <h2 class="ps-section-title">往返大交通</h2>
        <div class="ps-ic-grid">
          ${renderIcCard(ic.outbound, "去程")}
          ${renderIcCard(ic.inbound, "返程")}
        </div>
      </section>`;
  }

  // 2.5 Selected hotels summary (merge consecutive nights at same hotel)
  const fmtMd = (iso) => {
    const s = String(iso || "").trim();
    return s.length >= 10 ? s.slice(5, 10).replace("-", "/") : s;
  };
  const addOneDayIso = (iso) => {
    const parts = String(iso || "").trim().split("-").map(Number);
    if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) return "";
    const dt = new Date(parts[0], parts[1] - 1, parts[2] + 1);
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, "0");
    const d = String(dt.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  };

  const stays = [];
  days.forEach((day, idx) => {
    const sh = day?.selected_hotel;
    if (!sh) return;
    const key = String(sh.id || "").trim() || String(sh.name || "").trim();
    const nightly = Math.max(0, Number(sh.nightly_price) || 0);
    const nextDate = days[idx + 1]?.date || addOneDayIso(day.date);
    const prev = stays[stays.length - 1];
    if (prev && prev.key === key && day.day_index === prev.endDay + 1) {
      prev.endDay = day.day_index;
      prev.checkOutDate = nextDate || prev.checkOutDate;
      prev.nights += 1;
      prev.prices.push(nightly);
    } else {
      stays.push({
        key,
        hotel: sh,
        startDay: day.day_index,
        endDay: day.day_index,
        checkInDate: day.date || "",
        checkOutDate: nextDate,
        nights: 1,
        prices: [nightly],
      });
    }
  });

  let hotelsHtml = "";
  if (stays.length) {
    const rooms = Math.max(1, Math.ceil((Number(p.travelers) || 1) / 2));
    const hotelCardsHtml = stays
      .map((stay) => {
        const h = stay.hotel;
        const firstPrice = stay.prices[0] || 0;
        const allSamePrice = stay.prices.every((v) => Math.abs(v - firstPrice) < 0.5);
        const sumPrices = stay.prices.reduce((a, b) => a + b, 0);
        const stayTotal = +(sumPrices * rooms).toFixed(1);
        const unitPriceText = allSamePrice
          ? `¥${Math.round(firstPrice)}/晚`
          : `均 ¥${Math.round(sumPrices / stay.nights)}/晚`;
        const subPriceText =
          stay.nights > 1
            ? `共 ${stay.nights} 晚${rooms > 1 ? ` × ${rooms} 间` : ""} · 小计 ${money(stayTotal)}`
            : rooms > 1
            ? `${rooms} 间 · 小计 ${money(stayTotal)}`
            : "";
        const nightBadge =
          stay.nights > 1
            ? `第${stay.startDay}–${stay.endDay}晚 · 连住${stay.nights}晚`
            : `第${stay.startDay}晚`;

        const metaParts = [];
        const inMd = fmtMd(stay.checkInDate);
        const outMd = fmtMd(stay.checkOutDate);
        if (inMd && outMd) {
          metaParts.push(`${inMd} 入住 – ${outMd} 退房`);
        } else if (inMd) {
          metaParts.push(`${inMd} 入住`);
        }
        metaParts.push(h.tier || "舒适型");
        if (h.rating) metaParts.push(`★ ${h.rating}`);
        const metaHtml = metaParts
          .map((item) => `<span>${esc(item)}</span>`)
          .join(`<span class="ps-hotel-meta-sep">·</span>`);

        return `
          <div class="ps-hotel-card">
            <div class="ps-hotel-top">
              <span class="ps-hotel-badge">${esc(nightBadge)}</span>
              <strong>${esc(h.name)}</strong>
              <span class="ps-hotel-price">
                <strong>${esc(unitPriceText)}</strong>
                ${subPriceText ? `<span class="ps-hotel-subprice">${esc(subPriceText)}</span>` : ""}
              </span>
            </div>
            <div class="ps-hotel-meta">${metaHtml}</div>
            ${h.address ? `<div class="ps-hotel-addr">${esc(h.address)}</div>` : ""}
          </div>`;
      })
      .join("");

    hotelsHtml = `
      <section class="ps-hotels">
        <h2 class="ps-section-title">住宿安排</h2>
        <div class="ps-hotel-grid ${stays.length === 1 ? "is-single" : ""}">
          ${hotelCardsHtml}
        </div>
      </section>`;
  }

  // 3. All days itinerary (Day 1..N)
  const daysHtml = days
    .map((day, dIdx) => {
      const color = DAY_COLORS[dIdx % DAY_COLORS.length];
      const isLastDay = dIdx === days.length - 1;
      const dateShort = String(day.date || "").slice(5).replace("-", "/");
      const { arriveHubLeg, departLeg, spotLegs, returnLeg, departHubLeg } = splitDayLegs(day);

      const alertHtml = day.alerts?.length
        ? `<div class="ps-day-alert">${esc(
            day.alerts
              .map((al) => al.message || al.spot_name)
              .filter(Boolean)
              .slice(0, 2)
              .join("；")
          )}</div>`
        : "";

      let tlHtml = "";
      if (!day.spots?.length) {
        tlHtml = `<div class="ps-empty-day">当天暂无安排地点</div>`;
      } else {
        if (day.arrive_hub) {
          const ah = day.arrive_hub;
          const tag = [ah.schedule_code, ah.time_text].filter(Boolean).join(" · ") || ah.mode || "抵达站";
          tlHtml += `
            <div class="ps-node ps-node-hub">
              <span class="ps-badge ps-badge-hub">抵</span>
              <div class="ps-node-main">
                <div class="ps-node-title"><strong>${esc(ah.name)}</strong><span class="ps-pill ps-pill-hub">${esc(tag)}</span></div>
              </div>
            </div>`;
          if (arriveHubLeg) tlHtml += renderPrintLeg(arriveHubLeg);
        } else if (day.depart_hotel) {
          const dh = day.depart_hotel;
          tlHtml += `
            <div class="ps-node ps-node-hotel">
              <span class="ps-badge ps-badge-hotel">${isLastDay ? "退" : "宿"}</span>
              <div class="ps-node-main">
                <div class="ps-node-title"><strong>${esc(dh.name)}</strong><span class="ps-pill ps-pill-hotel">${isLastDay ? "退房出发" : "酒店出发"}</span></div>
                ${dh.address ? `<div class="ps-node-addr">${esc(dh.address)}</div>` : ""}
              </div>
            </div>`;
          if (departLeg) tlHtml += renderPrintLeg(departLeg);
        }

        day.spots.forEach((sp, sIdx) => {
          tlHtml += `
            <div class="ps-node ps-node-spot">
              <span class="ps-badge ps-badge-spot" style="border-color:${color};color:${color}">${sIdx + 1}</span>
              <div class="ps-node-main">
                <div class="ps-node-title"><strong>${esc(sp.name)}</strong></div>
                <div class="ps-node-meta">
                  <span>${icon("clock")}${sp.duration_hours} 小时</span>
                  ${sp.open_hours ? `<span>开放 ${esc(sp.open_hours)}</span>` : ""}
                  ${priceMeta(sp)}
                  <span>${icon(sp.is_indoor ? "home" : "tree")}${sp.is_indoor ? "室内" : "户外"}</span>
                </div>
                ${sp.address ? `<div class="ps-node-addr">${esc(sp.address)}</div>` : ""}
                ${sp.tips ? `<div class="ps-node-tip">${esc(sp.tips)}</div>` : ""}
              </div>
            </div>`;
          const lg = spotLegs[sIdx];
          if (lg && sIdx < day.spots.length - 1) {
            tlHtml += renderPrintLeg(lg);
          }
        });

        if (day.selected_hotel) {
          if (returnLeg) tlHtml += renderPrintLeg(returnLeg);
          const sh = day.selected_hotel;
          tlHtml += `
            <div class="ps-node ps-node-hotel">
              <span class="ps-badge ps-badge-hotel">宿</span>
              <div class="ps-node-main">
                <div class="ps-node-title"><strong>${esc(sh.name)}</strong><span class="ps-pill ps-pill-hotel">第${day.day_index}晚入住 · ¥${Math.round(sh.nightly_price || 0)}/晚</span></div>
                ${sh.address ? `<div class="ps-node-addr">${esc(sh.address)}</div>` : ""}
              </div>
            </div>`;
        }

        if (day.depart_hub) {
          if (departHubLeg) tlHtml += renderPrintLeg(departHubLeg);
          const dhub = day.depart_hub;
          const tag = [dhub.schedule_code, dhub.time_text].filter(Boolean).join(" · ") || dhub.mode || "返程站";
          tlHtml += `
            <div class="ps-node ps-node-hub">
              <span class="ps-badge ps-badge-hub">返</span>
              <div class="ps-node-main">
                <div class="ps-node-title"><strong>${esc(dhub.name)}</strong><span class="ps-pill ps-pill-hub">${esc(tag)}</span></div>
              </div>
            </div>`;
        }
      }

      const extraParts = [];
      if (day.meals_suggestion) {
        extraParts.push(`<div><b>吃什么</b>　${esc(day.meals_suggestion)}</div>`);
      }
      if (!day.selected_hotel && day.hotel_suggestion) {
        extraParts.push(`<div><b>住哪里</b>　${esc(day.hotel_suggestion)}</div>`);
      }

      return `
        <section class="ps-day">
          <div class="ps-day-head">
            <div class="ps-day-title">
              <i class="ps-day-dot" style="background:${color}"></i>
              <h3>${cnDay(day.day_index)} · ${esc(dateShort)} ${esc(day.weekday_name || "")}</h3>
            </div>
            <div class="ps-day-stats">
              <span>${esc(day.weather || "")}${day.temp_range ? ` ${esc(day.temp_range)}` : ""}</span>
              <span>·</span>
              <span>${km(day.day_distance_km)}</span>
              <span>·</span>
              <span>约 ${day.day_commute_min} 分钟</span>
              <span>·</span>
              <span>${day.spots?.length || 0} 站</span>
            </div>
          </div>
          ${alertHtml}
          <div class="ps-tl">${tlHtml}</div>
          ${extraParts.length ? `<div class="ps-day-extra">${extraParts.join("")}</div>` : ""}
        </section>`;
    })
    .join("");

  // 4. Concise Budget Summary
  const b = p.budget || {};
  const estTotal = Math.max(0, Number(b.estimated_total) || 0);
  const totalBudget = Math.max(0, Number(b.total_budget) || 0);
  const useTicket = p.student_ticket !== undefined && p.student_ticket !== null ? Boolean(p.student_ticket) : Boolean(p.is_student);
  const useRail = p.student_rail !== undefined && p.student_rail !== null ? Boolean(p.student_rail) : Boolean(p.is_student);
  const studentSub =
    !useTicket && !useRail
      ? "未使用优惠"
      : b.student_saved <= 0
      ? "暂无半价项"
      : useTicket && useRail
      ? "铁路 + 景区"
      : useTicket
      ? "景区半价"
      : "铁路学生票";
  const budgetStatus = b.over_budget
    ? `超出预算 ${money(b.over_amount)}`
    : `余 ${money(Math.max(0, totalBudget - estTotal))}`;
  const usagePct = totalBudget > 0 ? Math.round((estTotal / totalBudget) * 100) : 0;

  // Build concise 1-line descriptions per category
  const hotelNights = days.slice(0, -1).map((d) => d.selected_hotel).filter(Boolean);
  const uniqueHotels = Array.from(new Set(hotelNights.map((h) => h.name)));
  const hotelDesc =
    hotelNights.length === 0
      ? "当日往返无需住宿"
      : uniqueHotels.length === 1
      ? `${uniqueHotels[0]} · ${hotelNights.length}晚`
      : `${hotelNights.length}晚 · ${uniqueHotels.length}家酒店`;

  const paidSpotsCount = days.reduce(
    (acc, d) => acc + (d.spots || []).filter((s) => (Number(s.effective_ticket_price) || 0) > 0).length,
    0
  );
  const hasDiscountTicket = days.some((d) =>
    (d.spots || []).some((s) => Number(s.effective_ticket_price) < Number(s.ticket_price))
  );
  const ticketDesc =
    paidSpotsCount === 0
      ? "全程免费景点"
      : `${paidSpotsCount}处收费景点${hasDiscountTicket ? " · 含学生半价" : ""}`;

  const totalLegsCount = days.reduce((acc, d) => acc + (d.legs?.length || 0), 0);

  const icRows = [];
  if ((Number(b.intercity_transport) || 0) > 0 || p.intercity) {
    let icDesc = `${p.travelers}人往返`;
    if (p.intercity) {
      const outL = p.intercity.outbound;
      const inL = p.intercity.inbound;
      const outC = outL?.selected_schedule_code && !outL.selected_schedule_code.includes("参考") ? outL.selected_schedule_code : "";
      const inC = inL?.selected_schedule_code && !inL.selected_schedule_code.includes("参考") ? inL.selected_schedule_code : "";
      icDesc = `${outL?.selected_short_label || ""}${outC} / ${inL?.selected_short_label || ""}${inC} · ${p.travelers}人`;
    }
    icRows.push({ label: "往返大交通", color: "#007AFF", desc: icDesc, val: Number(b.intercity_transport) || 0 });
  }
  icRows.push(
    { label: "酒店住宿", color: "#AF52DE", desc: hotelDesc, val: Number(b.accommodation) || 0 },
    { label: "餐饮美食", color: "#FF9500", desc: `${p.travelers}人 × ${p.days_count}天 · 参考人均 ¥60/天`, val: Number(b.food) || 0 },
    { label: "景区门票", color: "#F5B700", desc: ticketDesc, val: Number(b.tickets) || 0 },
    { label: "市内交通", color: "#34C759", desc: `全程 ${totalLegsCount} 段市内接驳与通勤`, val: Number(b.transport) || 0 }
  );

  const budgetTableRows = icRows
    .map((r) => {
      const pct = estTotal > 0 ? Math.round((r.val / estTotal) * 100) : 0;
      return `
        <tr>
          <td><span class="ps-b-cat"><i style="background:${r.color}"></i>${esc(r.label)}</span></td>
          <td class="ps-b-desc">${esc(r.desc)}</td>
          <td class="ps-b-pct">${pct}%</td>
          <td class="ps-b-amt">${money(r.val)}</td>
        </tr>`;
    })
    .join("");

  const tipsHtml = (b.saving_tips || [])
    .slice(0, 2)
    .map((t) => `<li>${esc(t)}</li>`)
    .join("");

  const budgetHtml = `
    <section class="ps-budget">
      <h2 class="ps-section-title">花费预算汇总</h2>
      <div class="ps-budget-kpis">
        <div class="ps-kpi">
          <span>预计总花费</span>
          <strong class="${b.over_budget ? "is-bad" : ""}">${money(estTotal)}</strong>
          <small>${esc(budgetStatus)}</small>
        </div>
        <div class="ps-kpi">
          <span>学生证节省</span>
          <strong class="${(Number(b.student_saved) || 0) > 0 ? "is-good" : ""}">${money(b.student_saved)}</strong>
          <small>${esc(studentSub)}</small>
        </div>
        <div class="ps-kpi">
          <span>设定总预算</span>
          <strong>${money(totalBudget)}</strong>
          <small>已使用 ${usagePct}%</small>
        </div>
      </div>
      <table class="ps-budget-table">
        <thead>
          <tr><th>费用分类</th><th>简明说明</th><th class="ps-b-pct">占比</th><th class="ps-b-amt">金额</th></tr>
        </thead>
        <tbody>${budgetTableRows}</tbody>
        <tfoot>
          <tr>
            <td colspan="2"><b>预计总花费合计</b></td>
            <td class="ps-b-pct">100%</td>
            <td class="ps-b-amt"><b>${money(estTotal)}</b></td>
          </tr>
        </tfoot>
      </table>
      ${tipsHtml ? `<ul class="ps-budget-tips">${tipsHtml}</ul>` : ""}
    </section>`;

  const noticeText = String(p.aigc_notice || "规划由 AI 生成 · 景点坐标、路线距离与天气由高德地图核验")
    .replace(/部分\s*AI\s*生成/g, "规划由 AI 生成")
    .replace(/[（(]\s*演示模式下使用内置实测坐标库\s*[）)]/g, "")
    .trim();

  sheet.innerHTML = `
    ${headerHtml}
    ${intercityHtml}
    ${hotelsHtml}
    <section class="ps-days">
      <h2 class="ps-section-title">每日顺路行程</h2>
      ${daysHtml}
    </section>
    ${budgetHtml}
    <footer class="ps-footer">${esc(noticeText)}</footer>`;
}

/* ------------------------------------------------------------------ */
/* export                                                              */
/* ------------------------------------------------------------------ */
function escapeIcsText(text) {
  return String(text || "")
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

function formatIcsLocalDt(dt) {
  const p = (n) => String(n).padStart(2, "0");
  return (
    dt.getFullYear() +
    p(dt.getMonth() + 1) +
    p(dt.getDate()) +
    "T" +
    p(dt.getHours()) +
    p(dt.getMinutes()) +
    p(dt.getSeconds())
  );
}

function buildIcsCalendarLocal(plan) {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//NoDetour AI Trip Planner//Lanqiao Competition//CN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:${escapeIcsText(plan.city)}${plan.days_count}日顺路行程`,
    "X-WR-TIMEZONE:Asia/Shanghai",
  ];
  const nowUtc = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";

  for (const day of plan.days || []) {
    const m = String(day.date || "").match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    let cursor = m
      ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 9, 0, 0)
      : new Date(new Date().setHours(9, 0, 0, 0));

    const spotLegs = (day.legs || []).filter((lg) => !lg.leg_type || lg.leg_type === "spot");
    (day.spots || []).forEach((spot, idx) => {
      const durMin = Math.max(45, Math.round((Number(spot.duration_hours) || 1.5) * 60));
      const endDt = new Date(cursor.getTime() + durMin * 60000);
      const effPrice = Number(spot.effective_ticket_price ?? spot.ticket_price ?? 0);
      const priceNote = effPrice > 0 ? `门票约¥${Math.round(effPrice)}` : "免费";
      let desc = `${priceNote} | ${spot.tips || ""}`;
      if (day.weather) {
        desc = `天气:${day.weather}(${day.temp_range || ""}) | ${desc}`;
      }
      lines.push(
        "BEGIN:VEVENT",
        `UID:nodetour-${day.date}-d${day.day_index}-s${idx + 1}@lanqiao`,
        `DTSTAMP:${nowUtc}`,
        `DTSTART;TZID=Asia/Shanghai:${formatIcsLocalDt(cursor)}`,
        `DTEND;TZID=Asia/Shanghai:${formatIcsLocalDt(endDt)}`,
        `SUMMARY:${escapeIcsText(`Day${day.day_index}-${idx + 1} ${spot.name}`)}`,
        `LOCATION:${escapeIcsText(spot.address || `${plan.city}${spot.name}`)}`,
        `DESCRIPTION:${escapeIcsText(desc)}`,
        "BEGIN:VALARM",
        "TRIGGER:-PT30M",
        "ACTION:DISPLAY",
        `DESCRIPTION:${escapeIcsText(`30分钟后前往：${spot.name}`)}`,
        "END:VALARM",
        "END:VEVENT"
      );
      const transitMin = idx < spotLegs.length ? Number(spotLegs[idx].duration_min) || 25 : 25;
      cursor = new Date(endDt.getTime() + transitMin * 60000);
    });

    if (day.selected_hotel) {
      const ht = day.selected_hotel;
      const htStart = m
        ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 21, 0, 0)
        : cursor;
      const htEnd = new Date(htStart.getTime() + 3600000);
      const htDesc = `${ht.tier || ""} · 参考房价 ¥${Math.round(Number(ht.nightly_price) || 0)}/晚${ht.area ? ` · ${ht.area}` : ""}`;
      lines.push(
        "BEGIN:VEVENT",
        `UID:nodetour-${day.date}-d${day.day_index}-hotel@lanqiao`,
        `DTSTAMP:${nowUtc}`,
        `DTSTART;TZID=Asia/Shanghai:${formatIcsLocalDt(htStart)}`,
        `DTEND;TZID=Asia/Shanghai:${formatIcsLocalDt(htEnd)}`,
        `SUMMARY:${escapeIcsText(`Day${day.day_index} 入住：${ht.name}`)}`,
        `LOCATION:${escapeIcsText(ht.address || `${plan.city}${ht.name}`)}`,
        `DESCRIPTION:${escapeIcsText(htDesc)}`,
        "END:VEVENT"
      );
    }
  }
  lines.push("END:VCALENDAR");
  return lines.join("\r\n") + "\r\n";
}

function downloadBlobFile(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

async function exportIcsFile() {
  if (!currentPlan) return;
  const filename = `${currentPlan.city}_${currentPlan.days_count}日行程.ics`;
  if (isStaticShowcaseMode) {
    const ics = buildIcsCalendarLocal(currentPlan);
    downloadBlobFile(new Blob([ics], { type: "text/calendar;charset=utf-8" }), filename);
    return;
  }
  try {
    const resp = await fetch("/api/export/ics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(currentPlan),
    });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    downloadBlobFile(await resp.blob(), filename);
  } catch {
    const ics = buildIcsCalendarLocal(currentPlan);
    downloadBlobFile(new Blob([ics], { type: "text/calendar;charset=utf-8" }), filename);
  }
}

initApp();
