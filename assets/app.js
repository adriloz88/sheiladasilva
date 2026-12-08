{
/* .map(yt) passes the array index as a label: drop non-text labels */
PROJECTS.forEach(p => p.videos.forEach(v => { if (typeof v.label !== "string") delete v.label; }));

/* festival honors for Summer Fog (Christopher Kenji) */
{ const sf = PROJECTS.find(p => p.id === "mv-5GbaPiJKkK8");
  if (sf) sf.awards = ["London Intl. Monthly Film Festival — Honorable Mention, Best Editing (Feb 2022)", "Tokyo Intl. Monthly Film Festival — Honorable Mention, Best Editing (2022)"]; }

/* festival selection for The Sleepless Club */
{ const sc = PROJECTS.find(p => p.id === "sleepless");
  if (sc) sc.awards = ["Chelsea Film Festival 2025 — Nominee, Best Short Film (Narrative Short Award)"]; }

/* Fish Out of Water: honors (from the film's poster) + clip names */
{ const f = PROJECTS.find(p => p.id === "fish");
  if (f) {
    f.awards = [
      "Global Film Festival Awards, Los Angeles — Winner",
      "Best Shorts Competition — Award of Merit",
      "IndieFEST Film Awards — Award of Merit",
      "48 Independent Short Film Festival 2018 — Best Actor",
      "Finalist — Australia Independent FF 2018 · Olympus FF 2019 · California Music Video & Film Awards",
      "Semi-Finalist — LA Independent Film Festival Awards 2018",
      "Official Selection — Festival Internacional de Cortometrajes Independientes 2019"
    ];
    if (f.videos[0]) f.videos[0].label = "Trailer";
    if (f.videos[1]) f.videos[1].label = "Full Short Film";
  } }

/* Restoration, Inc.: link to the full movie */
{ const r = PROJECTS.find(p => p.id === "restoration");
  if (r) {
    r.link = {label:"Watch on Prime Video", url:"https://www.primevideo.com/region/na/detail/0FQTIDUNDNUB9RNM4FZXCF1JOD"};
    r.awards = ["Montreal Independent Film Festival — Official Selection 2021", "Chicago Indie Film Awards — Official Selection 2021"];
  } }
document.addEventListener("click", e => { const b = e.target.closest(".ext-btn"); if (b) document.querySelectorAll(".ext-btn").forEach(x => x.classList.add("clicked")); });
const linkBtn = p => (p.links || (p.link ? [p.link] : [])).map(l => `<a class="btn ext-btn" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} <span aria-hidden="true">↗</span></a>`).join("");

/* Like a Girl: role + clip names */
{ const g = PROJECTS.find(p => p.id === "likeagirl");
  if (g) {
    g.role = "Editor · Seasons 1 & 2";
    g.kind = "Sports Docuseries";
    if (g.facts && g.facts.Role) g.facts.Role = "Editor, Seasons 1 & 2";
    ["Ep 1 · April Ross (Interview)", "Ep 1 · April Ross (Activity)", "Ep 6 · Angel McCoughtry (Interview)", "Ep 6 · Angel McCoughtry (Activity)", "Ep 3 · CeCé Telfer (Interview)", "Ep 3 · CeCé Telfer (Activity)"]
      .forEach((t, i) => { if (g.videos[i]) g.videos[i].label = t; });
  } }

/* Upcycle Nation: role + clip names */
{ const u = PROJECTS.find(p => p.id === "upcycle");
  if (u) {
    u.role = "Editor · Season 1";
    if (u.desc && u.desc[1]) u.desc[1] = "I edited Episode 5 in its entirety and co-edited four additional episodes alongside two fellow editors.";
    if (u.facts && u.facts.Role) u.facts.Role = "Editor, Season 1";
    ["Ep 5 · A Quinceañera Dress that lasts beyond the Party", "Ep 1 · Anything can be a Bag, a Bag can be anything", "Ep 7 · A Glove that Fits Like a Dress", "Ep 6 · Gym Shorts on Runway"]
      .forEach((t, i) => { if (u.videos[i]) u.videos[i].label = t; });
  } }

/* Made From Scratch: clip names */
{ const m = PROJECTS.find(p => p.id === "scratch");
  if (m) ["S6 · Mario Lopez Special (Part 1)", "S6 · Mario Lopez Special (Part 2)", "S4, Ep 6 · Kyle"]
    .forEach((t, i) => { if (m.videos[i]) m.videos[i].label = t; }); }

/* role lines */
[["sexsells", "Editor · Seasons 2 & 3", "Editor, Seasons 2 & 3"], ["dontcancel", "Editor · Season 1", "Editor, Season 1"]].forEach(([id, role, fact]) => {
  const p = PROJECTS.find(x => x.id === id);
  if (p) { p.role = role; if (p.facts && p.facts.Role) p.facts.Role = fact; }
});

/* We Need to Talk About America: clip names */
{ const w = PROJECTS.find(p => p.id === "wntta");
  if (w) ["Ep 4 · Parties", "Ep 8 · Obsessions", "Ep 7 · This is a sexy Toy", "Ep 4 · I Took the Wrong Pill"]
    .forEach((t, i) => { if (w.videos[i]) w.videos[i].label = t; }); }

/* Sex Sells: clip names */
{ const s = PROJECTS.find(p => p.id === "sexsells");
  if (s && s.desc && s.desc[1]) s.desc[1] = "Episodes I edited feature Sarunas Jackson and Charlamagne tha God.";
  if (s) s.awards = ["Gracie Awards 2024 — Honorable Mention, Non-Fiction Entertainment"];
  if (s) ["Ep 5 · 3's a Blast (Part 1)", "Ep 5 · 3's a Blast (Part 2)", "Ep 8 · Pop Your Podcast (Part 1)", "Ep 8 · Pop Your Podcast (Part 2)"]
    .forEach((t, i) => { if (s.videos[i]) s.videos[i].label = t; }); }

/* Don't Cancel Me + Upcycle Nation: honors */
{ const d = PROJECTS.find(p => p.id === "dontcancel");
  if (d) d.awards = ["Imagen Awards 2022 — Nominee, Best Variety or Reality Show", "NAMIC Vision Awards — Nominee"];
  const u = PROJECTS.find(p => p.id === "upcycle");
  if (u) u.awards = ["Anthem Awards 2024 — Honoree, Sustainability, Environment & Climate", "Shorty Impact Awards — Finalist, Environment & Sustainability"]; }

/* FANDEMONIUM (Live Nation) — placed right after Fascinating Fails */
{ const at = PROJECTS.findIndex(p => p.id === "fascinatingfails");
  const fan = {id:"fandemonium", cat:"digital", title:"FANDEMONIUM", kind:"Live Nation Doc Series", role:"Finishing Editor / Post Coordinator",
    thumb:"https://i.ytimg.com/vi/Q8jYopc-wvE/hqdefault.jpg",
    videos:[{type:"yt", id:"Q8jYopc-wvE", label:"The Passion of Guns N' Roses Fans in Brazil"}],
    facts:{Network:"Live Nation", Format:"Docu-style · Music"},
    desc:["A Live Nation doc series about music's most devoted fans. This episode follows the passion of Guns N' Roses fans in Brazil."]};
  if (!PROJECTS.some(p => p.id === "fandemonium")) PROJECTS.splice(at >= 0 ? at + 1 : PROJECTS.length, 0, fan); }

/* Fascinating Fails: role line */
{ const ff = PROJECTS.find(p => p.id === "fascinatingfails"); if (ff) ff.role = "Editor"; }

/* split "YouTube Content" into Fuse Digital + YouTube Creators */
{ const i = PROJECTS.findIndex(p => p.id === "youtube");
  if (i >= 0) {
    const yt0 = PROJECTS[i], vids = yt0.videos;
    const strip = (v, pre) => ({...v, label: v.label.replace(pre, "")});
    const fuse = {id:"fuse", cat:"digital", title:"Fuse Digital", kind:"Network YouTube", role:"Editor",
      thumb:"images/yt/bEWZe1n_eYA.jpg",
      videos: vids.filter(v => v.label.startsWith("FUSE")).map(v => strip(v, "FUSE · ")),
      facts:{Network:"Fuse", Formats:"ASMR, lie detector, reaction, interview, fashion"},
      desc:["Entertainment built for retention on YouTube: 40+ videos for Fuse across series like Mind Massage, Lie Detector, Kids on Lyrics, Drip vs. Flex and Hype Market."]};
    const creators = {id:"creators", cat:"digital", title:"YouTube Creators", kind:"Creator Content", role:"Editor",
      thumb:"images/yt/MM4eA9HJAV4.jpg",
      videos: vids.filter(v => !v.label.startsWith("FUSE")),
      facts:{Channels:"Chris Heria · Career Girls", Formats:"Fitness, vlog, educational"},
      desc:["Fitness vlogs for Chris Heria, and 80+ educational videos for the Career Girls channel, some with my own motion graphics."]};
    PROJECTS.splice(i, 1, fuse, creators);
  } }

/* Plant Medicine (Gaia) — third in Unscripted TV, after Upcycle Nation */
if (!PROJECTS.some(p => p.id === "plantmedicine")) {
  const pm = {id:"plantmedicine", cat:"unscripted", title:"Plant Medicine", kind:"Docuseries", role:"Assistant Editor",
    thumb:"https://i.ytimg.com/vi/ANS8pStjTtg/hqdefault.jpg",
    videos:[{type:"yt", id:"ANS8pStjTtg", label:"Plant Medicine"}],
    facts:{Network:"Gaia · Prime Video", Format:"Docuseries", Season:"1 season · 6 episodes"},
    desc:["Seven strangers head into the Costa Rican jungle to confront buried wounds through an ancient Amazonian ceremony, guided by experienced healers and clinical director Dr. Jeff McNairy. Will ceremony lead to rebirth?"],
    links:[{label:"Watch on Gaia", url:"https://www.gaia.com/series/plant-medicine"}, {label:"Watch on Prime Video", url:"https://www.primevideo.com/detail/0T5CB230Q5F9WU6P03DTBUFBDF"}]};
  const at = PROJECTS.findIndex(p => p.id === "upcycle");
  PROJECTS.splice(at >= 0 ? at + 1 : PROJECTS.length, 0, pm);
}

/* Unscripted TV: Network + Season as details; role line shows only the role */
[["likeagirl", "Editor", "Seasons 1 & 2"], ["upcycle", "Editor", "Season 1"], ["scratch", "Editor", "Seasons 3, 4 & 6"],
 ["wntta", "Co-editor", "Seasons 1 & 2"], ["sexsells", "Editor", "Seasons 2 & 3"], ["dontcancel", "Editor", "Season 1"]].forEach(([id, role, season]) => {
  const p = PROJECTS.find(x => x.id === id); if (!p) return;
  const {Role, Network, Season, ...rest} = p.facts || {};
  p.role = role;
  p.facts = {Network: "Fuse", Season: season, ...rest};
});
{ const pm = PROJECTS.find(p => p.id === "plantmedicine");
  if (pm) pm.facts = {Network: "Gaia · Prime Video", Season: "Season 1 · 6 episodes", Format: "Docuseries"}; }

/* "Watch on Fuse+" buttons */
[["likeagirl", "https://www.fuse.tv/shows/like-a-girl/pNvIy3y5"],
 ["upcycle", "https://www.fuse.tv/shows/upcycle-nation/xmTMdDZA"],
 ["scratch", "https://www.fuse.tv/shows/made-from-scratch/y3fdbCWJ"],
 ["sexsells", "https://www.fuse.tv/shows/sex-sells/jiDhhnTn"],
 ["dontcancel", "https://www.fuse.tv/shows/don-t-cancel-me-with-amara-la-negra/JnHOHPNc"],
 ["wntta", "https://www.fuse.tv/shows/we-need-to-talk-about-america/cMvVCRmh"]].forEach(([id, url]) => {
  const p = PROJECTS.find(x => x.id === id);
  if (p) p.links = [{label: "Watch on Fuse+", url}];
});

/* Podcasts — before Event Recaps */
if (!PROJECTS.some(p => p.id === "podcasts")) {
  const pod = {id:"podcasts", cat:"digital", title:"Podcasts", kind:"Video Podcast", role:"Editor",
    thumb:"https://i.ytimg.com/vi/29DUcrlwfXQ/hqdefault.jpg",
    videos:[{type:"yt", id:"29DUcrlwfXQ", label:"Ep 6 · Dannie Herzberg, President @ Baseten"},
            {type:"yt", id:"kOVX0_doEfg", label:"Ep 4 · Chloe Mark, SVP of Operations and People @ Decagon"}],
    facts:{Show:"Good Company", Channel:"Conviction", Format:"Video podcast · Interview"},
    desc:["Good Company, a video podcast from Conviction featuring conversations with leaders at fast-growing AI companies. I cut long-form interviews into tight, engaging episodes, plus short clips for YouTube Shorts, Instagram Reels and other social platforms."]};
  const at = PROJECTS.findIndex(p => p.id === "events");
  PROJECTS.splice(at >= 0 ? at : PROJECTS.length, 0, pod);
}

/* recognition banner */
const AWARDS = [
  {org:"Chelsea Film Festival", result:"Nominee", cat:"Best Short Film · 2025", work:"The Sleepless Club", sub:"Dir. Guillermo Arcaya", href:"narrative.html#sleepless"},
  {org:"Global Film Festival Awards", result:"Winner", cat:"Los Angeles", work:"Fish Out of Water", sub:"Dir. Chunyu Bao", href:"narrative.html#fish"},
  {org:"Best Shorts Competition", result:"Award of Merit", cat:"Short Film", work:"Fish Out of Water", sub:"Dir. Chunyu Bao", href:"narrative.html#fish"},
  {org:"IndieFEST Film Awards", result:"Award of Merit", cat:"Short Film", work:"Fish Out of Water", sub:"Dir. Chunyu Bao", href:"narrative.html#fish"},
  {org:"48 Independent Short Film Festival", result:"Winner", cat:"Best Actor · 2018", work:"Fish Out of Water", sub:"Dir. Chunyu Bao", href:"narrative.html#fish"},
  {org:"Montreal Independent Film Festival", result:"Official Selection", cat:"2021", work:"Restoration, Inc.", sub:"Dir. Bolaji Tijani-Qudus", href:"narrative.html#restoration"},
  {org:"Chicago Indie Film Awards", result:"Official Selection", cat:"2021", work:"Restoration, Inc.", sub:"Dir. Bolaji Tijani-Qudus", href:"narrative.html#restoration"},
  {org:"Gracie Awards", result:"Honorable Mention", cat:"Non-Fiction Entertainment · 2024", work:"Sex Sells", sub:"Fuse", href:"unscripted.html#sexsells"},
  {org:"Anthem Awards", result:"Honoree", cat:"Sustainability, Environment & Climate · 2024", work:"Upcycle Nation", sub:"Fuse", href:"unscripted.html#upcycle"},
  {org:"Shorty Impact Awards", result:"Finalist", cat:"Environment & Sustainability", work:"Upcycle Nation", sub:"Fuse", href:"unscripted.html#upcycle"},
  {org:"Imagen Awards", result:"Nominee", cat:"Best Variety or Reality Show · 2022", work:"Don't Cancel Me", sub:"Fuse", href:"unscripted.html#dontcancel"},
  {org:"NAMIC Vision Awards", result:"Nominee", cat:"Television Programming", work:"Don't Cancel Me", sub:"Fuse", href:"unscripted.html#dontcancel"},
  {org:"Critics Choice Awards", result:"Nominee", cat:"Best Sports Show", work:"Like a Girl", sub:"Fuse", href:"unscripted.html#likeagirl"},
  {org:"Shorty Impact Awards", result:"Audience Honor", cat:"Gender Equality", work:"Like a Girl", sub:"Fuse", href:"unscripted.html#likeagirl"},
  {org:"The Buzzies", result:"Nominee", cat:"Best Short Form Factual", work:"Fascinating Fails", sub:"PBS Terra", href:"digital.html#fascinatingfails"},
  {org:"London International Monthly Film Festival", result:"Honorable Mention", cat:"Best Editing · February 2022", work:"Summer Fog", sub:"Christopher Kenji", href:"music.html#mv-5GbaPiJKkK8"},
  {org:"Tokyo International Monthly Film Festival", result:"Honorable Mention", cat:"Best Editing · 2022", work:"Summer Fog", sub:"Christopher Kenji", href:"music.html#mv-5GbaPiJKkK8"}
];

const CATS = [
  {id:"scripted",   page:"narrative.html",  name:"Narrative",        unit:"projects", img:"images/sleepless.jpg",
   short:"Short and feature films, trailers and post supervision.",
   blurb:"Short and feature films where performance, tension and rhythm carry the story. Also trailers, VFX editing and post supervision."},
  {id:"unscripted", page:"unscripted.html", name:"Unscripted TV",   unit:"shows", img:"images/likeagirl.jpg",
   short:"Docuseries, competition, cooking, talk and clip shows.",
   blurb:"Finding the story in hours of footage. Building characters, comedic beats and emotional payoffs for docuseries, competition and talk formats."},
  {id:"digital",    page:"digital.html", name:"Digital & Social", unit:"projects", img:"images/fascinatingfails.jpg",
   short:"Docuseries for PBS Terra and Live Nation, YouTube, brand and social.",
   blurb:"Digital docuseries, network YouTube content and brand work, built for retention, with motion graphics when the story needs it."},
  {id:"music",      page:"music.html",      name:"Music Videos",    unit:"videos", img:"https://i.ytimg.com/vi/5GbaPiJKkK8/maxresdefault.jpg", fallback:"https://i.ytimg.com/vi/5GbaPiJKkK8/hqdefault.jpg",
   short:"Rock, pop and more.",
   blurb:"From performance pieces to narrative stories, cutting to the beat and beyond it — across rock, pop and more."}
];

const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pad = n => String(n).padStart(2, "0");
const PLAY = '<svg viewBox="0 0 12 14"><path d="M0 0l12 7-12 7z"/></svg>';
const img = (src, alt = "") => src ? `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" onerror="this.remove()">` : "";
const thumbOf = (v, p) => v.type === "yt" ? `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg` : p.thumb;
const embedOf = v => v.type === "yt"
  ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.id)}?autoplay=1&rel=0&modestbranding=1`
  : `https://player.vimeo.com/video/${encodeURIComponent(v.id)}?autoplay=1&dnt=1&title=0&byline=0&portrait=0`;
const visible = PROJECTS.filter(p => !p.hidden);
const byCat = id => visible.filter(p => p.cat === id);
const page = document.body.dataset.page;

/* ---- nav ---- */
const nav = $("nav"), ph = $("#playhead");
const onScroll = () => {
  nav.classList.toggle("solid", scrollY > 40);
  const h = document.documentElement.scrollHeight - innerHeight;
  ph.style.width = (h > 0 ? scrollY / h * 100 : 0) + "%";
};
addEventListener("scroll", onScroll, {passive:true}); onScroll();

const dd = $(".dd"), ddBtn = $(".dd>button");
const setDD = open => { dd.classList.toggle("open", open); ddBtn.setAttribute("aria-expanded", open); };
/* click to open; stays open until an option is picked, a click lands elsewhere, or Esc */
ddBtn.addEventListener("click", e => { e.stopPropagation(); setDD(!dd.classList.contains("open")); });
dd.querySelectorAll(".menu a").forEach(a => a.addEventListener("click", () => setDD(false)));
dd.addEventListener("keydown", e => {
  const items = [...dd.querySelectorAll(".menu a")], i = items.indexOf(document.activeElement);
  if (e.key === "ArrowDown") { e.preventDefault(); setDD(true); items[(i + 1) % items.length].focus(); }
  if (e.key === "ArrowUp") { e.preventDefault(); setDD(true); items[(i - 1 + items.length) % items.length].focus(); }
});
document.addEventListener("click", e => { if (!dd.contains(e.target)) setDD(false); });

const burger = $("#burger");
const setMenu = open => { document.body.classList.toggle("menu-open", open); burger.setAttribute("aria-expanded", open); burger.setAttribute("aria-label", open ? "Close menu" : "Open menu"); };
burger.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
document.querySelectorAll(".mmenu a").forEach(a => a.addEventListener("click", () => setMenu(false)));

/* About / Contact stay purple once clicked (and when the address points to them) */
const markSection = () => {
  const h = location.hash;
  document.querySelectorAll('.links>a, .mmenu>a').forEach(a => {
    const href = a.getAttribute("href") || "";
    a.classList.toggle("on", page === "home" && !!h && href.endsWith(h) && (h === "#about" || h === "#contact"));
  });
};
document.querySelectorAll('.links>a, .mmenu>a').forEach(a => a.addEventListener("click", () => {
  document.querySelectorAll('.links>a, .mmenu>a').forEach(x => x.classList.remove("on"));
  if (/#(about|contact)$/.test(a.getAttribute("href") || "")) a.classList.add("on");
}));
addEventListener("hashchange", markSection); markSection();
if (CATS && page && page !== "home") document.querySelectorAll('.mmenu>a[href="narrative.html"]').forEach(a => a.classList.add("on"));

/* menu counts + current page */
document.querySelectorAll("[data-count]").forEach(el => el.textContent = pad(byCat(el.dataset.count).length));
if (CATS.some(c => c.id === page)) {
  dd.classList.add("on");
  document.querySelectorAll(`a[data-cat="${page}"]`).forEach(a => a.classList.add("on"));
}

/* ---- phone tab bar ---- */
const tabbar = $(".tabbar"), sheetBtn = $('.tabbar [data-tab="work"]');
const setSheet = open => { document.body.classList.toggle("sheet-open", open); sheetBtn.setAttribute("aria-expanded", open); markTabs(); };
const markTabs = () => {
  const h = location.hash, open = document.body.classList.contains("sheet-open");
  const active = open || (page !== "home") ? "work" : h === "#about" ? "about" : h === "#contact" ? "contact" : "home";
  tabbar.querySelectorAll("[data-tab]").forEach(t => t.classList.toggle("on", t.dataset.tab === active));
};
sheetBtn.addEventListener("click", () => setSheet(!document.body.classList.contains("sheet-open")));
$("#sheetBg").addEventListener("click", () => setSheet(false));
document.querySelectorAll(".sheet a").forEach(a => a.addEventListener("click", () => setSheet(false)));
tabbar.querySelectorAll("a[data-tab]").forEach(a => a.addEventListener("click", () => setTimeout(markTabs, 0)));
addEventListener("hashchange", markTabs);
markTabs();

/* ---- lightbox player: video left, details right ---- */
const lb = $("#lb"), screen = $("#lbScreen"), strip = $("#lbStrip");
let lastFocus = null, cur = null, idx = 0;
const clipName = (v, k) => v.label || (cur.videos.length > 1 ? `${cur.title} — clip ${pad(k + 1)}` : cur.title);
const load = (i, autoplay) => {
  idx = i;
  const v = cur.videos[i];
  if (autoplay) {
    screen.innerHTML = `<iframe src="${embedOf(v)}" title="${esc(clipName(v, i))}" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
  } else {
    screen.innerHTML = `<button class="poster" aria-label="Play ${esc(clipName(v, i))}">${img(thumbOf(v, cur))}<span class="pb">${PLAY}</span></button>`;
    $(".poster", screen).addEventListener("click", () => load(i, true));
  }
  strip.querySelectorAll("button").forEach((b, k) => b.setAttribute("aria-current", k === i));
  const b = strip.children[i]; if (b) b.scrollIntoView({block:"nearest", inline:"nearest"});
  $("#lbNow").textContent = cur.videos.length > 1 ? v.label ? `Now playing · ${v.label}` : `Now playing · clip ${pad(i + 1)} of ${pad(cur.videos.length)}` : "";
};
const openPlayer = (p, i = 0) => {
  cur = p; lastFocus = document.activeElement;
  const multi = p.videos.length > 1;
  $("#lbKind").textContent = multi ? `${p.kind} · ${p.videos.length} clips` : p.kind;
  $("#lbTitle").textContent = p.title;
  $("#lbRole").textContent = p.role || "";
  $("#lbAwards").innerHTML = (p.awards || []).map(a => `<span>${esc(a)}</span>`).join("");
  $("#lbFacts").innerHTML = Object.entries(p.facts || {}).filter(([k]) => !(k === "Role" && p.role)).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
  $("#lbDesc").innerHTML = (p.desc || []).map(x => `<p>${esc(x)}</p>`).join("");
  $("#lbLink").innerHTML = linkBtn(p);
  $("#lbClipsWrap").style.display = multi ? "" : "none";
  $("#lbClipCount").textContent = multi ? `${pad(p.videos.length)} clips` : "";
  strip.innerHTML = multi ? p.videos.map((v, k) => `<button data-i="${k}" aria-current="false"><div class="th">${img(thumbOf(v, p))}<i>${pad(k + 1)}</i></div><span>${esc(v.label || "Clip " + pad(k + 1))}</span></button>`).join("") : "";
  lb.classList.add("open"); document.body.style.overflow = "hidden"; lb.scrollTop = 0;
  load(i, true);
  $("#lbClose").focus();
};
const closePlayer = () => {
  lb.classList.remove("open"); screen.innerHTML = ""; document.body.style.overflow = ""; if (lastFocus) lastFocus.focus();
  /* after a shared #watch- link, closing leaves the visitor on the page at that project */
  if (/^#watch-/.test(location.hash)) {
    const id = location.hash.slice(7);
    history.replaceState(null, "", location.pathname + "#" + id);
    const row = document.getElementById(id); if (row) row.scrollIntoView({block:"center"});
  }
};
strip.addEventListener("click", e => { const b = e.target.closest("button"); if (b) load(+b.dataset.i, true); });
$("#lbPrev").addEventListener("click", () => load((idx - 1 + cur.videos.length) % cur.videos.length, true));
$("#lbNext").addEventListener("click", () => load((idx + 1) % cur.videos.length, true));
$("#lbClose").addEventListener("click", closePlayer);
lb.addEventListener("click", e => { if (e.target === lb) closePlayer(); });
addEventListener("keydown", e => {
  if (e.key === "Escape") { if (lb.classList.contains("open")) closePlayer(); else { setDD(false); setMenu(false); setSheet(false); } }
});
document.addEventListener("click", e => {
  const t = e.target.closest("[data-play]"); if (!t) return;
  const p = PROJECTS.find(x => x.id === t.dataset.play); if (p) openPlayer(p);
});

/* ---- home ---- */
if (page === "home") {
  /* fade the background reel in only once Vimeo reports it's playing */
  addEventListener("message", e => {
    if (e.origin !== "https://player.vimeo.com") return;
    let d = e.data; try { if (typeof d === "string") d = JSON.parse(d); } catch { return; }
    if (d && /^(ready|play|playProgress|timeupdate)$/.test(d.event)) $(".hero-bg").classList.add("live");
  });
  $("#doors").innerHTML = CATS.map((c, i) => `<a class="door rise" href="${c.page}">
    ${c.fallback ? `<img src="${esc(c.img)}" alt="" loading="lazy" onerror="if(this.dataset.f){this.remove()}else{this.dataset.f=1;this.src='${esc(c.fallback)}'}">` : img(c.img)}
    <span class="arrow" aria-hidden="true">→</span>
    <span class="in"><span class="n">${pad(i + 1)} · ${pad(byCat(c.id).length)} ${c.unit}</span><b>${esc(c.name)}</b><small>${esc(c.short)}</small></span></a>`).join("");
}

/* ---- recognition banner (home) ---- */
const track = $("#awardTrack");
if (track) {
  const card = (a, dup) => `<a class="award${dup ? " dup" : ""}" href="${a.href}"${dup ? ' aria-hidden="true" tabindex="-1"' : ""}>
    <span class="wreath"><svg viewBox="0 0 240 240" aria-hidden="true"><use href="#laurel"/></svg>
      <span class="in"><span class="org">${esc(a.org)}</span><b>${esc(a.result)}</b><span class="cat">${esc(a.cat)}</span></span></span>
    <small>${esc(a.work)}${a.sub ? ` <i>· ${esc(a.sub)}</i>` : ""}</small></a>`;
  /* two copies so the loop is seamless */
  track.innerHTML = AWARDS.map(a => card(a, false)).join("") + AWARDS.map(a => card(a, true)).join("");
  $("#awardCount").textContent = `${pad(AWARDS.length)} HONORS`;

  /* motion: slow auto-drift to the right, plus ‹ › buttons and drag / swipe */
  const mq = $("#awardMarquee"), wrap = $("#awardWrap");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SPEED = 24;                 /* px per second, left → right */
  let x = null, glide = 0, hover = false, drag = null, last = performance.now();
  const half = () => track.scrollWidth / 2;
  const step = () => { const c = track.children; return c.length > 1 ? c[1].getBoundingClientRect().left - c[0].getBoundingClientRect().left : 300; };
  const wrapX = () => { const h = half(); if (!h) return; while (x > 0) x -= h; while (x <= -h) x += h; };
  const frame = now => {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (x === null) x = -half();
    if (!drag) {
      if (!hover && !reduce) x += SPEED * dt;
      if (Math.abs(glide) > 0.5) { const m = glide * 0.14; x += m; glide -= m; } else glide = 0;
    }
    wrapX();
    track.style.transform = `translate3d(${x}px,0,0)`;
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  wrap.addEventListener("mouseenter", () => hover = true);
  wrap.addEventListener("mouseleave", () => hover = false);
  mq.addEventListener("focusin", () => hover = true);
  mq.addEventListener("focusout", () => hover = false);
  $("#awardPrev").addEventListener("click", () => glide -= step());
  $("#awardNext").addEventListener("click", () => glide += step());

  let moved = false;
  mq.addEventListener("pointerdown", e => {
    if (e.button !== 0) return;
    drag = {sx: e.clientX, x0: x, id: e.pointerId}; moved = false; glide = 0;
  });
  addEventListener("pointermove", e => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.sx;
    if (!moved && Math.abs(dx) > 6) { moved = true; mq.classList.add("dragging"); try { mq.setPointerCapture(drag.id); } catch {} }
    if (moved) x = drag.x0 + dx;
  });
  const endDrag = () => { if (!drag) return; drag = null; setTimeout(() => mq.classList.remove("dragging"), 0); };
  addEventListener("pointerup", endDrag); addEventListener("pointercancel", endDrag);
  mq.addEventListener("click", e => { if (moved) { e.preventDefault(); moved = false; } }, true);
  mq.addEventListener("dragstart", e => e.preventDefault());
}

/* ---- category pages ---- */
const cat = CATS.find(c => c.id === page);
if (cat) {
  const list = byCat(cat.id);
  $("#count").textContent = `${pad(list.length)} ${cat.unit.toUpperCase()}`;
  const host = $("#list");
  if (cat.id === "music") {
    host.className = "screenings";
    host.innerHTML = list.map((p, i) => `<article class="screening rise" id="${esc(p.id)}">
      <button class="media" data-play="${esc(p.id)}" aria-label="Play ${esc(p.title)} by ${esc(p.kind)}">${img(p.thumb)}<span class="pb">${PLAY}</span>${(p.awards || []).length ? `<span class="aw">${p.awards.length} AWARDS</span>` : ""}</button>
      <div class="meta"><div><b>${esc(p.title)}</b><small>${esc(p.kind)}</small></div><span class="n">${pad(i + 1)}</span></div></article>`).join("");
  } else {
    host.className = "projects";
    $("#index").innerHTML = list.map(p => `<a href="#${esc(p.id)}">${esc(p.title)}</a>`).join("");
    host.innerHTML = list.map(p => {
      const d = p.desc || [];
      return `<article class="proj" id="${esc(p.id)}">
      <button class="media rise" data-play="${esc(p.id)}" aria-label="Play ${esc(p.title)}">${img(p.thumb, p.title)}<span class="pb">${PLAY}</span>${p.videos.length > 1 ? `<span class="cl">${p.videos.length} CLIPS</span>` : ""}</button>
      <div class="txt rise">
        <span class="label">${esc(p.kind)}</span>
        <h3>${esc(p.title)}</h3>
        <div class="role">${esc(p.role || "")}</div>
        ${(p.awards || []).length ? `<div class="awards">${p.awards.map(a => `<span>${esc(a)}</span>`).join("")}</div>` : ""}
        <dl class="facts">${Object.entries(p.facts || {}).filter(([k]) => k !== "Role").map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
        <div class="desc${d.length > 1 ? " clamp" : ""}">${d.map(x => `<p>${esc(x)}</p>`).join("")}${d.length > 1 ? `<button class="more">Read more</button>` : ""}</div>
        <div class="btn-row"><button class="btn btn-g" data-play="${esc(p.id)}"><svg viewBox="0 0 12 14"><path d="M0 0l12 7-12 7z"/></svg>${p.videos.length > 1 ? `Watch ${p.videos.length} clips` : "Watch"}</button></div>
      </div></article>`;
    }).join("");
    host.addEventListener("click", e => { const m = e.target.closest(".more"); if (m) { m.parentElement.classList.remove("clamp"); m.remove(); } });
  }
  const n = CATS[(CATS.indexOf(cat) + 1) % CATS.length];
  $("#next").innerHTML = `<a href="${n.page}"><span><span class="label">Next</span><b>${esc(n.name)}</b></span><span class="arrow" aria-hidden="true">→</span></a>`;
}

/* ---- reel button ---- */
$(".tab-reel").addEventListener("click", () => { setSheet(false); openPlayer(PROJECTS.find(p => p.id === "reel")); });
const reelBtn = $("#watchReel");
if (reelBtn) reelBtn.addEventListener("click", () => openPlayer(PROJECTS.find(p => p.id === "reel")));

/* ---- contact ---- */
document.querySelectorAll(".social a").forEach(s => s.addEventListener("click", () => {
  document.querySelectorAll(".social a").forEach(x => x.classList.remove("clicked")); s.classList.add("clicked");
}));
const copyBtn = $("#copyMail");
if (copyBtn) copyBtn.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(CONTACT_EMAIL); copyBtn.textContent = "Copied ✓"; copyBtn.classList.add("done"); }
  catch { copyBtn.textContent = "Select & copy"; }
  setTimeout(() => { copyBtn.textContent = "Copy"; copyBtn.classList.remove("done"); }, 2200);
});
const mail = $("#mailLink");
if (mail) { mail.textContent = CONTACT_EMAIL; mail.href = "mailto:" + CONTACT_EMAIL; }
const form = $("#form");
if (form) form.addEventListener("submit", async e => {
  e.preventDefault();
  const st = $("#status");
  if (!form.checkValidity()) { st.textContent = "Please add your name, a valid email and a message."; return; }
  const d = Object.fromEntries(new FormData(form));
  if (FORM_ENDPOINT) {
    st.textContent = "Sending…";
    try { const r = await fetch(FORM_ENDPOINT, {method:"POST", headers:{Accept:"application/json"}, body:new FormData(form)});
      if (!r.ok) throw 0; st.textContent = "Thanks! Your message is on its way."; form.reset(); }
    catch { st.textContent = "That didn't go through. Please email " + CONTACT_EMAIL + " directly."; }
    return;
  }
  const body = `Name: ${d.name}\nEmail: ${d.email}\nProject type: ${d.type}\nTimeline: ${d.timeline}\n\n${d.message}`;
  location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Project inquiry — " + d.type)}&body=${encodeURIComponent(body)}`;
  st.textContent = "Opening your email app… If nothing happens, write to " + CONTACT_EMAIL + ".";
});

$("#yr").textContent = new Date().getFullYear();

/* ---- shareable links: page.html#watch-<project id> opens that project's player ---- */
const openFromHash = () => {
  const m = location.hash.match(/^#watch-([\w-]+)$/); if (!m) return;
  const p = PROJECTS.find(x => x.id === m[1]); if (!p) return;
  const row = document.getElementById(p.id); if (row) row.scrollIntoView({block:"center"});
  openPlayer(p);
};
openFromHash(); addEventListener("hashchange", openFromHash);

/* ---- gentle reveal on scroll ---- */
const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), {rootMargin:"0px 0px -8% 0px"});
document.querySelectorAll(".rise").forEach(el => io.observe(el));
}
