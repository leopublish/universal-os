(() => {
  const T = window.TRIP, L = window.I18N, STOPS = window.STOPS;
  const $ = s => document.querySelector(s);
  const esc = t => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = {
    get(k, d) { try { const v = localStorage.getItem("mg-" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("mg-" + k, JSON.stringify(v)); } catch (e) {} }
  };

  // ---- state ----
  const guessLang = () => { const n = (navigator.language || "en").slice(0, 2); return L[n] ? n : "en"; };
  const st = {
    lang: store.get("lang", guessLang()),
    level: store.get("level", 2),
    day: store.get("day", 6),
    home: store.get("home", null) ?? "Viale Umbria 64, Milano",
    airport: store.get("airport", "MXP"),
    visited: store.get("visited", []),
    checks: store.get("checks", []),
    names: store.get("names", null),
    exp: store.get("exp", [])
  };
  if (!L[st.lang]) st.lang = "en";
  if (!T.days.some(d => d.d === st.day)) st.day = 6;
  // open on today's day when the trip is on
  const now = new Date();
  if (now.getMonth() === 11 && now.getFullYear() === 2026 && [6, 7, 8].includes(now.getDate()) && !sessionStorage.getItem?.("mg-opened")) {
    st.day = now.getDate();
    try { sessionStorage.setItem("mg-opened", "1"); } catch (e) {}
  }
  const t = k => L[st.lang][k] ?? L.en[k] ?? k;

  // ---- maps links ----
  const E = encodeURIComponent;
  const q = x => /Milan|Milano|Bergamo/i.test(x) ? x : x + ", Milano";
  const gS = x => "https://www.google.com/maps/search/?api=1&query=" + E(q(x));
  const gD = (o, d, m) => "https://www.google.com/maps/dir/?api=1" + (o ? "&origin=" + E(q(o)) : "") + "&destination=" + E(q(d)) + "&travelmode=" + m;
  const aS = x => "https://maps.apple.com/?q=" + E(q(x));
  const aD = (o, d, f) => "https://maps.apple.com/?" + (o ? "saddr=" + E(q(o)) + "&" : "") + "daddr=" + E(q(d)) + "&dirflg=" + f;
  const ic = {
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    cam: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="7" width="18" height="13" rx="3"/><path d="M8 7l2-3h4l2 3"/><circle cx="12" cy="13.5" r="3.5"/></svg>',
    walk: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="13" cy="4" r="2"/><path d="M10 22l2-7 3 3v6M8 12l2-4 4 1 2 3 3 1"/></svg>',
    bus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="3" width="14" height="15" rx="3"/><path d="M5 11h14M8 21l1-3M16 21l-1-3"/></svg>'
  };

  const airport = () => T.airports.find(a => a.id === st.airport) || T.airports[0];
  const place = s => s.q === "@airport" ? airport().q : s.q === "@hotel" ? st.home.trim() : s.q;
  const START = { 1: 570, 2: 540, 3: 510 }, MOVE = 10;
  const hm = m => String(Math.floor(m / 60) % 24).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
  const sid = s => s.d + "-" + s.q + "-" + s.n.en;

  // ---- static text ----
  function texts() {
    document.documentElement.lang = st.lang;
    document.querySelectorAll("[data-t]").forEach(el => { el.textContent = t(el.dataset.t); });
    $("#home").placeholder = t("hotelPh");
    $("#what").placeholder = t("what");
    document.querySelectorAll(".langs button").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === st.lang));
    $("#moveL").innerHTML = t("moveL").map(x => `<li>${esc(x)}</li>`).join("");
    $("#baseL").innerHTML = t("baseL").map(x => `<li>${esc(x)}</li>`).join("");
    $("#safeL").innerHTML = t("safeL").map(x => `<li>${esc(x)}</li>`).join("");
    $("#airport").innerHTML = T.airports.map(a => `<option value="${a.id}"${a.id === st.airport ? " selected" : ""}>${esc(a.q)}</option>`).join("");
  }

  function levels() {
    $("#levels").innerHTML = T.levels.map(l => `
      <button class="lv" role="radio" aria-checked="${l.id === st.level}" data-lv="${l.id}">
        <span class="gems">${[1, 2, 3].map(i => `<i class="${i <= l.id ? "on" : ""}"></i>`).join("")}</span>
        <b>${esc(l.name[st.lang])}</b><small>${esc(l.sub[st.lang])}</small>
      </button>`).join("");
  }

  function days() {
    $("#days").innerHTML = T.days.map(d => `<button role="tab" aria-selected="${d.d === st.day}" data-day="${d.d}">${esc(d.short[st.lang])}</button>`).join("");
  }

  function stops() {
    const day = T.days.find(d => d.d === st.day);
    const list = STOPS.filter(s => s.d === st.day && s.lv <= st.level);
    const home = st.home.trim();
    $("#dTitle").textContent = day.title[st.lang];
    $("#dSub").textContent = day.sub[st.lang];
    $("#apWrap").style.display = st.day === 8 ? "" : "none";

    let clock = START[st.level];
    $("#stops").innerHTML = list.map((s, i) => {
      clock = Math.max(clock, s.nb || 0); const time = hm(clock); clock += s.m + MOVE;
      const dest = place(s), prevStop = i ? list[i - 1] : null;
      const prev = prevStop ? place(prevStop) : home;
      const from = prevStop ? `${t("fromPrev")} ${esc(prevStop.n[st.lang])}` : (home ? t("fromHotel") : t("fromMe"));
      const done = st.visited.includes(sid(s));
      const isAir = s.q === "@airport";
      const img = s.img ? `<figure class="ph"><img src="${esc(s.img.src)}" alt="${esc(s.n[st.lang])}" loading="lazy" decoding="async" onerror="this.closest('figure').remove()"><figcaption><a href="${esc(s.img.page)}" target="_blank" rel="noopener">${esc(t("photoBy"))}: ${esc(s.img.by)} · ${esc(s.img.lic)} · Wikimedia Commons</a></figcaption></figure>` : "";
      const maps = dest ? `
          <div class="links">
            <a class="pri" href="${gS(dest)}" target="_blank" rel="noopener">${ic.cam}${esc(t("photos"))}</a>
            <a href="${aS(dest)}" target="_blank" rel="noopener">${ic.pin}${esc(t("apple"))}</a>
          </div>
          <div class="leg">${esc(t("getHere"))} ${from}</div>
          <div class="links">
            <a href="${gD(prev, dest, "walking")}" target="_blank" rel="noopener">${ic.walk}${esc(t("walk"))}</a>
            <a href="${gD(prev, dest, "transit")}" target="_blank" rel="noopener">${ic.bus}${esc(t("transit"))}</a>
            <a href="${aD(prev, dest, "w")}" target="_blank" rel="noopener">${ic.walk}${esc(t("walkA"))}</a>
            <a href="${aD(prev, dest, "r")}" target="_blank" rel="noopener">${ic.bus}${esc(t("transitA"))}</a>
          </div>` : `<div class="how">${esc(t("hotelNeeded"))}</div>`;
      return `<li class="stop">
        <div class="time">${time}</div>
        <article class="sc${done ? " done" : ""}">
          ${img}
          <div class="sc-body">
          <div class="sc-head"><h3>${esc(s.n[st.lang])}</h3>
            <label class="visit"><input type="checkbox" data-v="${esc(sid(s))}"${done ? " checked" : ""}>${esc(t("visited"))}</label></div>
          <p>${esc(s.x[st.lang])}</p>
          ${isAir ? `<div class="how">${esc(airport().how[st.lang])}</div>` : ""}
          <div>${s.tags.map(k => `<span class="tag${/book|check|plan/.test(k) ? " w" : ""}">${esc(t("tags")[k] || k)}</span>`).join("")}</div>
          ${maps}
          </div>
        </article></li>`;
    }).join("");

    const last = list[list.length - 1];
    $("#back").innerHTML = st.day !== 8 && home && last ? `<article class="sc"><div class="sc-body"><h3>${esc(t("backHotel"))}</h3>
      <div class="links">
        <a href="${gD(place(last), home, "walking")}" target="_blank" rel="noopener">${ic.walk}${esc(t("walk"))}</a>
        <a href="${gD(place(last), home, "transit")}" target="_blank" rel="noopener">${ic.bus}${esc(t("transit"))}</a>
        <a href="${aD(place(last), home, "w")}" target="_blank" rel="noopener">${ic.walk}${esc(t("walkA"))}</a>
        <a href="${aD(place(last), home, "r")}" target="_blank" rel="noopener">${ic.bus}${esc(t("transitA"))}</a>
      </div></div></article>` : "";

    const n = list.filter(s => st.visited.includes(sid(s))).length;
    $("#progBar").style.width = (list.length ? n / list.length * 100 : 0) + "%";
    $("#progTxt").textContent = `${n}/${list.length} ${t("stopsDone")}`;
  }

  function checks() {
    const c = T.checklist[st.lang];
    $("#checks").innerHTML = c.map((x, i) => `<label class="ck${st.checks.includes(i) ? " done" : ""}"><input type="checkbox" data-c="${i}"${st.checks.includes(i) ? " checked" : ""}><span>${esc(x)}</span></label>`).join("");
  }

  const names = () => st.names || [1, 2, 3].map(i => `${t("girl")} ${i}`);
  function split() {
    const N = names();
    $("#names").innerHTML = N.map((n, i) => `<input data-n="${i}" value="${esc(n)}" aria-label="${esc(t("girl"))} ${i + 1}">`).join("");
    $("#who").innerHTML = N.map((n, i) => `<option value="${i}">${esc(n)} ${esc(t("paid"))}</option>`).join("");
    money();
  }
  function money() {
    const N = names(), f = v => "€" + v.toFixed(2);
    $("#exp").innerHTML = st.exp.length
      ? st.exp.map((x, i) => `<li><span>${esc(x.w)} · ${esc(N[x.p] || "?")}</span><span><b>${f(x.a)}</b><button data-x="${i}" aria-label="Remove">×</button></span></li>`).join("")
      : `<li class="muted">${esc(t("none"))}</li>`;
    const tot = st.exp.reduce((s, x) => s + x.a, 0), each = tot / 3;
    const bal = N.map((_, i) => st.exp.filter(x => x.p === i).reduce((s, x) => s + x.a, 0) - each);
    const out = [`<div>${esc(t("total"))} ${f(tot)} · ${esc(t("each"))} ${f(each)}</div>`];
    const deb = bal.map((v, i) => ({ i, v })).filter(x => x.v < -0.005);
    const cre = bal.map((v, i) => ({ i, v })).filter(x => x.v > 0.005);
    for (const d of deb) for (const c of cre) {
      const m = Math.min(-d.v, c.v);
      if (m > 0.005) { out.push(`<div>${esc(N[d.i])} → ${esc(N[c.i])}: ${f(m)}</div>`); d.v += m; c.v -= m; }
    }
    if (tot && out.length === 1) out.push(`<div>${esc(t("even"))}</div>`);
    $("#res").innerHTML = out.join("");
  }

  function all() { texts(); levels(); days(); stops(); checks(); split(); }

  // ---- events ----
  document.querySelector(".langs").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    st.lang = b.dataset.lang; store.set("lang", st.lang); all();
  });
  $("#levels").addEventListener("click", e => {
    const b = e.target.closest(".lv"); if (!b) return;
    st.level = +b.dataset.lv; store.set("level", st.level); levels(); stops();
  });
  $("#days").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    st.day = +b.dataset.day; store.set("day", st.day); days(); stops();
    window.scrollTo({ top: $(".dayhead").getBoundingClientRect().top + scrollY - 76, behavior: "smooth" });
  });
  $("#home").value = st.home;
  $("#home").addEventListener("input", e => { st.home = e.target.value; store.set("home", st.home); stops(); });
  $("#airport").addEventListener("change", e => { st.airport = e.target.value; store.set("airport", st.airport); stops(); });
  $("#stops").addEventListener("change", e => {
    const id = e.target.dataset.v; if (!id) return;
    st.visited = e.target.checked ? [...st.visited, id] : st.visited.filter(x => x !== id);
    store.set("visited", st.visited); stops();
  });
  $("#checks").addEventListener("change", e => {
    const i = +e.target.dataset.c;
    st.checks = e.target.checked ? [...st.checks, i] : st.checks.filter(x => x !== i);
    store.set("checks", st.checks); checks();
  });
  $("#names").addEventListener("input", e => {
    const i = +e.target.dataset.n, N = names().slice();
    N[i] = e.target.value || `${t("girl")} ${i + 1}`; st.names = N; store.set("names", N);
    $("#who").innerHTML = N.map((n, j) => `<option value="${j}">${esc(n)} ${esc(t("paid"))}</option>`).join(""); money();
  });
  $("#add").addEventListener("submit", e => {
    e.preventDefault();
    const a = parseFloat($("#amt").value); if (!(a > 0)) return;
    st.exp.push({ w: $("#what").value.trim() || "—", a, p: +$("#who").value });
    store.set("exp", st.exp); $("#what").value = ""; $("#amt").value = ""; money();
  });
  $("#exp").addEventListener("click", e => {
    const b = e.target.closest("button[data-x]"); if (!b) return;
    st.exp.splice(+b.dataset.x, 1); store.set("exp", st.exp); money();
  });
  all();
})();
