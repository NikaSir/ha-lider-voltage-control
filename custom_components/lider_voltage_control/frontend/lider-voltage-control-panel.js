/* GENERATED BUNDLE — run node scripts/build-frontend-bundle.mjs; do not edit directly. */
// BEGIN templates/shell_v2/nikas-specialized-shell.js
/* NikaS specialized panel shell source kit v2.1.
 * Copy this file into a panel repository at build time and concatenate it into
 * that panel's single autonomous production bundle. Runtime imports are forbidden.
 */

const NIKAS_SHELL_V2_VERSION = "2.1";
const NIKAS_SOURCE_ROUTE_KEY = "nikas.specialized.source_route.v1";
const NIKAS_SOURCE_ROUTE_AT_KEY = "nikas.specialized.source_route_at.v1";
const NIKAS_SOURCE_ROUTE_MAX_AGE_MS = 30_000;
const NIKAS_SHELL_BOUNDARY_THRESHOLD_PX = 4;

const NIKAS_BASE_ROUTES = Object.freeze([
  Object.freeze({ root: "/home", entry: "/home/overview" }),
  Object.freeze({ root: "/dashboard-house-v13", entry: "/dashboard-house-v13/home" }),
  Object.freeze({ root: "/dashboard-rooms-v11", entry: "/dashboard-rooms-v11/rooms" }),
  Object.freeze({ root: "/dashboard-actions", entry: "/dashboard-actions/home" }),
  Object.freeze({ root: "/dashboard-infrastructure", entry: "/dashboard-infrastructure/overview" }),
]);
const NIKAS_SPECIALIZED_ROOTS = Object.freeze([
  "/dashboard-access-v1",
  "/dashboard-zont",
  "/starline",
  "/dashboard-s8-omni",
  "/dashboard-irrigation",
  "/dashboard-ups",
  "/dashboard-keenetic",
  "/dashboard-lider",
  "/dashboard-water-accounting",
]);

function nikasShellV2Styles() {
  return `
    :host{
      display:block;position:relative;inline-size:100%;block-size:100%;min-inline-size:0;min-block-size:0;
      overflow:hidden;overscroll-behavior:none;color:var(--primary-text-color,#15191d);
      background:var(--primary-background-color,#f4f6f8);
      font-family:var(--paper-font-body1_-_font-family,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif)
    }
    *{box-sizing:border-box}
    [hidden]{display:none!important}
    button{appearance:none;-webkit-appearance:none;font:inherit;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
    .nikas-shell{
      position:absolute;inset:0;inline-size:100%;block-size:100%;display:grid;min-inline-size:0;min-block-size:0;
      container:nikas-panel / inline-size;
      grid-template-areas:"header" "viewport" "tabs";
      grid-template-rows:calc(60px + env(safe-area-inset-top,0px)) minmax(0,1fr)
        calc(64px + env(safe-area-inset-bottom,0px));
      overflow:hidden;overscroll-behavior:none;background:var(--primary-background-color,#f4f6f8)
    }
    .nikas-shell--with-peer{
      grid-template-areas:"header" "peer" "viewport" "tabs";
      grid-template-rows:calc(60px + env(safe-area-inset-top,0px)) 52px minmax(0,1fr)
        calc(64px + env(safe-area-inset-bottom,0px))
    }
    .nikas-shell__header{
      grid-area:header;position:relative;z-index:20;min-inline-size:0;
      padding:env(safe-area-inset-top,0px) calc(12px + env(safe-area-inset-right,0px)) 0
        calc(12px + env(safe-area-inset-left,0px));
      display:grid;grid-template-columns:52px minmax(0,1fr) 52px;align-items:center;
      background:color-mix(in srgb,var(--primary-background-color,#f4f6f8) 97%,transparent);
      border-bottom:1px solid color-mix(in srgb,var(--divider-color,#dfe3e8) 70%,transparent);
      backdrop-filter:blur(18px) saturate(130%);-webkit-backdrop-filter:blur(18px) saturate(130%)
    }
    .nikas-shell__side-action{
      inline-size:44px;block-size:44px;padding:0;
      border:1px solid color-mix(in srgb,var(--divider-color,#dfe3e8) 72%,transparent);
      border-radius:16px;background:var(--card-background-color,#fff);box-shadow:0 7px 20px rgba(23,45,76,.08);
      display:grid;place-items:center;color:var(--primary-text-color,#17191c);cursor:pointer
    }
    .nikas-shell__side-action--right{justify-self:end;color:var(--primary-color,#03a9d9)}
    .nikas-shell__side-action--refresh{color:#fff;background:#1c1c1c;background:color-mix(in srgb,var(--card-background-color,#fff) 8%,#1c1c1c)}
    .nikas-shell__side-action--refresh[data-nikas-color-mode="light"]{color:#000;background:#fff}
    .nikas-shell__side-action:disabled{opacity:.55;cursor:wait}
    .nikas-shell__side-action ha-icon{--mdc-icon-size:25px}
    .nikas-shell__title{
      justify-self:center;inline-size:min(360px,100%);block-size:52px;padding:5px 14px;
      border:1px solid color-mix(in srgb,var(--primary-color,#03a9d9) 12%,var(--divider-color,#dfe3e8));
      border-radius:16px;background:color-mix(in srgb,var(--primary-color,#03a9d9) 3%,var(--card-background-color,#fff));
      box-shadow:0 5px 16px rgba(23,45,76,.06);color:inherit;display:grid;grid-template-columns:minmax(0,1fr);align-content:center;justify-items:center;
      text-align:center;cursor:pointer;line-height:1.08
    }
    .nikas-shell__title strong{display:block;max-inline-size:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:22px;font-weight:700}
    .nikas-shell__title small{display:block;max-inline-size:100%;white-space:nowrap;font-size:clamp(11px,calc((100cqi - 150px) * .057),14px);font-weight:500;font-variant-numeric:tabular-nums;color:var(--secondary-text-color,#68737d)}
    .nikas-shell__title:active{
      transform:scale(.985);border-color:color-mix(in srgb,var(--primary-color,#03a9d9) 42%,var(--divider-color,#dfe3e8));
      background:color-mix(in srgb,var(--primary-color,#03a9d9) 13%,var(--card-background-color,#fff));
      box-shadow:0 2px 7px rgba(23,45,76,.05)
    }
    .nikas-shell__title:focus-visible,.nikas-shell__side-action:focus-visible{
      outline:2px solid var(--primary-color,#03a9d9);outline-offset:2px
    }
    .nikas-shell__side-action:active:not(:disabled){transform:scale(.985)}
    .nikas-shell__peer{grid-area:peer;min-inline-size:0;min-block-size:0}
    .nikas-shell__viewport{
      grid-area:viewport;position:relative;z-index:1;min-inline-size:0;min-block-size:0;
      overflow-y:auto;overflow-x:hidden;overscroll-behavior-x:none;overscroll-behavior-y:none;touch-action:pan-y;
      background:var(--primary-background-color,#f4f6f8);-webkit-overflow-scrolling:touch;overflow-anchor:none
    }
    .nikas-shell__viewport.zoomed{overflow:hidden;touch-action:none}
    .nikas-shell__canvas{inline-size:100%;min-block-size:100%;transform-origin:0 0}
    .nikas-shell__content{
      inline-size:100%;max-inline-size:1280px;min-block-size:100%;margin:0 auto;padding:12px 12px 20px
    }
    .nikas-shell__tabs{
      grid-area:tabs;position:relative;z-index:20;min-inline-size:0;min-block-size:0;
      padding:6px calc(6px + env(safe-area-inset-right,0px))
        calc(6px + env(safe-area-inset-bottom,0px)) calc(6px + env(safe-area-inset-left,0px));
      display:grid;grid-template-columns:repeat(var(--nikas-shell-tab-count,4),minmax(0,1fr));gap:2px;
      background:var(--card-background-color,#fff);border-top:1px solid var(--divider-color,#dfe3e8);
      box-shadow:0 -5px 22px rgba(23,45,76,.08)
    }
    .nikas-shell__tab{
      min-inline-size:0;block-size:52px;padding:2px 3px 6px;border:0;border-radius:16px;background:transparent;
      color:var(--secondary-text-color,#68737d);display:flex;flex-direction:column;align-items:center;
      justify-content:center;gap:1px;overflow:hidden;font-family:inherit;font-weight:700;line-height:1;cursor:pointer
    }
    .nikas-shell__tab ha-icon{--mdc-icon-size:26px;display:block;flex:0 0 26px}
    .nikas-shell__tab small{display:block;flex:0 0 14px;max-inline-size:100%;font-family:inherit;font-size:12px;font-weight:700;line-height:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .nikas-shell__tab.active{
      color:var(--primary-color,#2186d7);background:color-mix(in srgb,var(--primary-color,#2186d7) 11%,transparent)
    }
    @container nikas-panel (min-width:600px){.nikas-shell__content{padding-inline:16px}}
    @container nikas-panel (min-width:1024px){.nikas-shell__content{padding-inline:24px}}
    @container nikas-panel (max-width:359px){
      .nikas-shell__header{grid-template-columns:48px minmax(0,1fr) 48px}
      .nikas-shell__title{inline-size:100%;padding-inline:8px}
      .nikas-shell__title strong{font-size:20px}.nikas-shell__title small{font-size:clamp(11px,calc((100cqi - 135px) * .055),12px)}
    }
  `;
}

function shouldBlockNikasShellBoundaryMove({
  deltaX,
  deltaY,
  inViewport,
  scrollTop,
  scrollHeight,
  clientHeight,
}) {
  if (!Number.isFinite(deltaY) || Math.abs(deltaY) <= Math.abs(Number(deltaX) || 0)) return false;
  if (!inViewport) return true;
  const maximumScroll = Math.max(0, (Number(scrollHeight) || 0) - (Number(clientHeight) || 0));
  if (maximumScroll <= 1) return true;
  const currentScroll = Math.max(0, Number(scrollTop) || 0);
  if (deltaY > 0 && currentScroll <= 1) return true;
  return deltaY < 0 && currentScroll >= maximumScroll - 1;
}

function createNikasShellScrollBoundaryGuard({ host, viewport }) {
  if (!host?.addEventListener || !viewport) return () => {};
  let touch = null;

  const eventStartedInViewport = (event) => {
    const path = typeof event.composedPath === "function" ? event.composedPath() : [];
    return path.includes(viewport) || Boolean(viewport.contains?.(event.target));
  };
  const rememberTouch = (event) => {
    if (event.touches.length !== 1) {
      touch = null;
      return;
    }
    const current = event.touches[0];
    touch = {
      x: current.clientX,
      y: current.clientY,
      startX: current.clientX,
      startY: current.clientY,
      inViewport: eventStartedInViewport(event),
      blocked: false,
    };
  };
  const moveTouch = (event) => {
    if (event.touches.length !== 1) {
      touch = null;
      return;
    }
    const current = event.touches[0];
    if (!touch) {
      rememberTouch(event);
      return;
    }
    const deltaX = current.clientX - touch.x;
    const deltaY = current.clientY - touch.y;
    const travelX = current.clientX - touch.startX;
    const travelY = current.clientY - touch.startY;
    touch.x = current.clientX;
    touch.y = current.clientY;
    const verticalIntent = Math.abs(travelY) > NIKAS_SHELL_BOUNDARY_THRESHOLD_PX
      && Math.abs(travelY) > Math.abs(travelX);
    if (!touch.blocked && verticalIntent) {
      touch.blocked = shouldBlockNikasShellBoundaryMove({
        deltaX,
        deltaY,
        inViewport: touch.inViewport,
        scrollTop: viewport.scrollTop,
        scrollHeight: viewport.scrollHeight,
        clientHeight: viewport.clientHeight,
      });
    }
    if (touch.blocked && event.cancelable) {
      event.preventDefault();
    }
  };
  const endTouch = (event) => {
    if (event.touches.length === 1) rememberTouch(event);
    else touch = null;
  };
  const cancelTouch = () => {
    touch = null;
  };

  host.addEventListener("touchstart", rememberTouch, { passive: false, capture: true });
  host.addEventListener("touchmove", moveTouch, { passive: false, capture: true });
  host.addEventListener("touchend", endTouch, { passive: true, capture: true });
  host.addEventListener("touchcancel", cancelTouch, { passive: true, capture: true });

  return () => {
    host.removeEventListener("touchstart", rememberTouch, true);
    host.removeEventListener("touchmove", moveTouch, true);
    host.removeEventListener("touchend", endTouch, true);
    host.removeEventListener("touchcancel", cancelTouch, true);
    touch = null;
  };
}

function normalizeNikasBaseRoute(value) {
  if (typeof value !== "string" || !value || value.startsWith("//")) return null;
  try {
    const url = new URL(value, window.location.origin);
    if (url.origin !== window.location.origin) return null;
    const match = NIKAS_BASE_ROUTES.find(
      ({ root }) => url.pathname === root || url.pathname.startsWith(`${root}/`),
    );
    return match?.entry || null;
  } catch (_error) {
    return null;
  }
}

function consumeNikasSourceHandoff(now = Date.now()) {
  let route = null;
  let timestamp = null;
  try {
    route = window.sessionStorage.getItem(NIKAS_SOURCE_ROUTE_KEY);
    timestamp = window.sessionStorage.getItem(NIKAS_SOURCE_ROUTE_AT_KEY);
  } catch (_error) {
    return null;
  } finally {
    try {
      window.sessionStorage.removeItem(NIKAS_SOURCE_ROUTE_KEY);
      window.sessionStorage.removeItem(NIKAS_SOURCE_ROUTE_AT_KEY);
    } catch (_error) {
      // Storage is optional; both values were still consumed for this mount.
    }
  }
  if (!route || !timestamp) return null;
  const createdAt = Number(timestamp);
  const age = now - createdAt;
  if (!Number.isFinite(createdAt) || age < 0 || age > NIKAS_SOURCE_ROUTE_MAX_AGE_MS) return null;
  return normalizeNikasBaseRoute(route);
}

// Navigation contract v1.3: the declared hierarchy is the only authority.
function captureNikasShellReturnRoute({ parentRoute } = {}) {
  const overview = "/home/overview";
  if (typeof parentRoute !== "string" || !parentRoute.startsWith("/")
      || parentRoute.startsWith("//")) return overview;
  try {
    const parent = new URL(parentRoute, window.location.origin);
    if (parent.origin !== window.location.origin || parent.search || parent.hash
        || parent.pathname === window.location.pathname) return overview;
    return parent.pathname;
  } catch (_error) {
    return overview;
  }
}

function rememberNikasSpecializedSourceRoute(destination) {
  if (typeof destination !== "string" || !destination.startsWith("/")) return false;
  const target = new URL(destination, window.location.origin);
  const isSpecialized = target.origin === window.location.origin && NIKAS_SPECIALIZED_ROOTS.some(
    (root) => target.pathname === root || target.pathname.startsWith(`${root}/`),
  );
  if (!isSpecialized) return false;
  const sourceRoute = normalizeNikasBaseRoute(window.location.pathname);
  if (!sourceRoute) return false;
  try {
    window.sessionStorage.setItem(NIKAS_SOURCE_ROUTE_KEY, sourceRoute);
    window.sessionStorage.setItem(NIKAS_SOURCE_ROUTE_AT_KEY, String(Date.now()));
    return true;
  } catch (_error) {
    try {
      window.sessionStorage.removeItem(NIKAS_SOURCE_ROUTE_KEY);
      window.sessionStorage.removeItem(NIKAS_SOURCE_ROUTE_AT_KEY);
    } catch (_storageError) {
      // Destination navigation remains available without storage.
    }
    return false;
  }
}

function navigateNikasShell(path, { captureSource = false } = {}) {
  if (typeof path !== "string" || !path.startsWith("/") || path.startsWith("//")) return false;
  const target = new URL(path, window.location.origin);
  if (target.origin !== window.location.origin) return false;
  const destination = `${target.pathname}${target.search}${target.hash}`;
  const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  if (current === destination) return true;
  if (captureSource) rememberNikasSpecializedSourceRoute(destination);
  window.history.pushState(null, "", destination);
  window.dispatchEvent(new Event("location-changed"));
  return true;
}
// END templates/shell_v2/nikas-specialized-shell.js
// BEGIN custom_components/lider_voltage_control/frontend/lider-voltage-control-panel-core.js
const ENTITY_MAP = Object.freeze({
  before: {
    A: "sensor.power_monitor_voltage_a",
    B: "sensor.power_monitor_voltage_b",
    C: "sensor.power_monitor_voltage_c",
  },
  after: {
    A: "sensor.socket_zb_2_voltage",
    B: "sensor.socket_zb_3_voltage",
    C: "sensor.socket_zb_31_voltage",
  },
  power: {
    A: "sensor.power_monitor_power_a",
    B: "sensor.power_monitor_power_b",
    C: "sensor.power_monitor_power_c",
  },
  current: {
    A: "sensor.power_monitor_current_a",
    B: "sensor.power_monitor_current_b",
    C: "sensor.power_monitor_current_c",
  },
  lineUniqueId: "W0035313411160_input_voltage",
  meterOnline: "binary_sensor.power_meter_online",
  phaseLoss: "binary_sensor.power_phase_loss",
});

const ZOOM_KEY = "nikas.lider.zoom.v1";
const VIEW_KEY = "nikas.lider.view.v1";
const LAYOUT_KEY = "nikas.lider.layout.v1";
const DESKTOP_PANEL_WIDTH = 900;
const HISTORY_PERIOD_KEY = "nikas.lider.history_period.v1";
const TELEMETRY_SNAPSHOT_KEY = "nikas.lider.telemetry_snapshot.v1";
const DEFAULT_POLL_PERIOD_MS = 30_000;
const STALE_PERIOD_MULTIPLIER = 3;
const STATUS_REFRESH_MS = 15_000;
const OVERVIEW_HISTORY_REFRESH_MS = 5 * 60_000;
const OVERVIEW_HISTORY_RETRY_MS = 60_000;
const HISTORY_MAX_POINTS_PER_SERIES = 360;
const HISTORY_REQUEST_TIMEOUT_MS = 60_000;
const HISTORY_REQUEST_CONCURRENCY = 2;
const PHASES = ["A", "B", "C"];
const HISTORY_COLORS = { A: "var(--phase-a)", B: "var(--phase-b)", C: "var(--phase-c)" };
const REFRESH_MIN_VISIBLE_MS = 900;
const REFRESH_RESULT_VISIBLE_MS = 1_400;
const LIDER_UI_VERSION = "0.8.24";
const PANEL_TITLE = "Электросеть";
const RACK_IMAGE = "/lider_voltage_control_panel/assets/lider-rack-ps22w30-v2.webp?v=0.3.2";
const SAFE_DEFAULT_ROUTE = "/home/overview";
const VALID_VIEWS = new Set(["overview", "before", "after", "history", "settings"]);
const CONNECTION_STATUS = {
  local: { icon: "mdi:cloud", label: "Связь есть (локально)" },
  offline: { icon: "mdi:cloud-off-outline", label: "Связь потеряна" },
  unknown: { icon: "mdi:cloud-question-outline", label: "Связь неизвестна" },
};
const FRESHNESS_ICONS = {
  fresh: "mdi:check-circle-outline",
  stale: "mdi:clock-alert-outline",
  unknown: "mdi:clock-outline",
};

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

class LiderVoltageControlPanel extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._hass = null;
    this._panel = null;
    this._loading = true;
    const storedView = localStorage.getItem(VIEW_KEY) || "overview";
    this._view = VALID_VIEWS.has(storedView) ? storedView : "overview";
    this._overviewDiagnosticsOpen = storedView === "diagnostics";
    const storedLayout = localStorage.getItem(LAYOUT_KEY);
    this._layoutMode = ["phone", "desktop"].includes(storedLayout) ? storedLayout : "auto";
    this._zoom = this._loadZoom();
    this._gesture = null;
    this._lastTwoTap = 0;
    this._suppressClicksUntil = 0;
    this._toastTimer = null;
    this._lineEntityId = null;
    this._registryLoaded = false;
    this._registryLoading = false;
    this._diagnosticEntities = { before: [], after: { A: [], B: [], C: [] }, line: [] };
    this._historyPeriod = localStorage.getItem(HISTORY_PERIOD_KEY) || "24h";
    this._historyCards = [];
    this._historyMountToken = 0;
    this._historyLoadingKey = null;
    this._historyLoads = new Map();
    this._overviewHistory = { promise: null, html: null, end: null, failed: false, nextRequestAt: 0 };
    this._overviewVisibilityHandler = () => this._loadOverviewHistory();
    this._telemetrySnapshot = this._loadTelemetrySnapshot();
    this._statusTimer = null;
    this._renderedView = null;
    this._renderedLoading = null;
    this._viewCache = new Map();
    this._historyMountedPeriod = null;
    this._updateFrame = null;
    this._resizeHandler = () => {
      this._applyLayout();
      this._applyTransform();
    };
    this._returnRoute = null;
    this._removeShellBoundaryGuard = null;
    this._refreshButton = null;
    this._refreshStatus = null;
    this._refreshState = "idle";
    this._refreshPromise = null;
    this._refreshResultTimer = null;
    this._refreshRequestToken = 0;
  }

  set hass(value) {
    this._hass = value;
    this._loading = !value;
    this._captureTelemetrySnapshot();
    if (!this._mounted) {
      this._mount();
    } else {
      this._syncColorMode();
    }
    if (!this._registryLoaded && !this._registryLoading) {
      this._resolveRegistryEntities();
    }
    this._queueLiveUpdate();
  }

  get hass() {
    return this._hass;
  }

  set panel(value) {
    this._panel = value;
    this._syncHeaderVersion();
  }

  get panel() {
    return this._panel;
  }

  connectedCallback() {
    if (!this._mounted) this._mount();
    this._removeShellBoundaryGuard ??= createNikasShellScrollBoundaryGuard({
      host: this,
      viewport: this._viewport,
    });
    if (typeof ResizeObserver === "function") {
      this._layoutResize ??= new ResizeObserver(this._resizeHandler);
      this._layoutResize.observe(this);
    }
    this._applyLayout();
    this._loadOverviewHistory();
    this._applyRefreshState();
    this._startStatusTimer();
    document.addEventListener("visibilitychange", this._overviewVisibilityHandler);
    window.removeEventListener("resize", this._resizeHandler);
    window.addEventListener("resize", this._resizeHandler);
  }

  disconnectedCallback() {
    clearInterval(this._statusTimer);
    this._statusTimer = null;
    if (this._updateFrame !== null) cancelAnimationFrame(this._updateFrame);
    this._updateFrame = null;
    clearTimeout(this._toastTimer);
    this._toastTimer = null;
    clearTimeout(this._refreshResultTimer);
    this._refreshResultTimer = null;
    this._refreshRequestToken += 1;
    this._refreshPromise = null;
    this._refreshState = "idle";
    this._applyRefreshState();
    this._historyMountToken += 1;
    document.removeEventListener("visibilitychange", this._overviewVisibilityHandler);
    this._layoutResize?.disconnect();
    window.removeEventListener("resize", this._resizeHandler);
    this._removeShellBoundaryGuard?.();
    this._removeShellBoundaryGuard = null;
  }

  _queueLiveUpdate() {
    if (!this._mounted || this._updateFrame !== null) return;
    this._updateFrame = requestAnimationFrame(() => {
      this._updateFrame = null;
      this._updateLiveDom();
    });
  }

  _loadZoom() {
    try {
      const parsed = JSON.parse(localStorage.getItem(ZOOM_KEY) || "{}");
      return {
        scale: this._clamp(Number(parsed.scale) || 1, 0.75, 2),
        x: Number(parsed.x) || 0,
        y: Number(parsed.y) || 0,
      };
    } catch (_err) {
      return { scale: 1, x: 0, y: 0 };
    }
  }

  _loadTelemetrySnapshot() {
    try {
      const parsed = JSON.parse(localStorage.getItem(TELEMETRY_SNAPSHOT_KEY) || "{}");
      return parsed && typeof parsed === "object"
        ? { updatedAt: Number(parsed.updatedAt) || null, values: parsed.values || {} }
        : { updatedAt: null, values: {} };
    } catch (_err) {
      return { updatedAt: null, values: {} };
    }
  }

  _startStatusTimer() {
    if (this._statusTimer) return;
    this._statusTimer = setInterval(() => {
      if (!this.isConnected) return;
      this._syncHeaderIndicators();
      if (this._view === "overview") {
        this._updateConnectionIndicators();
        this._loadOverviewHistory();
      }
    }, STATUS_REFRESH_MS);
  }

  async _resolveRegistryEntities() {
    if (!this._hass?.callWS) return;
    this._registryLoading = true;
    try {
      const entries = await this._hass.callWS({ type: "config/entity_registry/list" });
      const enabled = entries.filter((entry) => !entry.disabled_by && !entry.hidden_by);
      const lineEntry = enabled.find((entry) =>
        entry.platform === "stark_solarpower" && entry.unique_id === ENTITY_MAP.lineUniqueId
      );
      this._lineEntityId = lineEntry?.entity_id || null;

      const meterDeviceIds = new Set(
        enabled
          .filter((entry) => Object.values(ENTITY_MAP.before).includes(entry.entity_id))
          .map((entry) => entry.device_id)
          .filter(Boolean)
      );
      this._diagnosticEntities.before = enabled
        .filter((entry) =>
          this._diagnosticDomain(entry.entity_id) &&
          (meterDeviceIds.has(entry.device_id) || entry.entity_id.startsWith("sensor.power_monitor_") ||
            [ENTITY_MAP.meterOnline, ENTITY_MAP.phaseLoss].includes(entry.entity_id))
        )
        .map((entry) => entry.entity_id);

      for (const phase of ["A", "B", "C"]) {
        const voltageEntry = enabled.find((entry) => entry.entity_id === ENTITY_MAP.after[phase]);
        this._diagnosticEntities.after[phase] = enabled
          .filter((entry) =>
            this._diagnosticDomain(entry.entity_id) &&
            ((voltageEntry?.device_id && entry.device_id === voltageEntry.device_id) ||
              entry.entity_id.startsWith(ENTITY_MAP.after[phase].replace(/_voltage$/, "_")))
          )
          .map((entry) => entry.entity_id);
      }

      this._diagnosticEntities.line = lineEntry?.device_id
        ? enabled
            .filter((entry) => this._diagnosticDomain(entry.entity_id) && entry.device_id === lineEntry.device_id)
            .map((entry) => entry.entity_id)
        : [];
    } catch (_err) {
      this._lineEntityId = null;
    } finally {
      this._registryLoaded = true;
      this._registryLoading = false;
      this._historyLoads.clear();
      this._historyMountedPeriod = null;
      this._queueLiveUpdate();
    }
  }

  _diagnosticDomain(entityId) {
    const domain = String(entityId || "").split(".")[0];
    return Boolean(domain) && !new Set([
      "automation", "button", "event", "scene", "script",
    ]).has(domain);
  }

  _mount() {
    this._mounted = true;
    this._returnRoute = captureNikasShellReturnRoute({
      panelId: "lider",
      parentRoute: this._panel?.config?.parent_route,
      safeReturnRoute: SAFE_DEFAULT_ROUTE,
    });
    this.shadowRoot.innerHTML =
      '<style>' + this._styles() + '</style>' +
      '<div class="app">' +
        '<header class="header">' +
          '<button class="shell-button menu" type="button" aria-label="Меню Home Assistant"><ha-icon icon="mdi:menu"></ha-icon></button>' +
          '<button class="title title-return" type="button" aria-label="' + PANEL_TITLE + ' — вернуться в базовую панель NikaS" aria-describedby="lider-version lider-health"><span class="compact-title"><strong>' + PANEL_TITLE + '</strong><span id="lider-health" class="title-indicators" role="img"></span></span><small id="lider-version">UI v' + LIDER_UI_VERSION + ' / —</small><span class="desktop-brand"><ha-icon icon="mdi:home-assistant" aria-hidden="true"></ha-icon>Home Assistant NikaS</span></button>' +
          '<button class="shell-button refresh" type="button" aria-label="Обновить" aria-busy="false"><ha-icon icon="mdi:refresh"></ha-icon></button>' +
        '</header>' +
        '<main class="viewport">' +
          '<section class="canvas"></section>' +
        '</main>' +
        '<nav class="tabs" aria-label="Разделы Электросети">' +
          this._tabButton("overview", "mdi:home-outline", "Обзор") +
          this._tabButton("before", "mdi:arrow-right-bold", "До LIDER") +
          this._tabButton("after", "mdi:arrow-right-bold", "После") +
          this._tabButton("history", "mdi:chart-bar", "Стат.", "Статистика") +
          this._tabButton("settings", "mdi:cog-outline", "Настр.", "Настройка") +
        '</nav>' +
        '<div class="refresh-feedback" role="status" aria-live="polite"></div>' +
        '<div class="zoom-toast" aria-live="polite">Масштаб 100%</div>' +
      '</div>';

    this._app = this.shadowRoot.querySelector(".app");
    this._versionCaption = this.shadowRoot.querySelector("#lider-version");
    this._headerIndicators = this.shadowRoot.querySelector("#lider-health");
    this._syncColorMode();
    this._syncHeaderVersion();
    this._syncHeaderIndicators();
    this._viewport = this.shadowRoot.querySelector(".viewport");
    this._canvas = this.shadowRoot.querySelector(".canvas");
    this._toast = this.shadowRoot.querySelector(".zoom-toast");
    this._refreshButton = this.shadowRoot.querySelector(".refresh");
    this._refreshStatus = this.shadowRoot.querySelector(".refresh-feedback");
    this._tabs = this.shadowRoot.querySelector(".tabs");

    this.shadowRoot.querySelector(".menu").addEventListener("click", () => {
      this.dispatchEvent(new Event("hass-toggle-menu", { bubbles: true, composed: true }));
    });
    this._refreshButton.addEventListener("click", () => { void this._handleRefresh(); });
    this.shadowRoot.querySelector(".title-return").addEventListener("click", () => {
      navigateNikasShell(this._returnRoute || SAFE_DEFAULT_ROUTE);
    });
    this._tabs.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-view]");
      if (button) this._selectView(button.dataset.view);
    });
    this._canvas.addEventListener("toggle", (event) => {
      const details = event.target;
      if (!details.matches?.(".overview-diagnostics") || details.open === this._overviewDiagnosticsOpen) return;
      this._overviewDiagnosticsOpen = details.open;
      this._queueLiveUpdate();
    }, true);
    this._canvas.addEventListener("click", (event) => {
      if (Date.now() < this._suppressClicksUntil) {
        event.preventDefault();
        event.stopImmediatePropagation();
        return;
      }
      const periodButton = event.target.closest("[data-history-period]");
      if (periodButton) {
        this._historyPeriod = periodButton.dataset.historyPeriod;
        localStorage.setItem(HISTORY_PERIOD_KEY, this._historyPeriod);
        this._updateHistoryPeriod();
        return;
      }
      if (event.target.closest("[data-overview-journal]")) {
        this._historyPeriod = "24h";
        localStorage.setItem(HISTORY_PERIOD_KEY, this._historyPeriod);
        this._selectView("history");
        this._canvas.querySelector("h1")?.focus({ preventScroll: true });
        return;
      }
      const layoutButton = event.target.closest("[data-layout-choice]");
      if (layoutButton) {
        this._setLayoutMode(layoutButton.dataset.layoutChoice, layoutButton.hasAttribute("data-layout-explicit"));
        return;
      }
      const target = event.target.closest("[data-entity]");
      if (!target || this._gesture?.moved) return;
      this.dispatchEvent(new CustomEvent("hass-more-info", {
        bubbles: true,
        composed: true,
        detail: { entityId: target.dataset.entity },
      }));
    }, true);
    this._canvas.addEventListener("keydown", (event) => {
      if (!["Enter", " "].includes(event.key)) return;
      const target = event.target.closest?.(".raw-entity[data-entity]");
      if (!target) return;
      event.preventDefault();
      this.dispatchEvent(new CustomEvent("hass-more-info", {
        bubbles: true,
        composed: true,
        detail: { entityId: target.dataset.entity },
      }));
    });

    this._viewport.addEventListener("touchstart", (event) => this._touchStart(event), { passive: false });
    this._viewport.addEventListener("touchmove", (event) => this._touchMove(event), { passive: false });
    this._viewport.addEventListener("touchend", (event) => this._touchEnd(event), { passive: false });
    this._viewport.addEventListener("touchcancel", (event) => this._touchEnd(event), { passive: false });
    this._removeShellBoundaryGuard = createNikasShellScrollBoundaryGuard({
      host: this,
      viewport: this._viewport,
    });
    this._applyLayout();
    this._renderContent();
  }

  _selectView(view) {
    if (!VALID_VIEWS.has(view) || view === this._view) return;
    this._view = view;
    localStorage.setItem(VIEW_KEY, view);
    this._zoom.x = 0;
    this._zoom.y = 0;
    this._saveZoom();
    this._viewport.scrollTo({ left: 0, top: 0 });
    this._renderContent();
  }

  _setLayoutMode(mode, explicit = false) {
    if (!["auto", "phone", "desktop"].includes(mode)) return;
    this._layoutMode = !explicit && mode === this._layoutMode ? "auto" : mode;
    try { localStorage.setItem(LAYOUT_KEY, this._layoutMode); } catch { /* Session only. */ }
    this._applyLayout();
    this._queueLiveUpdate();
    this._applyTransform();
  }

  _applyLayout() {
    const app = this._app;
    if (!app || !this._tabs || !this._viewport || typeof app.clientWidth !== "number") return;
    const wide = app.clientWidth >= DESKTOP_PANEL_WIDTH;
    const layout = this._layoutMode === "phone" || (!wide && this._layoutMode === "auto")
      ? "phone" : wide ? "wide" : "desktop";
    if (app.dataset.layout === layout) return;
    app.dataset.layout = layout;
    const title = this.shadowRoot.querySelector(".title-return");
    const menu = this.shadowRoot.querySelector(".menu");
    const header = title.parentElement;
    const focused = this.shadowRoot.activeElement;
    if (layout === "wide") {
      header.insertBefore(title, menu);
      header.insertBefore(this._tabs, menu);
    } else {
      header.insertBefore(menu, title);
      app.insertBefore(this._tabs, layout === "phone" ? this._refreshStatus : this._viewport);
    }
    title.setAttribute("aria-label", layout === "wide"
      ? "Home Assistant NikaS — вернуться в базовую панель"
      : PANEL_TITLE + " — вернуться в базовую панель NikaS");
    if (focused && this.shadowRoot.activeElement !== focused) focused.focus({ preventScroll: true });
  }

  _tabButton(view, icon, label, accessibleLabel = label) {
    return '<button data-view="' + view + '" aria-label="' + escapeHtml(accessibleLabel) + '">' +
      '<ha-icon icon="' + icon + '" aria-hidden="true"></ha-icon>' +
      (label === accessibleLabel ? '<small>' + escapeHtml(label) + '</small>'
        : '<small class="tab-compact">' + escapeHtml(label) + '</small><small class="tab-wide">' +
          escapeHtml(accessibleLabel) + '</small>') + '</button>';
  }

  _syncHeaderVersion() {
    if (!this._versionCaption) return;
    const integrationVersion = this._panel?.config?.integration_version || "—";
    const text = `UI v${LIDER_UI_VERSION} / ${integrationVersion}`;
    if (this._versionCaption.textContent !== text) this._versionCaption.textContent = text;
    const title = this._versionCaption.parentElement;
    if (title && title.title !== text) title.title = text;
  }

  _syncColorMode() {
    if (!this._app) return;
    const darkMode = this._hass?.themes?.darkMode ?? window.matchMedia?.("(prefers-color-scheme: dark)")?.matches;
    const mode = darkMode ? "dark" : "light";
    if (this._app.dataset.colorMode !== mode) this._app.dataset.colorMode = mode;
  }

  _syncHeaderIndicators() {
    const target = this._headerIndicators;
    if (!target) return;
    const connection = this._connectionState();
    const freshness = this._telemetryFreshness();
    if (target.dataset.connection === connection && target.dataset.freshness === freshness.key) return;
    target.dataset.connection = connection;
    target.dataset.freshness = freshness.key;
    const status = CONNECTION_STATUS[connection];
    target.setAttribute("aria-label", status.label + ". Свежесть входных напряжений: " + freshness.label);
    target.innerHTML = '<ha-icon class="title-connection" icon="' + status.icon + '" aria-hidden="true"></ha-icon>' +
      '<span class="title-freshness" aria-hidden="true"><ha-icon icon="' + FRESHNESS_ICONS[freshness.key] + '"></ha-icon>' +
      (freshness.key === "unknown" ? '<span class="freshness-question">?</span>' : '') + '</span>';
  }

  _renderContent() {
    if (!this._canvas) return;
    this._historyMountToken += 1;
    this._canvas.dataset.view = this._view;
    this._viewport.dataset.view = this._view;
    let root = this._viewCache.get(this._view);
    if (root && root.classList.contains("loading-page") !== this._loading) {
      this._viewCache.delete(this._view);
      root = null;
    }
    if (!root) {
      const template = document.createElement("template");
      template.innerHTML = this._viewHtml(this._view);
      root = template.content.firstElementChild;
      if (!root) return;
      this._viewCache.set(this._view, root);
    }
    if (this._canvas.firstElementChild !== root) this._canvas.replaceChildren(root);
    this._renderedView = this._view;
    this._renderedLoading = this._loading;
    this.shadowRoot.querySelectorAll(".tabs button").forEach((button) => {
      const active = button.dataset.view === this._view;
      button.classList.toggle("active", active);
      button.setAttribute("aria-current", active ? "page" : "false");
    });
    if (!this._loading && this._view === "history") {
      this._syncHistoryPeriod();
      if (this._historyMountedPeriod !== this._historyPeriod || !this._historyCards.length) {
        requestAnimationFrame(() => this._mountHistoryCards());
      } else {
        this._historyCards.forEach((card) => { card.hass = this._hass; });
      }
    }
    this._loadOverviewHistory();
    this._queueLiveUpdate();
    requestAnimationFrame(() => this._applyTransform());
  }

  _refreshEntityIds() {
    const related = [
      ...Object.values(ENTITY_MAP.before),
      ...Object.values(ENTITY_MAP.after),
      ...Object.values(ENTITY_MAP.power),
      ...Object.values(ENTITY_MAP.current),
      ENTITY_MAP.meterOnline,
      ENTITY_MAP.phaseLoss,
      this._lineEntityId,
      ...this._diagnosticEntities.before,
      ...Object.values(this._diagnosticEntities.after).flat(),
      ...this._diagnosticEntities.line,
    ];
    return [...new Set(related.filter((entityId) => entityId && this._hass?.states?.[entityId]))];
  }

  async _requestTelemetryRefresh() {
    if (typeof this._hass?.callService !== "function") return false;
    const entityIds = this._refreshEntityIds();
    if (!entityIds.length) return false;
    const result = await this._hass.callService(
      "homeassistant",
      "update_entity",
      { entity_id: entityIds },
    );
    return result !== false;
  }

  async _performRefresh(view, historyPeriod) {
    const requests = [this._requestTelemetryRefresh()];
    if (view === "history") requests.push(this._reloadHistoryPeriod(historyPeriod));
    if (view === "overview") {
      const history = this._loadOverviewHistory(true);
      if (history) requests.push(history);
    }
    const results = await Promise.allSettled(requests);
    return results.every((result) => result.status === "fulfilled" && result.value === true);
  }

  async _waitForRefreshMinimum(startedAt) {
    const remaining = REFRESH_MIN_VISIBLE_MS - (Date.now() - startedAt);
    if (remaining > 0) await new Promise((resolve) => setTimeout(resolve, remaining));
  }

  _handleRefresh() {
    if (this._refreshPromise) return this._refreshPromise;
    clearTimeout(this._refreshResultTimer);
    this._refreshResultTimer = null;
    const token = ++this._refreshRequestToken;
    const startedAt = Date.now();
    const view = this._view;
    const historyPeriod = this._historyPeriod;
    this._refreshState = "busy";
    this._applyRefreshState();

    const request = this._performRefresh(view, historyPeriod)
      .then((success) => success === true)
      .catch(() => false);
    const cycle = Promise.all([request, this._waitForRefreshMinimum(startedAt)])
      .then(([success]) => {
        if (token !== this._refreshRequestToken || !this.isConnected) return success;
        this._refreshPromise = null;
        this._refreshState = success ? "success" : "error";
        this._applyRefreshState();
        this._refreshResultTimer = setTimeout(() => {
          if (token !== this._refreshRequestToken || !this.isConnected) return;
          this._refreshResultTimer = null;
          this._refreshState = "idle";
          this._applyRefreshState();
        }, REFRESH_RESULT_VISIBLE_MS);
        return success;
      });
    this._refreshPromise = cycle;
    return cycle;
  }

  _applyRefreshState() {
    const button = this._refreshButton;
    if (!button) return;
    const state = this._refreshState;
    const presentation = {
      idle: { icon: "mdi:refresh", label: "Обновить", busy: false },
      busy: { icon: "mdi:refresh", label: "Обновление данных", busy: true },
      success: { icon: "mdi:check", label: "Запрос обновления выполнен", busy: false },
      error: { icon: "mdi:alert-circle-outline", label: "Не удалось обновить данные", busy: false },
    }[state] || { icon: "mdi:refresh", label: "Обновить", busy: false };
    button.classList.toggle("refresh-busy", state === "busy");
    button.classList.toggle("refresh-success", state === "success");
    button.classList.toggle("refresh-error", state === "error");
    button.disabled = presentation.busy;
    if (button.getAttribute("aria-busy") !== String(presentation.busy)) {
      button.setAttribute("aria-busy", String(presentation.busy));
    }
    if (button.getAttribute("aria-label") !== presentation.label) {
      button.setAttribute("aria-label", presentation.label);
    }
    if (button.title !== presentation.label) button.title = presentation.label;
    const icon = button.querySelector("ha-icon");
    if (icon?.getAttribute("icon") !== presentation.icon) icon?.setAttribute("icon", presentation.icon);
    if (this._refreshStatus) {
      const message = state === "idle" ? "" : presentation.label;
      if (this._refreshStatus.textContent !== message) this._refreshStatus.textContent = message;
      this._refreshStatus.classList.toggle("visible", state === "error");
      this._refreshStatus.classList.toggle("error", state === "error");
    }
  }

  _viewHtml(view = this._view) {
    if (this._loading) return this._loadingView();
    const renderers = {
      overview: () => this._overview(),
      before: () => this._detailGroup("До стабилизаторов", ENTITY_MAP.before, "before"),
      after: () => this._detailGroup("После стабилизаторов", ENTITY_MAP.after, "quality"),
      history: () => this._historyView(),
      settings: () => this._settingsView(),
    };
    return (renderers[view] || renderers.overview)();
  }

  _updateLiveDom() {
    this._syncHeaderIndicators();
    if (!this._canvas || this._renderedView !== this._view) return;
    if (this._renderedLoading !== this._loading) {
      const template = document.createElement("template");
      template.innerHTML = this._viewHtml(this._view);
      const current = this._canvas.firstElementChild;
      const next = template.content.firstElementChild;
      if (current && next) this._patchExistingTree(current, next);
      this._renderedLoading = this._loading;
      if (!this._loading && this._view === "history") {
        requestAnimationFrame(() => this._mountHistoryCards());
      }
      this._loadOverviewHistory();
      return;
    }
    if (this._loading) return;
    if (this._view === "history") {
      if (this._registryLoaded &&
          this._historyMountedPeriod !== this._historyPeriod &&
          this._historyLoadingKey !== this._historyPeriod) {
        this._mountHistoryCards();
        return;
      }
      this._historyCards.forEach((card) => { card.hass = this._hass; });
      return;
    }
    const template = document.createElement("template");
    template.innerHTML = this._viewHtml(this._view);
    const current = this._canvas.firstElementChild;
    const next = template.content.firstElementChild;
    if (current && next) {
      if (!this._sameNodeKind(current, next)) {
        const replacement = next.cloneNode(true);
        current.replaceWith(replacement);
        this._viewCache.set(this._view, replacement);
      } else {
        this._patchExistingTree(current, next);
      }
    }
  }

  _loadingView() {
    return '<div class="page loading-page" aria-live="polite" aria-busy="true">' +
      '<section class="loading-skeleton loading-scene" aria-hidden="true"></section>' +
      '<section class="loading-skeleton loading-line" aria-hidden="true"></section>' +
      '<p>Загрузка данных…</p>' +
    '</div>';
  }

  _sameNodeKind(current, next) {
    return Boolean(current && next && current.nodeType === next.nodeType &&
      (current.nodeType !== Node.ELEMENT_NODE || current.tagName === next.tagName));
  }

  _syncAttributes(current, next) {
    for (const attribute of Array.from(current.attributes || [])) {
      if (!next.hasAttribute(attribute.name)) current.removeAttribute(attribute.name);
    }
    for (const attribute of Array.from(next.attributes || [])) {
      if (current.getAttribute(attribute.name) !== attribute.value) {
        current.setAttribute(attribute.name, attribute.value);
      }
    }
  }

  _patchExistingTree(current, next) {
    if (!this._sameNodeKind(current, next)) return false;
    if (current.nodeType === Node.TEXT_NODE) {
      if (current.nodeValue !== next.nodeValue) current.nodeValue = next.nodeValue;
      return true;
    }
    if (current.nodeType !== Node.ELEMENT_NODE) return true;
    if (current.hasAttribute?.("data-overview-history") && next.hasAttribute?.("data-overview-history")) return true;
    this._syncAttributes(current, next);
    let index = 0;
    while (index < next.childNodes.length) {
      const wanted = next.childNodes[index];
      const existing = current.childNodes[index];
      if (!existing) {
        current.appendChild(wanted.cloneNode(true));
      } else if (!this._sameNodeKind(existing, wanted)) {
        existing.replaceWith(wanted.cloneNode(true));
      } else {
        this._patchExistingTree(existing, wanted);
      }
      index += 1;
    }
    while (current.childNodes.length > next.childNodes.length) current.lastChild.remove();
    return true;
  }

  _updateConnectionIndicators() {
    const connection = this._connectionState();
    const freshness = this._telemetryFreshness();
    for (const current of this._canvas?.querySelectorAll(".connection-status") || []) {
      if (current.dataset.connection === connection && current.dataset.freshness === freshness.key) continue;
      const template = document.createElement("template");
      template.innerHTML = this._connectionIndicators(current.classList.contains("connection-status-detail"), connection, freshness);
      this._patchExistingTree(current, template.content.firstElementChild);
    }
  }

  _updateHistoryPeriod() {
    if (this._view !== "history") return Promise.resolve(false);
    this._historyMountToken += 1;
    this._historyMountedPeriod = null;
    this._historyLoadingKey = null;
    this._historyCards = [];
    this._syncHistoryPeriod();
    this._canvas.querySelectorAll("[data-history-card]").forEach((host) => {
      const loading = document.createElement("div");
      loading.className = "history-loading";
      loading.textContent = "Загрузка истории…";
      host.replaceChildren(loading);
      host.liderHistoryHtml = null;
    });
    return this._mountHistoryCards();
  }

  _syncHistoryPeriod() {
    const labels = { "24h": "24 часа", "7d": "7 дней", "30d": "30 дней", "12m": "12 месяцев" };
    this._canvas.querySelectorAll("[data-history-period]").forEach((button) => {
      const active = button.dataset.historyPeriod === this._historyPeriod;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    const label = this._canvas.querySelector(".history-period-label");
    if (label) label.textContent = labels[this._historyPeriod];
  }

  async _reloadHistoryPeriod(period = this._historyPeriod) {
    if (this._view !== "history" || this._historyPeriod !== period) return false;
    this._historyLoads.delete(period);
    const mounting = this._updateHistoryPeriod();
    const load = this._historyLoads.get(period);
    await mounting;
    if (!load) return false;
    await load.promise;
    return Object.values(load.cards).every((card) => card.status === "ready");
  }

  _overview() {
    return '<div class="page overview-page">' +
      '<header class="overview-heading">' +
        '<div class="overview-title"><div class="overview-title-line"><h1><span class="overview-title-wide">' + PANEL_TITLE + '</span>' +
          '<span class="overview-title-phone">Напряжение и нагрузка</span></h1>' + this._connectionIndicators() + '</div>' +
          '<p class="overview-title-wide">Напряжение и нагрузка · LIDER</p>' +
          '<p class="overview-title-phone">LIDER PS-7500W-30</p></div>' +
        '<div class="overview-rack-thumbnail"><img src="' + RACK_IMAGE + '" alt="Стойка стабилизаторов LIDER"></div>' +
        '<div class="overview-actions">' +
          '<button class="overview-journal" type="button" data-overview-journal>' +
            '<ha-icon icon="mdi:clock-outline" aria-hidden="true"></ha-icon>' +
            '<span class="journal-wide">Открыть журнал</span><span class="journal-compact">Журнал</span></button>' +
          '<div class="layout-options" role="group" aria-label="Вид" title="Авто, когда обе кнопки выключены">' +
            this._layoutButton("phone", "Телефон", "mdi:cellphone") +
            this._layoutButton("desktop", "ПК", "mdi:monitor") +
          '</div>' +
        '</div>' +
      '</header>' +
      '<div class="overview-grid">' +
        '<section class="panel-card phase-card"><h2>Три фазы</h2><p>Замеры до и после стабилизаторов</p>' +
          '<div class="phase-table" role="table" aria-label="Напряжение и входная мощность по фазам">' +
            '<div class="phase-columns" role="row"><span role="columnheader">Фаза</span>' +
              '<span role="columnheader">До LIDER</span><span role="columnheader">После LIDER</span>' +
              '<span role="columnheader">Мощность на входе</span></div>' +
            PHASES.map((phase) => this._overviewPhase(phase)).join("") +
          '</div></section>' +
        this._lineCard() +
        '<section class="panel-card overview-history"><h2>Входное напряжение</h2><div data-overview-history>' +
          '<div class="overview-history-meta"><span>За последние 24 часа</span><span data-overview-history-time></span></div>' +
          '<div class="overview-history-status" data-overview-history-status role="status"></div>' +
          '<div data-overview-plot aria-busy="true"><div class="history-loading">Загрузка истории…</div></div></div></section>' +
        '<section class="panel-card overview-equipment"><h2>Стабилизаторы</h2><p>LIDER PS-7500W-30 · 3 шт.</p>' +
          '<div class="rack-photo"><img src="' + RACK_IMAGE + '" ' +
            'alt="Три стабилизатора LIDER PS-7500W-30 на стойке с пофазным байпасом" loading="lazy"></div>' +
          '<footer><span>Стойка 9-36</span><span>Пофазный байпас</span></footer></section>' +
      '</div>' +
      '<details class="panel-card overview-diagnostics"' + (this._overviewDiagnosticsOpen ? ' open' : '') + '>' +
        '<summary>Диагностика LIDER<ha-icon icon="mdi:chevron-down" aria-hidden="true"></ha-icon></summary>' +
        (this._overviewDiagnosticsOpen ? this._diagnosticsView() : '') + '</details>' +
    '</div>';
  }

  _layoutButton(mode, label, icon, explicit = false) {
    return '<button type="button" data-layout-choice="' + mode + '" aria-label="' + label +
      '" title="' + label + '" aria-pressed="' + (this._layoutMode === mode) +
      '"' + (explicit ? ' data-layout-explicit' : '') + '><ha-icon icon="' + icon + '" aria-hidden="true"></ha-icon>' +
      (explicit ? '<span>' + label + '</span>' : '') + '</button>';
  }

  _settingsView() {
    return '<div class="page settings-page">' +
      '<h1>Настройка</h1>' +
      '<section class="panel-card settings-card"><h2>Вид панели</h2>' +
        '<div class="layout-options" role="group" aria-label="Вид панели">' +
          this._layoutButton("auto", "Авто", "mdi:monitor-cellphone", true) +
          this._layoutButton("phone", "Телефон", "mdi:cellphone", true) +
          this._layoutButton("desktop", "ПК", "mdi:monitor", true) +
        '</div><p>Авто подбирает вид по ширине панели. Выбор сохраняется в этом браузере.</p>' +
      '</section></div>';
  }

  _overviewPhase(phase) {
    return '<div class="phase-row" role="row" data-phase="' + phase + '">' +
      '<span role="rowheader"><strong class="phase-label">Фаза ' + phase + '</strong></span>' +
      '<div role="cell">' + this._sceneReading("До LIDER", ENTITY_MAP.before[phase], "before") + '</div>' +
      '<div role="cell">' + this._sceneReading("После LIDER", ENTITY_MAP.after[phase], "quality") + '</div>' +
      '<div role="cell">' + this._scenePower(ENTITY_MAP.power[phase]) + '</div></div>';
  }

  _sceneReading(label, entityId, policy) {
    const reading = this._reading(entityId);
    const severity = this._readingSeverity(reading, policy);
    return '<button type="button" class="scene-reading ' + severity + '" data-entity="' + entityId + '">' +
      '<span>' + label + '</span><b>' +
      this._voltageText(reading) +
      '</b><small class="scene-quality">' +
      (severity !== "normal" && severity !== "unavailable" ? this._severityLabel(severity) : "") +
    '</small></button>';
  }

  _scenePower(entityId) {
    const state = this._displayState(entityId);
    const stale = Boolean(state && this._stateQuality(state) === "stale");
    return '<button type="button" class="scene-power' + (stale ? ' stale' : '') + '" data-entity="' + entityId + '">' +
      '<span>Мощность</span><b>' + this._stateText(entityId, false) + '</b>' +
      '<small class="scene-quality">' + (stale ? this._severityLabel("stale") : "") + '</small>' +
    '</button>';
  }

  _summarySection(title, entities, policy) {
    return '<section class="panel-card">' +
      '<div class="section-head"><h2>' + title + '</h2>' + this._groupBadge(entities, policy) + '</div>' +
      '<div class="phase-grid">' +
        ["A", "B", "C"].map((phase) => this._metricCard("Фаза " + phase, entities[phase], policy)).join("") +
      '</div>' +
    '</section>';
  }

  _detailGroup(title, entities, policy) {
    const thresholds = policy === "before"
      ? "Норма 150–265 В · отклонение 135–150 В · предаварийно 125–135 / 265–275 В · авария &lt;125 / &gt;275 В"
      : "Норма 210–230 В · внимание 205–210 / 230–235 В · существенно 198–205 / 235–242 В · авария &lt;198 / &gt;242 В";
    return '<div class="page">' +
      '<section class="hero compact"><div class="hero-title"><h1>' + title + '</h1></div>' +
      this._groupBadge(entities, policy) + '</section>' +
      '<section class="panel-card phase-telemetry-grid">' +
        ["A", "B", "C"].map((phase) => this._phaseTelemetryColumn(phase, entities, policy)).join("") +
      '</section>' +
      (policy === "before"
        ? this._diagnosticSection("Диагностика входного измерителя", this._diagnosticEntities.before,
            [...Object.values(entities), ...Object.values(ENTITY_MAP.current), ...Object.values(ENTITY_MAP.power)])
        : ["A", "B", "C"].map((phase) =>
            this._diagnosticSection("Диагностика розетки · фаза " + phase,
              this._diagnosticEntities.after[phase], [
                entities[phase],
                this._relatedAfterEntity(phase, "current"),
                this._relatedAfterEntity(phase, "power"),
              ])
          ).join("")) +
      '<section class="thresholds"><h2>Граничные значения</h2><p>' + thresholds + '</p></section>' +
      (policy === "quality" ? '<p class="note">Выходные A/B/C — подтверждённые временные контрольные точки старой панели. Постоянные датчики заменят их без изменения интерфейса.</p>' : '') +
    '</div>';
  }

  _phaseTelemetryColumn(phase, voltageEntities, policy) {
    const before = policy === "before";
    const currentEntity = before ? ENTITY_MAP.current[phase] : this._relatedAfterEntity(phase, "current");
    const powerEntity = before ? ENTITY_MAP.power[phase] : this._relatedAfterEntity(phase, "power");
    return '<div class="phase-telemetry-column">' +
      '<h2>Фаза ' + phase + '</h2>' +
      this._measurementCard("Напряжение", voltageEntities[phase], policy, before) +
      this._measurementCard("Ток", currentEntity, null, before) +
      this._measurementCard("Мощность", powerEntity, null, before) +
    '</div>';
  }

  _measurementCard(label, entityId, policy = null, requiresInput = false) {
    const state = this._displayState(entityId);
    const rawAvailable = Boolean(state) && !["unknown", "unavailable", "none", ""]
      .includes(String(state.state).toLowerCase());
    const available = rawAvailable && (!requiresInput || this._inputTelemetryState() === "ok");
    const reading = policy ? this._reading(entityId) : null;
    const severity = !available ? "unavailable" : (policy ? this._readingSeverity(reading, policy) : "neutral");
    const entityAttr = entityId ? ' data-entity="' + entityId + '"' : '';
    const value = available
      ? (policy ? this._voltageText(reading) : this._stateText(entityId))
      : 'Нет данных';
    return '<button class="metric phase-measurement ' + severity + '"' + entityAttr + '>' +
      '<span class="metric-label">' + label + '</span>' +
      '<strong>' + value + '</strong>' +
      '<small>' + (policy ? this._severityLabel(severity) : '&nbsp;') + '</small>' +
    '</button>';
  }

  _relatedAfterEntity(phase, kind) {
    const voltageEntity = ENTITY_MAP.after[phase];
    const exact = voltageEntity.replace(/_voltage$/, '_' + kind);
    if (this._hass?.states?.[exact]) return exact;
    const namePattern = kind === "current" ? /ток|current/i : /мощност|power/i;
    return (this._diagnosticEntities.after[phase] || []).find((entityId) => {
      if (entityId === voltageEntity || /energy|энерги/i.test(entityId) || this._isGenerationEntity(entityId)) {
        return false;
      }
      const friendlyName = this._hass?.states?.[entityId]?.attributes?.friendly_name || "";
      return namePattern.test(entityId) || namePattern.test(friendlyName);
    }) || null;
  }

  _historyView() {
    const periods = [
      ["24h", "24 часа"],
      ["7d", "7 дней"],
      ["30d", "30 дней"],
      ["12m", "12 месяцев"],
    ];
    return '<div class="page history-page">' +
      '<section class="hero compact"><div class="hero-title"><h1 tabindex="-1">Статистика</h1></div>' +
      '<span class="badge neutral history-period-label">' + periods.find(([id]) => id === this._historyPeriod)[1] + '</span></section>' +
      '<section class="panel-card history-periods" aria-label="Период статистики">' +
        periods.map(([id, label]) => '<button data-history-period="' + id + '" class="' +
          (id === this._historyPeriod ? 'active' : '') + '">' + label + '</button>').join('') +
      '</section>' +
      '<section class="panel-card history-group"><h2>До стабилизаторов</h2>' +
        this._historyHost("before-voltage") +
        this._historyHost("before-current") +
        this._historyHost("before-power") +
      '</section>' +
      '<section class="panel-card history-group"><h2>После стабилизаторов</h2>' +
        this._historyHost("after-voltage") +
        this._historyHost("after-current") +
        this._historyHost("after-power") +
      '</section>' +
      '<section class="panel-card history-group"><h2>Неотключаемая линия</h2>' +
        this._historyHost("line-voltage") + '</section>' +
      '<p class="note">24 часа и 7 дней — обычная история Recorder (в пределах срока хранения); 30 дней — часовые, 12 месяцев — суточные сводки Recorder.</p>' +
    '</div>';
  }

  _historyHost(id) {
    return '<section class="history-card-host" data-history-card="' + id + '">' +
      '<div class="history-loading">Загрузка истории…</div>' +
    '</section>';
  }

  _loadOverviewHistory(reload = false) {
    if (!this.isConnected || this._view !== "overview" || this._loading ||
        !this._canvas?.querySelector?.("[data-overview-plot]")) return;
    const load = this._overviewHistory;
    const now = Date.now();
    if (!load.promise && document.visibilityState !== "hidden" && (reload || now >= load.nextRequestAt)) {
      const end = new Date(now);
      const start = new Date(now - 24 * 3_600_000);
      const config = this._historyCardConfigs({ hours: 24 })["before-voltage"];
      const path = this._historyApiPath(start, end, config.entities.map(({ entity }) => entity));
      load.promise = this._requestOverviewHistory(path).then((history) => {
        if (!Array.isArray(history)) throw new Error("Invalid Recorder history response");
        const series = this._historySeriesByEntity(history, start.getTime(), now);
        load.html = this._historyGraphHtml(config, series, start, end, true);
        load.end = end;
        load.failed = false;
        load.nextRequestAt = now + OVERVIEW_HISTORY_REFRESH_MS;
        return true;
      }).catch(() => {
        load.failed = true;
        load.nextRequestAt = Date.now() + OVERVIEW_HISTORY_RETRY_MS;
        return false;
      }).finally(() => {
        load.promise = null;
        this._renderOverviewHistory();
      });
    }
    this._renderOverviewHistory();
    return load.promise;
  }

  async _requestOverviewHistory(path) {
    const hass = this._hass;
    if (typeof hass?.callApiRaw !== "function") return hass.callApi("get", path);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), HISTORY_REQUEST_TIMEOUT_MS);
    try {
      const response = await hass.callApiRaw("GET", path, undefined, undefined, controller.signal);
      if (!response.ok) throw new Error("Recorder history request failed");
      return await response.json();
    } finally {
      clearTimeout(timeout);
    }
  }

  _renderOverviewHistory() {
    if (!this.isConnected || this._view !== "overview") return;
    const plot = this._canvas?.querySelector("[data-overview-plot]");
    if (!plot) return;
    const load = this._overviewHistory;
    const busy = String(Boolean(load.promise));
    if (plot.getAttribute("aria-busy") !== busy) plot.setAttribute("aria-busy", busy);
    const html = load.html ?? '<div class="history-loading">' +
      (load.failed ? "История Recorder недоступна" : "Загрузка истории…") + '</div>';
    if (plot.liderHistoryHtml !== html) {
      plot.innerHTML = html;
      plot.liderHistoryHtml = html;
    }
    const time = this._canvas.querySelector("[data-overview-history-time]");
    if (time && load.end && time.liderHistoryEnd !== load.end) {
      time.innerHTML = 'История по <time datetime="' + load.end.toISOString() + '">' +
        escapeHtml(this._historyDateLabel(load.end)) + '</time>';
      time.liderHistoryEnd = load.end;
    }
    const status = this._canvas.querySelector("[data-overview-history-status]");
    const message = load.failed && load.end ? "Не удалось обновить историю" : "";
    if (status && status.textContent !== message) status.textContent = message;
  }

  async _mountHistoryCards() {
    if (this._view !== "history" || !this._registryLoaded) return;
    const loadKey = this._historyPeriod;
    const mountToken = ++this._historyMountToken;
    const period = {
      "24h": { hours: 24 },
      "7d": { hours: 168 },
      "30d": { statistics: "hour" },
      "12m": { statistics: "day" },
    }[this._historyPeriod];
    try {
      if (typeof this._hass?.[period.statistics ? "callWS" : "callApi"] !== "function") {
        throw new Error("Home Assistant Recorder API is unavailable");
      }
      const configs = this._historyCardConfigs(period);
      if (!Object.keys(configs).length) throw new Error("No history entities are available");
      let load = this._historyLoads.get(loadKey);
      if (!load) {
        load = this._startHistoryLoad(loadKey, period, configs);
        this._historyLoads.set(loadKey, load);
      }
      this._historyLoadingKey = load.status === "loading" ? loadKey : null;
      this._renderHistoryLoad(load, mountToken);
      await load.promise;
      if (this._view !== "history" || this._historyPeriod !== loadKey ||
          mountToken !== this._historyMountToken) return;
      this._renderHistoryLoad(load, mountToken);
    } catch (_err) {
      if (this._view !== "history" || mountToken !== this._historyMountToken) return;
      this._historyMountedPeriod = loadKey;
      this._canvas.querySelectorAll(".history-loading").forEach((node) => {
        node.textContent = "История Recorder недоступна";
        node.parentElement.liderHistoryHtml = null;
      });
    } finally {
      if (mountToken === this._historyMountToken && this._historyLoadingKey === loadKey) {
        this._historyLoadingKey = null;
      }
    }
  }

  _startHistoryLoad(loadKey, period, configs) {
    const end = new Date();
    const entries = Object.entries(configs);
    const load = {
      key: loadKey,
      cards: Object.fromEntries(entries.map(([id]) => [id, { status: "pending" }])),
      status: "loading",
      promise: null,
    };
    let nextIndex = 0;
    const worker = async () => {
      while (nextIndex < entries.length) {
        const [id, config] = entries[nextIndex++];
        const card = load.cards[id];
        card.status = "loading";
        this._renderHistoryLoad(load);
        try {
          const entityIds = [...new Set(config.entities.map((entry) => entry.entity).filter(Boolean))];
          const start = new Date(end.getTime() - period.hours * 3_600_000);
          const historyPath = this._historyApiPath(start, end, entityIds);
          const series = this._historySeriesByEntity(await this._historyRequest(historyPath));
          card.html = this._historyGraphHtml(config, series, start, end);
          card.status = "ready";
        } catch (_err) {
          card.status = "error";
        }
        this._renderHistoryLoad(load);
      }
    };
    const workerCount = Math.min(HISTORY_REQUEST_CONCURRENCY, entries.length);
    const request = period.statistics
      ? this._loadStatisticsCards(entries, load, period.statistics, end)
      : Promise.all(Array.from({ length: workerCount }, () => worker()));
    load.promise = request.then(() => {
      load.status = "complete";
      if (this._historyLoads.get(loadKey) === load && this._historyPeriod === loadKey) {
        this._historyLoadingKey = null;
        this._historyMountedPeriod = loadKey;
        this._renderHistoryLoad(load);
      }
      return load;
    });
    return load;
  }

  async _loadStatisticsCards(entries, load, period, now) {
    try {
      const window = this._statisticsWindow(period, now);
      const ids = [...new Set(entries.flatMap(([, config]) => config.entities.map(({ entity }) => entity).filter(Boolean)))];
      const data = await this._withHistoryTimeout(this._hass.callWS({
        type: "recorder/statistics_during_period",
        statistic_ids: ids,
        start_time: new Date(window.boundaries[0]).toISOString(),
        end_time: new Date(window.boundaries.at(-1) - 1).toISOString(),
        period,
        types: ["min", "mean", "max"],
      }));
      if (!data || typeof data !== "object" || Array.isArray(data)) {
        throw new Error("Invalid Recorder statistics response");
      }
      for (const [id, config] of entries) {
        const card = load.cards[id];
        card.html = this._historyGraphHtml(config, data, new Date(window.boundaries[0]),
          new Date(window.boundaries.at(-1)), false, window);
        card.status = "ready";
      }
    } catch (_err) {
      for (const card of Object.values(load.cards)) card.status = "error";
    }
  }

  _statisticsWindow(period, now) {
    const hour = 3_600_000;
    // Give Recorder time to finish compiling the previous hour.
    const cutoff = Math.floor((now.getTime() - 60_000) / hour) * hour;
    const timeZone = this._hass?.config?.time_zone || Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (period === "hour") {
      return { period, timeZone, boundaries: Array.from({ length: 721 }, (_, i) => cutoff - (720 - i) * hour) };
    }

    const localDate = new Intl.DateTimeFormat("en", {
      timeZone, calendar: "iso8601", numberingSystem: "latn", year: "numeric", month: "2-digit", day: "2-digit",
    });
    const dateKey = (time) => {
      const fields = Object.fromEntries(localDate.formatToParts(time).map(({ type, value }) => [type, value]));
      return fields.year + "-" + fields.month + "-" + fields.day;
    };
    const [year, month, day] = dateKey(cutoff).split("-").map(Number);
    const lastDayOfMonthLastYear = new Date(Date.UTC(year - 1, month, 0)).getUTCDate();
    const start = Date.UTC(year - 1, month - 1, Math.min(day, lastDayOfMonthLastYear));
    const end = Date.UTC(year, month - 1, day);
    const boundaries = [];
    // Resolve local midnight for each calendar day, including 23/25-hour DST days.
    for (let date = start; date <= end; date += 24 * hour) {
      const target = new Date(date).toISOString().slice(0, 10);
      let low = date - 24 * hour;
      let high = date + 24 * hour;
      while (low < high) {
        const mid = Math.floor((low + high) / 2);
        if (dateKey(mid) < target) low = mid + 1;
        else high = mid;
      }
      if (low !== boundaries.at(-1)) boundaries.push(low);
    }
    return { period, timeZone, boundaries };
  }

  _statisticsSeries(rows, boundaries) {
    const byStart = new Map((Array.isArray(rows) ? rows : []).map((row) => [row?.start, row]));
    const points = [];
    const gaps = [];
    for (let i = 0; i < boundaries.length - 1; i += 1) {
      const start = boundaries[i];
      const end = boundaries[i + 1];
      const row = byStart.get(start);
      const validNumbers = row && [row.min, row.mean, row.max].every(Number.isFinite);
      // Allow only floating point rounding noise, not contradictory telemetry.
      const tolerance = validNumbers ? 1e-9 * Math.max(1, Math.abs(row.min), Math.abs(row.max)) : 0;
      if (row?.end === end && validNumbers && row.min <= row.max &&
          row.mean >= row.min - tolerance && row.mean <= row.max + tolerance) {
        points.push({ time: start, end, value: Math.max(row.min, Math.min(row.max, row.mean)), min: row.min, max: row.max });
      } else {
        points.push({ time: start, value: NaN });
        if (gaps.at(-1)?.end === start) gaps.at(-1).end = end;
        else gaps.push({ start, end });
      }
    }
    const runs = this._historyRuns(points);
    return { runs, gaps, covered: runs.reduce((count, run) => count + run.length, 0) };
  }

  _renderHistoryLoad(load, mountToken = this._historyMountToken) {
    if (this._view !== "history" || this._historyPeriod !== load.key ||
        this._historyLoads.get(load.key) !== load ||
        mountToken !== this._historyMountToken || !this._canvas) return;
    const hosts = [];
    for (const [id, card] of Object.entries(load.cards)) {
      const host = this._canvas.querySelector('[data-history-card="' + id + '"]');
      if (!host) continue;
      hosts.push(host);
      const html = card.status === "ready" ? card.html : '<div class="history-loading">' +
        (card.status === "error" ? "История Recorder недоступна" : "Загрузка истории…") + '</div>';
      if (host.liderHistoryHtml === html) continue;
      const template = document.createElement("template");
      template.innerHTML = html;
      host.replaceChildren(template.content.cloneNode(true));
      host.liderHistoryHtml = html;
    }
    this._historyCards = hosts;
    if (load.status === "complete") this._historyMountedPeriod = load.key;
  }

  _historyRequest(historyPath) {
    return this._withHistoryTimeout(this._hass.callApi("get", historyPath));
  }

  async _withHistoryTimeout(request) {
    let timeoutId = null;
    try {
      return await Promise.race([
        request,
        new Promise((_, reject) => {
          timeoutId = setTimeout(() => reject(new Error("Recorder history timeout")),
            HISTORY_REQUEST_TIMEOUT_MS);
        }),
      ]);
    } finally {
      if (timeoutId !== null) clearTimeout(timeoutId);
    }
  }

  _historyApiPath(start, end, entityIds) {
    return "history/period/" + encodeURIComponent(start.toISOString()) +
      "?end_time=" + encodeURIComponent(end.toISOString()) +
      "&filter_entity_id=" + encodeURIComponent(entityIds.join(",")) +
      "&minimal_response&no_attributes&significant_changes_only";
  }

  _historySeriesByEntity(history, start = -Infinity, end = Infinity) {
    const result = {};
    for (const rawSeries of Array.isArray(history) ? history : []) {
      if (!Array.isArray(rawSeries) || !rawSeries.length) continue;
      const entityId = rawSeries.find((entry) => entry?.entity_id)?.entity_id;
      if (!entityId) continue;
      const points = rawSeries.map((entry) => ({
        time: Date.parse(entry?.last_changed || entry?.last_updated || ""),
        value: entry?.state == null || String(entry.state).trim() === "" ? NaN : Number(entry.state),
      })).filter(({ time }) => Number.isFinite(time) && time >= start && time <= end);
      if (points.some((point, index) => index > 0 && point.time < points[index - 1].time)) {
        points.sort((left, right) => left.time - right.time);
      }
      result[entityId] = points;
    }
    return result;
  }

  _historySamplePoints(points) {
    if (points.length <= HISTORY_MAX_POINTS_PER_SERIES) return points;
    const bucketLimit = Math.floor(HISTORY_MAX_POINTS_PER_SERIES / 4);
    let runs = 0;
    let inRun = false;
    for (const { value } of points) {
      const isNumeric = Number.isFinite(value);
      if (isNumeric && !inRun) runs += 1;
      if (runs > bucketLimit) break;
      inRun = isNumeric;
    }
    if (!runs) return [];
    // Reserve room to close a bucket at each gap whenever every run can fit.
    const splitAtGaps = runs <= bucketLimit;
    const bucketCount = splitAtGaps ? bucketLimit - runs + 1 : bucketLimit;
    const bucketSize = Math.ceil(points.length / bucketCount);
    const sampled = [];
    let previous = -1;
    let first = -1;
    let last = -1;
    let low = -1;
    let high = -1;
    const flush = () => {
      if (first < 0) return;
      for (const index of [first, low, high, last].sort((left, right) => left - right)) {
        if (index === previous) continue;
        // A missing state must still break the line when its run shares a bucket.
        for (let cursor = previous + 1; cursor < index; cursor += 1) {
          if (Number.isFinite(points[cursor].value)) continue;
          sampled.push(points[cursor]);
          break;
        }
        sampled.push(points[index]);
        previous = index;
      }
      first = -1;
    };
    let bucket = -1;
    for (let index = 0; index < points.length; index += 1) {
      const { value } = points[index];
      if (!Number.isFinite(value)) {
        if (splitAtGaps) flush();
        continue;
      }
      const nextBucket = Math.floor(index / bucketSize);
      if (nextBucket !== bucket) {
        flush();
        bucket = nextBucket;
      }
      if (first < 0) first = low = high = index;
      if (value < points[low].value) low = index;
      if (value > points[high].value) high = index;
      last = index;
    }
    flush();
    return sampled;
  }

  _historyGraphHtml(config, seriesByEntity, start, end, overview = false, statistics = null) {
    const series = config.entities.map((entry) => {
      const rows = seriesByEntity[entry.entity];
      return {
        name: entry.name,
        hasSource: Boolean(entry.entity),
        color: HISTORY_COLORS[entry.phase] || "var(--primary-color,#03a9d9)",
        ...(statistics ? this._statisticsSeries(rows, statistics.boundaries)
          : { runs: this._historyRuns(this._historySamplePoints(rows || [])) }),
      };
    }).filter((entry) => statistics || entry.runs.length);
    const values = series.flatMap(({ runs }) => runs.flatMap((run) =>
      run.flatMap((point) => statistics ? [point.min, point.max] : [point.value])));
    const unitEntity = config.entities.find((entry) =>
      this._hass?.states?.[entry.entity]?.attributes?.unit_of_measurement);
    const unit = this._displayUnit(this._hass?.states?.[unitEntity?.entity]
      ?.attributes?.unit_of_measurement || "");
    const coverage = statistics ? this._statisticsCoverage(series, statistics) : "";
    if (!values.length) {
      return '<article class="history-direct-card"><div class="history-chart-head"><h3>' +
        escapeHtml(config.title) + '</h3></div><div class="history-empty">Нет записей за выбранный период</div>' +
        coverage + '</article>';
    }
    const lowest = Math.min(...values);
    const highest = Math.max(...values);
    const padding = highest === lowest ? Math.max(Math.abs(highest) * .03, 1) : (highest - lowest) * .08;
    const minimum = lowest - padding;
    const maximum = highest + padding;
    const startTime = start.getTime();
    const timeSpan = Math.max(1, end.getTime() - startTime);
    const valueSpan = Math.max(1e-9, maximum - minimum);
    const precision = statistics ? 2 : 1;
    const x = (time) => (34 + Math.max(0, Math.min(1, (time - startTime) / timeSpan)) * 582).toFixed(precision);
    const y = (value) => (18 + (1 - (value - minimum) / valueSpan) * 146).toFixed(precision);
    const polylines = series.flatMap((entry) => entry.runs.map((run) => {
      const points = run.flatMap((point) => statistics
        ? [x(point.time) + "," + y(point.value), x(point.end) + "," + y(point.value)]
        : [x(point.time) + "," + y(point.value)]);
      if (points.length === 1) {
        const [cx, cy] = points[0].split(",");
        return '<circle cx="' + cx + '" cy="' + cy + '" r="3" fill="' + entry.color + '"></circle>';
      }
      return '<polyline points="' + points.join(" ") + '" fill="none" stroke="' + entry.color +
        '" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"></polyline>';
    })).join("");
    const bands = statistics ? series.map(({ color, runs }) => {
      const path = runs.flatMap((run) => run.map(({ time, end, min, max }) =>
        `M${x(time)} ${y(max)}H${x(end)}V${y(min)}H${x(time)}Z`)).join("");
      return path ? '<path class="history-range-band" d="' + path + '" fill="' + color + '"></path>' : "";
    }).join("") : "";
    const legend = series.map((entry) => '<span><i style="--history-color:' + entry.color +
      '"></i>' + escapeHtml(entry.name) + '</span>').join("");
    const heading = '<div class="history-chart-head"><h3>' +
        escapeHtml(config.title) + '</h3><span>' + escapeHtml(this._historyValue(lowest, unit)) +
      ' — ' + escapeHtml(this._historyValue(highest, unit)) + '</span></div>';
    const scale = [maximum, (minimum + maximum) / 2, minimum].map((value) =>
      '<span>' + escapeHtml(this._historyValue(value, unit)) + '</span>').join("");
    const legendHtml = '<div class="history-legend">' + legend + '</div>';
    const dateLabel = statistics ? this._statisticsDateFormat(statistics).format : (value) => this._historyDateLabel(value);
    return '<article class="history-direct-card">' + (overview ? legendHtml : heading) +
      '<div class="history-plot"><div class="history-scale" aria-hidden="true">' + scale + '</div>' +
      '<svg viewBox="34 0 582 182" preserveAspectRatio="none" role="img" aria-label="' +
      escapeHtml(config.title) + '"><line x1="34" y1="18" x2="616" y2="18" class="history-grid-line"></line>' +
      '<line x1="34" y1="91" x2="616" y2="91" class="history-grid-line"></line>' +
      '<line x1="34" y1="164" x2="616" y2="164" class="history-grid-line"></line>' + bands + polylines +
      '</svg></div><div class="history-time"><span>' + escapeHtml(dateLabel(start)) +
      '</span><span>' + escapeHtml(dateLabel(end)) + '</span></div>' +
      (statistics ? '<p class="history-stat-note">Линия — среднее, полоса — мин./макс.' +
          (statistics.period === "day" ? " Суточная сводка может включать только часть часов дня." : "") +
          '</p>' + coverage
        : overview ? "" : legendHtml) + '</article>';
  }

  _statisticsDateFormat({ period, timeZone }) {
    return new Intl.DateTimeFormat(this._hass?.locale?.language || "ru", {
      timeZone, day: "2-digit", month: "2-digit", year: "numeric",
      ...(period === "hour" ? { hour: "2-digit", minute: "2-digit" } : {}),
    });
  }

  _statisticsCoverage(series, statistics) {
    const total = statistics.boundaries.length - 1;
    const unit = statistics.period === "hour" ? "ч" : "дн.";
    const dates = this._statisticsDateFormat(statistics);
    const label = (time) => escapeHtml(dates.format(time));
    const phases = series.map(({ name, color, hasSource, covered, gaps }) => {
      const summary = '<i style="--history-color:' + color + '"></i>' + escapeHtml(name) +
        ' · ' + covered + ' из ' + total + ' ' + unit + ' с данными';
      if (!gaps.length || !hasSource) return '<div class="history-stat-full">' + summary +
        (hasSource ? "" : " · Нет источника") + '</div>';
      const ranges = gaps.map(({ start, end }) =>
        '<li>С ' + label(start) + ' до ' + label(end) + '</li>').join("");
      return '<details><summary>' + summary + ' · Пропуски</summary><ul>' + ranges + '</ul></details>';
    }).join("");
    return '<div class="history-stat-coverage">' + phases + '</div>';
  }

  _historyRuns(points) {
    const runs = [];
    let run = [];
    for (const point of points) {
      if (Number.isFinite(point.value)) {
        run.push(point);
      } else if (run.length) {
        runs.push(run);
        run = [];
      }
    }
    if (run.length) runs.push(run);
    return runs;
  }

  _historyValue(value, unit) {
    const digits = unit === "Вт" ? 0 : 1;
    return new Intl.NumberFormat(this._hass?.locale?.language || "ru", {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    }).format(value) + (unit ? " " + unit : "");
  }

  _historyDateLabel(value) {
    return new Intl.DateTimeFormat(this._hass?.locale?.language || "ru", {
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    }).format(value);
  }

  _historyCardConfigs(period) {
    const entityList = (map, prefix) => PHASES
      .map((phase) => ({
        entity: map[phase] && !this._isGenerationEntity(map[phase]) ? map[phase] : null,
        name: prefix + " " + phase,
        phase,
      }))
      .filter(({ entity }) => entity || period.statistics);
    const afterRelated = (kind) => Object.fromEntries(
      PHASES.map((phase) => [phase, this._relatedAfterEntity(phase, kind)])
    );
    const graph = (title, entities) => ({ title, entities, hours: period.hours });
    const configs = {};
    const addGraph = (id, title, entities) => {
      if (entities.length) configs[id] = graph(title, entities);
    };
    addGraph("before-voltage", "Напряжение", entityList(ENTITY_MAP.before, "Фаза"));
    addGraph("before-current", "Ток", entityList(ENTITY_MAP.current, "Фаза"));
    addGraph("before-power", "Мощность", entityList(ENTITY_MAP.power, "Фаза"));
    addGraph("after-voltage", "Напряжение", entityList(ENTITY_MAP.after, "Фаза"));
    addGraph("after-current", "Ток", entityList(afterRelated("current"), "Фаза"));
    addGraph("after-power", "Мощность", entityList(afterRelated("power"), "Фаза"));
    if (this._lineEntity() || period.statistics) {
      configs["line-voltage"] = graph("Напряжение", [{
        entity: this._lineEntity() || null,
        name: "UPS Котёл",
      }]);
    }
    return configs;
  }

  _entitySort(left, right) {
    const leftName = this._hass?.states?.[left]?.attributes?.friendly_name || left;
    const rightName = this._hass?.states?.[right]?.attributes?.friendly_name || right;
    return String(leftName).localeCompare(String(rightName), this._hass?.locale?.language || "ru");
  }

  _diagnosticsGroups() {
    const knownBefore = [
      ...Object.values(ENTITY_MAP.before),
      ...Object.values(ENTITY_MAP.current),
      ...Object.values(ENTITY_MAP.power),
      ENTITY_MAP.meterOnline,
      ENTITY_MAP.phaseLoss,
    ];
    const groups = [
      {
        title: "Входной измеритель",
        subtitle: "Все состояния и атрибуты сущностей, формирующих контроль до LIDER.",
        showConnectionStatus: true,
        ids: [...knownBefore, ...(this._diagnosticEntities.before || [])],
      },
      ...["A", "B", "C"].map((phase) => ({
        title: "После LIDER · фаза " + phase,
        subtitle: "Полный raw-набор контрольного устройства этой фазы.",
        ids: [
          ENTITY_MAP.after[phase],
          this._relatedAfterEntity(phase, "current"),
          this._relatedAfterEntity(phase, "power"),
          ...(this._diagnosticEntities.after?.[phase] || []),
        ],
      })),
      {
        title: "Неотключаемая линия · UPS Котёл",
        subtitle: "Все найденные диагностические сущности устройства Stark SolarPower.",
        ids: [this._lineEntity(), ...(this._diagnosticEntities.line || [])],
      },
    ];
    return groups.map((group) => ({
      ...group,
      ids: [...new Set(group.ids.filter((entityId) => entityId && this._hass?.states?.[entityId]))]
        .sort((left, right) => this._entitySort(left, right)),
    }));
  }

  _diagnosticValue(value) {
    if (value === undefined) return "—";
    if (value === null) return "null";
    if (["string", "number", "boolean"].includes(typeof value)) return String(value);
    try {
      return JSON.stringify(value);
    } catch (_err) {
      return String(value);
    }
  }

  _rawRow(label, value, className = "") {
    return '<div class="raw-row' + (className ? ' ' + className : '') + '"><span>' +
      escapeHtml(label) + '</span><strong>' + escapeHtml(this._diagnosticValue(value)) + '</strong></div>';
  }

  _rawEntity(entityId) {
    const state = this._hass?.states?.[entityId];
    if (!state) return "";
    const attrs = state.attributes || {};
    const name = attrs.friendly_name || entityId;
    const attrRows = Object.keys(attrs)
      .sort((left, right) => left.localeCompare(right, this._hass?.locale?.language || "ru"))
      .map((key) => this._rawRow(key, attrs[key]))
      .join("");
    const context = state.context || {};
    const contextRows = [
      ["context.id", context.id],
      ["context.parent_id", context.parent_id],
      ["context.user_id", context.user_id],
    ].filter(([, value]) => value !== undefined && value !== null)
      .map(([key, value]) => this._rawRow(key, value))
      .join("");
    return '<article class="raw-entity" data-entity="' + escapeHtml(entityId) +
      '" role="button" tabindex="0" aria-label="' + escapeHtml(name) + '">' +
      '<div class="raw-entity-head"><div><h3>' + escapeHtml(name) + '</h3><code>' +
      escapeHtml(entityId) + '</code></div><ha-icon icon="mdi:chevron-right"></ha-icon></div>' +
      '<div class="raw-list">' +
      this._rawRow("state", state.state, "raw-state") +
      this._rawRow("last_changed", state.last_changed) +
      this._rawRow("last_updated", state.last_updated) +
      this._rawRow("last_reported", state.last_reported) +
      contextRows + attrRows + '</div></article>';
  }

  _diagnosticsView() {
    const groups = this._diagnosticsGroups();
    return '<div class="diagnostics-page">' +
      groups.map((group) => '<section class="panel-card raw-group"><div class="section-head raw-group-head"><div><h2>' +
        escapeHtml(group.title) + '</h2><p>' + escapeHtml(group.subtitle) +
        '</p></div><span class="raw-count">' + group.ids.length + '</span></div>' +
        (group.showConnectionStatus ? this._connectionIndicators(true) : '') +
        (group.ids.length
          ? '<div class="raw-entities">' + group.ids.map((entityId) => this._rawEntity(entityId)).join("") + '</div>'
          : '<p class="raw-empty">Сущности пока не найдены.</p>') +
        '</section>').join("") +
      '</div>';
  }

  _lineView() {
    const lineEntity = this._lineEntity();
    return '<div class="page">' +
      '<section class="hero compact"><div><span class="eyebrow">ОТДЕЛЬНЫЙ ОБЪЕКТ</span><h1>Неотключаемая линия</h1>' +
      '<p>После переключателя фаз; не является четвёртой фазой</p></div>' +
      this._entityBadge(lineEntity, "quality") + '</section>' +
      '<section class="panel-card line-focus">' +
        this._metricCard("Входное напряжение UPS Котёл", lineEntity, "quality", true) +
        '<p>Источник: вход UPS Котёл · Stark SolarPower.</p>' +
      '</section>' +
      this._diagnosticSection("Диагностика UPS Котёл", this._diagnosticEntities.line, [lineEntity]) +
      '<section class="thresholds"><h2>Граничные значения</h2>' +
      '<p>Норма 210–230 В · внимание 205–210 / 230–235 В · существенно 198–205 / 235–242 В · авария &lt;198 / &gt;242 В.</p></section>' +
    '</div>';
  }

  _lineCard() {
    const lineEntity = this._lineEntity();
    return '<section class="panel-card line-card">' +
      '<div><h2>Неотключаемая линия</h2>' +
      '<p>Вход ИБП «Котёл» · Stark SolarPower</p></div>' +
      this._metricCard("Напряжение", lineEntity, "quality") +
    '</section>';
  }

  _lineEntity() {
    return this._lineEntityId;
  }

  _metricCard(label, entityId, policy, large = false) {
    const reading = this._reading(entityId);
    const inputAvailable = policy !== "before" || this._inputTelemetryState() === "ok";
    const available = reading.available && inputAvailable;
    const severity = available ? this._readingSeverity(reading, policy) : "unavailable";
    const entityAttr = entityId ? ' data-entity="' + entityId + '"' : '';
    return '<button class="metric ' + severity + (large ? ' large' : '') + '"' + entityAttr + '>' +
      '<span class="metric-label">' + label + '</span>' +
      '<strong>' + (available ? this._voltageText(reading) : 'Нет данных') + '</strong>' +
      '<small>' + this._severityLabel(severity) + '</small>' +
    '</button>';
  }

  _diagnosticSection(title, entityIds, excluded = []) {
    const excludedSet = new Set(excluded.filter(Boolean));
    const entities = [...new Set(entityIds || [])]
      .filter((entityId) => !excludedSet.has(entityId) && !this._isGenerationEntity(entityId) &&
        this._hass?.states?.[entityId]);
    if (!entities.length) return '';
    return '<section class="panel-card diagnostic-section">' +
      '<div class="section-head"><h2>' + title + '</h2></div>' +
      '<div class="diagnostic-grid">' + entities.map((entityId) => this._diagnosticCard(entityId)).join('') + '</div>' +
    '</section>';
  }

  _diagnosticCard(entityId, explicitLabel = null) {
    const state = this._hass?.states?.[entityId];
    const label = explicitLabel || state?.attributes?.friendly_name ||
      entityId.split('.')[1].replaceAll('_', ' ');
    return '<button class="diagnostic-metric" data-entity="' + entityId + '">' +
      '<span>' + label + '</span><strong>' + this._stateText(entityId) + '</strong>' +
    '</button>';
  }

  _isGenerationEntity(entityId) {
    if (!entityId) return false;
    const friendlyName = this._hass?.states?.[entityId]?.attributes?.friendly_name || "";
    return /produced|production|generated|generation|export|reverse|returned|feed.?in|обратн|произвед|генерац|выработ|отдач/i
      .test(entityId + " " + friendlyName);
  }

  _stateText(entityId, includeQuality = true) {
    const state = this._displayState(entityId);
    if (!state || ["unknown", "unavailable", "none", ""].includes(String(state.state).toLowerCase())) {
      return 'Нет данных';
    }
    if (entityId.startsWith('binary_sensor.')) {
      return state.state === 'on' ? 'Да' : 'Нет';
    }
    const value = Number(state.state);
    const unit = this._displayUnit(state.attributes?.unit_of_measurement);
    if (Number.isFinite(value)) {
      const digits = unit === 'Вт' || unit === '%' ? 0 : 1;
      const text = new Intl.NumberFormat(this._hass?.locale?.language || 'ru', {
        minimumFractionDigits: digits,
        maximumFractionDigits: digits,
      }).format(value) + (unit ? ' ' + unit : '');
      return text + (includeQuality && this._stateQuality(state) === "stale" ? ' · устарело' : '');
    }
    return String(state.state);
  }

  _displayUnit(unit) {
    const source = String(unit || '').trim();
    return {
      V: 'В',
      A: 'А',
      W: 'Вт',
      Hz: 'Гц',
    }[source] || source;
  }

  _groupBadge(entities, policy) {
    const severity = policy === "before"
      ? this._beforeSeverity(entities)
      : this._groupSeverity(entities, policy);
    return '<span class="badge ' + severity + '">' + this._severityLabel(severity) + '</span>';
  }

  _entityBadge(entityId, policy) {
    const reading = this._reading(entityId);
    const severity = this._readingSeverity(reading, policy);
    return '<span class="badge ' + severity + '">' + this._severityLabel(severity) + '</span>';
  }

  _reading(entityId) {
    const state = this._displayState(entityId);
    if (!state || ["unknown", "unavailable", "none", ""].includes(String(state.state).toLowerCase())) {
      return { available: false, value: null, quality: "unavailable", reportedAt: null };
    }
    const value = Number(state.state);
    const reportedAt = state._nikasTelemetryReportedAt ?? this._stateReportedAt(state);
    return Number.isFinite(value)
      ? {
          available: true,
          value,
          quality: this._stateQuality(state),
          reportedAt,
        }
      : { available: false, value: null, quality: "unavailable", reportedAt: null };
  }

  _stateQuality(state) {
    if (state?._nikasTelemetryQuality === "stale") return "stale";
    const reportedAt = state?._nikasTelemetryReportedAt ?? this._stateReportedAt(state);
    return Number.isFinite(reportedAt) && Date.now() - reportedAt > this._staleAfterMs()
      ? "stale"
      : "current";
  }

  _readingSeverity(reading, policy) {
    if (!reading.available) return "unavailable";
    if (reading.quality === "stale") return "stale";
    return this._severity(reading.value, policy);
  }

  _voltageText(reading) {
    if (!reading.available) return "Нет данных";
    return this._number(reading.value) + " В";
  }

  _severity(value, policy) {
    if (policy === "before") {
      if (value < 125 || value > 275) return "emergency";
      if (value < 135 || value > 265) return "significant";
      if (value < 150) return "attention";
      return "normal";
    }
    if (value < 198 || value > 242) return "emergency";
    if (value < 205 || value > 235) return "significant";
    if (value < 210 || value > 230) return "attention";
    return "normal";
  }

  _severityLabel(severity) {
    return {
      normal: "Норма",
      attention: "Внимание",
      significant: "Существенное отклонение",
      emergency: "Авария",
      stale: "Данные устарели",
      unavailable: "Нет данных",
    }[severity] || "Нет данных";
  }

  _worst(values) {
    for (const severity of ["emergency", "significant", "attention", "unavailable", "stale", "normal"]) {
      if (values.includes(severity)) return severity;
    }
    return "unavailable";
  }

  _connectionState() {
    const meter = this._binaryState(ENTITY_MAP.meterOnline);
    if (meter === "on") return "local";
    if (meter === "off") return "offline";
    return "unknown";
  }

  _connectionIndicators(detailed = false, connection = this._connectionState(), freshness = this._telemetryFreshness()) {
    const status = CONNECTION_STATUS[connection];
    const freshnessLabel = 'Свежесть входных напряжений: ' + freshness.label;
    return '<div class="connection-status' + (detailed ? ' connection-status-detail' : '') +
      '" data-connection="' + connection + '" data-freshness="' + freshness.key + '">' +
      '<button class="connection-icon" type="button" data-entity="' + ENTITY_MAP.meterOnline +
        '" aria-label="' + status.label + '" title="' + status.label + '">' +
        '<ha-icon icon="' + status.icon + '" aria-hidden="true"></ha-icon>' +
        (detailed ? '<span class="status-caption">' + status.label + '</span>' : '') +
      '</button>' +
      '<span class="freshness-indicator" role="img" aria-label="' + freshnessLabel + '" title="' + freshnessLabel + '">' +
        '<span class="freshness-icon" aria-hidden="true"><ha-icon icon="' + FRESHNESS_ICONS[freshness.key] + '"></ha-icon>' +
        '<span class="freshness-question"' + (freshness.key === "unknown" ? '' : ' hidden') + ' aria-hidden="true">?</span></span>' +
        (detailed ? '<span class="status-caption">' + freshness.label + '</span>' : '') +
      '</span></div>';
  }

  _telemetryFreshness() {
    const readings = this._requiredVoltageEntityIds().map((entityId) => this._reading(entityId));
    if (readings.some((reading) => !reading.available || !Number.isFinite(reading.reportedAt))) {
      return { key: "unknown", label: "Нет данных" };
    }
    if (readings.some((reading) => reading.quality === "stale" ||
        Date.now() - reading.reportedAt > this._staleAfterMs())) {
      return { key: "stale", label: "Данные устарели" };
    }
    return { key: "fresh", label: "Данные актуальны" };
  }

  _staleAfterMs() {
    const candidates = [ENTITY_MAP.meterOnline, ...Object.values(ENTITY_MAP.before)]
      .map((entityId) => this._pollPeriodFromState(this._hass?.states?.[entityId]))
      .filter(Number.isFinite);
    const pollPeriod = candidates.length ? Math.min(...candidates) : DEFAULT_POLL_PERIOD_MS;
    return pollPeriod * STALE_PERIOD_MULTIPLIER;
  }

  _pollPeriodFromState(state) {
    if (!state?.attributes) return NaN;
    for (const key of ["scan_interval", "poll_interval", "update_interval"]) {
      const raw = state.attributes[key];
      if (typeof raw === "number" && raw > 0) return raw * 1000;
      const match = String(raw || "").match(/^(\d+(?:\.\d+)?)\s*(ms|s|sec|seconds?|min|minutes?)?$/i);
      if (!match) continue;
      const value = Number(match[1]);
      const unit = (match[2] || "s").toLowerCase();
      return value * (unit === "ms" ? 1 : unit.startsWith("min") ? 60_000 : 1000);
    }
    return NaN;
  }

  _telemetryEntityIds() {
    return [...new Set([
      ...Object.values(ENTITY_MAP.before),
      ...Object.values(ENTITY_MAP.current),
      ...Object.values(ENTITY_MAP.power),
    ])];
  }

  _requiredVoltageEntityIds() {
    return Object.values(ENTITY_MAP.before);
  }

  _displayState(entityId) {
    const live = this._hass?.states?.[entityId];
    if (live && !["unknown", "unavailable", "none", ""]
      .includes(String(live.state).toLowerCase())) return {
        ...live,
        _nikasTelemetryQuality: "current",
        _nikasTelemetryReportedAt: this._stateReportedAt(live),
      };
    const snapshot = this._telemetrySnapshot.values?.[entityId];
    return snapshot ? {
      state: snapshot.state,
      attributes: { unit_of_measurement: snapshot.unit || "" },
      last_reported: snapshot.reportedAt ? new Date(snapshot.reportedAt).toISOString() : null,
      _nikasTelemetryQuality: "stale",
      _nikasTelemetryReportedAt: Number(snapshot.reportedAt) || null,
    } : live;
  }

  _stateReportedAt(state) {
    const timestamp = Date.parse(state?.last_reported || state?.last_updated || "");
    return Number.isFinite(timestamp) ? timestamp : null;
  }

  _captureTelemetrySnapshot() {
    if (this._connectionState() !== "local") return;
    let changed = false;
    let updatedAt = this._telemetrySnapshot.updatedAt || 0;
    const values = { ...this._telemetrySnapshot.values };
    for (const entityId of this._telemetryEntityIds()) {
      const state = this._hass?.states?.[entityId];
      if (!state || ["unknown", "unavailable", "none", ""]
        .includes(String(state.state).toLowerCase())) continue;
      const reportedAt = this._stateReportedAt(state);
      if (!reportedAt) continue;
      const nextValue = {
        state: String(state.state),
        unit: state.attributes?.unit_of_measurement || "",
        reportedAt,
      };
      const previous = values[entityId];
      values[entityId] = nextValue;
      updatedAt = Math.max(updatedAt, reportedAt);
      changed = changed || !previous || previous.state !== nextValue.state ||
        previous.unit !== nextValue.unit || previous.reportedAt !== nextValue.reportedAt;
    }
    if (!changed) return;
    this._telemetrySnapshot = { updatedAt, values };
    localStorage.setItem(TELEMETRY_SNAPSHOT_KEY, JSON.stringify(this._telemetrySnapshot));
  }

  _groupSeverity(entities, policy) {
    return this._worst(Object.values(entities).map((entity) => this._entitySeverity(entity, policy)));
  }

  _beforeSeverity(entities) {
    const telemetry = this._inputTelemetryState();
    if (telemetry === "unavailable") return "unavailable";
    if (telemetry === "phase-loss") return "emergency";
    return this._groupSeverity(entities, "before");
  }

  _inputTelemetryState() {
    const connection = this._connectionState();
    const phaseLoss = this._binaryState(ENTITY_MAP.phaseLoss);
    if (phaseLoss === "on") return "phase-loss";
    if (connection === "unknown") return "unavailable";
    return "ok";
  }

  _binaryState(entityId) {
    const state = this._hass?.states?.[entityId];
    if (!state) return null;
    const value = String(state.state).toLowerCase();
    return ["on", "off"].includes(value) ? value : null;
  }

  _entitySeverity(entity, policy) {
    const reading = this._reading(entity);
    return this._readingSeverity(reading, policy);
  }

  _number(value) {
    return new Intl.NumberFormat(this._hass?.locale?.language || "ru", {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    }).format(value);
  }

  _touchStart(event) {
    const touches = event.touches;
    if (touches.length === 2) {
      event.preventDefault();
      this._suppressClicksUntil = Date.now() + 500;
      if (this._zoom.scale <= 1.03) {
        this._zoom.x = 0;
        this._zoom.y = -this._viewport.scrollTop;
        this._viewport.scrollTo({ left: 0, top: 0 });
      }
      const center = this._center(touches);
      this._gesture = {
        kind: "pinch",
        distance: this._distance(touches),
        scale: this._zoom.scale,
        worldX: (center.x - this._zoom.x) / this._zoom.scale,
        worldY: (center.y - this._zoom.y) / this._zoom.scale,
        moved: false,
        started: performance.now(),
      };
    } else if (touches.length === 1 && this._zoom.scale > 1.03 && this._canPan()) {
      this._gesture = {
        kind: "pan",
        startX: touches[0].clientX,
        startY: touches[0].clientY,
        x: this._zoom.x,
        y: this._zoom.y,
        moved: false,
      };
    } else {
      this._gesture = null;
    }
  }

  _touchMove(event) {
    if (!this._gesture) return;
    if (event.touches.length === 2 && this._gesture.kind === "pinch") {
      event.preventDefault();
      const center = this._center(event.touches);
      const ratio = this._distance(event.touches) / Math.max(this._gesture.distance, 1);
      const scale = this._clamp(this._gesture.scale * ratio, 0.75, 2);
      this._zoom.scale = scale;
      this._zoom.x = center.x - this._gesture.worldX * scale;
      this._zoom.y = center.y - this._gesture.worldY * scale;
      this._gesture.moved = Math.abs(ratio - 1) > 0.02;
      this._applyTransform();
    } else if (event.touches.length === 1 && this._gesture.kind === "pan") {
      event.preventDefault();
      const dx = event.touches[0].clientX - this._gesture.startX;
      const dy = event.touches[0].clientY - this._gesture.startY;
      this._zoom.x = this._gesture.x + dx;
      this._zoom.y = this._gesture.y + dy;
      this._gesture.moved = Math.abs(dx) + Math.abs(dy) > 6;
      this._applyTransform();
    }
  }

  _touchEnd(event) {
    if (event.touches.length > 0) return;
    const gesture = this._gesture;
    if (!gesture) return;
    if (gesture.kind === "pinch") {
      const now = performance.now();
      if (!gesture.moved && now - gesture.started < 280) {
        if (now - this._lastTwoTap < 380) {
          this._resetZoom();
          this._lastTwoTap = 0;
        } else {
          this._lastTwoTap = now;
        }
      } else if (this._zoom.scale >= 0.97 && this._zoom.scale <= 1.03) {
        this._lastTwoTap = 0;
        this._resetZoom();
      } else {
        this._lastTwoTap = 0;
        this._saveZoom();
      }
      this._suppressClicksUntil = Date.now() + 500;
    } else {
      this._saveZoom();
      if (gesture.moved) this._suppressClicksUntil = Date.now() + 350;
    }
    this._gesture = null;
  }

  _resetZoom() {
    this._zoom = { scale: 1, x: 0, y: 0 };
    this._viewport?.scrollTo({ left: 0, top: 0, behavior: "smooth" });
    this._applyTransform();
    this._saveZoom();
    this._toast.classList.add("show");
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => this._toast.classList.remove("show"), 1100);
  }

  _saveZoom() {
    localStorage.setItem(ZOOM_KEY, JSON.stringify(this._zoom));
  }

  _applyTransform() {
    if (!this._canvas) return;
    const scale = this._zoom.scale;
    const viewportWidth = Math.max(1, this._viewport.clientWidth);
    const viewportHeight = Math.max(1, this._viewport.clientHeight);
    const contentWidth = Math.max(1, this._canvas.offsetWidth);
    const contentHeight = Math.max(1, this._canvas.scrollHeight);
    const scaledWidth = contentWidth * scale;
    const scaledHeight = contentHeight * scale;

    if (Math.abs(scale - 1) < 0.001) {
      this._zoom.scale = 1;
      this._zoom.x = 0;
      this._zoom.y = 0;
    } else {
      this._zoom.x = scaledWidth <= viewportWidth
        ? (viewportWidth - scaledWidth) / 2
        : Math.min(0, Math.max(viewportWidth - scaledWidth, this._zoom.x));
      this._zoom.y = scaledHeight <= viewportHeight
        ? 0
        : Math.min(0, Math.max(viewportHeight - scaledHeight, this._zoom.y));
    }

    const zoomed = this._zoom.scale > 1.03;
    this._viewport.classList.toggle("zoomed", zoomed);
    this._canvas.style.transform =
      "translate3d(" + this._zoom.x + "px," + this._zoom.y + "px,0) scale(" + this._zoom.scale + ")";
  }

  _canPan() {
    if (!this._viewport || !this._canvas || this._zoom.scale <= 1.03) return false;
    return this._canvas.offsetWidth * this._zoom.scale > this._viewport.clientWidth + 1 ||
      this._canvas.scrollHeight * this._zoom.scale > this._viewport.clientHeight + 1;
  }

  _center(touches) {
    const rect = this._viewport.getBoundingClientRect();
    return {
      x: (touches[0].clientX + touches[1].clientX) / 2 - rect.left,
      y: (touches[0].clientY + touches[1].clientY) / 2 - rect.top,
    };
  }

  _distance(touches) {
    return Math.hypot(
      touches[1].clientX - touches[0].clientX,
      touches[1].clientY - touches[0].clientY
    );
  }

  _clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  _styles() {
    return [
      ":host{position:relative;display:block;inline-size:100%;block-size:100%;min-inline-size:0;min-block-size:0;overflow:hidden;overscroll-behavior:none;font-family:var(--paper-font-body1_-_font-family,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif);color:var(--primary-text-color,#17191c);background:var(--primary-background-color,#f5f6f8)}",
      "*{box-sizing:border-box}",
      "button{font:inherit;color:inherit}",
      ".app{position:absolute;inset:0;display:grid;container:nikas-panel / inline-size;grid-template-rows:calc(60px + env(safe-area-inset-top,0px)) minmax(0,1fr) calc(64px + env(safe-area-inset-bottom,0px));width:100%;height:100%;min-width:0;min-height:0;overflow:hidden;overscroll-behavior:none;background:var(--primary-background-color,#f5f6f8)}",
      ".app{--lider-card:var(--card-background-color,#fff);--lider-text:var(--primary-text-color,#17191c);--lider-secondary:color-mix(in srgb,var(--secondary-text-color,#4c5965) 84%,var(--lider-text));--lider-good:#2e6e32;--lider-warning:#8d5100;--lider-significant:#a44300;--lider-error:#b3261e;--lider-unknown:#59636d;--refresh-arrow:#000;--refresh-surface:#fff}",
      ".app[data-color-mode=dark]{--lider-card:var(--card-background-color,#202428);--lider-text:var(--primary-text-color,#eaeff4);--lider-secondary:color-mix(in srgb,var(--secondary-text-color,#b8bec6) 84%,var(--lider-text));--lider-good:#81c784;--lider-warning:#ffc46b;--lider-significant:#ffab70;--lider-error:#ff8a80;--lider-unknown:#a6aeb7;--refresh-arrow:#fff;--refresh-surface:color-mix(in srgb,var(--lider-card) 8%,#1c1c1c)}",
      ".header{position:relative;z-index:20;min-width:0;min-height:0;padding:env(safe-area-inset-top,0px) calc(12px + env(safe-area-inset-right,0px)) 0 calc(12px + env(safe-area-inset-left,0px));display:grid;grid-template-columns:52px minmax(0,1fr) 52px;align-items:center;background:color-mix(in srgb,var(--primary-background-color,#f5f6f8) 97%,transparent);border-bottom:1px solid color-mix(in srgb,var(--divider-color,#dfe3e8) 70%,transparent);backdrop-filter:blur(18px) saturate(130%);-webkit-backdrop-filter:blur(18px) saturate(130%)}",
      ".title{text-align:center;display:grid;grid-template-columns:minmax(0,1fr);align-content:center;justify-items:center;line-height:1.08}",
      ".title-return{justify-self:center;width:min(360px,100%);min-width:0;height:52px;padding:5px 14px;border:1px solid color-mix(in srgb,var(--primary-color,#03a9d9) 12%,var(--divider-color,#dfe3e8));border-radius:16px;background:color-mix(in srgb,var(--primary-color,#03a9d9) 3%,var(--card-background-color,#fff));box-shadow:0 5px 16px rgba(23,45,76,.06);cursor:pointer}",
      ".title-return:active{background:color-mix(in srgb,var(--primary-color,#03a9d9) 13%,var(--card-background-color,#fff));border-color:color-mix(in srgb,var(--primary-color,#03a9d9) 42%,var(--divider-color,#dfe3e8));box-shadow:0 2px 7px rgba(23,45,76,.05)}",
      ".app[data-color-mode=light]{--lider-warm-surface:#f4f1ee;--lider-warm-edge:#d8d3cd}",
      ".app[data-color-mode=light]:not([data-layout=wide]) .title-return{background:var(--lider-warm-surface);border-color:var(--lider-warm-edge)}",
      ".compact-title,.title-indicators{display:flex;align-items:center;justify-content:center;min-width:0;gap:6px}",
      ".title-indicators{gap:4px;color:var(--lider-unknown)}.title-indicators ha-icon{--mdc-icon-size:18px;width:18px;height:18px}",
      ".title-freshness{display:inline-flex;position:relative}.title-indicators[data-connection=local] .title-connection,.title-indicators[data-freshness=fresh] .title-freshness{color:var(--lider-good)}",
      ".title-indicators[data-connection=offline] .title-connection,.title-indicators[data-freshness=stale] .title-freshness{color:var(--lider-warning)}",
      ".title-return:focus-visible,.shell-button:focus-visible,.connection-icon:focus-visible{outline:2px solid var(--primary-color,#03a9d9);outline-offset:2px}",
      ".title strong{display:block;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:22px;font-weight:700}",
      ".title small{display:block;max-width:100%;white-space:nowrap;font-size:clamp(11px,calc((100cqi - 150px) * .057),14px);font-weight:500;font-variant-numeric:tabular-nums;color:var(--secondary-text-color,#68737d)}",
      ".shell-button{width:44px;min-width:44px;height:44px;min-height:44px;margin:auto;padding:0;border:1px solid color-mix(in srgb,var(--divider-color,#dfe3e8) 72%,transparent);background:var(--card-background-color,#fff);border-radius:16px;display:grid;place-items:center;box-shadow:0 7px 20px rgba(23,45,76,.08)}",
      ".shell-button ha-icon{--mdc-icon-size:25px;width:25px;height:25px}",
      ".menu{justify-self:start;color:var(--primary-text-color,#17191c)}",
      ".refresh{justify-self:end;color:var(--refresh-arrow);background:var(--refresh-surface)}",
      ".refresh:disabled{opacity:1;cursor:progress}",
      ".refresh.refresh-busy ha-icon{animation:lider-refresh-spin 900ms linear infinite}",
      ".refresh.refresh-success{color:#43a047}",
      ".refresh.refresh-error{color:#e53935}",
      ".menu:active{background:color-mix(in srgb,var(--primary-color,#03a9d9) 10%,var(--card-background-color,#fff));color:var(--primary-color,#03a9d9)}",
      ".refresh-feedback{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}",
      ".refresh-feedback.visible{z-index:35;top:calc(66px + env(safe-area-inset-top,0px));right:calc(12px + env(safe-area-inset-right,0px));width:auto;height:auto;margin:0;padding:8px 12px;overflow:visible;clip-path:none;white-space:nowrap;border:1px solid color-mix(in srgb,var(--lider-error) 30%,var(--divider-color,#dfe3e8));border-radius:13px;background:color-mix(in srgb,var(--lider-error) 10%,var(--lider-card));box-shadow:0 5px 16px rgba(23,45,76,.08);color:var(--lider-error);font-size:12px;font-weight:700;pointer-events:none}",
      ".viewport{position:relative;z-index:1;min-width:0;min-height:0;overflow-x:hidden;overflow-y:auto;overscroll-behavior:none;touch-action:pan-y;-webkit-overflow-scrolling:touch;overflow-anchor:none}",
      ".viewport.zoomed{overflow:hidden;overscroll-behavior:none;touch-action:none}",
      ".canvas{width:100%;max-width:1280px;height:100%;min-height:100%;margin:0 auto;transform-origin:0 0;will-change:transform;padding:12px 12px 20px}",
      ".page{width:min(100%,760px);margin:0 auto;display:grid;gap:9px}",
      ".hero,.panel-card,.thresholds{border:1px solid var(--divider-color,#dfe3e8);background:var(--card-background-color,#fff);border-radius:22px;box-shadow:var(--ha-card-box-shadow,0 2px 8px rgba(0,0,0,.07))}",
      ".hero{min-height:110px;padding:16px;display:flex;align-items:center;justify-content:space-between;gap:12px}",
      ".hero.compact{min-height:80px;padding:12px 16px}",
      ".connection-status{position:relative;z-index:2;display:flex;align-items:center;gap:3px;--connection-color:var(--lider-unknown);--freshness-color:var(--lider-unknown)}",
      ".connection-status[data-connection=local]{--connection-color:var(--lider-good)}.connection-status[data-connection=offline]{--connection-color:var(--lider-warning)}",
      ".connection-status[data-freshness=fresh]{--freshness-color:var(--lider-good)}.connection-status[data-freshness=stale]{--freshness-color:var(--lider-warning)}",
      ".connection-icon,.freshness-indicator{display:inline-flex;align-items:center;justify-content:center;min-height:44px;gap:7px}",
      ".connection-icon{min-width:44px;padding:0;border:0;border-radius:12px;background:transparent;color:var(--connection-color);cursor:pointer}",
      ".freshness-indicator{min-width:30px;color:var(--freshness-color)}",
      ".connection-status ha-icon{--mdc-icon-size:22px;width:22px;height:22px;flex:none}",
      ".freshness-icon{position:relative;display:inline-flex}",
      ".freshness-question{position:absolute;bottom:-3px;right:-5px;min-width:13px;border-radius:50%;background:var(--lider-card);font-size:12px;font-weight:700;line-height:13px;text-align:center}",
      ".connection-status-detail{flex-wrap:wrap;column-gap:14px;font-size:13px;font-weight:600}",
      ".connection-status-detail .connection-icon{padding-inline:4px}",
      ".eyebrow{font-size:12px;letter-spacing:.1em;color:var(--secondary-text-color,#68737d);font-weight:750}",
      "h1,h2,p{margin:0}",
      "h1{font-size:25px;margin-top:5px}",
      "h2{font-size:17px}",
      ".hero-title h1{margin-top:0}",
      ".hero p,.line-card p,.line-focus p,.note{margin-top:7px;color:var(--secondary-text-color,#68737d);font-size:13px;line-height:1.4}",
      ".badge{padding:8px 11px;border-radius:999px;font-weight:750;font-size:12px;text-align:center;white-space:nowrap}",
      ".panel-card{padding:11px}",
      ".section-head{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:7px}",
      ".phase-grid,.detail-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}",
      ".phase-telemetry-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}",
      ".phase-telemetry-column{min-width:0;display:grid;grid-template-rows:auto repeat(3,minmax(68px,auto));gap:5px}",
      ".phase-telemetry-column h2{text-align:center;font-size:13px;line-height:1.2}",
      ".metric{min-width:0;min-height:76px;padding:7px 5px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;border:1px solid var(--divider-color,#dfe3e8);border-radius:15px;background:color-mix(in srgb,var(--secondary-text-color,#68737d) 5%,var(--card-background-color,#fff))}",
      ".metric.large{min-height:94px}",
      ".metric.phase-measurement{min-height:68px}",
      ".metric-label{color:var(--lider-secondary);font-size:12px}",
      ".metric strong{font-size:20px}",
      ".metric small{font-size:12px;line-height:1.2}",
      ".diagnostic-section{display:grid;gap:6px}",
      ".diagnostic-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}",
      ".diagnostic-metric{min-width:0;min-height:50px;border:1px solid var(--divider-color,#dfe3e8);border-radius:13px;background:color-mix(in srgb,var(--secondary-text-color,#68737d) 4%,var(--card-background-color,#fff));padding:6px 8px;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:2px;text-align:left}",
      ".diagnostic-metric span{width:100%;font-size:12px;color:var(--secondary-text-color,#68737d);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.diagnostic-metric strong{font-size:14px}",
      ".history-periods{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px}",
      ".history-periods button{min-width:0;min-height:44px;padding:6px 4px;font-size:12px;font-weight:700;line-height:1.15}",
      ".history-card-host{min-width:0}",
      ".history-group{display:grid;gap:8px;padding:11px}.history-group>h2{padding:2px 3px 1px;font-size:18px}",
      ".history-direct-card{min-width:0;padding:11px;border:1px solid var(--divider-color,#dfe3e8);border-radius:15px;background:var(--card-background-color,#fff);overflow:hidden}",
      ".history-chart-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px}.history-chart-head h3{margin:0;font-size:15px}.history-chart-head span{font-size:12px;font-weight:650;color:var(--secondary-text-color,#68737d);white-space:nowrap}",
      ".history-plot{height:182px;margin-top:7px;border-radius:11px;background:color-mix(in srgb,var(--primary-text-color,#17191c) 2.5%,var(--card-background-color,#fff));overflow:hidden}.history-plot svg{display:block;width:100%;height:100%}.history-grid-line{stroke:color-mix(in srgb,var(--divider-color,#dfe3e8) 80%,transparent);stroke-width:1}",
      ".history-time{display:flex;justify-content:space-between;gap:8px;margin-top:3px;color:var(--secondary-text-color,#68737d)}.history-time span{font-size:12px}",
      ".history-legend{display:flex;flex-wrap:wrap;gap:6px 12px;margin-top:7px}.history-legend span{display:flex;align-items:center;gap:5px;font-size:12px;font-weight:650;color:var(--secondary-text-color,#68737d)}.history-legend i{width:10px;height:10px;border-radius:50%;background:var(--history-color);flex:0 0 auto}",
      ".history-range-band{opacity:.26}.history-stat-note{margin:6px 0;color:var(--secondary-text-color);font-size:12px}",
      ".history-stat-coverage{display:grid;gap:3px;margin-top:6px;font-size:12px}.history-stat-coverage i{display:inline-block;width:8px;height:8px;margin-right:6px;border-radius:50%;background:var(--history-color)}",
      ".history-stat-coverage summary{cursor:pointer;min-height:44px;align-content:center;overflow-wrap:anywhere}.history-stat-coverage summary:focus-visible{outline:2px solid var(--primary-color);outline-offset:1px}.history-stat-coverage ul{margin:0 0 6px;padding-inline-start:24px}.history-stat-full{padding:4px 0}",
      ".history-empty{min-height:150px;margin-top:7px;display:grid;place-items:center;text-align:center;color:var(--secondary-text-color,#68737d);font-size:13px}",
      ".history-loading{min-height:150px;padding:18px;border:1px solid var(--divider-color,#dfe3e8);border-radius:20px;background:var(--card-background-color,#fff);display:grid;place-items:center;color:var(--secondary-text-color,#68737d);font-size:13px}",
      ".loading-page{min-height:100%;display:grid;grid-template-rows:minmax(420px,1fr) 124px auto;gap:12px}.loading-page>p{margin:0;text-align:center;color:var(--secondary-text-color,#68737d);font-size:13px;font-weight:600}.loading-skeleton{border:1px solid var(--divider-color,#dfe3e8);border-radius:24px;background:color-mix(in srgb,var(--primary-text-color,#17191c) 6%,var(--card-background-color,#fff))}.loading-scene{min-height:560px}.loading-line{min-height:124px}",
      ".line-card{display:grid;grid-template-columns:1fr 145px;align-items:center;gap:10px}",
      ".line-focus{display:grid;gap:7px;text-align:center}",
      ".thresholds{padding:11px}",
      ".thresholds p{margin-top:6px;color:var(--secondary-text-color,#68737d);font-size:13px;line-height:1.4}",
      ".note{text-align:center;padding:0 8px 10px}",
      ".diagnostics-page{display:grid;gap:8px;padding-block:0 8px}",
      ".overview-diagnostics{min-width:0;padding:0 12px;border-radius:14px;box-shadow:none}",
      ".overview-diagnostics>summary{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:44px;list-style:none;font-size:14px;font-weight:650;cursor:pointer}",
      ".overview-diagnostics>summary::-webkit-details-marker{display:none}.overview-diagnostics>summary ha-icon{--mdc-icon-size:20px}.overview-diagnostics[open]>summary ha-icon{transform:rotate(180deg)}",
      ".raw-group{padding:12px;display:grid;gap:9px}",
      ".raw-group-head{align-items:flex-start}.raw-group-head>div{min-width:0}.raw-group-head p{margin:3px 0 0;font-size:13px;line-height:1.35;color:var(--secondary-text-color,#68737d)}",
      ".raw-count{min-width:28px;height:28px;padding:0 7px;border:1px solid var(--divider-color,#dfe3e8);border-radius:999px;display:grid;place-items:center;font-size:12px;font-weight:750;color:var(--secondary-text-color,#68737d)}",
      ".raw-entities{display:grid;gap:8px}",
      ".raw-entity{min-width:0;border:1px solid var(--divider-color,#dfe3e8);border-radius:16px;background:color-mix(in srgb,var(--secondary-text-color,#68737d) 3%,var(--card-background-color,#fff));padding:10px;display:grid;gap:8px;cursor:pointer;outline:none}",
      ".raw-entity:focus-visible{border-color:var(--primary-color,#03a9d9);box-shadow:0 0 0 2px color-mix(in srgb,var(--primary-color,#03a9d9) 18%,transparent)}",
      ".raw-entity-head{display:flex;align-items:center;justify-content:space-between;gap:8px}.raw-entity-head>div{min-width:0}.raw-entity-head h3{margin:0;font-size:15px;line-height:1.25}.raw-entity-head code{display:block;margin-top:3px;font-size:12px;color:var(--secondary-text-color,#68737d);white-space:normal;overflow-wrap:anywhere}.raw-entity-head ha-icon{flex:0 0 auto;--mdc-icon-size:20px;color:var(--secondary-text-color,#68737d)}",
      ".raw-list{display:grid;border-top:1px solid color-mix(in srgb,var(--divider-color,#dfe3e8) 75%,transparent)}",
      ".raw-row{min-width:0;display:grid;grid-template-columns:minmax(108px,.8fr) minmax(0,1.4fr);gap:10px;padding:7px 2px;border-bottom:1px solid color-mix(in srgb,var(--divider-color,#dfe3e8) 55%,transparent)}",
      ".raw-row span{font-size:12px;color:var(--secondary-text-color,#68737d);overflow-wrap:anywhere}.raw-row strong{min-width:0;font-size:13px;font-weight:650;text-align:right;overflow-wrap:anywhere;word-break:break-word}.raw-state strong{font-size:15px;color:var(--primary-text-color,#17191c)}",
      ".raw-empty{margin:0;padding:8px 2px;font-size:13px;color:var(--secondary-text-color,#68737d)}",
      ".normal{--reading-tone:var(--lider-good)}",
      ".attention,.stale{--reading-tone:var(--lider-warning)}",
      ".significant{--reading-tone:var(--lider-significant)}",
      ".emergency{--reading-tone:var(--lider-error)}",
      ".unavailable{--reading-tone:var(--lider-unknown)}",
      ".normal,.attention,.stale,.significant,.emergency,.unavailable{color:var(--reading-tone);background:color-mix(in srgb,var(--reading-tone) 11%,var(--lider-card));border-color:color-mix(in srgb,var(--reading-tone) 30%,transparent)}",
      ".neutral{color:var(--primary-text-color,#17191c);background:color-mix(in srgb,var(--primary-color,#03a9d9) 6%,var(--card-background-color,#fff));border-color:color-mix(in srgb,var(--primary-color,#03a9d9) 18%,var(--divider-color,#dfe3e8))}",
      ".tabs{position:relative;z-index:20;min-width:0;min-height:0;padding:6px calc(6px + env(safe-area-inset-right,0px)) calc(6px + env(safe-area-inset-bottom,0px)) calc(6px + env(safe-area-inset-left,0px));display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:2px;background:var(--card-background-color,#fff);border-top:1px solid var(--divider-color,#dfe3e8);box-shadow:0 -5px 22px rgba(23,45,76,.08)}",
      ".tabs button{min-width:0;height:52px;padding:2px 3px 4px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;font-size:12px;font-weight:700;line-height:1;overflow:hidden}",
      ".tabs button ha-icon{--mdc-icon-size:26px;width:26px;height:26px;flex:0 0 26px}",
      ".tabs button small{display:block;flex:0 0 14px;max-width:100%;font-size:12px;font-weight:700;line-height:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      ".zoom-toast{position:absolute;z-index:40;left:50%;top:calc(68px + env(safe-area-inset-top));transform:translate(-50%,-12px);opacity:0;padding:8px 13px;border-radius:999px;background:rgba(30,34,38,.9);color:#fff;font-size:12px;transition:.2s;pointer-events:none}",
      ".zoom-toast.show{opacity:1;transform:translate(-50%,0)}",
      "@keyframes lider-refresh-spin{to{transform:rotate(360deg)}}",
      "@media (prefers-reduced-motion:reduce){.refresh.refresh-busy ha-icon{animation:none}.refresh.refresh-busy{box-shadow:inset 0 0 0 2px var(--primary-color,#03a9d9)}}",
      "@container nikas-panel (min-width:600px){.canvas{padding-inline:16px}}",
      "@container nikas-panel (min-width:1024px){.canvas{padding-inline:24px}}",
      "@container nikas-panel (max-width:420px){.canvas{padding:10px 10px 20px}.hero{padding:14px}.hero.compact{padding:10px 14px}.hero h1{font-size:22px}.metric strong{font-size:18px}.line-card{grid-template-columns:1fr 128px}.badge{white-space:normal}.raw-row{grid-template-columns:minmax(96px,.75fr) minmax(0,1.25fr)}}",
      "@container nikas-panel (max-width:359px){.header{grid-template-columns:48px minmax(0,1fr) 48px}.title-return{width:100%;padding-inline:8px}.title strong{font-size:20px}.title small{font-size:clamp(11px,calc((100cqi - 135px) * .055),12px)}}",
      ".desktop-brand{display:none}",
      ".app[data-layout=desktop]{grid-template-rows:calc(60px + env(safe-area-inset-top,0px)) 64px minmax(0,1fr)}",
      ".app[data-layout=wide]{grid-template-rows:calc(64px + env(safe-area-inset-top,0px)) minmax(0,1fr)}",
      ".app[data-layout=wide] .header{grid-template-columns:max-content minmax(0,1fr) 44px 44px;gap:12px;background:var(--lider-card)}",
      ".app[data-layout=wide] .title-return{position:relative;display:flex;align-items:center;width:auto;padding:0 3px;border:0;border-radius:8px;background:transparent;box-shadow:none}",
      ".app[data-layout=wide] .title-return:active{background:color-mix(in srgb,var(--lider-text) 8%,transparent)}",
      ".app[data-layout=wide] .compact-title{display:none}",
      ".app[data-layout=wide] #lider-version{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);pointer-events:none}",
      ".app[data-layout=wide] .desktop-brand{display:flex;align-items:center;gap:9px;font-size:clamp(15px,1.36cqi,20px);font-weight:750;white-space:nowrap;color:#000}",
      ".app[data-color-mode=dark] .desktop-brand{color:#fff}",
      ".desktop-brand ha-icon{display:grid;place-items:center;width:34px;height:34px;border-radius:8px;background:#4e606e;color:#fff;--mdc-icon-size:24px}",
      ".app[data-layout=wide] .shell-button{border-radius:8px;box-shadow:none}",
      ".app:is([data-layout=wide],[data-layout=desktop]) .tabs{border-block:0 1px solid var(--divider-color,#dfe3e8);padding-block:6px;box-shadow:none}",
      ".app[data-layout=wide] .tabs{align-self:stretch;align-items:center;gap:3px;padding:0 0 0 10px;border:0;border-inline-start:1px solid var(--divider-color,#dfe3e8);background:transparent}",
      ".app[data-layout=wide] .tabs button{flex-direction:row;gap:6px;padding:3px 4px;height:44px}",
      ".app[data-layout=wide] .tabs button ha-icon{--mdc-icon-size:19px;width:19px;height:19px;flex:0 0 19px}",
      ".app[data-layout=wide] .tabs button small{flex:0 1 auto;font-size:clamp(11px,1.28cqi,13px)}",
      ".tabs button .tab-wide{display:none}@container nikas-panel (min-width:1024px){.app[data-layout=wide] .tab-wide{display:block}.app[data-layout=wide] .tab-compact{display:none}}",
      "@container nikas-panel (min-width:400px){.tabs button:is([data-view=history],[data-view=settings]) .tab-wide{display:block}.tabs button:is([data-view=history],[data-view=settings]) .tab-compact{display:none}}",
      ".app[data-layout=phone] .canvas{max-width:560px}",
      ".app:is([data-layout=wide],[data-layout=desktop]) .canvas{padding-bottom:calc(20px + env(safe-area-inset-bottom,0px))}",
      ".app{--phase-a:#8c6400;--phase-b:#247545;--phase-c:#b23131;--lider-yellow:#8c6400;--lider-accent:#f5c443;--divider:var(--divider-color,#dfe3e8)}",
      ".app[data-color-mode=dark]{--phase-a:#f9ce55;--phase-b:#75cf8d;--phase-c:#ff8989;--lider-yellow:#ffca28}",
      ".overview-page{width:100%;gap:14px}",
      ".overview-heading{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px 14px;padding-block:6px}",
      ".overview-heading .overview-title{flex:1 0 auto;min-width:0}",
      ".overview-title-line{display:flex;align-items:center;gap:8px}",
      ".overview-title h1{margin:0;font-size:clamp(24px,3.8cqi,40px);line-height:1.15}",
      ".overview-title-phone{display:none}.app[data-layout=phone] .overview-title-phone{display:block}.app[data-layout=phone] .overview-title-wide{display:none}",
      ".overview-title p,.overview-grid>section>p{margin:4px 0 0;color:var(--lider-secondary);font-size:13px;line-height:1.4}",
      ".overview-heading .connection-status-detail{gap:4px 8px;font-size:12px}",
      ".overview-heading .connection-icon,.overview-heading .freshness-indicator{border:0;background:transparent;padding:0;min-height:44px}",
      ".overview-heading .connection-status ha-icon{--mdc-icon-size:17px;width:17px;height:17px}",
      ".overview-rack-thumbnail{display:none}",
      ".app[data-layout=wide] .overview-rack-thumbnail{display:grid;place-items:center;inline-size:76px;aspect-ratio:1;padding:3px;border:1px solid var(--lider-warm-edge,var(--divider));border-radius:12px;background:var(--lider-warm-surface,var(--lider-card))}",
      ".app[data-layout=phone] .overview-heading{--layout-button-size:44px;--layout-button-gap:6px;--actions-width:calc(2 * var(--layout-button-size) + var(--layout-button-gap));display:grid;grid-template-columns:minmax(0,1fr) var(--actions-width) var(--actions-width);grid-template-areas:'title rack actions';gap:8px;padding:8px;border:1px solid var(--divider);border-radius:14px;background:var(--lider-card)}",
      ".app[data-layout=phone] .overview-title{grid-area:title;min-width:0}",
      ".app[data-layout=phone] .overview-title h1{font-size:clamp(17px,5.25cqi,25px);overflow-wrap:anywhere}",
      ".app[data-layout=phone] .overview-heading .connection-status{display:none}",
      ".app[data-layout=phone] .overview-rack-thumbnail{grid-area:rack;display:grid;place-items:center;aspect-ratio:1;padding:3px;border:1px solid var(--lider-warm-edge,var(--divider));border-radius:12px;background:var(--lider-warm-surface,color-mix(in srgb,#9a8265 11%,var(--lider-card)))}",
      ".overview-rack-thumbnail img{display:block;width:100%;height:100%;min-height:0;object-fit:contain}",
      ".app[data-layout=phone] .overview-actions{grid-area:actions;display:grid;gap:var(--layout-button-gap)}",
      ".app[data-layout=phone] .overview-journal{width:100%;padding-inline:6px}",
      ".app[data-layout=phone] .overview-heading .layout-options{gap:var(--layout-button-gap)}",
      ".app[data-layout=phone] .overview-heading .layout-options button{width:var(--layout-button-size)}",
      ".overview-actions,.layout-options{display:flex;align-items:center;gap:6px}",
      ":is(.overview-actions,.settings-card) button{min-height:44px;display:inline-flex;align-items:center;justify-content:center;gap:6px;cursor:pointer}",
      ".settings-page>h1{margin:4px 0 2px;font-size:24px}",
      ".settings-card .layout-options{margin:8px 0}.settings-card .layout-options button{flex:1;min-width:0;padding-inline:4px;font-size:13px;font-weight:600}.settings-card ha-icon{--mdc-icon-size:18px;width:18px;height:18px}",
      ".settings-card p{color:var(--lider-secondary);font-size:13px;line-height:1.4}",
      ".app :is(.tabs button,.overview-actions button,.history-periods button,.settings-card button,.shell-button){border:1px solid var(--divider);border-radius:8px;background-color:var(--lider-card);cursor:pointer}",
      ".app .refresh{background-color:var(--refresh-surface)}.app .refresh:disabled{cursor:progress}",
      ".app .overview-actions .overview-journal{padding:5px 12px;border-color:var(--lider-accent);background:var(--lider-accent);color:#231802;font-size:13px;font-weight:700}",
      ".overview-actions ha-icon{--mdc-icon-size:19px;width:19px;height:19px}",
      ".layout-options button{width:44px}",
      ".app :is(.tabs button.active,.layout-options button[aria-pressed=true],.history-periods button.active){color:var(--lider-text);border-color:currentColor;background:color-mix(in srgb,var(--lider-accent) 24%,var(--lider-card))}",
      ".journal-wide{display:none}.app[data-layout=wide] .journal-wide{display:inline}.app[data-layout=wide] .journal-compact{display:none}",
      ".overview-grid{display:grid;gap:12px;grid-template-areas:'phases' 'line' 'history' 'equipment'}",
      ".app[data-layout=wide] .overview-grid{grid-template-columns:minmax(0,2.2fr) minmax(240px,1fr);grid-template-areas:'phases line' 'phases equipment' 'history equipment';grid-template-rows:auto 1fr auto}",
      ".overview-grid>.panel-card{min-width:0;border-radius:14px;box-shadow:none;padding:14px}",
      ".overview-grid>.phase-card{grid-area:phases}",
      ".overview-grid>.line-card{grid-area:line;grid-template-columns:minmax(0,1fr) auto;align-content:space-between}",
      ".app[data-layout=wide] .overview-grid>.line-card{grid-template-columns:1fr}",
      ".overview-grid>.line-card p{margin-top:4px}",
      ".overview-grid>.line-card .metric{min-height:52px;padding:5px 9px;width:100%}",
      ".overview-grid>.line-card .metric-label{display:none}",
      ".overview-grid>.line-card .metric strong{font-size:24px}",
      ".app[data-layout=wide] .overview-grid>.line-card .metric{align-items:flex-start;width:max-content;max-width:100%}",
      ".overview-grid>.overview-history{grid-area:history}",
      ".overview-grid>.overview-equipment{grid-area:equipment;display:flex;flex-direction:column}",
      ".rack-photo{display:grid;place-items:center;flex:1;margin-top:10px;padding:10px;background:color-mix(in srgb,#9a8265 11%,var(--lider-card));border-radius:10px}",
      ".rack-photo img{display:block;width:auto;height:clamp(145px,32cqi,300px);max-width:100%;object-fit:contain}",
      ".overview-equipment footer{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 10px;margin-top:9px;font-size:12px;color:var(--lider-secondary)}",
      ".phase-table{margin-top:10px;display:grid;gap:5px}",
      ".phase-columns,.phase-row{display:grid;align-items:center;grid-template-columns:minmax(0,.82fr) minmax(0,1fr) minmax(0,1fr) minmax(0,1.12fr);gap:3px}",
      ".phase-columns{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}",
      ".phase-row{--phase:var(--phase-a);padding:4px 5px;border:1px solid var(--divider);border-inline-start:3px solid var(--phase);border-radius:8px}",
      ".phase-row[data-phase=B]{--phase:var(--phase-b)}.phase-row[data-phase=C]{--phase:var(--phase-c)}",
      ".phase-label{display:block;width:max-content;max-width:100%;padding:5px 4px;border-radius:5px;background:color-mix(in srgb,var(--phase) 13%,var(--lider-card));color:var(--phase);font-size:12px;white-space:nowrap}",
      ".app[data-layout=wide] .phase-table{gap:0}",
      ".app[data-layout=wide] .phase-columns{position:static;width:auto;height:auto;clip-path:none;white-space:normal;background:color-mix(in srgb,var(--lider-text) 5%,var(--lider-card));font-size:12px;font-weight:650;color:var(--lider-secondary);padding:9px 5px}",
      ".app[data-layout=wide] .phase-row{border:0;border-bottom:1px solid var(--divider);border-radius:0;padding:5px}",
      ".app[data-layout=wide] .phase-row:last-child{border-bottom:0}",
      ".app[data-layout=wide] .phase-label{font-size:12px;padding:6px 9px}",
      ".scene-reading,.scene-power{width:100%;min-width:0;min-height:44px;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:3px;padding:3px;border:1px solid transparent;border-radius:6px;background:transparent;text-align:start;cursor:pointer}",
      ".scene-reading span,.scene-power span{color:var(--lider-secondary);font-size:12px}",
      ".scene-reading b,.scene-power b{font-size:clamp(13px,3.65cqi,18px);font-variant-numeric:tabular-nums;overflow-wrap:anywhere}",
      ".scene-quality{font-size:12px;line-height:1.15;overflow-wrap:anywhere}.scene-quality:empty{display:none}",
      ".scene-reading.normal{background:transparent;color:var(--lider-text);border-color:transparent}",
      ".app[data-layout=wide] :is(.scene-reading,.scene-power) span{display:none}",
      ".app[data-layout=wide] :is(.scene-reading,.scene-power) b{font-size:clamp(18px,2cqi,24px)}",
      ".app :is(.tabs button,.overview-actions button,.history-periods button,.settings-card button,.overview-grid button,.overview-diagnostics summary):focus-visible{outline:2px solid var(--primary-color,#027da5);outline-offset:-2px}",
      ".overview-history .history-direct-card{border:0;border-radius:0;padding:0}",
      ".overview-history-meta{display:flex;flex-wrap:wrap;justify-content:space-between;gap:2px 12px;margin:4px 0;color:var(--lider-secondary);font-size:13px}",
      ".overview-history-status{margin:4px 0;color:var(--lider-secondary);font-size:12px}.overview-history-status:empty{display:none}",
      ".overview-history .history-plot{height:clamp(120px,24cqi,195px)}",
      ".history-plot{display:flex;gap:5px;align-items:stretch}",
      ".history-plot .history-scale{display:flex;flex-direction:column;justify-content:space-between;flex:none;padding:10px 2px;color:var(--lider-secondary);font-size:12px;white-space:nowrap}",
      ".history-plot svg{min-width:0}",
      "@container nikas-panel (max-width:560px){.overview-heading .overview-title{flex-basis:100%}.overview-grid>.panel-card{padding:10px}.overview-heading .connection-status-detail{column-gap:5px}.overview-heading .connection-icon,.overview-heading .freshness-indicator{font-size:12px;min-height:34px}.overview-grid>.line-card .metric strong{font-size:21px}}",
      "@container nikas-panel (max-width:359px){.phase-row{gap:2px;padding-inline:2px}.phase-label{padding-inline:3px}}",
      "@container nikas-panel (max-width:359px){.app[data-layout=phone] .overview-heading{grid-template-columns:minmax(0,1fr) 68px var(--actions-width);gap:6px}}",
    ].join("");
  }
}

if (!customElements.get("lider-voltage-control-panel")) {
  customElements.define("lider-voltage-control-panel", LiderVoltageControlPanel);
}
// END custom_components/lider_voltage_control/frontend/lider-voltage-control-panel-core.js
