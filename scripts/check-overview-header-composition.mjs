import fs from "node:fs";
import vm from "node:vm";

const bundle = fs.readFileSync(
  "custom_components/lider_voltage_control/frontend/lider-voltage-control-panel.js",
  "utf8",
);

class HTMLElement {
  attachShadow() {
    this.shadowRoot = {};
    return this.shadowRoot;
  }
}

const storage = new Map();
const context = {
  HTMLElement,
  customElements: { get: () => true, define: () => {} },
  localStorage: {
    getItem: (key) => storage.get(key) ?? null,
    setItem: (key, value) => storage.set(key, value),
  },
  sessionStorage: {
    getItem: () => null,
    setItem: () => {},
    removeItem: () => {},
  },
  window: {
    location: {
      href: "https://ha.local/dashboard-lider",
      origin: "https://ha.local",
      pathname: "/dashboard-lider",
      search: "",
      hash: "",
    },
    history: { pushState: () => {} },
    dispatchEvent: () => {},
    localStorage: { getItem: () => null, setItem: () => {} },
    sessionStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
  },
  document: { referrer: "" },
  URL,
  URLSearchParams,
  requestAnimationFrame: () => 1,
  cancelAnimationFrame: () => {},
  setInterval: () => 1,
  clearInterval: () => {},
  setTimeout: () => 1,
  clearTimeout: () => {},
  performance: { now: () => 1_000 },
  console,
};

vm.createContext(context);
vm.runInContext(bundle + "\nthis.Panel = LiderVoltageControlPanel;", context);

const panel = new context.Panel();
const overview = panel._overview();
const styles = panel._styles();

for (const marker of [
  'class="overview-heading"',
  'class="overview-rack-thumbnail"',
  'alt="Стойка стабилизаторов LIDER"',
  'aria-label="Вид"',
  'data-layout-choice="phone"',
  'data-layout-choice="desktop"',
  'data-overview-journal',
  'data-overview-plot',
  '<summary>Диагностика LIDER',
  'role="table"',
  'data-phase="A"',
  'data-phase="B"',
  'data-phase="C"',
  'icon="mdi:cloud-question-outline"',
  'icon="mdi:clock-outline"',
  'alt="Три стабилизатора LIDER PS-7500W-30',
]) {
  if (!overview.includes(marker)) throw new Error(`Required overview markup missing: ${marker}`);
}
for (const marker of ["--phase-a:#8c6400", "--phase-b:#247545", "--phase-c:#b23131",
  ".app[data-layout=wide] .header", ".app[data-layout=phone] .canvas",
  "--actions-width:calc(2 * var(--layout-button-size) + var(--layout-button-gap))",
  "grid-template-areas:'title rack actions'",
  ".app[data-layout=phone] .overview-actions{grid-area:actions;display:grid",
  ".app[data-layout=phone] .overview-heading .connection-status{display:none}",
]) {
  if (!styles.includes(marker)) throw new Error(`Required layout or phase style missing: ${marker}`);
}

if (!/\.app\[data-layout=wide\] \.desktop-brand\{[^}]*color:#000\}/.test(styles) ||
    !styles.includes(".app[data-color-mode=dark] .desktop-brand{color:#fff}")) {
  throw new Error("desktop brand text must use black in the light theme and white in the dark theme");
}
const wideHeader = styles.match(/\.app\[data-layout=wide\] \.header\{([^}]+)\}/)?.[1];
if (!wideHeader?.includes("grid-template-columns:max-content minmax(0,1fr) 44px 44px") ||
    wideHeader.includes("padding")) {
  throw new Error("desktop header must flex the tabs and inherit fixed safe-area padding for the right actions");
}

panel._connectionState = () => "local";
panel._telemetryFreshness = () => ({ key: "stale", label: "Данные устарели" });
const reachableButStale = panel._overview();
if (!reachableButStale.includes('icon="mdi:cloud"') ||
    !reachableButStale.includes('icon="mdi:clock-alert-outline"') ||
    !reachableButStale.includes('aria-label="Связь есть (локально)"') ||
    !reachableButStale.includes('aria-label="Свежесть входных напряжений: Данные устарели"') ||
    !panel._diagnosticsView().includes("Данные устарели")) {
  throw new Error("a reachable meter with old phase readings needs independent indicators and a diagnostic caption");
}

panel._applyTransform = () => {};
panel._setLayoutMode("phone");
if (!panel._overview().includes('data-layout-choice="phone" aria-label="Телефон" title="Телефон" aria-pressed="true"')) {
  throw new Error("manual phone view must be reflected in the controls");
}
if (new context.Panel()._layoutMode !== "phone") throw new Error("view choice must survive a new instance");
panel._setLayoutMode("phone");
if (new context.Panel()._layoutMode !== "auto") throw new Error("repeating the selected view must restore Auto");

panel._setLayoutMode("phone", true);
panel._setLayoutMode("phone", true);
if (new context.Panel()._layoutMode !== "phone") throw new Error("explicit Phone selection must remain selected");
panel._setLayoutMode("auto", true);
panel._loading = false;
const settings = panel._viewHtml("settings");
if (!settings.includes('<h1>Настройка</h1>') || !settings.includes('aria-pressed="true" data-layout-explicit') ||
    !bundle.includes('this._tabButton("history", "mdi:chart-bar", "Стат.", "Статистика")')) {
  throw new Error("settings must show explicit layout controls and Statistics must have its shared icon");
}

const phaseA = "sensor.power_monitor_voltage_a";
const history = panel._historySeriesByEntity([[
  { entity_id: phaseA, state: "230", last_changed: "2026-12-11T00:00:00Z" },
  { state: "231", last_changed: "2026-12-11T01:00:00Z" },
  { state: "unavailable", last_changed: "2026-12-11T02:00:00Z" },
  { state: "0", last_changed: "2026-12-11T03:00:00Z" },
  { state: "227", last_changed: "2026-12-11T04:00:00Z" },
]]);
const graph = panel._historyGraphHtml({ title: "Напряжение", entities: [{ entity: phaseA, name: "Фаза A", phase: "A" }] },
  history, new Date("2026-12-11T00:00:00Z"), new Date("2026-12-12T00:00:00Z"), true);
if ([...graph.matchAll(/<polyline/g)].length !== 2 ||
    !graph.includes('stroke="var(--phase-a)"') || history[phaseA][3].value !== 0) {
  throw new Error("voltage chart must separate Recorder gaps, preserve zero and keep phase color");
}

const telemetryPanel = new context.Panel();
telemetryPanel._reading = () => ({
  available: true,
  value: 214,
  quality: "stale",
  reportedAt: 1,
});
telemetryPanel._number = (value) => Number(value).toFixed(1).replace(".", ",");
telemetryPanel._inputTelemetryState = () => "ok";

const staleSceneReading = telemetryPanel._sceneReading("Напряжение", "sensor.test", "quality");
if (!staleSceneReading.includes("<b>214,0 В</b>") ||
    !staleSceneReading.includes('<small class="scene-quality">Данные устарели</small>') ||
    staleSceneReading.includes("· устарело")) {
  throw new Error("stale scene reading must keep the voltage on one line and show quality below it");
}

const staleMetric = telemetryPanel._metricCard("Напряжение", "sensor.test", "quality");
if (!staleMetric.includes("<strong>214,0 В</strong><small>Данные устарели</small>") ||
    staleMetric.includes("· устарело")) {
  throw new Error("metric card must not duplicate stale quality inside the voltage value");
}

telemetryPanel._displayState = () => ({
  state: "320",
  attributes: { unit_of_measurement: "W" },
  _nikasTelemetryQuality: "stale",
});
telemetryPanel._hass = { locale: { language: "ru" } };
const stalePower = telemetryPanel._scenePower("sensor.power");
if (!stalePower.includes('class="scene-power stale"') ||
    !stalePower.includes("<b>320 Вт</b>") ||
    !stalePower.includes('<small class="scene-quality">Данные устарели</small>') ||
    stalePower.includes("· устарело")) {
  throw new Error("stale power must keep its value compact and show quality below it");
}

console.log("LIDER overview layout, status, controls and phase colors verified");
