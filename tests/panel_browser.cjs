const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");

const root = path.resolve(__dirname, "../custom_components/lider_voltage_control/frontend");
const bundle = fs.readFileSync(path.join(root, "lider-voltage-control-panel.js"), "utf8");
const manifest = JSON.parse(fs.readFileSync(path.join(root, "../manifest.json"), "utf8"));
const panelManifest = JSON.parse(fs.readFileSync(path.join(root, "../panel_manifest.json"), "utf8"));
const version = "UI v" + panelManifest.ui_version + " / " + manifest.version;
const fixedTime = new Date("2026-12-20T15:43:00Z");
const fixtureOrigin = "http://lider-fixture.test";
const dimensions = [[320,780,0],[430,932,0],[768,1024,0],[932,430,0],[1024,768,0],[1440,900,0],[1440,900,256]];

async function mount(page, width, sidebar, dark) {
  // Everything, including the bundle, assets and HA APIs, is local fixture data.
  await page.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== fixtureOrigin) return route.abort();
    if (url.pathname === "/bundle.js") {
      return route.fulfill({ contentType: "application/javascript", body: bundle });
    }
    if (url.pathname.includes("/assets/")) {
      const file = path.join(root, "assets", path.basename(url.pathname));
      if (fs.existsSync(file)) return route.fulfill({ body: fs.readFileSync(file), contentType: "image/webp" });
    }
    if (url.pathname !== "/dashboard-lider") return route.fulfill({ status: 404, body: "Not found" });
    return route.fulfill({contentType:"text/html", body:`<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><style>
      html,body{margin:0;width:100%;height:100%}
      #host{height:100%;margin-left:auto;width:${width-sidebar}px;--primary-color:#039be5;--primary-text-color:${dark?"#eee":"#17191c"};--secondary-text-color:${dark?"#bbb":"#68737d"};--card-background-color:${dark?"#242424":"#fff"};--primary-background-color:${dark?"#171717":"#f5f6f7"};--divider-color:${dark?"#444":"#dfe3e8"}}
      </style><div id=host></div><script src=/bundle.js></script>`});
  });
  await page.clock.setFixedTime(fixedTime);
  await page.goto(fixtureOrigin + "/dashboard-lider");
  await page.evaluate(({dark, integrationVersion}) => {
    window.requests = [];
    window.refreshCalls = [];
    window.historyError = false;
    const panel = document.createElement("lider-voltage-control-panel");
    window.panel = panel;
    panel.panel = {config:{parent_route:"/home/overview",integration_version:integrationVersion}};
    const states = {};
    const now = new Date().toISOString();
    const st = (value,unit) => ({state:String(value),attributes:{unit_of_measurement:unit},last_updated:now,last_reported:now});
    for (const [metric,unit] of [["voltage","V"],["current","A"],["power","W"]]) {
      for (const phase of ["a","b","c"]) states["sensor.power_monitor_"+metric+"_"+phase] = st(230,unit);
    }
    Object.assign(states,{
      "binary_sensor.power_meter_online":st("on"),
      "binary_sensor.power_phase_loss":st("off"),
      "sensor.socket_zb_2_voltage":st(220,"V"),
      "sensor.socket_zb_3_voltage":st(221,"V"),
      "sensor.socket_zb_31_voltage":st(222,"V"),
    });
    panel.hass = {
      themes:{darkMode:dark}, config:{time_zone:"Europe/Moscow"}, locale:{language:"ru"}, states,
      callApi:async () => [],
      callService:async (...args) => { window.refreshCalls.push(args); return true; },
      callWS:async (req) => {
        if (req.type === "config/entity_registry/list") return [];
        if (req.type !== "recorder/statistics_during_period") throw Error("Unexpected request: "+req.type);
        window.requests.push(req);
        if (window.historyError) throw Error("Recorder offline");
        const start = Date.parse(req.start_time);
        const end = Date.parse(req.end_time)+1;
        const step = req.period === "day" ? 86400000 : 3600000;
        const rows = {};
        for (const id of req.statistic_ids) {
          if (id.endsWith("_c")) continue;
          rows[id] = [];
          for (let t=start,i=0;t<end;t+=step,i++) {
            if (i>=100 && i<138) continue;
            rows[id].push({start:t,end:t+step,min:i===50?0:225,mean:230,max:i===150?265:235});
          }
        }
        return rows;
      },
    };
    document.getElementById("host").append(panel);
    document.getElementById("host").addEventListener("hass-toggle-menu", () => {
      const host = document.getElementById("host");
      host.style.width = (host.clientWidth === innerWidth ? innerWidth-256 : innerWidth) + "px";
    });
  }, {dark,integrationVersion:manifest.version});
}

async function geometry(page) {
  return page.evaluate(() => {
    const s = window.panel.shadowRoot;
    const q = (selector) => s.querySelector(selector);
    const rect = (element) => element.getBoundingClientRect().toJSON();
    return {
      layout:q(".app").dataset.layout,
      overflow:q(".viewport").scrollWidth-q(".viewport").clientWidth,
      version:q("#lider-version").textContent,
      versionOverflow:q("#lider-version").scrollWidth-q("#lider-version").clientWidth,
      versionTooltip:q(".title-return").title,
      brand:getComputedStyle(q(".desktop-brand")).color,
      logo:q(".desktop-brand ha-icon").getAttribute("icon"),
      menu:rect(q(".menu")),refresh:rect(q(".refresh")),
      tabs:[...s.querySelectorAll(".tabs button")].map(rect),
      chart:rect(q('[data-history-card="before-voltage"] svg')),
      viewport:rect(q(".viewport")),
    };
  });
}
function assertInside(rect, bounds, label) {
  assert.ok(rect.left >= bounds.left - 2 && rect.right <= bounds.right + 2, label+" escapes panel");
}
async function waitForChart(card) {
  await card.locator(".history-range-band").first().waitFor({state:"visible"});
}
async function scenario(browser, width, height, sidebar, dark) {
  const page = await browser.newPage({viewport:{width,height},hasTouch:width<600,isMobile:width<600,timezoneId:"UTC",colorScheme:dark?"dark":"light"});
  const errors = [];
  page.on("pageerror", e => errors.push(String(e)));
  page.setDefaultTimeout(15000);
  try {
    await mount(page,width,sidebar,dark);
    await page.locator('button[data-view="history"]').click();
    await page.locator('[data-history-period="30d"]').click();
    const card = page.locator('[data-history-card="before-voltage"]');
    await waitForChart(card);
    assert.match(await card.innerText(), /0,0 В — 265,0 В/);
    assert.match(await card.innerText(), /Фаза A · 682 из 720 ч с данными/);
    assert.match(await card.innerText(), /Фаза B · 682 из 720 ч с данными/);
    assert.match(await card.innerText(), /Фаза C · 0 из 720 ч с данными/);
    assert.equal(await card.locator("polyline").count(),4,"two separated runs per available phase");
    assert.equal(await card.locator(".history-range-band").count(),2);
    const requests = await page.evaluate(() => window.requests);
    assert.equal(requests.length,1,"all charts share one hourly Recorder query");
    assert.deepEqual(requests[0].types,["min","mean","max"]);
    assert.equal(requests[0].period,"hour");
    assert.equal(requests[0].start_time,"2026-11-20T15:00:00.000Z");
    assert.equal(requests[0].end_time,"2026-12-20T14:59:59.999Z");
    assert.equal(new Set(requests[0].statistic_ids).size,requests[0].statistic_ids.length);
    assert.match(await page.locator('[data-history-card="line-voltage"]').innerText(),/Нет источника/);
    const summary = card.locator("summary").first();
    await summary.scrollIntoViewIfNeeded();
    assert.ok((await summary.boundingBox()).height >= 44,"accessible target height");
    if (width<600) await summary.tap(); else { await summary.focus(); await page.keyboard.press("Enter"); }
    assert.equal(await summary.evaluate(el => el.parentElement.open), true);
    assert.match(await card.locator("details").first().innerText(),/С .* до /);
    if (width<600) await summary.tap(); else { await summary.focus(); await page.keyboard.press("Enter"); }
    assert.equal(await summary.evaluate(el => el.parentElement.open), false);
    const g = await geometry(page);
    assert.equal(g.overflow,0,"no horizontal viewport overflow");
    assert.equal(g.version,version);
    assert.equal(g.versionTooltip,version);
    assertInside(g.chart,g.viewport,"plot");
    for (const button of [g.menu,g.refresh]) {
      assert.equal(button.width,44);
      assert.equal(button.height,44);
      assert.ok(button.left >= 0 && button.right <= width+1,"button outside viewport");
    }
    assert.equal(g.tabs.length,5);
    assert.ok(Math.max(...g.tabs.map(b=>b.width))-Math.min(...g.tabs.map(b=>b.width)) <= 1.1,"equal tab widths");
    if (g.layout !== "wide") {
      assert.ok(g.versionOverflow <= 1,"compact version text is clipped");
    } else {
      assert.equal(g.brand,dark?"rgb(255, 255, 255)":"rgb(0, 0, 0)");
      assert.equal(g.logo,"mdi:home-assistant");
    }
    if (width===1440) {
      // Invoke the actual menu button, with the HA fixture changing the panel host.
      await page.locator(".menu").click();
      await page.waitForFunction(oldWidth => Math.abs(window.panel.getBoundingClientRect().width-oldWidth)>100,width-sidebar);
      const next = await geometry(page);
      for (const name of ["menu","refresh"]) {
        for (const key of ["x","y","width","height"]) assert.ok(Math.abs(next[name][key]-g[name][key])<=2,name+" shifted "+key);
      }
      assert.ok(Math.abs(next.tabs[0].width-g.tabs[0].width)>10,"tabs did not change width");
      await page.locator(".menu").click();
      await page.waitForFunction(expected => Math.abs(window.panel.getBoundingClientRect().width-expected)<1,width-sidebar);
    }
    await page.locator('[data-history-period="12m"]').click();
    await card.getByText("Суточная сводка может включать только часть часов дня.",{exact:false}).waitFor();
    assert.match(await card.innerText(),/Фаза A · 327 из 365 дн. с данными/);
    assert.match(await card.innerText(),/Фаза C · 0 из 365 дн. с данными/);
    const daily = await page.evaluate(() => window.requests);
    assert.equal(daily.length,2);
    assert.equal(daily[1].period,"day");
    assert.equal(daily[1].start_time,"2025-12-19T21:00:00.000Z");
    assert.equal(daily[1].end_time,"2026-12-19T20:59:59.999Z");
    await page.locator('[data-history-period="30d"]').click();
    await waitForChart(card);
    assert.match(await card.innerText(),/682 из 720 ч с данными/);
    assert.equal(await page.evaluate(() => window.requests.length),2,"period cache was not reused");
    if (width===430||width===1440&&sidebar===0) {
      await page.evaluate(() => {window.historyError=true;});
      await page.locator(".refresh").click();
      await card.getByText("История Recorder недоступна").waitFor();
      await page.locator(".refresh.refresh-error").waitFor();
      await page.evaluate(() => {window.historyError=false;});
      await page.locator(".refresh").click();
      await waitForChart(card);
      await page.locator(".refresh.refresh-success").waitFor();
      assert.equal(await page.evaluate(() => window.requests.length),4);
      const calls = await page.evaluate(() => window.refreshCalls.map(x=>x.slice(0,2)));
      assert.deepEqual(calls,[["homeassistant","update_entity"],["homeassistant","update_entity"]]);
    }
    assert.deepEqual(errors,[],"uncaught browser errors");
    console.log("PASS Chromium: "+width+"x"+height+" sidebar="+sidebar+" "+(dark?"dark":"light")+"; geometry, Recorder, gaps, cache, keyboard/touch");
  } finally { await page.close(); }
}

(async () => {
  const browser = await chromium.launch({headless:true});
  try {
    console.log("Chromium version:", browser.version(), "panel:", version);
    for (const [width,height,sidebar] of dimensions) for (const dark of [false,true]) await scenario(browser,width,height,sidebar,dark);
    console.log("PASS 14/14 Chromium fixture scenarios; real Home Assistant and iPhone acceptance remain separate.");
  } finally { await browser.close(); }
})().catch(err => { console.error(err); process.exitCode=1; });
