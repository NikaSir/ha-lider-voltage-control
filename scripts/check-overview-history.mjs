import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const bundle = fs.readFileSync(
  "custom_components/lider_voltage_control/frontend/lider-voltage-control-panel.js", "utf8",
);
const phases = ["a", "b", "c"].map((phase) => `sensor.power_monitor_voltage_${phase}`);
const second = 1_000;
const minute = 60 * second;
const day = 24 * 60 * minute;
let now = Date.parse("2026-12-12T18:00:00Z");
let nextTimer = 1;
const timers = new Map();

class ClockDate extends Date {
  constructor(...args) {
    super(...(args.length ? args : [now]));
  }

  static now() {
    return now;
  }
}

class HTMLElement {
  attachShadow() {
    this.shadowRoot = {};
  }
}

class HistoryNode {
  attributes = new Map();
  innerHTML = "";
  textContent = "";

  setAttribute(name, value) {
    this.attributes.set(name, value);
  }

  getAttribute(name) {
    return this.attributes.get(name) ?? null;
  }
}

function schedule(callback, delay, repeat = false) {
  const id = nextTimer++;
  timers.set(id, { callback, at: now + delay, repeat: repeat ? delay : 0 });
  return id;
}

async function advance(ms) {
  const end = now + ms;
  while (timers.size) {
    const [id, timer] = [...timers].sort((a, b) => a[1].at - b[1].at)[0];
    if (timer.at > end) break;
    now = timer.at;
    if (timer.repeat) timer.at += timer.repeat;
    else timers.delete(id);
    timer.callback();
    await flush();
  }
  now = end;
}

function flush() {
  return new Promise((resolve) => setImmediate(resolve));
}

const document = Object.assign(new EventTarget(), { visibilityState: "visible", hidden: false });
const context = {
  HTMLElement,
  Date: ClockDate,
  AbortController,
  customElements: { get: () => true },
  localStorage: { getItem: () => null },
  window: new EventTarget(),
  document,
  setInterval: (callback, delay) => schedule(callback, delay, true),
  clearInterval: (id) => timers.delete(id),
  setTimeout: schedule,
  clearTimeout: (id) => timers.delete(id),
  cancelAnimationFrame: () => {},
};
vm.createContext(context);
vm.runInContext(`${bundle}\nthis.Panel = LiderVoltageControlPanel;`, context);

const panel = new context.Panel();
const plot = new HistoryNode();
const time = new HistoryNode();
const status = new HistoryNode();
const nodes = {
  "[data-overview-plot]": plot,
  "[data-overview-history-time]": time,
  "[data-overview-history-status]": status,
};
panel._canvas = { querySelector: (selector) => nodes[selector] ?? null };
panel._mounted = true;
panel._loading = false;
panel._applyLayout = () => {};
panel._syncHeaderIndicators = () => {};
panel._updateConnectionIndicators = () => {};

const calls = [];
panel._hass = {
  states: Object.fromEntries(phases.map((entity) => [entity, { attributes: { unit_of_measurement: "V" } }])),
  callApiRaw: (method, path, _parameters, _headers, signal) => new Promise((resolve, reject) => {
    assert.equal(method, "GET");
    assert.ok(signal, "the Recorder transport has an abort signal");
    signal.addEventListener("abort", () => reject(signal.reason), { once: true });
    calls.push({ path, signal, resolve, startedAt: now });
  }),
};

function attach() {
  panel.isConnected = true;
  panel.connectedCallback();
}

function detach() {
  panel.isConnected = false;
  panel.disconnectedCallback();
}

function setVisibility(visible) {
  document.visibilityState = visible ? "visible" : "hidden";
  document.hidden = !visible;
  document.dispatchEvent(new Event("visibilitychange"));
}

function iso(timestamp) {
  return new Date(timestamp).toISOString();
}

function assertWindow(call) {
  const url = new URL(call.path, "https://ha.example/");
  assert.equal(decodeURIComponent(url.pathname), `/history/period/${iso(call.startedAt - day)}`);
  assert.equal(url.searchParams.get("end_time"), iso(call.startedAt));
  assert.deepEqual(url.searchParams.get("filter_entity_id").split(","), phases);
}

function series(entity, end, values) {
  return values.map((value, index) => ({
    ...(index === 0 ? { entity_id: entity } : {}),
    last_changed: iso(end - 12 * 60 * minute + index * minute),
    state: value,
  }));
}

function respond(call, body) {
  call.resolve({ ok: true, json: async () => body });
}

function displayedEnd() {
  return time.getAttribute("datetime") ?? time.innerHTML.match(/datetime="([^"]+)"/)?.[1];
}

attach();
assert.equal(calls.length, 1, "opening the Overview starts one request");
assertWindow(calls[0]);
assert.equal(plot.getAttribute("aria-busy"), "true");
const initial = panel._loadOverviewHistory(true);
detach();
assert.equal([...timers.values()].filter((timer) => timer.repeat).length, 0, "detach clears the heartbeat");
setVisibility(false);
setVisibility(true);
assert.equal(calls.length, 1, "detached panel cannot query Recorder on a visibility event");
attach();
const reattached = panel._loadOverviewHistory(true);
assert.equal(calls.length, 1, "manual refresh and reattach share the active Recorder request");
respond(calls[0], [
  series(phases[0], now, ["220", "221", "unknown", "222", "223", "unavailable", "224", "225", "", "226", "0"]),
  series(phases[1], now, ["230", "231"]),
  [
    { entity_id: phases[2], last_changed: iso(now - day - minute), state: "200" },
    { last_changed: iso(now - minute), state: "unavailable" },
    { last_changed: iso(now + minute), state: "250" },
  ],
]);
assert.deepEqual(await Promise.all([initial, reattached]), [true, true]);
assert.equal(plot.getAttribute("aria-busy"), "false");
assert.equal(displayedEnd(), iso(calls[0].startedAt));
assert.equal((plot.innerHTML.match(/<polyline\b[^>]*stroke="var\(--phase-a\)"/g) ?? []).length, 4,
  "unknown, unavailable, and empty states split the phase A curve into separate runs");
assert.equal((plot.innerHTML.match(/<polyline\b[^>]*stroke="var\(--phase-b\)"/g) ?? []).length, 1);
assert.doesNotMatch(plot.innerHTML, /var\(--phase-c\)/,
  "data outside the window cannot draw a synthetic line for an absent phase");
const firstChart = plot.innerHTML;
const firstEnd = displayedEnd();

await advance(5 * minute - second);
assert.equal(calls.length, 1, "the open Overview reuses its chart until the next due interval");
await advance(second);
assert.equal(calls.length, 2, "the existing heartbeat refreshes an open Overview automatically");
assertWindow(calls[1]);
const failed = panel._loadOverviewHistory(true);
assert.equal(calls.length, 2, "manual refresh during the automatic request shares its response");
assert.equal(plot.innerHTML, firstChart, "the last chart remains mounted during a refresh");
assert.equal(displayedEnd(), firstEnd);
calls[1].resolve({ ok: false, status: 503 });
assert.equal(await failed, false);
assert.equal(plot.innerHTML, firstChart);
assert.equal(displayedEnd(), firstEnd, "a failed response cannot make retained data appear current");
assert.match(status.textContent, /Не удалось обновить историю/);

await advance(minute - second);
assert.equal(calls.length, 2, "the heartbeat respects the retry delay");
await advance(second);
assert.equal(calls.length, 3, "a temporary Recorder error recovers without user interaction");
assertWindow(calls[2]);
respond(calls[2], [series(phases[0], now, ["225", "226", "227"])]);
await flush();
assert.notEqual(plot.innerHTML, firstChart);
assert.equal(displayedEnd(), iso(calls[2].startedAt));
assert.equal(status.textContent, "");

setVisibility(false);
await advance(6 * minute);
assert.equal(calls.length, 3, "a hidden document never auto-refreshes");
panel._view = "settings";
setVisibility(true);
await advance(15 * second);
assert.equal(calls.length, 3, "the visible panel never refreshes the Overview on another tab");
panel._view = "overview";
setVisibility(false);
setVisibility(true);
assert.equal(calls.length, 4, "returning to a due visible Overview refreshes immediately");
assertWindow(calls[3]);
panel._view = "settings";
const offscreenEnd = displayedEnd();
respond(calls[3], []);
await flush();
assert.equal(displayedEnd(), offscreenEnd, "a late reply cannot mutate the off-screen Overview DOM");
panel._view = "overview";
panel._loadOverviewHistory();
assert.equal(calls.length, 4, "returning to a checked Overview reuses the successful response");
assert.match(plot.innerHTML, /Нет записей за выбранный период/);
assert.equal(displayedEnd(), iso(calls[3].startedAt), "a successful empty window is distinct from a request failure");

await advance(5 * minute);
assert.equal(calls.length, 5);
const timedOut = panel._loadOverviewHistory(true);
await advance(minute);
assert.equal(await timedOut, false);
assert.equal(calls[4].signal.aborted, true, "timing out cancels the underlying Recorder transport");
assert.equal(calls.length, 5);
assert.equal(displayedEnd(), iso(calls[3].startedAt));
await advance(minute);
assert.equal(calls.length, 6, "a timed-out transport can recover on the next retry");
assertWindow(calls[5]);
respond(calls[5], []);
await flush();
assert.equal(displayedEnd(), iso(calls[5].startedAt));
assert.equal(status.textContent, "");

let legacyCalls = 0;
panel._hass.callApiRaw = undefined;
panel._hass.callApi = async (method, path) => {
  legacyCalls += 1;
  assert.equal(method, "get");
  assertWindow({ path, startedAt: now });
  return [];
};
const legacyFirst = panel._loadOverviewHistory(true);
const legacySecond = panel._loadOverviewHistory(true);
assert.deepEqual(await Promise.all([legacyFirst, legacySecond]), [true, true]);
assert.equal(legacyCalls, 1, "older Home Assistant frontends share the legacy API request");
detach();

console.log("Overview Recorder history refresh regressions passed");
