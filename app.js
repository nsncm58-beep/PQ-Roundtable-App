/* Pit & Quarry Roundtable & Conference app. Content lives in data.js. */
(() => {
"use strict";

/* ------------------------------ helpers ------------------------------ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const slug = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const enc = encodeURIComponent;

const ICONS = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
  users: '<path d="M16 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-6A3.5 3.5 0 0 0 3 18.5V20"/><circle cx="9.5" cy="8" r="3.5"/><path d="M21 20v-1.5a3.5 3.5 0 0 0-2.6-3.4M15.5 4.6a3.5 3.5 0 0 1 0 6.8"/>',
  grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.2"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.2"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.2"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.2"/>',
  pin: '<path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  map: '<path d="M9 4 3 6.5v13.5L9 17.5l6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',
  video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3z"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.7"/><path d="m21 15-4.5-4.5L7 20"/>',
  pencil: '<path d="M4 20h4L19.5 8.5a2.1 2.1 0 0 0-3-3L5 17z"/><path d="m14.5 7.5 3 3"/>',
  file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  chev: '<path d="m9 5 7 7-7 7"/>',
  back: '<path d="m15 5-7 7 7 7"/>',
  star: '<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.7l5.9-.8z"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  down: '<path d="M12 4v12M6 11l6 6 6-6M5 20h14"/>',
  bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21a2 2 0 0 0 4 0"/>',
  horn: '<path d="M4 10v4a1 1 0 0 0 1 1h2.500l7.500 4V5L7.500 9H5a1 1 0 0 0-1 1z"/><path d="M18.500 9.500a3.600 3.600 0 0 1 0 5M8 15v3.500a1.600 1.600 0 0 0 3.200 0V16.700"/>',
  clip: '<rect x="5" y="4.500" width="14" height="16.500" rx="2"/><path d="M9 4.500v-1h6v1M9 10h6M9 13.800h6M9 17.500h3"/>',
  hat: '<path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5"/><path d="M14 6a6 6 0 0 1 6 6v3"/><path d="M4 15v-3a6 6 0 0 1 6-6"/><rect x="2" y="15" width="20" height="4" rx="1"/>',
  send: '<path d="M21 3 10 14"/><path d="m21 3-7 18-4-7-7-4z"/>'
};
const ic = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;

/* ------------------------------- state ------------------------------- */
const LS = "pqrt26.v1";
let S;
try { S = JSON.parse(localStorage.getItem(LS)) || {}; } catch (e) { S = {}; }
S.data = S.data || {};
let saveT;
const save = () => { clearTimeout(saveT); saveT = setTimeout(() => { try { localStorage.setItem(LS, JSON.stringify(S)); } catch (e) {} }, 150); };
const saveNow = () => { clearTimeout(saveT); try { localStorage.setItem(LS, JSON.stringify(S)); } catch (e) {} };
window.addEventListener("pagehide", saveNow);
document.addEventListener("visibilitychange", () => { if (document.hidden) saveNow(); });
const ud = () => (S.data[S.user || "guest"] = S.data[S.user || "guest"] || { notes: {}, met: {}, star: {} });
const getNote = k => ud().notes[k] || "";
const UI = { day: null, seg: "attendees", q: "", ptype: "all", aud: null, topic: 0, rot: 0, zoom: 1, draft: "", confirm: false, staffOpen: false, offSignIn: false };
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------- data -------------------------------- */
const TYPE = { partner: "Partner", producer: "Producer", speaker: "Speaker", observer: "Observer", staff: "P&Q staff" };
const TYPES = [["all", "All"], ["partner", "Partners"], ["producer", "Producers"], ["speaker", "Speakers"], ["observer", "Observers"], ["staff", "P&Q staff"]];
const PEOPLE = ATTENDEES.map(([name, company, type, partner]) => ({ id: slug(name), name, company, type, partner }));
STAFF.forEach(g => g.people.forEach(([name, title, phone, email]) => PEOPLE.push({ id: slug(name), name, company: "Pit & Quarry", type: "staff", title, phone, email })));
PEOPLE.forEach(p => { const t = p.name.split(" "); p.sort = (t.slice(1).join(" ") + " " + t[0]).toLowerCase(); p.ini = (t[0][0] + t[t.length - 1][0]).toUpperCase(); });
PEOPLE.sort((a, b) => a.sort.localeCompare(b.sort));
const person = id => PEOPLE.find(p => p.id === id);
const me = () => person(S.user);
const partner = id => PARTNERS.find(p => p.id === id);
const logo = id => `assets/logos/${id}.png`;
const TIERS = [["platinum", "Platinum partner", "c1"], ["gold", "Gold partners", "c2"], ["silver", "Silver partners", "c3"]];
const SESS = {};
EVENT.days.forEach((d, i) => AGENDA[d.key].forEach(s => { s.day = d; s.dayIdx = i; SESS[s.id] = s; }));
const speaker = id => SPEAKERS.find(s => s.id === id);

/* ------------------------------- clock ------------------------------- */
const CLOCKS = [["live", "Live clock"], ["pre", "Before the event"], ["0-600", "Tuesday, 10 a.m."], ["0-1170", "Tuesday, 7:30 p.m."], ["1-500", "Wednesday, 8:20 a.m."], ["1-610", "Wednesday, 10:10 a.m."], ["1-770", "Wednesday, 12:50 p.m."], ["post", "After the event"], ["closed", "After the app closes"]];
function livePos() {
  const parts = {};
  new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
    .formatToParts(new Date()).forEach(p => parts[p.type] = p.value);
  const date = `${parts.year}-${parts.month}-${parts.day}`, m = +parts.hour * 60 + +parts.minute;
  const i = EVENT.days.findIndex(d => d.date === date);
  if (i >= 0) return { d: i, m };
  if (date < EVENT.days[0].date) return { d: -1, m, days: Math.round((Date.parse(EVENT.days[0].date) - Date.parse(date)) / 864e5) };
  return { d: 2, m, after: Math.round((Date.parse(date) - Date.parse(EVENT.days[EVENT.days.length - 1].date)) / 864e5) };
}
function clockSetting() {
  if (S.clock) return S.clock;
  return DEMO_PAST_EVENT && livePos().d === 2 ? "1-500" : "live";   // the 2026 event is over, so the proof of concept opens mid-event
}
function nowPos() {
  const c = clockSetting();
  if (c === "live") return livePos();
  if (c === "pre") return { d: -1, m: 0, demo: true };
  if (c === "post" || c === "closed") return { d: 2, m: 0, demo: true };
  const [d, m] = c.split("-").map(Number);
  return { d, m, demo: true };
}
const clockLabel = () => (CLOCKS.find(c => c[0] === clockSetting()) || CLOCKS[0])[1];
const sessState = (s, pos) => pos.d > s.dayIdx || (pos.d === s.dayIdx && pos.m >= s.end) ? "past" : (pos.d === s.dayIdx && pos.m >= s.start ? "live" : "");

/* After-event mode: once the event has been over for CLOSE_AFTER_DAYS, people get a thank-you screen
   with their notes and nothing else. P&Q staff can open the full app from that screen, and adding
   ?open=1 to the address does the same for testing. */
const CLOSE_AFTER_DAYS = 7;
function isClosed() {
  if (UI.staffOpen || /[?&]open=1/.test(location.search)) return false;
  const c = clockSetting();
  if (c === "closed") return true;
  if (c !== "live") return false;
  const p = livePos(); return p.d === 2 && p.after > CLOSE_AFTER_DAYS;
}

/* --------------------------- app sponsor ---------------------------- */
function sponsor(place) {
  const c = APP_SPONSOR;
  if (!c || !c.enabled || (place && !c.placements[place])) return null;
  const p = c.partnerId && partner(c.partnerId);
  if (p) return { name: p.name.replace(/\s*\(.*\)$/, ""), logo: logo(p.id), href: "#/partner/" + p.id, tagline: c.tagline };
  if (!c.logo) return null;
  return { name: c.name, logo: c.logo, href: c.url || "#/home", ext: !!c.url, tagline: c.tagline };
}
const spAttr = s => `href="${esc(s.href)}"${s.ext ? ' target="_blank" rel="noopener"' : ""}`;
function sponsorStrip(place) {
  const s = sponsor(place); if (!s) return "";
  return `<a class="sp-strip" ${spAttr(s)} data-slot="${place}"><span>App made possible by</span><img src="${s.logo}" alt="${esc(s.name)}"></a>`;
}
function sponsorCard(place) {
  const s = sponsor(place); if (!s) return "";
  return `<a class="sp-card" ${spAttr(s)} data-slot="${place}"><div class="lab">App made possible by</div><img src="${s.logo}" alt="${esc(s.name)}">${s.tagline ? `<div class="tl">${esc(s.tagline)}</div>` : ""}</a>`;
}
const isAppSponsor = id => APP_SPONSOR.enabled && APP_SPONSOR.partnerId === id;

/* ----------------------------- components ---------------------------- */
const noteCount = () => Object.values(ud().notes).filter(t => t && t.trim()).length;
const isStaff = () => { const m = me(); return !!m && m.type === "staff"; };
/* Header shortcuts to announcements and notes, each with a count badge. */
const hb = (k, href, icon, label, n, cls) => `<a class="hb${cls ? " " + cls : ""}" data-k="${k}" href="${href}" aria-label="${label}">${ic(icon)}${n ? `<i>${n}</i>` : ""}</a>`;
const headBtns = (skip, cls) => (skip === "alerts" ? "" : hb("alerts", "#/alerts", "horn", "Announcements", annUnread(), cls)) + (skip === "notes" ? "" : hb("notes", "#/notes", "clip", "My notes", noteCount(), cls));
function refreshBadges() {
  const set = (k, n) => $$(`.hb[data-k="${k}"]`).forEach(a => { let i = $("i", a); if (n) { if (!i) { i = document.createElement("i"); a.appendChild(i); } i.textContent = n; } else if (i) i.remove(); });
  set("notes", noteCount()); set("alerts", annUnread());
  const c = $("#n-count"); if (c) { const n = noteCount(); c.textContent = `${n} note${n === 1 ? "" : "s"}`; }
}
const top = (title, back, skip) => `<header class="top">${back ? `<button class="back" data-act="back" aria-label="Back">${ic("back")}</button>` : ""}<h1>${esc(title)}</h1>${S.user && !isClosed() ? headBtns(skip) : ""}</header>`;
const avatar = (p, lg) => `<span class="av ${p.type}${lg ? " lg" : ""}">${p.ini}</span>`;
function personRow(p) {
  const inner = `${avatar(p)}<span class="tx"><span class="nm">${esc(p.name)}</span><span class="co" style="display:block">${esc(p.company)}</span></span>`;
  const marks = ud().notes["person:" + p.id] ? ic("pencil") : "";
  return `<a class="row" href="#/person/${p.id}">${inner}${marks ? `<span class="marks">${marks}</span>` : ""}<span class="chev">${ic("chev")}</span></a>`;
}
function noteBox(key, ph, label) {
  return `<div class="note"><label>${ic("pencil")} ${label || "My notes"}</label><textarea data-note="${key}" placeholder="${esc(ph)}">${esc(getNote(key))}</textarea><div class="savedmsg"></div></div>`;
}
function qItem(key, text, who) {
  const v = getNote(key);
  return `<li class="q"><p>${who ? `<span class="who">${esc(who)}</span>` : ""}${esc(text)}</p>
    <button class="qbtn" data-act="qnote"${v ? " hidden" : ""}>${ic("pencil")} Add a note</button>
    <textarea data-note="${key}" placeholder="Your notes on this question"${v ? "" : " hidden"}>${esc(v)}</textarea></li>`;
}
/* Strata header: layers of rock that slide at different speeds as the page scrolls. */
const STRATA = [["M0 100C50 86 90 108 140 96S230 82 282 98V260H0Z", "#5c0f13", "hatch", .25], ["M0 122C60 108 110 132 160 118S240 108 282 124V260H0Z", "#A9181E", "dash", .22], ["M0 144C40 134 100 154 150 142S250 132 282 146V260H0Z", "#D12229", "dots", .2], ["M0 164C70 154 120 174 170 162S250 156 282 166V260H0Z", "#c9b79a", "dots", .28], ["M0 181C60 173 130 189 190 179S260 175 282 181V260H0Z", "#F4F1EB", "", 0]];
const STRATA_K = [.55, .4, .27, .14, 0];
function strata(kicker, title, cls) {
  return `<div class="strata${cls ? " " + cls : ""}"><svg viewBox="0 80 282 112" preserveAspectRatio="none" aria-hidden="true"><defs>
    <pattern id="st-dots" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r=".9"/></pattern>
    <pattern id="st-dash" width="12" height="6" patternUnits="userSpaceOnUse"><path d="M0 2h7" stroke="#000"/></pattern>
    <pattern id="st-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><path d="M0 0v6" stroke="#000"/></pattern></defs>
    ${STRATA.map(l => `<g class="ly"><path d="${l[0]}" fill="${l[1]}"/>${l[2] ? `<path d="${l[0]}" fill="url(#st-${l[2]})" opacity="${l[3]}"/>` : ""}</g>`).join("")}</svg>
    <div class="st-tx"><div class="k">${kicker}</div><h2>${esc(title)}</h2></div></div>`;
}
function strataScroll() {
  const el = $(".strata"); if (!el) return;
  const y = Math.max(0, Math.min(window.scrollY, el.offsetHeight));
  $$(".ly", el).forEach((g, i) => { g.style.transform = `translateY(${(y * STRATA_K[i]).toFixed(1)}px)`; });
  const tx = $(".st-tx", el); tx.style.transform = `translateY(${(y * .45).toFixed(1)}px)`; tx.style.opacity = Math.max(0, 1 - y / 130);
}
const locLink = loc => MAP_SPOTS[loc] ? `<a class="loc" href="#/map/${enc(loc)}">${ic("pin")}${esc(loc)}</a>` : `<span class="loc">${ic("pin")}${esc(loc)}</span>`;
const matches = (p, q) => !q || (p.name + " " + p.company).toLowerCase().includes(q);

/* --------------------------- after the event -------------------------- */
function viewClosed() {
  const m = me(), n = S.user ? noteCount() : 0;
  return `<div class="cover-top"></div><div class="signin closed">
    <img class="logo" src="assets/brand/roundtable-stacked.png" alt="Pit &amp; Quarry Roundtable &amp; Conference">
    <h2>Thank you for joining us</h2><div class="where">The ${EVENT.year} Roundtable in ${esc(EVENT.city.split(",")[0])} has wrapped.</div>
    ${S.user ? `<p class="lead">${n ? `You saved ${n} note${n === 1 ? "" : "s"}` : "Your notes"}</p>
      <p class="small muted" style="text-align:left;margin:-4px 0 10px">Notes stay on this device. Save a copy to keep them.</p>
      <a class="btn block" href="#/notes">${ic("pencil")}Open my notes</a>
      <div class="acts" style="margin-top:8px"><button class="btn line" data-act="dlnotes">${ic("down")}Text file</button><button class="btn line" data-act="dlcsv">${ic("grid")}CSV file</button></div>`
      : `<p class="lead">Took notes in the app?</p><p class="small muted" style="text-align:left;margin:-4px 0 10px">Sign in with your name to open them and save a copy.</p>
      <button class="btn block" data-act="offsignin">Sign in to see my notes</button>`}
    ${isStaff() ? `<button class="btn dark block" data-act="staffopen" style="margin-top:8px">P&amp;Q staff: open the full app</button>` : ""}
    ${clockSetting() !== "live" ? `<a class="guest" href="#/clock">Preview clock: ${clockLabel()}</a>` : ""}
    <div class="si-sp">${sponsorCard("home")}</div>
    <div class="si-terms" style="text-decoration:none;margin-top:8px">${m ? `Signed in as ${esc(m.name)}. <button data-act="signout" style="text-decoration:underline">Switch attendee</button> | ` : ""}<a href="#/terms" style="text-decoration:underline">Terms and conditions</a></div>
  </div>`;
}

/* ------------------------------ sign-in ------------------------------ */
function viewSignin() {
  return `<div class="cover-top"></div><div class="signin">
    <img class="logo" src="assets/brand/roundtable-stacked.png" alt="Pit &amp; Quarry Roundtable &amp; Conference">
    <h2>${EVENT.dates}</h2><div class="where">${EVENT.venue} | ${EVENT.city}</div>
    <label class="lead" for="si-sel">Select your name to get started</label>
    <div class="selwrap"><select id="si-sel"><option value="">Choose your name</option>${[["P&amp;Q staff", p => p.type === "staff"], ["Attendees", p => p.type !== "staff"]].map(([label, f]) => `<optgroup label="${label}">${PEOPLE.filter(f).map(p => { const t = p.name.split(" "); return `<option value="${p.id}">${esc(t.slice(1).join(" "))}, ${esc(t[0])} (${esc(p.company)})</option>`; }).join("")}</optgroup>`).join("")}</select>${ic("chev")}</div>
    <button class="btn block" id="si-go" data-act="signin" disabled>Continue</button>
    <button class="guest" data-act="guest">Not on the list? Browse as a guest</button>
    <a class="si-terms" href="#/terms">By continuing, you agree to the app's terms and conditions.</a>
    <div class="si-sp">${sponsorCard("signin")}</div>
  </div>`;
}

/* -------------------------------- home ------------------------------- */
function nowNext() {
  const pos = nowPos();
  if (pos.d < 0) return { before: true, pos };
  if (pos.d > 1) return { after: true, pos };
  const list = AGENDA[EVENT.days[pos.d].key];
  const on = s => s.start <= pos.m && pos.m < s.end;
  let live = list.filter(s => !s.minor && on(s));
  if (!live.length) live = list.filter(s => s.minor && on(s));
  const up = list.filter(s => s.start > pos.m && !s.minor);
  let next = up.length ? up.filter(s => s.start === up[0].start) : [], nextDay = null;
  if (!next.length && pos.d === 0) { nextDay = EVENT.days[1]; next = AGENDA.wed.filter(s => s.start === AGENDA.wed[0].start); }
  if (!live.length && !next.length) return { after: true, pos };
  return { live, next, nextDay, pos };
}
const nnCard = (s, now) => `<a class="nn${now ? "" : " next"}" href="#/session/${s.id}"><div class="t">${s.time}</div><div class="ti">${esc(s.title)}</div>${s.with ? `<div class="lo">${s.speaker ? "with " : ""}${esc(s.with)}</div>` : ""}${s.loc ? `<div class="lo">${ic("pin")}${esc(s.loc)}</div>` : ""}</a>`;
function viewHome() {
  const m = me(), nn = nowNext();
  let nnHtml;
  if (nn.before) nnHtml = `<div class="sec-h"><span>Coming up</span><a href="#/agenda">Full agenda</a></div><a class="nn" href="#/agenda"><div class="t">${EVENT.days[0].label}</div><div class="ti">${nn.pos.days ? `The Roundtable starts in ${nn.pos.days} day${nn.pos.days === 1 ? "" : "s"}` : "The Roundtable starts Tuesday"}</div><div class="lo">${ic("pin")}${EVENT.venue}, ${EVENT.city}</div></a>`;
  else if (nn.after) nnHtml = `<div class="sec-h"><span>That's a wrap</span></div><div class="card"><b>Thank you for joining us in Naples.</b><p class="small muted" style="margin-top:4px">Your notes stay right here.</p></div>`;
  else nnHtml = (nn.live.length ? `<div class="sec-h"><span>Happening now</span><a href="#/agenda">Full agenda</a></div>${nn.live.map(s => nnCard(s, true)).join("")}` : "")
    + (nn.next.length ? `<div class="sec-h"><span>Up next${nn.nextDay ? " " + nn.nextDay.short : ""}</span>${nn.live.length ? "" : '<a href="#/agenda">Full agenda</a>'}</div>${nn.next.map(s => nnCard(s, false)).join("")}` : "");
  const tiles = [["#/map", "map", "Resort map"], ["#/people/speakers", "mic", "Speakers"], ["#/video", "video", "Video interviews"], ["#/info", "info", "Event info"]];
  const sp = sponsorCard("home");
  return `<div class="hero"><svg class="topo" viewBox="0 0 480 260" preserveAspectRatio="xMaxYMin slice" aria-hidden="true"></svg>
    <div class="home-head"><span class="plate"><img src="assets/brand/roundtable-horizontal.jpg" alt="Pit &amp; Quarry Roundtable &amp; Conference"></span><span class="hh-r">${headBtns("", "stone")}${m ? `<a class="hb stone me" href="#/person/${m.id}" aria-label="My profile: ${esc(m.name)}">${ic("hat")}<i>${m.ini}</i></a>` : `<button class="hb stone me" data-act="signout" aria-label="Sign in with your name">${ic("hat")}</button>`}</span></div>
    <div class="hi">Welcome${m ? ", " + esc(m.name.split(" ")[0]) : ""}</div><div class="meta">${EVENT.dates}<br>${EVENT.venue} | ${EVENT.city}</div>
    <a class="clockchip" href="#/clock">${ic("clock")}Preview clock: ${clockLabel()}</a></div>
  <div class="wrap" style="padding-top:2px">
    ${annHome()}
    ${nnHtml}
    ${notesCard()}
    ${isStaff() ? `<div class="sec-h"><span>P&amp;Q staff</span></div><a class="btn dark block" href="#/announce">${ic("send")}Send an announcement</a><a class="btn line block" href="#/reports" style="margin-top:8px">${ic("users")}Staff reports</a>` : ""}
    ${PUSH.status().on ? "" : `<a class="nudge" href="#/alerts">${ic("bell")}<span>Turn on notifications for announcements</span>${ic("chev")}</a>`}
    ${sp ? `<div style="margin-top:18px">${sp}</div>` : ""}
    <div class="sec-h"><span>Photos</span></div>
    <a class="card row" style="border-radius:12px;border:1px solid var(--line)" href="#/photos"><span class="ic">${ic("image")}</span><span class="tx"><span class="nm">Event photos</span><span class="co" style="display:block">See and share photos from the Roundtable</span></span><span class="chev">${ic("chev")}</span></a>
    <div class="sec-h"><span>Quick links</span></div>
    <div class="tiles t4">${tiles.map(t => `<a class="tile" href="${t[0]}">${ic(t[1])}<span>${t[2]}</span></a>`).join("")}</div>
    <div class="foot"><img src="assets/brand/pq-logo-red.png" alt="Pit &amp; Quarry">Presented by Pit &amp; Quarry, a North Coast Media brand<br>${m ? `Signed in as ${esc(m.name)}.` : "Browsing as a guest."} <button data-act="signout" class="red" style="font-weight:600">${m ? "Switch attendee" : "Sign in"}</button><br>Proof of concept | ${EVENT.year} edition | Version ${APP_VERSION}<br><a href="#/terms" style="text-decoration:underline">Terms and conditions</a></div>
  </div>`;
}

function notesCard() {
  const n = noteCount();
  return `<div class="sec-h"><span>My notes</span>${n ? `<a href="#/notes">See all ${n}</a>` : ""}</div>
    <div class="ncard"><div class="nc-t"><span class="ic">${ic("pencil")}</span><div><b>${n ? `${n} note${n === 1 ? "" : "s"} saved` : "Take notes as you go"}</b><span>${n ? "Private to you, on this device." : "On topics, sessions, people and partners. Private to you."}</span></div></div>
    <div class="acts"><a class="btn" href="#/notes/new">${ic("plus")}Quick note</a><a class="btn line" href="#/notes">${ic("file")}My notes</a></div></div>`;
}
function annHome() {
  const a = ANN.list[0]; if (!a || Date.now() - a.ts > 6 * 36e5) return "";
  return `<a class="notice ann" href="#/alerts"><b>${ic("bell")}Announcement | ${apWhen(a.ts)}</b>${esc(a.text)}</a>`;
}

/* Contour lines for the opening screen and the Home header. Every line traces one height on a
   single, slowly shifting surface (marching squares over smooth noise), so the lines nest and never
   cross, the way they do on a real pit map. */
function smoothNoise(seed) {
  let s = seed >>> 0; const r = () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296, perm = [...Array(256).keys()], g = new Float32Array(256);
  for (let i = 255; i > 0; i--) { const k = Math.floor(r() * (i + 1)); [perm[i], perm[k]] = [perm[k], perm[i]]; }
  for (let i = 0; i < 256; i++) g[i] = r();
  const p = new Uint8Array(512); for (let i = 0; i < 512; i++) p[i] = perm[i & 255];
  return (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * xf * (xf * (xf * 6 - 15) + 10), v = yf * yf * yf * (yf * (yf * 6 - 15) + 10);
    const a = g[p[(xi & 255) + p[yi & 255]]], b = g[p[((xi + 1) & 255) + p[yi & 255]]], c = g[p[(xi & 255) + p[(yi + 1) & 255]]], d = g[p[((xi + 1) & 255) + p[(yi + 1) & 255]]];
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
}
const contourLevels = (a, step, n) => Array.from({ length: n }, (_, i) => +(a + i * step).toFixed(3));
function contourMap(svg, o) {
  const S = 5, gw = Math.ceil(o.w / S) + 3, gh = Math.ceil(o.h / S) + 3, F = new Float32Array(gw * gh), n1 = smoothNoise(o.seed), n2 = smoothNoise(o.seed + 3);
  const paths = o.levels.map((L, i) => { const p = document.createElementNS("http://www.w3.org/2000/svg", "path"); if (i % 3 === 1) p.setAttribute("class", "idx"); svg.appendChild(p); return p; });
  const draw = t => {
    t *= o.speed || 1;
    for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) {
      const x = (i - 1) * S, y = (j - 1) * S;
      F[j * gw + i] = (.64 * n1(x * o.f + t * .03, y * o.f - t * .016) + .36 * n2(x * o.f * 2.05 - t * .04, y * o.f * 2.05 + t * .024) - .5) * o.amp + Math.hypot((x - o.cx) / o.sx, (y - o.cy) / o.sy) / o.R;
    }
    o.levels.forEach((L, k) => {
      let d = "";
      for (let j = 0; j < gh - 1; j++) for (let i = 0; i < gw - 1; i++) {
        const a = F[j * gw + i], b = F[j * gw + i + 1], c = F[(j + 1) * gw + i + 1], e = F[(j + 1) * gw + i], idx = (a > L ? 8 : 0) | (b > L ? 4 : 0) | (c > L ? 2 : 0) | (e > L ? 1 : 0);
        if (idx === 0 || idx === 15) continue;
        const X = (i - 1) * S, Y = (j - 1) * S;
        const T = () => (X + S * (L - a) / (b - a)).toFixed(1) + " " + Y, B = () => (X + S * (L - e) / (c - e)).toFixed(1) + " " + (Y + S), Lf = () => X + " " + (Y + S * (L - a) / (e - a)).toFixed(1), Rt = () => (X + S) + " " + (Y + S * (L - b) / (c - b)).toFixed(1);
        switch (idx) {
          case 1: case 14: d += "M" + Lf() + "L" + B(); break;
          case 2: case 13: d += "M" + B() + "L" + Rt(); break;
          case 3: case 12: d += "M" + Lf() + "L" + Rt(); break;
          case 4: case 11: d += "M" + T() + "L" + Rt(); break;
          case 6: case 9: d += "M" + T() + "L" + B(); break;
          case 7: case 8: d += "M" + T() + "L" + Lf(); break;
          case 5: d += "M" + T() + "L" + Lf() + "M" + B() + "L" + Rt(); break;
          case 10: d += "M" + T() + "L" + Rt() + "M" + Lf() + "L" + B(); break;
        }
      }
      paths[k].setAttribute("d", d);
    });
  };
  const t0 = o.t0 || performance.now();
  draw((performance.now() - t0) / 1000);
  if (!RM) { let f = 0; requestAnimationFrame(function loop(now) { if (!svg.isConnected) return; if (++f % 2 === 0) draw((now - t0) / 1000); requestAnimationFrame(loop); }); }
  return paths;
}
const topoT0 = performance.now();
function startTopo() {
  const svg = $(".hero .topo"); if (!svg) return;
  contourMap(svg, { w: 480, h: 260, seed: 7, f: .0085, amp: .5, cx: 384, cy: 70, sx: 1.25, sy: 1, R: 215, levels: contourLevels(.12, .118, 13), t0: topoT0, speed: 1.3 });   /* speed: how fast the header's lines drift (1 = the opening's pace) */
}

/* ------------------------------- agenda ------------------------------ */
/* Timeline: each session is a dot on a thin line; the row's state (past, live or still to come) colors it in CSS. */
const agList = (day, pos) => { const l = AGENDA[day]; return l.map((s, i) => agRow(s, pos, i, l.length)).join(""); };
function agRow(s, pos, i, n) {
  const st = sessState(s, pos);
  const meta = [s.loc ? locLink(s.loc) : "", s.optional ? '<span class="tag">Optional</span>' : "", s.note ? `<span>${esc(s.note)}</span>` : "", getNote("session:" + s.id) ? `<span class="red" style="display:inline-flex">${ic("pencil").replace("<svg", '<svg style="width:14px;height:14px"')}</span>` : ""].filter(Boolean).join("");
  return `<div class="ag-row ${s.minor ? "minor" : ""} ${st}${i === 0 ? " first" : ""}${i === n - 1 ? " last" : ""}">
    <span class="core"></span>
    <div class="ag-t">${s.time}</div>
    <div class="ag-b"><a class="ag-ti" href="#/session/${s.id}">${esc(s.title)}</a>
      ${s.with ? `<div class="ag-w">${s.speaker ? "with " : ""}${esc(s.with)}</div>` : ""}
      ${meta ? `<div class="ag-m">${meta}</div>` : ""}
      ${s.sponsor ? `<a class="ag-sp" href="#/partner/${s.sponsor}">Sponsored by <img src="${logo(s.sponsor)}" alt="${esc(partner(s.sponsor).name)}"></a>` : ""}
    </div>
  </div>`;
}
function viewAgenda() {
  const pos = nowPos();
  if (!UI.day) UI.day = pos.d === 1 ? "wed" : "tue";
  return `${top("Agenda")}<div class="wrap">
    ${sponsorStrip("agenda")}
    <div class="seg" style="--n:${EVENT.days.length};--i:${EVENT.days.findIndex(d => d.key === UI.day)}"><span class="thumb"></span>${EVENT.days.map(d => `<button data-act="day" data-v="${d.key}" class="${UI.day === d.key ? "on" : ""}">${d.label}</button>`).join("")}</div>
    <div class="ag" id="ag-list">${agList(UI.day, pos)}</div>
    <div class="sec-h"><span>What to wear</span></div>
    <div class="card small">${DRESS.map(d => `<p style="margin:3px 0"><b>${d[0]}:</b> ${d[1]}</p>`).join("")}</div>
    <p class="small muted" style="margin:12px 2px 0">All times Eastern.</p>
  </div>`;
}
function viewSession([id]) {
  const s = SESS[id]; if (!s) return viewAgenda();
  const st = sessState(s, nowPos()), spk = s.speaker && speaker(s.speaker);
  const dress = s.dress || (s.dayIdx === 1 && !s.minor ? WED_DRESS : "");
  const links = { video: ["#/video", "video", "See the interview questions"], topics: ["#/topics", "chat", "Open the roundtable topics"] }[s.link];
  return `${top("Session", true)}${strata(`${s.day.label} | ${s.time}`, s.title)}<div class="wrap">
    ${s.with && !spk ? `<p style="font-weight:600;font-size:16px">${esc(s.with)}</p>` : ""}
    <div class="card" style="margin-top:12px;padding:4px 14px">
      ${s.loc ? `<div class="kv">${ic("pin")}<div><b>${esc(s.loc)}</b>${MAP_SPOTS[s.loc] ? `<br><a href="#/map/${enc(s.loc)}">Show on the resort map</a>` : ""}</div></div>` : ""}
      ${s.note ? `<div class="kv">${ic("info")}<div>${esc(s.note)}</div></div>` : ""}
      ${s.optional ? `<div class="kv">${ic("info")}<div>This session is optional.</div></div>` : ""}
      ${dress ? `<div class="kv">${ic("user")}<div><b>Dress:</b> ${esc(dress)}</div></div>` : ""}
      ${!s.loc && !s.note && !s.optional && !dress ? `<div class="kv">${ic("clock")}<div>${s.time}</div></div>` : ""}
    </div>
    ${links ? `<div class="acts"><a class="btn block" href="${links[0]}">${ic(links[1])}${links[2]}</a></div>` : ""}
    ${spk ? `<div class="sec-h"><span>Speaker</span></div><div class="card"><div class="spk"><img src="${spk.photo}" alt=""><div><div class="nm">${spk.name}</div><div class="ti">${esc(spk.title)}</div></div></div><p class="bio">${esc(spk.bio)}</p></div>` : ""}
    ${s.link === "panel" ? `<div class="sec-h"><span>About the panel</span></div><div class="card"><p class="bio" style="margin-top:0">${esc(PANEL.desc)}</p></div><div class="sec-h"><span>Panelists</span></div><div class="list">${PANEL.panelists.map(panelistRow).join("")}</div>` : ""}
    ${s.sponsor ? `<div class="sec-h"><span>Sponsored by</span></div><a class="sp-card" href="#/partner/${s.sponsor}"><img src="${logo(s.sponsor)}" alt="${esc(partner(s.sponsor).name)}" style="margin-top:8px"></a>` : ""}
    <div class="sec-h"><span>Notes</span></div>
    <div class="card">${noteBox("session:" + s.id, "What do you want to remember from this session?")}</div>
  </div>`;
}
function panelistRow(x) {
  const p = person(slug(x.name));
  const inner = `${p ? avatar(p) : ""}<span class="tx"><span class="nm">${esc(x.name)}</span><span class="co" style="display:block">${esc(x.title)}</span></span>`;
  return p ? `<a class="row" href="#/person/${p.id}">${inner}<span class="chev">${ic("chev")}</span></a>` : `<div class="row">${inner}</div>`;
}

/* ------------------------------- topics ------------------------------ */
function viewTopics([openId]) {
  if (!UI.aud) { const t = me() && me().type; UI.aud = t === "producer" ? "producers" : t === "partner" ? "suppliers" : "all"; }
  const oi = TOPICS.findIndex(t => t.id === openId);
  if (oi >= 0) turnTo(oi);
  const A = 360 / TOPICS.length;
  return `${top("Roundtable topics")}<div class="wrap">
    ${sponsorStrip("topics")}
    <div class="notice"><b>On the record</b>${esc(TOPICS_INTRO)}</div>
    <div class="dial" id="dial"><div class="orbit" style="transform:rotate(${UI.rot}deg)">${TOPICS.map((t, i) => `<div class="seat${i === UI.topic ? " on" : ""}" style="transform:rotate(${i * A}deg) translateY(-92px)"><button data-act="seat" data-v="${i}" aria-label="Topic ${i + 1}: ${esc(t.title)}" style="transform:rotate(${-UI.rot - i * A}deg)">${i + 1}</button></div>`).join("")}</div><div class="tbl stone"><b>${UI.topic + 1}</b><span>of ${TOPICS.length}</span></div></div>
    <div class="chips" style="margin-bottom:12px">${[["all", "All questions"], ["producers", "I'm a producer"], ["suppliers", "I'm a supplier"]].map(c => `<button class="chip${UI.aud === c[0] ? " on" : ""}" data-act="aud" data-v="${c[0]}">${c[1]}</button>`).join("")}</div>
    <div id="t-sec">${topicSec()}</div>
    <p class="small muted" style="margin:12px 2px 0">Notes save on this device as you type. Find them all under My notes on the Home tab.</p>
  </div>`;
}
/* Roundtable dial: the topic sections sit around a table that turns the short way to the chosen seat. */
function turnTo(i) {
  const A = 360 / TOPICS.length;
  UI.rot += ((-i * A - UI.rot) % 360 + 540) % 360 - 180; UI.topic = i;
}
function topicSec() {
  const sec = TOPICS[UI.topic], nx = TOPICS[(UI.topic + 1) % TOPICS.length];
  const show = g => UI.aud === "all" || g.aud === "everyone" || g.aud === UI.aud;
  let lastSub = null, n = 0;
  const body = sec.groups.map((g, gi) => {
    if (!show(g)) return "";
    n += g.qs.length;
    const sub = g.sub && g.sub !== lastSub ? `<div class="grp-sub">${esc(g.sub)}</div>` : ""; lastSub = g.sub;
    return `${sub}${g.sub ? "" : `<div class="grp-l">${esc(g.label)}</div>`}<ul class="qs">${g.qs.map((q, qi) => qItem(`topic:${sec.id}:${gi}:${qi}`, q)).join("")}</ul>`;
  }).join("");
  return `<section class="tsec"><div class="th"><span class="n">${String(UI.topic + 1).padStart(2, "0")}</span><span class="tt">${esc(sec.title)}<span class="ct">${n} question${n === 1 ? "" : "s"}<b></b></span></span></div><div class="body-in">${body}</div></section>
    <button class="btn line block" data-act="seat" data-v="next">Next: ${esc(nx.title)}${ic("chev")}</button>`;
}
function refreshCounts() {
  const notes = ud().notes, cnt = sec => Object.keys(notes).filter(k => k.startsWith(`topic:${sec.id}:`)).length;
  $$("#dial .seat").forEach((s, i) => s.classList.toggle("has", cnt(TOPICS[i]) > 0));
  const b = $("#t-sec .ct b"); if (b) { const n = cnt(TOPICS[UI.topic]); b.textContent = n ? ` | ${n} note${n === 1 ? "" : "s"}` : ""; }
}

/* ------------------------------- people ------------------------------ */
const SEGS = [["attendees", "Attendees"], ["partners", "Partners"], ["speakers", "Speakers"]];
function peopleBody() {
  let body;
  if (UI.seg === "partners") {
    body = TIERS.map(([t, label, cols]) => `<div class="tier-h ${t}"><span>${label}</span></div><div class="pgrid ${cols}">${PARTNERS.filter(p => p.tier === t).map(p => `<a class="ptile" href="#/partner/${p.id}" aria-label="${esc(p.name)}"><img src="${logo(p.id)}" alt="${esc(p.name)}" loading="lazy"></a>`).join("")}</div>`).join("");
  } else if (UI.seg === "speakers") {
    body = `<div class="sec-h" style="margin-top:4px"><span>${EVENT.days[1].label}</span></div>` + SPEAKERS.map(sp => { const s = SESS[sp.session]; return `<div class="card"><a class="sub-h" style="display:block" href="#/session/${s.id}">${s.time} | ${esc(s.title)}</a><div class="spk"><img src="${sp.photo}" alt=""><div><div class="nm">${sp.name}</div><div class="ti">${esc(sp.title)}</div></div></div><p class="bio">${esc(sp.bio)}</p></div>`; }).join("")
      + `<div class="card"><a class="sub-h" style="display:block" href="#/session/${PANEL.session}">${SESS[PANEL.session].time} | Panel discussion</a><div class="nm" style="font-weight:700;font-size:17px;line-height:1.2">${esc(PANEL.title)}</div><p class="bio">${esc(PANEL.desc)}</p><div class="list" style="margin-top:12px">${PANEL.panelists.map(panelistRow).join("")}</div></div>`;
  } else {
    const cnt = t => t === "all" ? PEOPLE.length : PEOPLE.filter(p => p.type === t).length;
    body = `<div class="search" style="margin-bottom:10px">${ic("search")}<input id="pp-q" type="search" placeholder="Search ${PEOPLE.length} people by name or company" autocomplete="off" value="${esc(UI.q)}"></div>
      <div class="chips" style="margin-bottom:12px">${TYPES.map(([t, l]) => `<button class="chip${UI.ptype === t ? " on" : ""}" data-act="ptype" data-v="${t}">${l}<i>${cnt(t)}</i></button>`).join("")}</div>
      <div id="pp-list"></div>`;
  }
  return body;
}
function viewPeople([seg]) {
  if (seg && SEGS.some(s => s[0] === seg)) UI.seg = seg;
  return `${top("People")}<div class="wrap">
    ${sponsorStrip("people")}
    <div class="seg" style="--n:${SEGS.length};--i:${SEGS.findIndex(s => s[0] === UI.seg)}"><span class="thumb"></span>${SEGS.map(s => `<button data-act="seg" data-v="${s[0]}" class="${UI.seg === s[0] ? "on" : ""}">${s[1]}</button>`).join("")}</div>
    <div id="pp-body">${peopleBody()}</div></div>`;
}
function fillPeople() {
  const el = $("#pp-list"); if (!el) return;
  const q = UI.q.trim().toLowerCase();
  const list = PEOPLE.filter(p => (UI.ptype === "all" || p.type === UI.ptype) && matches(p, q));
  if (!list.length) { el.innerHTML = `<div class="empty">${ic("search")}No one matches that search.</div>`; return; }
  let last = "", html = "";
  list.forEach(p => { const L = p.sort[0].toUpperCase(); if (L !== last) { html += `<div class="alpha">${L}</div>`; last = L; } html += personRow(p); });
  el.innerHTML = `<div class="list">${html}</div>`;
}
/* The way out for someone who picked the wrong name. Notes stay with the name they were taken under. */
function switchLine() {
  const m = me(); if (!m) return "";
  return `<p class="swl">Signed in as ${esc(m.name)}. <button data-act="signout">Not you? Switch attendee</button></p>`;
}
function viewPerson([id]) {
  const p = person(id); if (!p) return viewPeople([]);
  const pt = p.partner && partner(p.partner), sp = speaker(p.id), panel = PANEL.panelists.some(x => slug(x.name) === p.id), mine = p.id === S.user;
  return `${top(TYPE[p.type], true)}<div class="wrap">
    <div class="card"><div class="pers">${avatar(p, true)}<div><h2>${esc(p.name)}</h2><div style="color:#4a463f;margin-top:2px">${p.title ? esc(p.title) + ", " : ""}${esc(p.company)}</div><div style="margin-top:6px"><span class="tag">${TYPE[p.type]}</span></div></div></div></div>
    ${p.phone ? `<div class="card" style="padding:4px 14px"><div class="kv">${ic("phone")}<a href="tel:${p.phone}">${p.phone}</a></div><div class="kv">${ic("mail")}<a href="mailto:${p.email}">${p.email}</a></div></div>` : ""}
    ${sp ? `<a class="card row" style="margin-top:10px;border-radius:12px;border:1px solid var(--line)" href="#/session/${sp.session}"><span class="ic">${ic("mic")}</span><span class="tx"><span class="nm">${esc(SESS[sp.session].title)}</span><span class="co" style="display:block">${SESS[sp.session].day.short}, ${SESS[sp.session].time}</span></span><span class="chev">${ic("chev")}</span></a>` : ""}
    ${panel ? `<a class="card row" style="margin-top:10px;border-radius:12px;border:1px solid var(--line)" href="#/session/${PANEL.session}"><span class="ic">${ic("mic")}</span><span class="tx"><span class="nm">Panelist: ${esc(PANEL.title)}</span><span class="co" style="display:block">Wednesday, ${SESS[PANEL.session].time}</span></span><span class="chev">${ic("chev")}</span></a>` : ""}
    ${pt ? `<a class="card row" style="margin-top:10px;border-radius:12px;border:1px solid var(--line)" href="#/partner/${pt.id}"><img src="${logo(pt.id)}" alt="" style="height:38px;max-width:110px;object-fit:contain"><span class="tx"><span class="nm">${esc(pt.name)}</span><span class="co" style="display:block">${pt.tier[0].toUpperCase() + pt.tier.slice(1)} partner</span></span><span class="chev">${ic("chev")}</span></a>` : ""}
    ${mine ? switchLine() : `<div class="sec-h"><span>Notes</span></div><div class="card">${noteBox("person:" + p.id, "What did you talk about? Any follow-up?")}</div>`}
  </div>`;
}
function viewPartner([id]) {
  const p = partner(id); if (!p) return viewPeople(["partners"]);
  const ppl = PEOPLE.filter(x => x.partner === p.id);
  const spons = Object.values(SESS).filter(s => s.sponsor === p.id);
  return `${top("Partner", true)}${strata(`<span class="tag ${p.tier}">${p.tier} partner</span>`, p.name, "sm")}<div class="wrap">
    <div class="p-logo"><img src="${logo(p.id)}" alt="${esc(p.name)}"></div>
    ${isAppSponsor(p.id) ? `<p class="small" style="margin-top:12px;font-weight:600">This app is made possible by ${esc(p.name.replace(/\s*\(.*\)$/, ""))}.</p>` : ""}
    ${spons.map(s => `<a class="small" style="display:flex;gap:6px;align-items:center;margin-top:8px;font-weight:600" href="#/session/${s.id}"><span class="red" style="display:inline-flex;width:15px">${ic("star")}</span>Sponsor of the ${esc(s.title.toLowerCase())}, ${s.day.short}</a>`).join("")}
    ${p.url ? `<div class="acts"><a class="btn block" href="${p.url}" target="_blank" rel="noopener">${ic("ext")}Visit ${esc(p.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/.*$/, ""))}</a></div>` : ""}
    ${p.desc ? `<div class="sec-h"><span>About</span></div><div class="card">${p.desc.map((d, i) => `<p class="bio"${i ? "" : ' style="margin-top:0"'}>${esc(d)}</p>`).join("")}</div>` : ""}
    ${ppl.length ? `<div class="sec-h"><span>At the Roundtable</span></div><div class="list">${ppl.map(x => personRow(x)).join("")}</div>` : ""}
    ${p.ads ? `<div class="sec-h"><span>From the program guide</span></div>${p.ads.map(a => `<img class="ad" src="assets/ads/${a}.jpg" alt="${esc(p.name)} program ad" loading="lazy" data-act="ad" data-id="${p.id}">`).join("")}` : ""}
    <div class="sec-h"><span>Notes</span></div>
    <div class="card">${noteBox("partner:" + p.id, "Products to look into, people to follow up with")}</div>
  </div>`;
}

/* -------------------------------- map -------------------------------- */
function viewMap([loc]) {
  const act = MAP_SPOTS[loc] ? loc : "";
  return `${top("Resort map", true)}<div class="wrap">
    <div class="chips" style="margin-bottom:10px">${Object.keys(MAP_SPOTS).map(k => `<button class="chip${k === act ? " on" : ""}" data-act="spot" data-v="${esc(k)}">${esc(k)}</button>`).join("")}</div>
    <p class="small" id="spot-what" style="margin:0 2px 8px;min-height:18px;font-weight:600">${act ? esc(MAP_SPOTS[act].what) : '<span class="muted" style="font-weight:400">Tap a room to find it on the map.</span>'}</p>
    <div class="mapbox" id="mapbox"><div class="mapin" id="mapin" style="width:${UI.zoom * 100}%"><img src="assets/map.jpg" alt="LaPlaya Beach &amp; Golf Resort property map" id="mapimg"><div class="ring" id="ring"${act ? ` style="left:${MAP_SPOTS[act].x}%;top:${MAP_SPOTS[act].y}%"` : " hidden"}></div></div></div>
    <div class="zoom"><button data-act="zoom" data-v="-1" aria-label="Zoom out">${ic("minus")}</button><button data-act="zoom" data-v="1" aria-label="Zoom in">${ic("plus")}</button></div>
    ${sponsorStrip("map")}
    <div class="card" style="padding:4px 14px">
      <div class="kv">${ic("pin")}<div><b>${EVENT.venue}</b><br>${EVENT.address}<br><a href="${EVENT.mapsUrl}" target="_blank" rel="noopener">Open in Maps</a></div></div>
      <div class="kv">${ic("info")}<div><b>LaPlaya Golf Club</b> is a 10-minute drive. The shuttle to golf begins at noon Tuesday.</div></div>
    </div>
  </div>`;
}
function centerSpot(loc) {
  const box = $("#mapbox"), inn = $("#mapin"), sp = MAP_SPOTS[loc];
  if (!box || !sp) return;
  box.scrollTo({ left: inn.offsetWidth * sp.x / 100 - box.clientWidth / 2, top: inn.offsetHeight * sp.y / 100 - box.clientHeight / 2, behavior: "smooth" });
}

/* ------------------------------- video ------------------------------- */
function viewVideo() {
  return `${top("Video interviews", true)}<div class="wrap">
    <div class="card"><p class="serif">${esc(VIDEO.intro)}</p></div>
    <div class="card" style="padding:4px 14px">
      ${VIDEO.slots.map(s => `<div class="kv">${ic("clock")}<div><b>${s[0]}</b><br>${s[1]}</div></div>`).join("")}
      <div class="kv">${ic("pin")}<div><b>${VIDEO.where}</b><br><a href="#/map/${enc(VIDEO.where)}">Show on the resort map</a></div></div>
    </div>
    <p class="small muted" style="margin:12px 2px 0">Optional. Jot talking points under any question you want to answer on camera.</p>
    ${VIDEO.sections.map((sec, si) => `<div class="sec-h"><span>${esc(sec.title)}</span></div><div class="card" style="padding:2px 14px"><ul class="qs">${sec.qs.map((q, qi) => qItem(`video:${si}:${qi}`, q[1], q[0])).join("")}</ul></div>`).join("")}
  </div>`;
}

/* -------------------------------- notes ------------------------------ */
function collectNotes() {
  const G = { general: ["General notes", []], topic: ["Roundtable topics", []], video: ["Video interview prep", []], session: ["Sessions", []], person: ["People", []], partner: ["Partners", []] };
  Object.entries(ud().notes).forEach(([k, text]) => {
    if (!text || !text.trim()) return;
    const [kind, a, b, c] = k.split(":"); let it;
    if (kind === "general") it = { label: "Quick notes", sub: "General", href: "#/notes", ord: 0 };
    else if (kind === "topic") { const sec = TOPICS.find(s => s.id === a), q = sec && sec.groups[b] && sec.groups[b].qs[c]; if (q) it = { label: sec.title, sub: q, href: "#/topics/" + sec.id, ord: TOPICS.indexOf(sec) * 1e4 + b * 100 + +c }; }
    else if (kind === "video") { const sec = VIDEO.sections[a], q = sec && sec.qs[b]; if (q) it = { label: sec.title, sub: q[1], href: "#/video", ord: a * 100 + +b }; }
    else if (kind === "session") { const s = SESS[a]; if (s) it = { label: s.title, sub: `${s.day.label}, ${s.time}`, href: "#/session/" + a, ord: s.dayIdx * 1e4 + s.start }; }
    else if (kind === "person") { const p = person(a); if (p) it = { label: p.name, sub: p.company, href: "#/person/" + a, ord: PEOPLE.indexOf(p) }; }
    else if (kind === "partner") { const p = partner(a); if (p) it = { label: p.name, sub: p.tier[0].toUpperCase() + p.tier.slice(1) + " partner", href: "#/partner/" + a, ord: PARTNERS.indexOf(p) }; }
    if (it) { it.text = text.trim(); G[kind][1].push(it); }
  });
  return Object.values(G).filter(g => g[1].length).map(([title, items]) => ({ title, items: items.sort((x, y) => x.ord - y.ord) }));
}
function notesText() {
  const m = me();
  let out = `${EVENT.name} ${EVENT.year}\nNotes${m ? ": " + m.name : ""}\n`;
  collectNotes().forEach(g => { out += `\n${g.title.toUpperCase()}\n`; g.items.forEach(i => { out += `\n${i.label}\n${i.sub}\n> ${i.text.replace(/\n/g, "\n> ")}\n`; }); });
  return out;
}
function notesCsv() {
  /* A leading apostrophe keeps a spreadsheet from treating a note that starts with = + - or @ as a formula. */
  const q = v => { v = String(v ?? ""); if (/^[=+\-@\t\r]/.test(v)) v = "'" + v; return `"${v.replace(/"/g, '""')}"`; };
  const rows = [["Section", "Item", "Detail", "Note"]];
  collectNotes().forEach(g => g.items.forEach(i => rows.push([g.title, i.label, i.sub, i.text])));
  return "\ufeff" + rows.map(r => r.map(q).join(",")).join("\r\n") + "\r\n";
}
async function download(name, text, type) {
  if (matchMedia("(pointer: coarse)").matches) {
    try { const f = new File([text], name, { type }); if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: name }); return; } }
    catch (e) { if (e && e.name === "AbortError") return; }
  }
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function viewNotes() {
  const groups = collectNotes().filter(g => g.title !== "General notes"), n = noteCount();
  return `${top("My notes", true, "notes")}<div class="wrap">
    ${sponsorStrip("notes")}
    <div class="card">${noteBox("general:pad", "Jot down anything: ideas, follow-ups, people to find", "Quick notes")}</div>
    <div class="sec-h"><span>Save a copy</span><span class="cnt" id="n-count">${n} note${n === 1 ? "" : "s"}</span></div>
    <div class="acts" style="margin-top:0"><button class="btn" data-act="copynotes">${ic("copy")}Copy</button><button class="btn line" data-act="dlnotes">${ic("down")}Text file</button><button class="btn line" data-act="dlcsv">${ic("grid")}CSV file</button></div>
    ${groups.length ? "" : `<div class="empty">${ic("pencil")}Notes you add on topics, sessions, people and partners collect on this page.<div class="acts" style="justify-content:center"><a class="btn" href="#/topics" style="flex:none">Open the roundtable topics</a></div></div>`}
    ${groups.map(g => `<div class="sec-h"><span>${g.title}</span><span class="cnt">${g.items.length}</span></div>${g.items.map(i => `<a class="card" style="display:block" href="${i.href}"><div style="font-weight:700;font-size:14px;color:var(--red)">${esc(i.label)}</div><div class="small muted" style="margin:2px 0 8px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${esc(i.sub)}</div><div style="white-space:pre-wrap;font-size:15.5px">${esc(i.text)}</div></a>`).join("")}`).join("")}
    <p class="small muted" style="margin:14px 2px 0">Notes are private and stay on this device.</p>
  </div>`;
}

/* -------------------------------- info ------------------------------- */
function viewInfo() {
  return `${top("Event info", true)}<div class="wrap">
    <div class="card" style="padding:4px 14px">
      <div class="kv">${ic("cal")}<div><b>${EVENT.dates}</b><br>${EVENT.days.map(d => d.label).join(" and ")}</div></div>
      <div class="kv">${ic("pin")}<div><b>${EVENT.venue}</b><br>${EVENT.address}<br><a href="${EVENT.mapsUrl}" target="_blank" rel="noopener">Open in Maps</a> | <a href="#/map">Resort map</a></div></div>
    </div>
    <div class="sec-h"><span>What to wear</span></div>
    <div class="card">${DRESS.map(d => `<p style="margin:4px 0"><b>${d[0]}:</b> ${d[1]}</p>`).join("")}</div>
    <div class="sec-h"><span>From the publisher</span></div>
    <div class="card letter"><b>${esc(WELCOME.title)}</b>${WELCOME.paras.map(p => `<p>${esc(p)}</p>`).join("")}<div class="sig"><b>${WELCOME.by}</b><br><span class="muted">${WELCOME.byTitle}</span></div></div>
    ${STAFF.map(g => `<div class="sec-h"><span>P&amp;Q staff: ${g.group.toLowerCase()}</span></div><div class="list">${g.people.map(x => { const p = person(slug(x[0])); return `<a class="row" href="#/person/${p.id}">${avatar(p)}<span class="tx"><span class="nm">${x[0]}</span><span class="co" style="display:block">${x[1]}</span></span><span class="chev">${ic("chev")}</span></a>`; }).join("")}</div>`).join("")}
    ${switchLine()}
    <p class="small" style="margin:${me() ? 8 : 20}px 2px 0;text-align:center"><a class="muted" style="text-decoration:underline" href="#/terms">Terms and conditions</a></p>
  </div>`;
}
function viewTerms() {
  return `${top("Terms and conditions", true)}<div class="wrap terms">
    ${TERMS_DRAFT ? `<div class="demo-note"><b>Draft for review:</b> these terms have not yet been approved by North Coast Media.</div>` : ""}
    <h2 class="d-title">Terms of use and privacy</h2><p class="small muted">${esc(EVENT.name)}</p>
    ${TERMS.map((t, i) => `<h3>${i + 1}. ${esc(t[0])}</h3><p>${esc(t[1])}</p>`).join("")}
    <p class="small muted" style="margin-top:18px">App version ${APP_VERSION}</p>
  </div>`;
}
function viewClock() {
  const cur = clockSetting();
  return `${top("Preview clock", true)}<div class="wrap">
    <div class="demo-note"><b>Proof of concept:</b> the 2026 Roundtable has already happened, so this setting lets you see the app as it would look at different moments of the event. "Live clock" uses the real date and time.</div>
    <div class="list">${CLOCKS.map(c => `<button class="radio${cur === c[0] ? " on" : ""}" data-act="clock" data-v="${c[0]}"><i></i>${c[1]}</button>`).join("")}</div>
  </div>`;
}

/* ---------------------------- announcements --------------------------- */
/* P&Q staff send short announcements. They show in the app for everyone and, once the
   app is online with Firebase (config.js), also go out as push notifications. Without a
   Firebase config, or on a local preview, the app runs in demo mode and announcements
   stay on this device. */
const WANT_LIVE = !!(FIREBASE.config && FIREBASE.config.apiKey) && (!/^(localhost|127\.0\.0\.1)$/.test(location.hostname) || /[?&]live=1/.test(location.search));
let db = null, booted = false, netReady = Promise.resolve();
const ANN = { list: [], ready: false }, DEMO_ANN = "pqrt26.demo.ann";
const demoAnn = () => { try { return JSON.parse(localStorage.getItem(DEMO_ANN)) || []; } catch (e) { return []; } };
const loadScript = src => new Promise((res, rej) => { const s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
const AP_MON = ["Jan.", "Feb.", "March", "April", "May", "June", "July", "Aug.", "Sept.", "Oct.", "Nov.", "Dec."];
function apWhen(ts) {
  const d = new Date(ts), h = d.getHours(), m = d.getMinutes();
  const t = `${h % 12 || 12}${m ? ":" + String(m).padStart(2, "0") : ""} ${h < 12 ? "a.m." : "p.m."}`;
  return d.toDateString() === new Date().toDateString() ? t : `${AP_MON[d.getMonth()]} ${d.getDate()}, ${t}`;
}
function annUnread() { const seen = ud().annSeen || 0; return ANN.list.filter(a => a.ts > seen).length; }
async function netInit() {
  if (WANT_LIVE) {
    try {
      for (const f of ["app", "database", "messaging"]) await loadScript(`https://www.gstatic.com/firebasejs/10.12.0/firebase-${f}-compat.js`);
      firebase.initializeApp(FIREBASE.config); db = firebase.database();
    } catch (e) { db = null; }
  }
  if (db) { db.ref("shared/announcements").limitToLast(30).on("value", snap => annSet(Object.values(snap.val() || {}))); PUSH.refresh(); }
  else { annSet(demoAnn()); window.addEventListener("storage", e => { if (e.key === DEMO_ANN) annSet(demoAnn()); }); }
}
function annSet(list) {
  const first = !ANN.ready, known = new Set(ANN.list.map(a => a.id));
  ANN.list = list.filter(a => a && a.text).sort((a, b) => b.ts - a.ts); ANN.ready = true;
  const fresh = ANN.list.find(a => !known.has(a.id) && Date.now() - a.ts < 12e4);
  if (!first && fresh && S.user) annBanner(fresh);
  if (!booted) return;
  const name = parse().name, f = document.activeElement;
  if (S.user && ["home", "alerts", "announce"].includes(name) && !(f && /TEXTAREA|INPUT|SELECT/.test(f.tagName))) render(); else refreshBadges();
}
let annBarT;
function annBanner(a) {
  const b = $("#annbar"); b.innerHTML = `<b>${ic("bell")}Announcement from P&amp;Q staff</b><span>${esc(a.text)}</span>`; b.classList.add("show");
  clearTimeout(annBarT); annBarT = setTimeout(() => b.classList.remove("show"), 9000);
  /* Demo mode has no push server, so a system notification on this device stands in for it. */
  if (!db) try { if (Notification.permission === "granted" && PUSH.saved()) new Notification(PUSH_TITLE, { body: a.text, icon: "assets/brand/icon-192.png" }); } catch (e) {}
}
async function annSend(text) {
  const m = me(), id = Date.now(), a = { id, text, by: m ? m.name : "P&Q staff", ts: id };
  if (db) {
    await db.ref("shared/announcements/" + id).set(a);
    await db.ref("shared/pushQueue/" + id).set({ id, title: PUSH_TITLE, body: text, by: a.by, at: new Date(id).toISOString(), ts: id });
  } else { const l = [a, ...demoAnn()].slice(0, 30); localStorage.setItem(DEMO_ANN, JSON.stringify(l)); annSet(l); }
}
async function annDel(id) {
  if (db) await db.ref("shared/announcements/" + id).remove();
  else { const l = demoAnn().filter(a => String(a.id) !== String(id)); localStorage.setItem(DEMO_ANN, JSON.stringify(l)); annSet(l); }
}
async function annStats() {
  if (!db || !$("#an-devices")) return;
  try {
    const [tok, sent] = await Promise.all([db.ref("shared/pushTokens").once("value"), db.ref("shared/pushSent").limitToLast(30).once("value")]);
    let n = 0; tok.forEach(u => { n += u.numChildren(); });
    const el = $("#an-devices"); if (el) el.textContent = `${n} device${n === 1 ? " has" : "s have"} notifications turned on.`;
    const s = sent.val() || {};
    $$("[data-sent]").forEach(e => { const x = s[e.dataset.sent]; if (x) e.textContent = ` | Delivered to ${x.success || 0} of ${x.recipients || 0} device${x.recipients === 1 ? "" : "s"}`; });
  } catch (e) {}
}
/* Anonymous counts for the staff reports: partner page views and taps on the "App made possible by"
   slots. Each is filed under a random number for the device, never a name. P&Q staff are not counted. */
const deviceId = () => { try { let d = localStorage.getItem("pqrt26.dev"); if (!d) { d = Math.random().toString(36).slice(2, 12); localStorage.setItem("pqrt26.dev", d); } return d; } catch (e) { return "nodev"; } };
const DEMO_STATS = "pqrt26.demo.stats";
const demoStats = () => { try { return JSON.parse(localStorage.getItem(DEMO_STATS)) || {}; } catch (e) { return {}; } };
async function track(kind, item) {
  if (isStaff() || !item) return;
  await netReady;
  const dev = deviceId();
  try {
    if (db) await db.ref(`shared/stats/${kind}/${item}/${dev}`).set(firebase.database.ServerValue.increment(1));
    else if (!WANT_LIVE) { const s = demoStats(), k = s[kind] = s[kind] || {}, it = k[item] = k[item] || {}; it[dev] = (it[dev] || 0) + 1; localStorage.setItem(DEMO_STATS, JSON.stringify(s)); }
  } catch (e) {}
}
async function sha256(s) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join(""); }
const staffOpen = () => { if (!STAFF_CODE_ON) return true; try { return localStorage.getItem("pqrt26.staff") === STAFF_CODE_HASH; } catch (e) { return false; } };   /* with the staff code off, a staff name is enough */

/* Push notifications for this device. Tokens live at shared/pushTokens/{attendee}/{id}. */
const PUSH = {
  key: "pqrt26.push",
  saved() { try { return JSON.parse(localStorage.getItem(this.key)); } catch (e) { return null; } },
  status() {
    const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
    const supported = "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
    const permission = "Notification" in window ? Notification.permission : "unsupported";
    const live = !!db && !!FIREBASE.vapidKey, p = this.saved();
    return { live, supported, permission, iosNeedsInstall: ios && !standalone, on: !!p && permission === "granted" && !(live && p.demo) };
  },
  async token() { const reg = await navigator.serviceWorker.ready; return firebase.messaging().getToken({ vapidKey: FIREBASE.vapidKey, serviceWorkerRegistration: reg }); },
  async store(token) {
    const uk = S.user || "guest", m = me(), prev = this.saved();
    if (prev && prev.userKey && prev.tokenId) await db.ref(`shared/pushTokens/${prev.userKey}/${prev.tokenId}`).remove().catch(() => {});
    try { const ex = (await db.ref("shared/pushTokens/" + uk).once("value")).val() || {}; await Promise.all(Object.keys(ex).filter(k => ex[k] && ex[k].token === token).map(k => db.ref(`shared/pushTokens/${uk}/${k}`).remove())); } catch (e) {}
    const ref = db.ref("shared/pushTokens/" + uk).push();
    await ref.set({ token, user: m ? m.name : "Guest", ua: navigator.userAgent.slice(0, 200), ts: Date.now() });
    localStorage.setItem(this.key, JSON.stringify({ userKey: uk, tokenId: ref.key, token }));
  },
  async enable() {
    const s = this.status();
    if (s.iosNeedsInstall) return { ok: false, reason: "ios" };
    if (!s.supported) return { ok: false, reason: "unsupported" };
    try {
      const perm = await Notification.requestPermission();
      if (perm !== "granted") return { ok: false, reason: perm };
      await netReady;
      if (!(db && FIREBASE.vapidKey)) { localStorage.setItem(this.key, JSON.stringify({ demo: true })); return { ok: true }; }
      const token = await this.token(); if (!token) return { ok: false, reason: "error" };
      await this.store(token); return { ok: true };
    } catch (e) { return { ok: false, reason: "error" }; }
  },
  async disable() {
    const p = this.saved();
    try { if (db && p && p.tokenId) await db.ref(`shared/pushTokens/${p.userKey}/${p.tokenId}`).remove(); } catch (e) {}
    try { localStorage.removeItem(this.key); } catch (e) {}
    try { if (db && p && p.token) await firebase.messaging().deleteToken(); } catch (e) {}
  },
  /* On each launch, make sure the saved token is still current and filed under the signed-in name. */
  async refresh() {
    const p = this.saved(), s = this.status();
    if (!p || p.demo || !s.live || !s.supported || s.permission !== "granted") return;
    try { const token = await this.token(); if (token && (token !== p.token || p.userKey !== (S.user || "guest"))) await this.store(token); } catch (e) {}
  }
};
/* Ask for notifications right away. Signing in asks directly (the tap counts as the go-ahead the
   phone requires). Opening the app already signed in shows a sheet with one button, because a
   phone will not show its permission box without a tap. "Not now" holds for the session. */
function pushCanAsk() { const s = PUSH.status(); return !!S.user && !isClosed() && s.supported && !s.iosNeedsInstall && s.permission === "default" && !s.on; }
async function pushAskNow() {
  if (!pushCanAsk()) return;
  const r = await PUSH.enable();
  if (r.ok) toast("Notifications are on");
  if (["home", "alerts"].includes(parse().name)) render();
}
function pushSheet() {
  const el = $("#notif"), gate = $("#install");
  let later = false; try { later = sessionStorage.getItem("pqrt26.notif") === "1"; } catch (e) {}
  if (!el || later || isClosed() || (gate && !gate.hidden)) return;
  if (!pushCanAsk()) { const s = PUSH.status(); if (S.user && s.supported && !s.iosNeedsInstall && s.permission === "granted" && !s.on) PUSH.enable().then(() => { if (booted && ["home", "alerts"].includes(parse().name)) render(); }); return; }
  el.innerHTML = `<div><span class="ic">${ic("bell")}</span><h3>Turn on notifications</h3><p class="muted">Get schedule changes and reminders from P&amp;Q staff, even when the app is closed.</p><button class="btn block" data-act="pushon">${ic("bell")}Turn on notifications</button><button class="any" data-act="notiflater">Not now</button></div>`;
  el.hidden = false;
}
const PUSH_WHY = { ios: "On an iPhone or iPad, add the app to your Home Screen first.", unsupported: "This browser cannot show notifications.", denied: "Notifications are blocked for this app in your settings.", default: "Notifications were not turned on.", error: "Notifications could not be turned on. Try again." };

function viewAlerts() {
  const d = ud(), seen = d.annSeen || 0, st = PUSH.status(); d.annSeen = Date.now(); save();
  const pc = (cls, title, text, extra) => `<div class="pcard${cls}">${ic("bell")}<div><b>${title}</b><span>${text}</span>${extra || ""}</div></div>`;
  let push;
  if (st.on) push = pc(" on", "Notifications are on", "This device gets announcements from P&amp;Q staff, even when the app is closed.", `<button data-act="pushoff">Turn off</button>`);
  else if (st.iosNeedsInstall) push = pc("", "Get announcements on your iPhone or iPad", "In Safari, open the menu and tap Share, choose Add to Home Screen, then open the app from your Home Screen and come back to this page.");
  else if (!st.supported) push = pc("", "Notifications are not available", "This browser cannot show notifications. Announcements still appear here in the app.");
  else if (st.permission === "denied") push = pc("", "Notifications are blocked", "Allow notifications for this app in your phone or browser settings, then come back to this page.");
  else push = pc("", "Do not miss an announcement", "Get schedule changes and reminders from P&amp;Q staff, even when the app is closed.") + `<button class="btn block" data-act="pushon" style="margin-top:10px">${ic("bell")}Turn on notifications</button>`;
  return `${top("Announcements", true, "alerts")}<div class="wrap">
    ${push}
    ${st.live ? "" : `<div class="demo-note" style="margin:12px 0 0"><b>Demo mode:</b> this copy of the app is not connected to the shared database, so announcements stay on this device.</div>`}
    ${isStaff() ? `<div class="acts"><a class="btn dark block" href="#/announce">${ic("send")}Send an announcement</a></div>` : ""}
    <div class="sec-h"><span>From P&amp;Q staff</span></div>
    ${ANN.list.length ? ANN.list.map(a => `<div class="card annc${a.ts > seen ? " new" : ""}"><div class="when">${a.ts > seen ? '<span class="tag now">New</span> ' : ""}${apWhen(a.ts)}</div><p>${esc(a.text)}</p></div>`).join("") : `<div class="empty">${ic("bell")}No announcements yet. Schedule changes and reminders from P&amp;Q staff will show up here.</div>`}
  </div>`;
}
const staffGate = title => `${top(title, true)}<div class="wrap">
    <div class="card"><b>P&amp;Q staff only</b><p class="small muted" style="margin:4px 0 12px">Enter the staff code to use the staff tools on this device. You only need to do this once.</p>
      <input id="st-code" class="inp" type="password" autocomplete="off" placeholder="Staff code" aria-label="Staff code">
      <div class="acts"><button class="btn block" data-act="unlock">${ic("check")}Unlock</button></div></div>
  </div>`;

/* Staff reports: who has notifications on, taps on the sponsor slots and partner page views. */
const SLOT_NAMES = { signin: "Sign-in screen", home: "Home", agenda: "Agenda", topics: "Topics", people: "People", map: "Resort map", notes: "My notes" };
function viewReports() {
  if (!isStaff()) return viewHome();
  if (!staffOpen()) return staffGate("Staff reports");
  const wait = `<div class="card small muted">Loading</div>`;
  return `${top("Staff reports", true)}<div class="wrap">
    ${WANT_LIVE ? "" : `<div class="demo-note"><b>Demo mode:</b> this copy of the app is not connected to the shared database, so these numbers only cover this device.</div>`}
    <div class="sec-h" style="margin-top:6px"><span>Notifications</span></div><div id="rp-push">${wait}</div>
    <div class="sec-h"><span>"App made possible by" taps</span></div><div id="rp-taps">${wait}</div>
    <div class="sec-h"><span>Partner page views</span></div><div id="rp-views">${wait}</div>
    <p class="small muted" style="margin:14px 2px 0">Tap and view counts leave out P&amp;Q staff. "People" counts separate phones and browsers, so someone using two devices counts twice.</p>
  </div>`;
}
async function fillReports() {
  await netReady;
  let tokens = {}, stats = {};
  try {
    if (db) { const [a, b] = await Promise.all([db.ref("shared/pushTokens").once("value"), db.ref("shared/stats").once("value")]); tokens = a.val() || {}; stats = b.val() || {}; }
    else { stats = demoStats(); if (PUSH.status().on) tokens[S.user] = { demo: { ua: navigator.userAgent } }; }
  } catch (e) { const el = $("#rp-push"); if (el) el.innerHTML = `<div class="card small">The reports could not be loaded. Check your connection.</div>`; return; }
  if (!$("#rp-push")) return;
  const dev = ua => /iPhone|iPad|iPod/.test(ua || "") ? "iPhone or iPad" : /Android/.test(ua || "") ? "Android" : "Computer";
  const on = PEOPLE.filter(p => tokens[p.id]), off = PEOPLE.filter(p => !tokens[p.id]), guests = tokens.guest ? Object.keys(tokens.guest).length : 0;
  const prow = (p, extra) => `<a class="row" href="#/person/${p.id}">${avatar(p)}<span class="tx"><span class="nm">${esc(p.name)}</span><span class="co" style="display:block">${esc(p.company)}</span></span>${extra ? `<span class="dev">${extra}</span>` : ""}</a>`;
  $("#rp-push").innerHTML = `<div class="card"><div class="big"><b>${on.length}</b> of ${PEOPLE.length} people have notifications on</div>${guests ? `<p class="small muted" style="margin-top:4px">Plus ${guests} guest device${guests === 1 ? "" : "s"}.</p>` : ""}</div>
    ${on.length ? `<div class="list" style="margin-top:10px">${on.map(p => prow(p, [...new Set(Object.values(tokens[p.id]).map(t => dev(t && t.ua)))].join(", "))).join("")}</div>` : ""}
    <details class="rp-more"><summary>Not on yet (${off.length})</summary><div class="list">${off.map(p => prow(p)).join("")}</div></details>`;
  const count = o => { const v = Object.values(o || {}); return [v.length, v.reduce((a, b) => a + (+b || 0), 0)]; };
  const head = (a, b) => `<div class="row head"><span class="tx">${a}</span><span class="num">People</span><span class="num">${b}</span></div>`;
  const taps = Object.entries(stats.sponsorTaps || {}).map(([k, o]) => [SLOT_NAMES[k] || k, ...count(o)]).sort((a, b) => b[2] - a[2]);
  const everyone = new Set(Object.values(stats.sponsorTaps || {}).flatMap(o => Object.keys(o || {})));
  $("#rp-taps").innerHTML = taps.length ? `<div class="list">${head("Where it was tapped", "Taps")}${taps.map(t => `<div class="row"><span class="tx"><span class="nm">${esc(t[0])}</span></span><span class="num">${t[1]}</span><span class="num">${t[2]}</span></div>`).join("")}<div class="row total"><span class="tx"><span class="nm">All placements</span></span><span class="num">${everyone.size}</span><span class="num">${taps.reduce((a, t) => a + t[2], 0)}</span></div></div>`
    : `<div class="card small muted">No taps yet.</div>`;
  const views = Object.entries(stats.partnerViews || {}).map(([id, o]) => [partner(id), ...count(o)]).filter(v => v[0]).sort((a, b) => b[1] - a[1] || b[2] - a[2]);
  $("#rp-views").innerHTML = views.length ? `<div class="list">${head("Partner", "Views")}${views.map(v => `<a class="row" href="#/partner/${v[0].id}"><span class="tx"><span class="nm">${esc(v[0].name)}</span><span class="co" style="display:block">${v[0].tier[0].toUpperCase() + v[0].tier.slice(1)} partner${isAppSponsor(v[0].id) ? " | made the app possible" : ""}</span></span><span class="num">${v[1]}</span><span class="num">${v[2]}</span></a>`).join("")}</div>`
    : `<div class="card small muted">No partner pages viewed yet.</div>`;
}

function viewAnnounce() {
  if (!isStaff()) return viewAlerts();
  if (!staffOpen()) return staffGate("Send an announcement");
  const max = 240, t = UI.draft || "";
  return `${top("Send an announcement", true)}<div class="wrap">
    ${UI.confirm ? `<div class="card"><div class="sub-h">Send this to every attendee?</div><div class="preview"><b>${esc(PUSH_TITLE)}</b><span>${esc(t)}</span></div><p class="small muted" style="margin-top:10px">It appears in the app for everyone${db ? " and goes out as a notification to every device that has them turned on" : ""}. It cannot be unsent.</p><div class="acts"><button class="btn" data-act="ansend">${ic("send")}Send now</button><button class="btn line" data-act="ancancel">Keep editing</button></div></div>`
      : `<div class="card"><div class="note"><label>${ic("bell")} Message to all attendees</label><textarea id="an-text" maxlength="${max}" placeholder="Example: Lunch is now on the Vanderbilt Terrace.">${esc(t)}</textarea><div class="savedmsg" id="an-count">${t.length} of ${max} characters</div></div><div class="acts" style="margin-top:4px"><button class="btn block" data-act="anreview">Review and send</button></div></div>`}
    <p class="small muted" id="an-devices" style="margin:12px 2px 0">${db ? "" : "Demo mode: this copy of the app is not connected to the shared database, so the announcement stays on this device."}</p>
    <div class="sec-h"><span>Sent</span></div>
    ${ANN.list.length ? ANN.list.map(a => `<div class="card annc"><div class="when">${apWhen(a.ts)} | ${esc(a.by || "P&Q staff")}<span class="dl" data-sent="${a.id}"></span></div><p>${esc(a.text)}</p><button class="rm" data-act="andel" data-id="${a.id}">Remove from the app</button></div>`).join("") : `<div class="empty">Nothing sent yet.</div>`}
  </div>`;
}

/* ------------------------------- router ------------------------------ */
const VIEWS = { home: viewHome, agenda: viewAgenda, session: viewSession, topics: viewTopics, people: viewPeople, person: viewPerson, partner: viewPartner, map: viewMap, video: viewVideo, notes: viewNotes, info: viewInfo, photos: viewPhotos, clock: viewClock, alerts: viewAlerts, announce: viewAnnounce, reports: viewReports, terms: viewTerms };
const TABOF = { home: "home", agenda: "agenda", session: "agenda", topics: "topics", people: "people", person: "people", partner: "people", map: "home", video: "home", notes: "home", info: "home", photos: "home", clock: "home", alerts: "home", announce: "home", reports: "home", terms: "home" };
const TABS = [["home", "Home", "home"], ["agenda", "Agenda", "cal"], ["topics", "Topics", "chat"], ["people", "People", "users"]];
const parseH = h => { const [name, ...arg] = h.replace(/^#\/?/, "").split("/"); return { name: VIEWS[name] ? name : "home", arg: arg.map(a => { try { return decodeURIComponent(a); } catch (e) { return a; } }) }; };
const parse = () => parseH(location.hash);
const grow = t => { if (t.hidden) return; t.style.height = "auto"; t.style.height = t.scrollHeight + 2 + "px"; };

const tabsEl = $("#tabs");
tabsEl.innerHTML = `<span class="tab-ind"></span>` + TABS.map(t => `<a href="#/${t[0]}" data-tab="${t[0]}">${ic(t[2])}<span>${t[1]}</span></a>`).join("");
function setTab(tab) {
  tabsEl.style.setProperty("--i", TABS.findIndex(t => t[0] === tab));
  $$("a", tabsEl).forEach(a => { const on = a.dataset.tab === tab; a.classList.toggle("on", on); if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
}
tabsEl.addEventListener("click", e => { const a = e.target.closest("a"); if (a && a.getAttribute("href") === location.hash) window.scrollTo({ top: 0, behavior: "smooth" }); });
const ANIMS = ["a-tab", "a-fwd", "a-back", "a-soft", "a-lift"];
function animate(el, kind) {
  if (!el) return;
  el.classList.remove(...ANIMS); clearTimeout(el._animT);
  if (!kind) return;
  void el.offsetWidth; el.classList.add("a-" + kind);
  el._animT = setTimeout(() => el.classList.remove(...ANIMS), 900);
}
function setSeg(btn) { const seg = btn.parentElement, btns = $$("button", seg); seg.style.setProperty("--i", btns.indexOf(btn)); btns.forEach(b => b.classList.toggle("on", b === btn)); }

function render(anim) {
  const app = $("#app"), tabs = $("#tabs"), scr = $("#screen");
  const r = parse(), closed = isClosed();
  if (r.name === "photos" && S.user && !closed) netReady.then(() => { if (parse().name === "photos") phStart(); }); else phStop();   /* the gallery is read only while its page is open */
  app.classList.toggle("nobar", closed);
  if (closed) {
    /* after the event: the thank-you screen, plus notes and terms (and the preview clock while previewing) */
    const open = ["notes", "terms"].concat(clockSetting() !== "live" ? ["clock"] : []);
    tabs.hidden = true;
    if (!S.user && UI.offSignIn && r.name !== "terms") { app.classList.add("notabs"); scr.innerHTML = viewSignin(); animate(scr, anim); return; }
    if (!open.includes(r.name) || (!S.user && r.name === "notes")) { app.classList.add("notabs"); scr.innerHTML = viewClosed(); animate(scr, anim); return; }
    app.classList.remove("notabs"); scr.innerHTML = VIEWS[r.name](r.arg); $$("textarea").forEach(grow); animate(scr, anim); return;
  }
  if (!S.user) { app.classList.add("notabs"); tabs.hidden = true; scr.innerHTML = r.name === "terms" ? viewTerms() : viewSignin(); animate(scr, anim); return; }
  app.classList.remove("notabs"); tabs.hidden = false;
  scr.innerHTML = VIEWS[r.name](r.arg);
  setTab(TABOF[r.name]);
  if (r.name === "people") fillPeople();
  if (r.name === "announce") annStats();
  if (r.name === "reports") fillReports();
  if (r.name === "photos") fillPhotos();
  if (r.name === "notes" && r.arg[0] === "new") { const t = $('textarea[data-note="general:pad"]'); if (t) setTimeout(() => t.focus(), 380); }
  if (r.name === "topics") refreshCounts();
  if (r.name === "home") startTopo();
  if (r.name === "map" && MAP_SPOTS[r.arg[0]]) { const img = $("#mapimg"); const go = () => centerSpot(r.arg[0]); img.complete ? setTimeout(go, 60) : img.addEventListener("load", go, { once: true }); }
  $$("textarea").forEach(grow);
  animate(scr, anim);
}

/* Logo lift: a partner's logo glides between its tile in the grid and its profile page. */
let lift = null, curHash = location.hash;
function natRect(img, nat) {
  const a = img.getBoundingClientRect(), nw = (nat || img).naturalWidth, nh = (nat || img).naturalHeight;
  if (!nw || !nh || !a.width || !a.height) return null;
  const s = Math.min(a.width / nw, a.height / nh), w = nw * s, h = nh * s;
  return { x: a.left + (a.width - w) / 2, y: a.top + (a.height - h) / 2, w, h };
}
function fly(src, from, target) {
  const run = () => {
    const to = natRect(target);
    if (!from || !to || to.y > innerHeight || to.y + to.h < 0 || from.y + from.h < 0 || from.y > innerHeight) return;
    const c = new Image(); c.src = src; c.className = "fly"; c.alt = "";
    c.style.cssText = `left:${to.x}px;top:${to.y}px;width:${to.w}px;height:${to.h}px`;
    document.body.appendChild(c); target.style.visibility = "hidden";
    let ended = false;
    const done = () => { if (ended) return; ended = true; target.style.visibility = ""; c.remove(); };
    const a = c.animate([{ transform: `translate(${from.x - to.x}px,${from.y - to.y}px) scale(${from.w / to.w})` }, { transform: "none" }], { duration: 480, easing: "cubic-bezier(.2,.8,.2,1)" });
    a.onfinish = done; a.oncancel = done; setTimeout(done, 1000);
  };
  if (target.complete && target.naturalWidth) run(); else target.addEventListener("load", run, { once: true });
}
document.addEventListener("click", e => {
  const t = e.target.closest("a.ptile"); if (!t) return;
  const img = $("img", t); lift = { id: t.getAttribute("href").split("/").pop(), src: img.currentSrc || img.src, from: natRect(img), at: Date.now() };
}, true);

const stack = [], scrolls = {};
let scrollT = 0;
window.addEventListener("scroll", () => { scrolls[location.hash] = window.scrollY; if (!scrollT) scrollT = requestAnimationFrame(() => { scrollT = 0; strataScroll(); }); }, { passive: true });
window.addEventListener("hashchange", () => {
  const h = location.hash; let back = false;
  if (stack.length > 1 && stack[stack.length - 2] === h) { stack.pop(); back = true; } else stack.push(h);
  const r = parse(), prev = parseH(curHash);
  let kind = back ? "back" : (TABOF[r.name] === r.name ? "tab" : "fwd"), job = null;
  if (!RM) {
    if (!back && r.name === "partner" && lift && lift.id === r.arg[0] && lift.from && Date.now() - lift.at < 800) { kind = "lift"; job = { src: lift.src, from: lift.from, sel: ".p-logo img" }; }
    else if (back && prev.name === "partner" && r.name === "people" && (r.arg[0] || UI.seg) === "partners") {
      const img = $(".p-logo img"), from = img && natRect(img);
      if (from) { kind = "lift"; job = { src: img.currentSrc || img.src, from, sel: `.ptile[href="#/partner/${prev.arg[0]}"] img` }; }
    }
  }
  lift = null; curHash = h;
  closeOverlay(); render(kind);
  window.scrollTo(0, back ? (scrolls[h] || 0) : 0);
  if (job) { const t = $(job.sel); if (t) fly(job.src, job.from, t); }
  if (S.user && !isClosed() && r.name === "partner" && partner(r.arg[0])) track("partnerViews", r.arg[0]);
});
document.addEventListener("click", e => { const a = e.target.closest("a[data-slot]"); if (a) track("sponsorTaps", a.dataset.slot); }, true);
function go(hash) { if (location.hash === hash) { render("tab"); window.scrollTo(0, 0); } else location.hash = hash; }
function swap(hash) { history.replaceState(null, "", hash); stack[stack.length - 1] = hash; }

/* ------------------------------- photos ------------------------------ */
/* A shared gallery. Each photo is saved in two parts: a small thumbnail with who added it and
   when at shared/photos/{id} (all the gallery page loads), and the full picture at
   shared/photoFull/{id} (loaded only when someone opens it). The gallery is read only while its
   page is open. On a local preview photos stay in this browser. */
const PHOTO_MAX = 100, DEMO_PH = "pqrt26.demo.photos";
const PH = { list: [], ready: false, busy: false, note: "", full: {}, ref: null };
const okImg = s => typeof s === "string" && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(s);
const phWait = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), ms))]);
const canModerate = () => isStaff() && staffOpen();   /* delete any photo, download: a staff name, plus the staff code when it is on */
const demoPh = () => { try { return JSON.parse(localStorage.getItem(DEMO_PH)) || []; } catch (e) { return []; } };
function phSet(list) {
  PH.list = list.filter(p => p && p.id && okImg(p.th)).sort((a, b) => b.ts - a.ts); PH.ready = true;
  if (booted && parse().name === "photos") fillPhotos();
}
function phStart() {
  if (PH.ref) return;
  if (!db) { if (!PH.ready) phSet(demoPh()); return; }
  PH.ref = db.ref("shared/photos");
  PH.ref.on("value", snap => { const v = snap.val() || {}; phSet(Object.keys(v).map(id => ({ ...v[id], id }))); }, () => phSet(PH.list));
}
function phStop() { if (PH.ref) { PH.ref.off(); PH.ref = null; } }
function viewPhotos() {
  return `${top("Photos", true)}<div class="wrap">
    <p class="small muted" style="margin:2px 2px 12px">Share your photos from the Roundtable. Everyone using the app can see them, with your name.</p>
    ${me() ? `<label class="btn block ph-add${PH.busy ? " busy" : ""}">${ic("plus")}<span id="ph-lbl">${PH.busy ? PH.note : "Add photos"}</span><input type="file" id="ph-in" accept="image/*" multiple${PH.busy ? " disabled" : ""}></label>`
      : `<button class="btn block" data-act="signout">Sign in with your name to add photos</button>`}
    ${isStaff() && !staffOpen() ? `<p class="small muted" style="margin:10px 2px 0">P&amp;Q staff: <a href="#/reports" style="text-decoration:underline">enter the staff code</a> to download or remove photos.</p>` : ""}
    <div class="sec-h"><span>Gallery</span><span class="cnt" id="ph-count"></span></div>
    <div id="ph-grid"></div>
    <p class="small muted" style="margin:16px 2px 0">Add only photos that are yours to share. P&amp;Q staff can download photos from the gallery and may use them in Pit &amp; Quarry coverage. See the <a href="#/terms" style="text-decoration:underline">terms and conditions</a>.</p>
  </div>`;
}
function fillPhotos() {
  const g = $("#ph-grid"), c = $("#ph-count"); if (!g) return;
  c.textContent = PH.ready ? `${PH.list.length} of ${PHOTO_MAX}` : "";
  g.className = PH.ready && PH.list.length ? "pgrid" : "";
  g.innerHTML = !PH.ready ? `<div class="card small muted" style="text-align:center">Loading photos…</div>`
    : PH.list.length ? PH.list.map(p => `<button class="pth" data-act="photo" data-id="${esc(p.id)}" aria-label="Photo from ${esc(p.name || "an attendee")}"><img src="${p.th}" alt="" loading="lazy"></button>`).join("")
    : `<div class="card small muted" style="text-align:center">No photos yet. Be the first to add one.</div>`;
}
function phBusy() {
  const l = $("#ph-lbl"), a = $(".ph-add"), i = $("#ph-in");
  if (l) l.textContent = PH.busy ? PH.note : "Add photos"; if (a) a.classList.toggle("busy", PH.busy); if (i) i.disabled = PH.busy;
}
/* Reading the picture: a plain <img> with a time limit. (createImageBitmap can stall on large iPhone photos.) */
function phSource(file) {
  return phWait(new Promise((res, rej) => {
    const u = URL.createObjectURL(file), im = new Image();
    im.onload = () => res({ im, done: () => URL.revokeObjectURL(u) }); im.onerror = () => { URL.revokeObjectURL(u); rej(new Error("read")); }; im.src = u;
  }), 15000);
}
function phDraw(im, edge, q) {
  const w = im.naturalWidth, h = im.naturalHeight, k = Math.min(1, edge / Math.max(w, h)), cv = document.createElement("canvas");
  cv.width = Math.max(1, Math.round(w * k)); cv.height = Math.max(1, Math.round(h * k));
  cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height);
  return cv.toDataURL("image/jpeg", q);
}
async function phMake(file) {
  const { im, done } = await phSource(file);
  try {
    if (!im.naturalWidth || !im.naturalHeight) throw new Error("read");
    let edge = 1600, full = phDraw(im, edge, .82);
    while (full.length > 800000 && edge > 700) { edge = Math.round(edge * .82); full = phDraw(im, edge, .8); }   /* shrink until it is under about 600 KB */
    const th = phDraw(im, 320, .72);
    if (!okImg(full) || !okImg(th) || full.length > 900000 || th.length > 80000) throw new Error("read");
    return { full, th };
  } finally { done(); }
}
async function phSave(pic) {
  const m = me(), meta = { by: m.id, name: m.name, ts: Date.now(), th: pic.th };
  if (db) {
    const id = db.ref("shared/photos").push().key;
    await phWait(db.ref("shared/photoFull/" + id).set(pic.full), 45000);   /* the big part first, so the gallery never lists a photo it cannot open */
    try { await phWait(db.ref("shared/photos/" + id).set(meta), 20000); }
    catch (e) { db.ref("shared/photoFull/" + id).remove().catch(() => {}); throw e; }
    PH.full[id] = pic.full;
  } else {
    const id = "d" + Date.now() + Math.random().toString(36).slice(2, 6), l = [{ ...meta, id }, ...PH.list];
    PH.full[id] = pic.full; try { localStorage.setItem(DEMO_PH, JSON.stringify(l)); } catch (e) {}
    phSet(l);
  }
}
async function phAdd(files) {
  if (PH.busy || !me() || !files.length) return;
  const room = PHOTO_MAX - PH.list.length;
  if (room <= 0) { toast("The gallery is full"); const i = $("#ph-in"); if (i) i.value = ""; return; }
  const todo = files.slice(0, room); let ok = 0, why = "";
  PH.busy = true;
  for (let n = 0; n < todo.length; n++) {
    PH.note = todo.length > 1 ? `Adding ${n + 1} of ${todo.length}…` : "Adding photo…"; phBusy();
    let pic = null;
    try { pic = await phMake(todo[n]); } catch (e) { why = "read"; }
    if (pic) try { await phSave(pic); ok++; } catch (e) { why = "save"; }
  }
  PH.busy = false; PH.note = ""; phBusy(); { const i = $("#ph-in"); if (i) i.value = ""; }
  toast(ok === todo.length ? (ok === 1 ? "Photo added" : ok + " photos added") : ok ? `${ok} of ${todo.length} photos added`
    : why === "read" ? "That photo could not be read" : "The photo could not be saved. Check your connection.");
}
async function phFull(id) {
  if (PH.full[id]) return PH.full[id];
  if (!db) return "";
  try {
    const v = (await phWait(db.ref("shared/photoFull/" + id).once("value"), 20000)).val();
    if (okImg(v)) { const k = Object.keys(PH.full); if (k.length > 11) delete PH.full[k[0]]; PH.full[id] = v; return v; }
  } catch (e) {}
  return "";
}
async function phOpen(id) {
  const p = PH.list.find(x => x.id === id); if (!p) return;
  const mod = canModerate(), mine = p.by === S.user, who = esc(p.name || "An attendee");
  openOverlay(`<img id="ph-big" data-id="${esc(id)}" src="${PH.full[id] || p.th}" alt="Photo from ${who}">
    <div class="cap">${who} | ${apWhen(p.ts)}</div>
    ${mod || mine ? `<div class="ph-acts">${mod ? `<button data-act="phdl" data-id="${esc(id)}">${ic("down")}Download</button>` : ""}<button class="del" data-act="phdel" data-id="${esc(id)}">Delete photo</button></div>` : ""}`);
  const full = await phFull(id), im = $("#ph-big"); if (full && im && im.dataset.id === id && im.src !== full) im.src = full;
}
async function phDel(id) {
  if (db) { await phWait(db.ref("shared/photos/" + id).remove(), 20000); db.ref("shared/photoFull/" + id).remove().catch(() => {}); }
  else { const l = PH.list.filter(p => p.id !== id); try { localStorage.setItem(DEMO_PH, JSON.stringify(l)); } catch (e) {} phSet(l); }
  delete PH.full[id];
}
document.addEventListener("change", e => { if (e.target.id === "ph-in") phAdd([...e.target.files]); });


/* -------------------------- overlay and toast ------------------------- */
function openOverlay(html) { const o = $("#overlay"); o.innerHTML = `<button class="x" data-act="closeov" aria-label="Close">${ic("x")}</button>${html}`; o.hidden = false; document.body.style.overflow = "hidden"; }
function closeOverlay() { const o = $("#overlay"); if (o.hidden) return; o.hidden = true; o.innerHTML = ""; document.body.style.overflow = ""; }
let toastT;
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2000); }

/* ------------------------------- events ------------------------------ */
document.addEventListener("click", async e => {
  if (e.target.id === "overlay") return closeOverlay();
  const el = e.target.closest("[data-act]"); if (!el) return;
  const act = el.dataset.act, v = el.dataset.v, id = el.dataset.id;
  switch (act) {
    case "photo": phOpen(id); break;
    case "phdel": {
      if (!el.dataset.sure) { el.dataset.sure = "1"; el.textContent = "Tap again to delete"; break; }
      const p = PH.list.find(x => x.id === id); if (!p || !(p.by === S.user || canModerate())) break;
      el.disabled = true;
      try { await phDel(id); closeOverlay(); toast("Photo deleted"); } catch (err) { el.disabled = false; toast("It could not be deleted. Check your connection."); }
      break;
    }
    case "phdl": {
      const p = PH.list.find(x => x.id === id); if (!p || !canModerate()) break;
      try { const blob = await (await fetch((await phFull(id)) || p.th)).blob(); download(`PQ-Roundtable-${EVENT.year}-${slug(p.name || "photo")}-${String(p.ts).slice(-6)}.jpg`, blob, "image/jpeg"); }
      catch (err) { toast("It could not be downloaded. Try again."); }
      break;
    }
    case "back": { const r = parse(); if (stack.length > 1) history.back(); else go("#/" + (TABOF[r.name] || "home")); break; }
    case "signin": { const pid = $("#si-sel").value; if (!person(pid)) break; S.user = pid; UI.offSignIn = false; save(); pushAskNow(); if (db) PUSH.refresh(); go("#/home"); toast("Welcome, " + person(pid).name.split(" ")[0]); break; }
    case "guest": S.user = "guest"; save(); pushAskNow(); go("#/home"); break;
    case "signout": S.user = null; save(); UI.aud = null; go("#/home"); break;
    case "day": { UI.day = v; setSeg(el); const l = $("#ag-list"); l.innerHTML = agList(v, nowPos()); animate(l, "soft"); break; }
    case "seat": {
      const n = TOPICS.length, i = v === "next" ? (UI.topic + 1) % n : +v; if (i === UI.topic) break;
      turnTo(i);
      $("#dial .orbit").style.transform = `rotate(${UI.rot}deg)`;
      $$("#dial .seat").forEach((s, k) => { s.classList.toggle("on", k === i); s.firstChild.style.transform = `rotate(${-UI.rot - k * 360 / n}deg)`; });
      const num = $("#dial .tbl b"); num.textContent = i + 1; animate(num, "soft");
      const box = $("#t-sec"); box.innerHTML = topicSec(); $$("textarea", box).forEach(grow); animate(box, "soft"); refreshCounts();
      swap("#/topics/" + TOPICS[i].id);
      if (v === "next") $("#dial").scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "center" });
      break;
    }
    case "aud": UI.aud = v; render(); animate($("#t-sec"), "soft"); break;
    case "qnote": { el.hidden = true; const t = el.nextElementSibling; t.hidden = false; grow(t); t.focus(); break; }
    case "seg": { UI.seg = v; swap("#/people/" + v); setSeg(el); const b = $("#pp-body"); b.innerHTML = peopleBody(); fillPeople(); animate(b, "soft"); break; }
    case "ptype": UI.ptype = v; $$('.chip[data-act="ptype"]').forEach(c => c.classList.toggle("on", c.dataset.v === v)); fillPeople(); break;
    case "spot": {
      $$('.chip[data-act="spot"]').forEach(c => c.classList.toggle("on", c === el));
      const sp = MAP_SPOTS[v], ring = $("#ring"); ring.hidden = false; ring.style.left = sp.x + "%"; ring.style.top = sp.y + "%";
      $("#spot-what").textContent = sp.what; swap("#/map/" + enc(v)); centerSpot(v); break;
    }
    case "zoom": {
      const box = $("#mapbox"), inn = $("#mapin"), old = UI.zoom;
      UI.zoom = Math.min(3, Math.max(1, UI.zoom + (+v) * .5)); if (UI.zoom === old) break;
      const cx = (box.scrollLeft + box.clientWidth / 2) / inn.offsetWidth, cy = (box.scrollTop + box.clientHeight / 2) / inn.offsetHeight;
      inn.style.width = UI.zoom * 100 + "%";
      box.scrollLeft = cx * inn.offsetWidth - box.clientWidth / 2; box.scrollTop = cy * inn.offsetHeight - box.clientHeight / 2; break;
    }
    case "ad": { const p = partner(id); openOverlay(`<div class="scroll">${p.ads.map(a => `<img src="assets/ads/${a}.jpg" alt="${esc(p.name)} program ad">`).join("")}</div>`); break; }
    case "closeov": closeOverlay(); break;
    case "copynotes": if (!noteCount()) { toast("No notes yet"); break; } try { await navigator.clipboard.writeText(notesText()); toast("Notes copied"); } catch (err) { toast("Copy is not available here. Use a file instead."); } break;
    case "dlnotes": if (!noteCount()) { toast("No notes yet"); break; } download("PQ-Roundtable-2026-notes.txt", notesText(), "text/plain;charset=utf-8"); break;
    case "dlcsv": if (!noteCount()) { toast("No notes yet"); break; } download("PQ-Roundtable-2026-notes.csv", notesCsv(), "text/csv;charset=utf-8"); break;
    case "inskip": $("#install .sheet").hidden = false; break;
    case "inback": if (e.target === el || el.tagName === "BUTTON") $("#install .sheet").hidden = true; break;
    case "inanyway": try { sessionStorage.setItem("pqrt26.a2hs", "1"); } catch (err) {} $("#install").remove(); setTimeout(pushSheet, 500); break;
    case "offsignin": UI.offSignIn = true; render("soft"); break;
    case "staffopen": UI.staffOpen = true; go("#/home"); break;
    case "openalerts": $("#annbar").classList.remove("show"); go("#/alerts"); break;
    case "notiflater": try { sessionStorage.setItem("pqrt26.notif", "1"); } catch (err) {} $("#notif").hidden = true; break;
    case "pushon": { el.disabled = true; $("#notif").hidden = true; const r = await PUSH.enable(); toast(r.ok ? "Notifications are on" : PUSH_WHY[r.reason] || PUSH_WHY.error); render(); break; }
    case "pushoff": await PUSH.disable(); toast("Notifications are off"); render(); break;
    case "unlock": { let h = ""; try { h = await sha256($("#st-code").value.trim().toUpperCase()); } catch (err) {} if (h === STAFF_CODE_HASH) { try { localStorage.setItem("pqrt26.staff", h); } catch (err) {} render("soft"); } else toast("That code is not right"); break; }
    case "anreview": { const t = ($("#an-text").value || "").trim(); if (!t) { toast("Write a message first"); break; } UI.draft = t; UI.confirm = true; render("soft"); break; }
    case "ancancel": UI.confirm = false; render("soft"); break;
    case "ansend": { const t = UI.draft; if (!t) break; el.disabled = true; UI.draft = ""; UI.confirm = false; try { await annSend(t); ud().annSeen = Date.now(); save(); toast("Announcement sent"); } catch (err) { UI.draft = t; toast("It could not be sent. Check your connection."); } render("soft"); setTimeout(annStats, 4000); break; }
    case "andel": if (el.dataset.sure) { try { await annDel(id); toast("Removed"); } catch (err) { toast("It could not be removed"); } if (parse().name === "announce") render(); } else { el.dataset.sure = "1"; el.textContent = "Tap again to remove"; } break;
    case "clock": S.clock = v; save(); UI.day = null; render("soft"); toast("Preview clock: " + clockLabel()); break;
  }
});
document.addEventListener("input", e => {
  const t = e.target;
  if (t.matches("textarea[data-note]")) {
    grow(t); const d = ud(), k = t.dataset.note;
    if (t.value.trim()) d.notes[k] = t.value; else delete d.notes[k];
    save();
    const msg = t.parentElement.querySelector(".savedmsg"); if (msg) msg.textContent = "Saved on this device";
    if ($("#t-sec")) refreshCounts();
    refreshBadges();
  } else if (t.id === "pp-q") { UI.q = t.value; fillPeople(); }
  else if (t.id === "an-text") { UI.draft = t.value; grow(t); $("#an-count").textContent = `${t.value.length} of ${t.maxLength} characters`; }
});
document.addEventListener("change", e => { if (e.target.id === "si-sel") $("#si-go").disabled = !e.target.value; });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeOverlay(); });

/* -------------------------------- boot ------------------------------- */
(function splash() {
  const el = $("#splash"); let seen = false;
  try { seen = sessionStorage.getItem("pqrt26.splash"); sessionStorage.setItem("pqrt26.splash", "1"); } catch (e) {}
  if (seen) { el.remove(); return; }
  const s = sponsor("splash");
  el.insertAdjacentHTML("beforeend", `<img class="lg" src="assets/brand/roundtable-stacked.png" alt="Pit &amp; Quarry Roundtable &amp; Conference"><i class="rl"></i>${s ? `<div class="sp" data-slot="splash"><span>App made possible by</span><img src="${s.logo}" alt="${esc(s.name)}"></div>` : ""}`);
  /* opening: pit-map contours spread out from behind the logo, then keep shifting slowly */
  contourMap($(".topo", el), { w: 282, h: 500, seed: 7, f: .0085, amp: .5, cx: 141, cy: 236, sx: 1, sy: 1.22, R: 205, levels: contourLevels(.2, .118, 11) })
    .forEach((p, k) => { p.style.transformOrigin = "141px 236px"; p.style.animationDelay = 60 + k * 55 + "ms"; });
  setTimeout(() => { el.classList.add("out"); setTimeout(() => el.remove(), 450); }, s ? 2300 : 1900);
})();
/* Haptics: a light tick when a button, tab or link is tapped.
   Android: the vibration motor (navigator.vibrate).
   iPhone: web apps cannot vibrate. Until iOS 26.4 a script could toggle a hidden switch control to make
   the phone tick; Apple closed that in iOS 26.5, and now only a real finger tap on a real switch does it.
   So iosHaptics() below slides an invisible switch under the finger as it comes down on a button or link.
   If the tap lands on the switch, iOS plays its tick and the tap is passed on to what was underneath.
   If it does not, the tap simply works as normal with no tick. Turn it off with IOS_HAPTICS in config.js,
   or add ?haptics=0 to the address to rule it out when troubleshooting. */
function haptic() {
  try {
    if (navigator.vibrate) { navigator.vibrate(10); return; }
    const l = document.createElement("label"), i = document.createElement("input");
    l.setAttribute("aria-hidden", "true"); l.style.display = "none"; i.type = "checkbox"; i.setAttribute("switch", "");
    l.appendChild(i); document.head.appendChild(l); l.click(); l.remove();
  } catch (e) {}
}
document.addEventListener("click", e => { if (e.isTrusted && e.target.closest && e.target.closest("a,button,summary,select,[data-act]")) haptic(); }, true);
(function iosHaptics() {
  const test = /[?&]haptics=test/.test(location.search);   /* lets the hand-off be checked on a computer */
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (!test && (!IOS_HAPTICS || !ios || navigator.vibrate || !("switch" in HTMLInputElement.prototype) || /[?&]haptics=0/.test(location.search))) return;
  const sw = document.createElement("input");
  sw.type = "checkbox"; sw.id = "hsw"; sw.tabIndex = -1; sw.setAttribute("switch", ""); sw.setAttribute("aria-hidden", "true");
  document.body.appendChild(sw);
  let orig = null, x = 0, y = 0, offT;
  const park = () => { sw.style.left = sw.style.top = "-300px"; orig = null; };
  park();
  document.addEventListener("touchstart", e => {
    const t = e.target;
    if (t === sw || !t.closest) return;
    if (e.touches.length !== 1 || !t.closest("a,button,summary,[data-act]") || t.closest("select,input,textarea,label")) return park();
    clearTimeout(offT); orig = t; x = e.touches[0].clientX; y = e.touches[0].clientY;
    sw.style.left = x - sw.offsetWidth / 2 + "px"; sw.style.top = y - sw.offsetHeight / 2 + "px";
  }, { passive: true, capture: true });
  document.addEventListener("touchmove", e => { if (orig && e.touches[0] && (Math.abs(e.touches[0].clientX - x) > 8 || Math.abs(e.touches[0].clientY - y) > 8)) park(); }, { passive: true, capture: true });
  document.addEventListener("touchend", () => { clearTimeout(offT); offT = setTimeout(park, 700); }, { passive: true, capture: true });
  document.addEventListener("touchcancel", park, { passive: true, capture: true });
  sw.addEventListener("click", e => {
    e.stopPropagation();
    const t = orig, px = x, py = y; clearTimeout(offT); park();
    let el = t && t.isConnected ? t : document.elementFromPoint(px, py);
    while (el && typeof el.click !== "function") el = el.parentElement;   /* icons inside a button are not clickable themselves */
    if (el && el !== sw) el.click();
  });
})();

/* Install screen: a phone opening the app in a browser is shown how to add it to the home
   screen (needed for notifications on iPhone). Skipping takes two taps and lasts one session.
   Desktop, iPad and the installed app never see it. */
(function installGate() {
  /* Steps and drawings follow the Summit apps' printed install cards, including the newer Safari
     layout where Share sits behind the three lines (or three dots) in the address bar.
     Add ?install=ios or ?install=android to the address to preview either version anywhere. */
  const ua = navigator.userAgent, force = (location.search.match(/[?&]install=(ios|android)/) || [])[1];
  const ios = force ? force === "ios" : /iPhone|iPod/.test(ua), android = force ? force === "android" : /Android/i.test(ua);
  const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  let skipped = false; try { skipped = sessionStorage.getItem("pqrt26.a2hs") === "1"; } catch (e) {}
  if (!force && (standalone || skipped || !(ios || android))) return;
  const g = (d, w) => `<svg viewBox="0 0 24 24" width="${w || 18}" height="${w || 18}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const I = {
    share: '<path d="M12 15.5V3M7.5 7.2 12 2.8l4.5 4.4"/><path d="M8 10H6.5A1.5 1.5 0 0 0 5 11.5v8A1.5 1.5 0 0 0 6.500 21h11a1.5 1.5 0 0 0 1.500-1.500v-8A1.5 1.5 0 0 0 17.5 10H16"/>',
    lines: '<path d="M5 7h14M5 12h14M5 17h8.5"/>', back: '<path d="M15 4 7 12l8 8"/>', reload: '<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3M19.5 4v4h-4"/>',
    tabs: '<rect x="8" y="3.5" width="12.5" height="12.5" rx="2.5"/><path d="M16 16v2a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18v-7.5A2.5 2.5 0 0 1 6 8h2"/>',
    book: '<path d="M12 6.5C10 5 7 4.5 3 5v13.5c4-.5 7 0 9 1.500 2-1.500 5-2 9-1.500V5c-4-.5-7 0-9 1.500zM12 6.500V20"/>', plus: '<path d="M12 5v14M5 12h14"/>',
    plusbox: '<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><path d="M12 8v8M8 12h8"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    home: '<path d="M4 11 12 4l8 7v8.5a1 1 0 0 1-1 1h-4.500V14h-5v6.500H5a1 1 0 0 1-1-1z"/>', phoneadd: '<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M12 9v6M9 12h6"/>'
  };
  const host = /github\.io$/.test(location.hostname) ? location.hostname : "nsncm58-beep.github.io";
  const st = (n, cap, dr) => `<li><div class="cap"><span class="n">${n}</span><div>${cap}</div></div>${dr}</li>`;
  const steps = ios ? `<b>On iPhone: open this page in Safari</b><ol>
      ${st(1, `Tap the <b>three lines</b> in the address bar at the bottom of Safari. On some iPhones it is <b>&bull;&bull;&bull;</b>.`, `<div class="dr bar"><span class="c dim">${g(I.back)}</span><span class="pill"><i class="hot">${g(I.lines, 17)}</i><em>${host}</em>${g(I.reload, 15)}</span><span class="c">${g(I.tabs)}</span></div>`)}
      ${st(2, `Tap <b>Share</b> in the menu that opens.`, `<div class="dr"><div class="mn"><div class="hot"><span>Share</span>${g(I.share)}</div><div><span>Add Bookmark</span>${g(I.book)}</div><div><span>New Tab</span>${g(I.plus)}</div></div></div>`)}
      ${st(3, `Scroll down and tap <b>Add to Home Screen</b>. Don't see it? Tap <b>View More</b>.`, `<div class="dr"><div class="mn wide"><div><span>Find on Page</span>${g(I.search)}</div><div class="hot"><span>Add to Home Screen</span>${g(I.plusbox)}</div></div></div>`)}
      ${st(4, `Tap <b>Add</b> at the top right and leave <b>Open as Web App</b> on. Then open the app from your home screen.`, `<div class="dr"><div class="hd"><span class="c">${g(I.x, 15)}</span><b>Add to Home Screen</b><span class="add hot">Add</span></div></div>`)}</ol>
      <p class="alt">No three lines or dots? Tap the square with the up arrow ${g(I.share, 15)} in Safari's bottom bar, then follow steps 3 and 4.</p>`
    : `<b>On Android: Chrome or Samsung Internet</b><ol>
      ${st(1, `<b>Chrome:</b> tap the <b>three dots</b> at the top right. <b>Samsung Internet:</b> tap the <b>three lines</b> at the bottom right.`, `<div class="dr bar"><span class="c">${g(I.home)}</span><span class="pill" style="padding-left:12px"><em>${host}</em></span><span class="c hot"><span class="keb"><i></i><i></i><i></i></span></span></div>`)}
      ${st(2, `Tap <b>Add to Home screen</b>. It may say <b>Install app</b> or <b>Add page to</b>.`, `<div class="dr"><div class="mn wide left"><div>${g(I.search)}<span>Find in page</span></div><div class="hot">${g(I.phoneadd)}<span>Add to Home screen</span></div></div></div>`)}
      ${st(3, `Tap <b>Install</b> or <b>Add</b>, then open the app from your home screen.`, `<div class="dr"><div class="dlg"><b>Install app</b><div><span>Cancel</span><span class="hot">Install</span></div></div></div>`)}</ol>`;
  const el = $("#install"); el.hidden = false;
  el.innerHTML = `<div class="in-top"></div><div class="in-body">
    <img class="lg" src="assets/brand/roundtable-stacked.png" alt="Pit &amp; Quarry Roundtable &amp; Conference">
    <h2>Put the Roundtable app on your phone</h2>
    <p>It takes about a minute, and it is how you get announcements from P&amp;Q staff during the event. Your screen may look a little different, but the button names are the same.</p>
    <div class="steps">${steps}</div>
    <button class="skip" data-act="inskip">Can't install? Use the browser</button></div>
    <div class="sheet" data-act="inback" hidden><div><h3>Use the browser instead?</h3><p class="muted">You may miss announcements unless the app is on your home screen.</p><button class="btn block" data-act="inback">Go back and install</button><button class="any" data-act="inanyway">Use the browser anyway</button></div></div>`;
})();
if (!location.hash) history.replaceState(null, "", "#/home");
stack.push(location.hash);
/* Hold the screen in portrait where the phone allows it (the installed Android app, together with
   "orientation" in manifest.json). iPhones ignore both and are left free to rotate, at Nate's request. */
try { if (screen.orientation && screen.orientation.lock) screen.orientation.lock("portrait").catch(() => {}); } catch (e) {}
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js?v=" + APP_VERSION, { scope: "./" }).catch(() => {});
  navigator.serviceWorker.addEventListener("message", e => { if (e.data && e.data.go && S.user) go(e.data.go); });
}
netReady = netInit().catch(() => {});
{ const r0 = parse(); if (S.user && !isClosed() && r0.name === "partner" && partner(r0.arg[0])) track("partnerViews", r0.arg[0]); }
render("tab");
booted = true;
setTimeout(pushSheet, $("#splash") ? 2700 : 700);
})();
