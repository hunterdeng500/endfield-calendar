"use strict";
const $ = (s) => document.querySelector(s),
  $$ = (s) => Array.from(document.querySelectorAll(s));
const paths = {
  time: "M3 4v16h18 M7 7h10 M11 12h10 M7 17h7",
  list: "M3 6l2 2 4-5M12 6h9M3 13l2 2 4-5m3 3h9M4 20h4m4 0h9",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6",
  save: "M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",
  help: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3q-1 0-1 2m0 3h.01",
  calendar: "M4 5h16v16H4zM4 10h16M8 3v4m8-4v4",
  prev: "M15 6l-6 6 6 6",
  next: "M9 6l6 6-6 6",
  down: "M6 9l6 6 6-6",
  x: "M6 6l12 12M6 18 18 6",
  aim: "M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M12 2v5m0 10v5M2 12h5m10 0h5M12 12h.01",
  drag: "M2 12h20M6 8l-4 4 4 4m12-8 4 4-4 4",
  ok: "M5 12l5 5L20 6",
  unit: "M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3z M19 2v5m-2.5-2.5h5",
  weapon: "M8 12 18 2h4v4L12 16M5 10l9 9M9 15l-6 6M3 18l3 3",
  gift: "M3 8h18v5H3zM5 13v8h14v-8M12 8v13M12 8C0 8 6-4 12 8c12 0 6-12 0 0",
  game: "M3 8l6-4 6 4 6-4v13l-6 4-6-4-6 4zM9 4v13M15 8v13",
  collab: "M3 10v5h5l11 5V4L8 10H3zm3 5 2 6h3l-2-6m13-5v4",
};
const icon = (id) =>
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' +
  paths[id] +
  '"/></svg>';
$$("[data-i]").forEach((el) => (el.innerHTML = icon(el.dataset.i)));
const sc = $("#scroller"),
  slider = $("#range"),
  dialog = $("#dialog"),
  inside = $("#inside"),
  board = $("#board"),
  list = $("#checklist");
// A full calendar uses civil dates in the game's UTC+8 server timezone.
const DAY = 86400000, epoch = Date.UTC(2026, 0, 22);
const dayCount = Math.round((Date.UTC(2027, 1, 1) - epoch) / DAY);
const dateIndex = (value) => (Date.parse(value.length === 10 ? value + "T00:00:00Z" : value + "Z") - epoch) / DAY;
const originShift = dateIndex("2026-12-16");
const days = Array.from({ length: dayCount }, (_, i) => new Date(epoch + i * DAY));
const indexToday = Math.floor((Date.now() + 8 * 36e5 - epoch) / DAY);
const startIndex = Math.max(0, Math.min(dayCount - 1, indexToday - 1));
const versionDays = new Set(historyVersions.map(v => Math.floor(dateIndex(v.start))));
const currentEvents = events.slice();
events.push(...historyEvents);
const root = document.documentElement,
  db = Object.fromEntries(events.map((e) => [e.id, e]));
const names = ["全部", "寻访", "申领", "福利", "活动", "场外"],
  ikey = ["", "unit", "weapon", "gift", "game", "collab"];
const palettes = {
  red: ["#891424", "#ffb7b9"],
  wine: ["#6f1021", "#ffc6af"],
  green: ["#07544f", "#a2f4c7"],
  amber: ["#90501c", "#ffe568"],
  blue: ["#174b92", "#b9e4ff"],
  night: ["#283446", "#bbd4ff"],
  violet: ["#4a3368", "#ebc4ff"],
  gold: ["#745124", "#ffe083"],
  cyan: ["#075974", "#77eff9"],
};
const latestTracks = [
  null,
  [
    [
      [
        "rossi", -0.5, 21,
        "洛茜 · 绯红瑰宝",
        "12.16 — 01.07 维护前",
        "red",
        "重构寻访",
      ],
      [
        "war", 21, 42.5,
        "华法琳 · 罗德岛的血脉",
        "01.07 更新后 — 01.28 11:59",
        "wine",
        "特许寻访",
      ],
      ["nam", 42.5, 46, "南契", "01.28 12:00 起", "amber", "特许寻访"],
    ],
    [
      [
        "zhuang", 36.5, 46,
        "庄方宜 · 枝上青霆",
        "01.22 12:00 — 02.12 11:59",
        "green",
        "重构寻访",
      ],
    ],
  ],
  [
    [
      [
        "rossi", -0.5, 21,
        "狼之绯",
        "12.16 — 01.07 维护前",
        "night",
        "赤獠申领",
        "wolf",
      ],
      [
        "war", 21, 46,
        "赤红道标",
        "01.07 更新后 · 跨三期特许寻访",
        "wine",
        "引航申领",
        "sword",
      ],
    ],
    [["nam", 42.5, 46, "惊雷", "01.28 12:00 起", "amber", "", "gun"]],
    [
      [
        "zhuang", 36.5, 46,
        "孤舟",
        "01.22 12:00 — 02.12 11:59",
        "green",
        "行霆申领",
        "boat",
      ],
    ],
  ],
  [
    [
      [
        "book", 12, 21 + 4/24,
        "新版本导览",
        "预约及浏览 · 2,000 嵌晶玉",
        "blue",
        "预约奖励",
      ],
      [
        "login", 21, 36,
        "周年庆典月卡",
        "01.07 更新后 · 最高 6,000 嵌晶玉",
        "gold",
        "登录领取",
        "login",
        1,
      ],
      [
        "choose", 36, 46,
        "六星干员与武器自选",
        "01.22 — 下次维护前",
        "violet",
        "周年福利",
      ],
    ],
    [
      ["free", 13, 21, "行军者的报到", "满潜米米诺与明日之星", "cyan"],
      [
        "three", 21, 36,
        "庆典赠礼",
        "版本期间 · 三日签到与免费服装",
        "blue",
        "",
        "three",
        1,
      ],
      ["look", 36, 46, "前行足迹", "01.22 年度回顾", "night", "", "look", 1],
    ],
  ],
  [
    [
      ["finish", 13, 21, "旧版限时活动", "竞技大会、萝卜游乐等四项", "amber"],
      [
        "map", 21, 36,
        "白垩洲与罗德岛",
        "01.07 更新后 · 可先行解锁",
        "blue",
        "",
        "map",
        1,
      ],
      [
        "ink", 36, 46,
        "影拓丰碑 · 墨绘生灵",
        "01.22 玩法更新",
        "night",
        "",
        "ink",
        1,
      ],
    ],
    [
      ["san", 14 + 4/24, 21 + 4/24, "理智补给", "12.31 04:00 — 01.07 04:00", "green"],
      [
        "story", 21, 25,
        "直到世界尽头",
        "01.07 更新后",
        "wine",
        "",
        "story",
        1,
      ],
      ["week", 25, 35, "周行游记", "01.11 开启", "gold", "", "week", 1],
      ["supply", 35, 42, "理智补给", "01.21 开启", "green", "", "san", 1],
      ["rogue", 42, 46, "破碎协议", "01.28 开启", "night", "", "rogue", 1],
    ],
  ],
  [
    [
      [
        "pop", 15, 45,
        "一周年主题快闪",
        "01.01 — 01.30 · 广州至 01.28",
        "cyan",
        "五城快闪",
      ],
    ],
    [
      ["concert", 15, 18, "终末回响", "01.01 – 03 上海", "gold"],
      ["concert", 24, 27, "线上播出", "01.10 19:30", "night", "", "concert", 1],
      [
        "pizza", 27, 37,
        "必胜客 · 终末地必胜派对",
        "01.13 预售 · 01.14 上线",
        "red",
        "",
        "pizza",
        1,
      ],
      [
        "festival", 38, 46,
        "新春庆生会",
        "01.31 19:00",
        "violet",
        "",
        "festival",
        2,
      ],
    ],
  ],
];
// Keep original activity IDs, artwork and checkmarks. Historical entries are separate
// data records, and may overlap the current checklist's grouped reminders.
const tracks = latestTracks.map((rows, category) => rows && rows.map(row => row
  .filter(b => b[0] !== "finish")
  .map(b => {
    const copy = b.slice();
    if (copy[0] === "free") { copy[1] = -0.5; copy[2] = 21.25; }
    copy[1] += originShift;
    copy[2] += originShift;
    return copy;
  })));
// Exact early-morning deadlines stay on their own row instead of overlapping
// version-relative activities whose start time is not yet confirmed.
for (const [category, id] of [[3, "book"], [4, "san"]]) {
  const row = tracks[category].find(row => row.some(b => b[0] === id));
  const [entry] = row.splice(row.findIndex(b => b[0] === id), 1);
  tracks[category].push([entry]);
}
tracks[3].push([["pale-sign", originShift + 14.5, originShift + 21.25,
  "苍白异动签到", "12.31 12:00 — 维护前 · 500 玉 + 2 基础寻访凭证", "gold"]]);
tracks[4].push([["season-alert", originShift - 0.5, originShift + 21.25, "战争回响 · 警觉赛季", "12.16 12:00 — 维护前 · 300 嵌晶玉", "blue"]]);
// Version lines represent a civil date, not a promised maintenance hour.
// Keep actual event intervals for day lookup; only snap version-relative paint
// boundaries to that date. Explicit 04:00/12:00 deadlines retain their offsets.
function visualBand(raw) {
  const b = raw.slice(), e = db[b[0]];
  const startDay = Math.floor(b[1] + 1 + 1e-7);
  const endDay = Math.floor(b[2] + 1 + 1e-7);
  if (e.archive) {
    const [from, to = ""] = e.date.split(" — ");
    if (versionDays.has(startDay) && /更新后|维护后/.test(from)) b[1] = startDay - 1;
    if (versionDays.has(endDay) && /维护前/.test(to)) b[2] = endDay - 1;
  } else {
    if (versionDays.has(startDay) && ["war","login","three","map","story"].includes(b[0])) b[1] = startDay - 1;
    if (versionDays.has(endDay) && ["rossi","free","season-alert","pale-sign"].includes(b[0])) b[2] = endDay - 1;
  }
  return b[2] > b[1] ? b : raw;
}
const disjoint = (a,b) => a[2] <= b[1] || a[1] >= b[2];
const archiveColors = { 1: "red", 2: "night", 3: "gold", 4: "blue", 5: "cyan" };
function historicalBand(e) {
  const at = dateIndex(e.start);
  const left = e.end ? at - 1 : Math.floor(at) - 1;
  const right = e.end ? Math.min(dayCount, dateIndex(e.end)) - 1 : Math.floor(at);
  return [e.id, left, Math.max(left + 0.18, right), e.title, e.date.replace(/2026-/g, "").replace(/2027-/g, ""), archiveColors[e.category], e.version, historyArt[e.id]?.file, e.end ? undefined : 1];
}
for (const e of historyEvents.slice().sort((a, b) => dateIndex(a.start) - dateIndex(b.start))) {
  const band = historicalBand(e);
  const rows = tracks[e.category];
  let row = rows.find(row => row.every(other => disjoint(band, other) && disjoint(visualBand(band), visualBand(other))));
  if (!row) { row = []; rows.push(row); }
  row.push(band);
}
for (const rows of tracks.slice(1)) {
  for (const row of rows) row.sort((a, b) => a[1] - b[1]);
}
const group = (e) => e.category ?? (
  e.g === 0
    ? ["finish", "san"].includes(e.id)
      ? 4
      : 3
    : e.g === 1
      ? e.id === "carry"
        ? 2
        : 1
      : e.g + 1);
const matches = (e, g) => !g || group(e) === g || (!e.archive && g === 2 && e.g === 1);
root.style.setProperty("--days", String(dayCount));
let active = 0,
  checking = false,
  space = 1,
  step = 76,
  saved = startIndex,
  completed = new Set(),
  storageOk = true;
const storeKey = "talos2-202701-checks";
try {
  completed = new Set(
    JSON.parse(localStorage.getItem(storeKey) || "[]").filter((id) => db[id] && !db[id].archive),
  );
} catch {
  storageOk = false;
}
const fmt = (i) => {
  const d = days[i];
  return String(d.getUTCMonth() + 1).padStart(2, "0") + "." + String(d.getUTCDate()).padStart(2, "0");
};
let selectedDay = -1;
const classDay = (i) =>
  (i === selectedDay ? " selectedDay" : "") +
  (i === indexToday ? " current" : "") +
  (versionDays.has(i) ? " versionBoundary" : "") +
  ([0, 6].includes(days[i].getUTCDay()) ? " weekend" : "") +
  (versionDays.has(i) || [22 + originShift, 37 + originShift, 43 + originShift].includes(i) ? " important" : "");
// Also support the previously deployed HTML during a CDN cache transition.
if (!$("#versions")) {
  const strip = document.createElement("div");
  strip.id = "versions";
  strip.setAttribute("aria-label", "版本区间");
  $("#dates").before(strip);
}
$("#versions").innerHTML = historyVersions.map((v, i) => {
  const first = Math.floor(dateIndex(v.start));
  const next = historyVersions[i + 1];
  const duration = (next ? Math.floor(dateIndex(next.start)) : dayCount) - first;
  return '<div class="versionSegment" style="--duration:' + duration +
    '" title="V' + v.label + '"><span>V' + v.label + '</span></div>';
}).join("");
// The picker retains every day, while only the visible dates and a small
// overscan are mounted in the horizontal timeline.
const dateStrip = $("#dates");
function dateButton(i) {
  const d = days[i];
  return '<button class="date' + classDay(i) + '" style="--i:' + i +
    '" data-day="' + i + '" aria-label="查看 ' + fmt(i) +
    ' 的活动"><b>' +
    (i === 0 || d.getUTCDate() === 1 ? fmt(i) : fmt(i).slice(-2)) +
    '</b><small>' + (i === indexToday ? "今天" : "周" + "日一二三四五六"[d.getUTCDay()]) +
    "</small></button>";
}
$("#filters").innerHTML = names
  .map((n, i) => '<button data-g="' + i + '">' + n + "</button>")
  .join("");
// Decode only artwork that is still near the viewport after a swipe. Images
// already requested (and therefore cached) can be restored immediately.
let scrollIdleTimer = 0, scrolling = false;
const pendingArt = new Set(), requestedArt = new Set();
function showArt(img) {
  if (!img.isConnected) return;
  const src = img.dataset.src;
  const thumb = img.dataset.thumb;
  img.src = thumb && matchMedia("(max-width:740px)").matches ? thumb : src;
  requestedArt.add(img.src);
  if (artwork) artwork.unobserve(img);
  pendingArt.delete(img);
}
function finishScrollArt() {
  scrolling = false;
  scrollIdleTimer = 0;
  for (const img of pendingArt) { pendingArt.delete(img); showArt(img); }
}
function noteScroll() {
  scrolling = true;
  if (scrollIdleTimer) clearTimeout(scrollIdleTimer);
  scrollIdleTimer = setTimeout(finishScrollArt, 100);
}
const artwork = "IntersectionObserver" in window
  ? new IntersectionObserver(entries => {
      for (const entry of entries) {
        const img = entry.target;
        if (!entry.isIntersecting) { pendingArt.delete(img); continue; }
        const chosen = img.dataset.thumb && matchMedia("(max-width:740px)").matches ? img.dataset.thumb : img.dataset.src;
        if (!scrolling || requestedArt.has(new URL(chosen, document.baseURI).href)) showArt(img);
        else pendingArt.add(img);
      }
    }, { rootMargin: "70px 110px" })
  : null;
// Small mobile thumbnails are only used for the banner; detail keeps the full image.
const mobileThumbs = new Set(["rossi","war","nam","zhuang","wolf","sword","gun","boat","login","choose","three","look","map","ink","story","week","san","rogue","pop","concert","pizza","festival","book","free","finish","code","inbox","carry","scratch","mini","more"]);
function lazy(art) {
  const src = 'art/' + art + '.webp';
  return (artwork ? "data-src" : "src") + '="' + src + '"' +
    (mobileThumbs.has(art) ? ' data-thumb="art/thumb/' + art + '.webp"' : '');
}
function watch() {
  if (artwork)
    $$("img[data-src]:not([src])").forEach((img) => artwork.observe(img));
}
function band(raw, geometry = visualBand(raw)) {
  const [id, start, end, title, sub, color, tag, defaultArt = id, mode] = geometry;
  const info = historyArt[id], art = info?.file || defaultArt;
  const hasArt = info || (!db[id].archive && !db[id].noArt);
  let [c, a] = palettes[color];
  return (
    '<div class="band ' +
    (completed.has(id) ? "done " : "") +
    (mode ? "pin " : "") +
    (db[id].archive ? "historical " : "") +
    (info ? "hasArchiveArt " : "") +
    (info?.kind === "版本示意配图" ? "versionArt " : "") +
    (mode === 2 ? "flipped" : "") +
    '" data-id="' +
    id +
    '" style="--l:' +
    (start + 1) +
    ";--n:" +
    (end - start) +
    ";--c:" +
    c +
    ";--accent:" +
    a +
    '"><div class="eventText"><b>' +
    title +
    (tag ? "<em>" + tag + "</em>" : "") +
    "</b><small>" +
    sub +
    '</small></div>' +
    (hasArt ? '<img class="art" alt="" loading="' +
    (start < originShift + 16 && ["war", "rossi", "sword", "wolf"].includes(art)
      ? "eager" : "lazy") +
    '" decoding="async" draggable="false" ' + lazy(art) + '>' : "") +
    '<button data-open="' +
    id +
    '" aria-label="' +
    title +
    "，" +
    sub +
    '，查看详情"></button>' +
    (db[id].archive ? "" : '<span class="finishMark">' + icon("ok") + '</span>') +
    "</div>"
  );
}
$("#lanes").innerHTML =
  '<div class="grid">' +
  "</div>" +
  tracks
    .slice(1)
    .map(
      (rows, i) =>
        '<section class="lane" data-type="' +
        (i + 1) +
        '"><div class="cat"><i>' +
        icon(ikey[i + 1]) +
        "</i>" +
        names[i + 1] +
        '</div><div class="tracks">' +
        rows
          .map(
            (row, ri) =>
              '<div class="row' +
              (ri > 1 ? " extra" : "") +
              '" data-track="' + ri + '">' +
              "</div>",
          )
          .join("") +
        "</div></section>",
    )
    .join("");
const laneRows = $$(".lane").map((lane, i) => ({
  lane,
  rows: Array.from(lane.querySelectorAll(".row")).map((row, ri) => ({
    row,
    data: tracks[i + 1][ri].map(raw => ({ raw, box: visualBand(raw) })),
    mounted: new Map()
  }))
}));
const grid = $(".grid"), template = document.createElement("template");
const mountedDates = new Map(), mountedGrid = new Map();
let windowFirst = -1, windowEnd = -1, windowFilter = -1;
function node(html) {
  template.innerHTML = html;
  return template.content.firstElementChild;
}
function removeMounted(el) {
  if (artwork) el.querySelectorAll("img[data-src]").forEach(img => { artwork.unobserve(img); pendingArt.delete(img); });
  el.remove();
}
function updateDateWindow(container, map, first, end, factory) {
  for (const [i, el] of map) {
    if (i < first || i >= end) {
      // Do not abruptly blur a keyboard-focused date.
      if (el === document.activeElement) continue;
      el.remove();
      map.delete(i);
    }
  }
  // Keep DOM order chronological for tab navigation. Batch missing nodes.
  for (let i = end - 1; i >= first; i--) {
    if (map.has(i)) continue;
    const el = node(factory(i));
    container.insertBefore(el, map.get(i + 1) || null);
    map.set(i, el);
  }
}
function mountWindow(left, right) {
  // Tile boundaries avoid replacing content when crossing every individual day;
  // a four-day buffer allows native scrolling between animation frames.
  const margin = 6, buffer = 12;
  if (windowFilter === active && (windowFirst === 0 || left - windowFirst >= margin) &&
      (windowEnd === dayCount || windowEnd - right > margin)) return;
  const first = Math.max(0, left - buffer), end = Math.min(dayCount, right + buffer + 1);
  windowFirst = first; windowEnd = end; windowFilter = active;
  updateDateWindow(dateStrip, mountedDates, first, end, dateButton);
  for (const lane of laneRows) {
    for (const {row, data, mounted} of lane.rows) {
      const wanted = lane.lane.hidden ? [] : data.filter(({box}) =>
        box[1] + 1 < end && box[2] + 1 > first);
      const keep = new Set(wanted);
      for (const [entry, el] of mounted) {
        if (!keep.has(entry)) { removeMounted(el); mounted.delete(entry); }
      }
      const fragment = document.createDocumentFragment(), images = [];
      for (const entry of wanted) {
        if (mounted.has(entry)) continue;
        const el = node(band(entry.raw, entry.box));
        el.querySelectorAll("img[data-src]").forEach(img => images.push(img));
        fragment.append(el); mounted.set(entry, el);
      }
      row.append(fragment);
      if (artwork) images.forEach(img => artwork.observe(img));
    }
  }
}
const specialGridDays = new Set([...versionDays, indexToday].filter(i => i >= 0 && i < dayCount));
for (const i of specialGridDays) {
  const el = node('<span class="' + classDay(i) + '" style="--i:' + i + '"></span>');
  grid.append(el); mountedGrid.set(i, el);
}
function markSelected(i) {
  for (const el of [mountedDates.get(selectedDay), mountedGrid.get(selectedDay)]) {
    if (el) el.classList.remove("selectedDay");
  }
  if (selectedDay >= 0 && !specialGridDays.has(selectedDay)) {
    mountedGrid.get(selectedDay)?.remove();
    mountedGrid.delete(selectedDay);
  }
  selectedDay = i;
  if (i >= 0 && !mountedGrid.has(i)) {
    const el = node('<span class="' + classDay(i) + '" style="--i:' + i + '"></span>');
    grid.append(el); mountedGrid.set(i, el);
  }
  for (const el of [mountedDates.get(i), mountedGrid.get(i)]) {
    if (el) el.classList.add("selectedDay");
  }
}
function renderCards(arr) {
  return arr.length
    ? '<div class="cards">' +
        arr
          .map(
            (e) => e.archive
              ? '<div class="itemline historicalCard" data-id="' + e.id +
                '"><button class="listRow" data-open="' + e.id +
                '">' + (historyArt[e.id] ? '<img loading="lazy" alt="" ' + lazy(historyArt[e.id].file) + '>' : '') + '<span><b>' + e.title + '</b><small>' + e.version + ' · ' + e.date +
                '</small></span></button><span class="archiveBadge">档案</span></div>'
              : '<div class="itemline" data-id="' +
              e.id +
              '"><button class="listRow" data-open="' +
              e.id +
              '">' + (historyArt[e.id] ? '<img loading="lazy" alt="" ' + lazy(historyArt[e.id].file) + '>' : e.noArt ? '' : '<img loading="lazy" alt="" ' + lazy(e.id) + '>') +
              "<span><b>" +
              e.title +
              "</b><small>" +
              e.date +
              '</small></span></button><label class="tick" title="标记已核对"><input type="checkbox" data-check="' +
              e.id +
              '" aria-label="已核对 ' +
              e.title +
              '"></label></div>',
          )
          .join("") +
        "</div>"
    : '<p class="empty">没有符合条件的活动</p>';
}
function updateChecks() {
  watch();
  $("#count").textContent = currentEvents.filter(e => completed.has(e.id)).length + "/" + currentEvents.length;
  $$("[data-id]").forEach((el) =>
    el.classList.toggle("done", completed.has(el.dataset.id)),
  );
  $$("[data-check]").forEach(
    (el) => (el.checked = completed.has(el.dataset.check)),
  );
  let b = $("[data-toggle]");
  if (b) {
    let done = completed.has(b.dataset.toggle);
    b.setAttribute("aria-pressed", done);
    b.innerHTML = icon("ok") + (done ? "已核对 · 点击撤销" : "标记已核对");
  }
}
function toggle(id) {
  if (completed.has(id)) completed.delete(id);
  else completed.add(id);
  try {
    localStorage.setItem(storeKey, JSON.stringify([...completed]));
  } catch {
    storageOk = false;
  }
  if (checking && $("#pending").checked) drawList();
  updateChecks();
  $("#status").textContent =
    (completed.has(id) ? "已核对" : "已撤销") + db[id].title;
}
function drawList() {
  let arr = currentEvents.filter(
    (e) =>
      matches(e, active) && (!$("#pending").checked || !completed.has(e.id)),
  );
  list.innerHTML =
    "<h2>" +
    names[active] +
    "活动 · " +
    arr.length +
    "</h2>" +
    renderCards(arr) +
    '<p class="empty">' +
    (storageOk
      ? "核对记录保存在当前浏览器。"
      : "当前浏览器无法保存记录，进度仅本次有效。") +
    "</p>";
  updateChecks();
}
function render() {
  windowFilter = -1;
  rowWindowLeft = rowWindowRight = -1;
  $$("#filters button").forEach((el, i) =>
    el.setAttribute("aria-pressed", i === active),
  );
  $("#tasks").setAttribute("aria-pressed", checking);
  $("#timeline").setAttribute("aria-pressed", !checking);
  [board, $(".controls"), $("#calendarHead"), $(".positioner")].forEach(
    (el) => (el.hidden = checking),
  );
  list.hidden = $(".remaining").hidden = !checking;
  if (checking) {
    drawList();
    return;
  }
  $$(".lane").forEach(
    (el) => (el.hidden = active !== 0 && +el.dataset.type !== active),
  );
  const more = ["code", "inbox", "carry", "scratch", "mini", "more"]
    .map((id) => db[id])
    .filter((e) => matches(e, active));
  $("#unscheduled").innerHTML = more.length
    ? "<h2>补充信息与待定活动</h2>" + renderCards(more)
    : "";
  $("#notes").innerHTML =
    '<span>活动时段</span><span>仅标开启日或阶段</span><span>版本线按日期，具体维护时刻以公告为准</span><button data-open="book">预约截止时间说明</button>';
  updateChecks();
  layout(saved);
}
function show(content) {
  inside.innerHTML = '<div class="inner">' + content + "</div>";
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  updateChecks();
}
function detail(id, origin) {
  const art = origin?.closest(".band")?.querySelector(".art");
  const isWeapon = origin?.closest('[data-type="2"]') && !db[id]?.archive;

  const e = db[id];
  if (!e) return;
  const name = isWeapon
    ? origin.parentNode.querySelector(".eventText b").firstChild.textContent
    : e.title;
  const when = isWeapon
    ? origin.parentNode.querySelector("small").textContent
    : e.date;
  const weaponText = isWeapon
    ? "<p><b>对应干员</b>　" +
      { rossi: "洛茜", war: "华法琳", nam: "南契", zhuang: "庄方宜" }[id] +
      " · 与干员合并核对</p>"
    : "";
  let text =
    (e.archive ? '<p class="archiveBadge">' + e.version + ' · 历史资料，不计入当前待办</p>' : '') +
    '<div class="meta">' +
    icon("calendar") +
    when +
    '</div><h2 id="title">' +
    name +
    "</h2>" +
    weaponText +
    "<p>" +
    e.a +
    "</p><p>" +
    e.b +
    "</p>";
  text +=
    '<div class="links">' +
    e.links
      .map(
        ([label, url]) =>
          '<a href="' +
          url +
          '" target="_blank" rel="noopener noreferrer">' +
          label +
          "</a>",
      )
      .join("") +
    '</div>' + (e.archive ? '' : '<button class="do" data-toggle="' + id + '"></button>');
  show(text);
  const info = historyArt[id];
  if (!info && (e.archive || e.noArt)) { $("#close").focus({ preventScroll: true }); return; }
  const pic = new Image();
  pic.className = "detailPic";
  pic.alt = "";
  pic.src = info ? "art/" + info.file + ".webp" : art?.dataset.src || art?.src || "art/" + id + ".webp";
  if (info) {
    const caption = document.createElement("div");
    caption.className = "archiveArtCaption";
    const link = document.createElement("a");
    link.href = info.source;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = info.kind + " · 图片来源";
    caption.append(link);
    inside.prepend(pic, caption);
  } else inside.prepend(pic);
  $("#close").focus({ preventScroll: true });
}
function forDay(i) {
  const ids = new Set();
  tracks.slice(1).forEach((rows, k) => {
    if (active && active !== k + 1) return;
    for (const [id, start, end, , , , , , mode] of rows.flat()) {
      if (
        mode
          ? mode === 2
            ? i === end
            : i === Math.floor(start) + 1
          : i > start && i - 1 < end
      )
        ids.add(id);
    }
  });
  show(
    '<h2 id="title">' +
      fmt(i) +
      " · " +
      names[active] +
      "日程</h2><p>包含当日处于活动时段的项目和当日开启节点。仅预告起始日的活动不在后续日期重复列出。</p>" +
      renderCards([...ids].map((id) => db[id])),
  );
}
function search() {
  show(
    '<h2 id="title">搜索全部活动</h2><input type="search" aria-label="搜索活动" placeholder="查找干员、武器、福利或日期" id="query"><div id="results"></div>',
  );
  let input = $("#query");
  input.oninput = () => {
    let q = input.value.trim().toLowerCase();
    $("#results").innerHTML = renderCards(
      events.filter((e) =>
        [e.title, e.a, e.b, e.date, e.version || ""].join(" ").toLowerCase().includes(q),
      ),
    );
    updateChecks();
  };
  input.oninput();
  input.focus();
}
function view(on) {
  if (!checking) saved = sc.scrollLeft / step;
  checking = on;
  render();
  window.scrollTo({ top: 0, behavior: "instant" });
}
function layout(index) {
  if (checking || !sc.clientWidth) return;
  space = sc.clientWidth - $(".corner").offsetWidth;
  const mobile = window.innerWidth < 741;
  let ideal = (mobile ? [58, 49, 84] : [77, 54, 106])[+$("#zoom").value || 0];
  step = Math.max(ideal, Math.ceil(space / 33));
  root.style.setProperty("--day", step + "px");
  root.style.setProperty("--space", space + "px");
  root.style.setProperty(
    "--thumb",
    Math.min(100, (100 * space) / (dayCount * step)) + "%",
  );
  sc.scrollLeft = index * step;
  sync(true);
}
const clip = $(".clip"),
  prev = $("#prev"),
  next = $("#next"),
  month = $("#month");
let lastHeaderX = 0, syncFrame = 0, rowWindowLeft = -1, rowWindowRight = -1;
function requestSync() {
  if (!syncFrame) syncFrame = requestAnimationFrame(() => { syncFrame = 0; sync(); });
}
function sync(force = false) {
  if (checking) return;
  if (force && syncFrame) { cancelAnimationFrame(syncFrame); syncFrame = 0; }
  const x = sc.scrollLeft, max = Math.max(0, dayCount * step - space);
  saved = x / step;
  if (Math.abs(x - lastHeaderX) >= .5 || force) {
    lastHeaderX = x;
    clip.scrollLeft = x;
  }
  slider.value = max > 0 ? (1000 * x) / max : 0;
  const left = Math.max(0, Math.min(dayCount - 1, Math.floor(saved + 0.001))),
    right = Math.max(left, Math.min(dayCount - 1, Math.ceil((x + space) / step) - 1));
  if (prev.disabled !== (x < 1)) prev.disabled = x < 1;
  if (next.disabled !== (x >= max - 1)) next.disabled = x >= max - 1;
  mountWindow(left, right);
  if (!force && left === rowWindowLeft && right === rowWindowRight) return;
  rowWindowLeft = left; rowWindowRight = right;
  const m = (days[left].getUTCMonth() + 1) + " 月";
  month.title = days[left].getUTCFullYear() + "年" + m;
  if (month.textContent !== m) month.textContent = m;
  const label = fmt(left) + " 至 " + fmt(right);
  if (slider.getAttribute("aria-valuetext") !== label)
    slider.setAttribute("aria-valuetext", label);
  // Evaluate row height changes only when the date range changes, not on
  // every pixel. DOM writes are batched after reading the scroll position.
  for (const lane of laneRows) {
    if (lane.lane.hidden) continue;
    const shown = lane.rows.map(({data}) =>
      data.some(({raw:b}) => b[1] + 1 < right + 2 && b[2] + 1 > left - 1));
    if (!shown.some(Boolean)) shown[0] = true;
    lane.rows.forEach(({row}, i) => { if (row.hidden === shown[i]) row.hidden = !shown[i]; });
    lane.lane.classList.toggle("hasExtra", shown.slice(2).some(Boolean));
  }
}
function scroll(x, instant = false) {
  const max = Math.max(0, dayCount * step - space);
  const left = Math.max(0, Math.min(max, x));
  sc.scrollTo({
    left,
    behavior: instant || matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
  });
  if (instant) sync(true);
}
// Jump directly instead of animating across hundreds of dates. The visible row
// count changes by version; an interrupted smooth scroll can otherwise stop early.
function jumpToDay(value) {
  const i = +value;
  if (!Number.isInteger(i) || i < 0 || i >= dayCount) return;
  markSelected(i);
  // Closing a modal restores focus to the opener; scroll only after this is done.
  dialog.close();
  scroll(i * step, true);
  $("#status").textContent = "已定位到 " + days[i].toISOString().slice(0,10);
}
const turn = (dir) =>
  scroll(
    sc.scrollLeft + dir * step * Math.max(1, Math.floor(space / step) - 1),
  );
sc.addEventListener("scroll", () => { noteScroll(); requestSync(); }, { passive: true });
// The header is a native horizontal scroll surface too (touch and trackpads).
// Ignore scroll events generated by sync() so they never interrupt an arrow jump.
clip.addEventListener("scroll", () => {
  if (checking || Math.abs(clip.scrollLeft - lastHeaderX) < 0.5) return;
  noteScroll();
  lastHeaderX = clip.scrollLeft;
  sc.scrollLeft = lastHeaderX;
  requestSync();
}, { passive: true });
slider.oninput = () => {
  scroll((Math.max(0, dayCount * step - space) * slider.value) / 1000, true);
};
prev.onclick = () => turn(-1);
next.onclick = () => turn(1);
$("#zoom").onchange = () => layout(saved);
$("#jump").onclick = () =>
  show(
    '<h2 id="title">跳转到日期</h2><div class="shortcuts">' +
      [
        ...historyVersions.map(v => [Math.floor(dateIndex(v.start)), v.label]),
        [37 + originShift, "01.22 一周年"],
        [43 + originShift, "01.28 南契"],
      ]
        .map(([i, s]) => '<button data-jump="' + i + '">' + s + "</button>")
        .join("") +
      '</div><div class="calendarPicker">' +
      days
        .map(
          (d, i) =>
            '<button class="' +
            classDay(i) +
            '" data-jump="' +
            i +
            '">' +
            (d.getUTCFullYear() === 2027 ? "27." : "26.") + fmt(i) +
            "</button>",
        )
        .join("") +
      "</div>",
  );
$("#today").onclick = () => {
  markSelected(-1);
  scroll(Math.max(0, indexToday - 1) * step, true);
};
if (indexToday < 0 || indexToday >= dayCount) {
  $("#today span").textContent = "版本日";
  $("#today").onclick = () => scroll((22 + originShift) * step, true);
}
$("#timeline").onclick = () => view(false);
$("#tasks").onclick = () => view(true);
$("#pending").onchange = drawList;
$("#find").onclick = search;
$("#help").onclick = () =>
  show(
    '<h2 id="title">使用日历</h2><p>拖动日期栏、版本栏或下方活动时间轴，也可滑动触控板或使用上方滑轨翻阅。点击日期查看当天项目，点色条查奖励和官方链接。历史活动自2026年1月22日公测起收录；点月份可按版本跳转。仅记录开启节点及跨期推算均在详情注明，历史档案不计当前清单。版本标线按换版日期显示，维护前和更新后的活动条对齐该日期；明确至几点结束的活动仍按实际时间显示。</p><p>把焦点放到时间轴后，用左右方向键移动一天，Page Up 和 Page Down 翻页，Home 和 End 到达两端。按 / 搜索，Esc 关闭弹窗。</p><p>清单只保存在当前浏览器。点击右上角“下载月图”可保存从今天起未来 30 天的 PNG 时间轴（末尾不足 30 天时仅导出已收录的未来日期，不受当前筛选影响）。国服时间为 UTC+8，资料整理于 2026 年 12 月 30 日。</p>',
  );
$("#back").onclick = () => window.scrollTo(0, 0);
$("#close").onclick = () => dialog.close();
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) {
    let r = dialog.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      dialog.close();
  }
});
let drag = null,
  suppress = false;
for (const area of [sc, clip])
  area.addEventListener("pointerdown", (e) => {
    if (
      e.pointerType !== "mouse" ||
      e.button !== 0 ||
      (area === sc &&
        e.clientY >= sc.getBoundingClientRect().top + sc.clientHeight)
    )
      return;
    suppress = false;
    drag = { id: e.pointerId, x: e.clientX, start: sc.scrollLeft, area };
  });
window.addEventListener("pointermove", (e) => {
  if (!drag || drag.id !== e.pointerId) return;
  const delta = e.clientX - drag.x;
  if (!suppress && Math.abs(delta) < 5) return;
  if (!suppress) {
    drag.area.setPointerCapture(e.pointerId);
    drag.area.classList.add("drag");
    suppress = true;
  }
  e.preventDefault();
  sc.scrollLeft = Math.max(0, Math.min(dayCount * step - space, drag.start - delta));
  requestSync();
});
function stopDrag() {
  drag = null;
  sc.classList.remove("drag");
  clip.classList.remove("drag");
  setTimeout(() => (suppress = false), 0);
}
for (let type of ["pointerup", "pointercancel", "blur"])
  window.addEventListener(type, stopDrag);
document.addEventListener("click", (e) => {
  if (suppress) return;
  let b = e.target.closest("button");
  if (!b) return;
  let d = b.dataset;
  if (d.jump !== undefined) {
    jumpToDay(d.jump);
    return;
  }
  if (d.open) detail(d.open, b);
  if (d.day !== undefined) forDay(+d.day);
  if (d.toggle) toggle(d.toggle);
  if (d.g !== undefined) {
    active = +d.g;
    render();
    const y = $("#tools").getBoundingClientRect().top;
    if (y === 0)
      window.scrollTo(
        0,
        $(".hero").getBoundingClientRect().bottom + window.scrollY,
      );
  }
});
window.addEventListener("storage", (e) => {
  if (e.key !== storeKey) return;
  try {
    completed = new Set(JSON.parse(e.newValue || "[]").filter((id) => db[id] && !db[id].archive));
    if (checking) drawList();
    updateChecks();
  } catch {}
});
document.addEventListener("change", (e) => {
  if (e.target.dataset.check) toggle(e.target.dataset.check);
});
document.addEventListener("keydown", (e) => {
  if (dialog.open || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === "/") {
    e.preventDefault();
    search();
    return;
  }
  if (checking || !sc.contains(e.target)) return;
  const x = sc.scrollLeft;
  let pos = {
    ArrowLeft: x - step,
    ArrowRight: x + step,
    PageUp: x - space + step,
    PageDown: x + space - step,
    Home: 0,
    End: dayCount * step,
  }[e.key];
  if (pos !== undefined) {
    e.preventDefault();
    scroll(pos);
  }
});
$("#dates").addEventListener("focusin", (e) => {
  if (
    e.target.matches(":focus-visible") &&
    e.target.dataset.day !== undefined
  ) {
    let x = +e.target.dataset.day * step;
    if (x < sc.scrollLeft || x + step > sc.scrollLeft + space)
      sc.scrollLeft = x;
    sync(true);
  }
});
let measuredWidth = 0;
new ResizeObserver(() => {
  if (checking || !sc.clientWidth) return;
  // Row counts vary while scrolling; a height-only change is not a resize of
  // the timeline viewport and must never reset or interrupt its scroll position.
  if (sc.clientWidth === measuredWidth) return;
  measuredWidth = sc.clientWidth;
  layout(saved);
}).observe(sc);
render();
