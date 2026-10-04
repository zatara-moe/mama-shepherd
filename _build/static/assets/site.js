/* Mama Shepherd: small, progressive enhancement. The site works without it. */
(function () {
  "use strict";
  var KEY = "ms-settings";
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
  var S = load();
  var STATES = window.MS_STATES || {};
  var T = window.MS_STR || {};
  function fill(tpl, o) { return tpl.replace(/\{(\w+)\}/g, function (m, k) { return o[k] != null ? o[k] : m; }); }
  var $ = function (sel, el) { return (el || document).querySelector(sel); };
  var $$ = function (sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); };

  /* ── theme & text size ── */
  function nightNow() { var h = new Date().getHours(); return h >= 21 || h < 6; }
  function applyLook() {
    var t = S.theme || "auto";
    var dark = t === "dark" || (t === "auto" && ((window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches) || nightNow()));
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    document.documentElement.setAttribute("data-size", S.size || "m");
    $$('[data-set]').forEach(function (b) {
      var k = b.getAttribute("data-set"), v = b.getAttribute("data-val");
      b.setAttribute("aria-pressed", String((S[k] || (k === "theme" ? "auto" : "m")) === v));
    });
  }
  applyLook();
  if (window.matchMedia) { try { matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applyLook); } catch (e) {} }

  /* ── settings sheet ── */
  var sheet = $("#settings");
  function openSheet(focusState) {
    if (!sheet) return;
    sheet.classList.add("open");
    var f = focusState ? $("#set-state") : $(".panel button", sheet);
    if (f) f.focus();
  }
  function closeSheet() { if (sheet) sheet.classList.remove("open"); var b = $("#open-settings"); if (b) b.focus(); }
  $$("[data-open-settings]").forEach(function (b) {
    b.addEventListener("click", function () { openSheet(b.hasAttribute("data-focus-state")); });
  });
  if (sheet) {
    $$("[data-close]", sheet).forEach(function (b) { b.addEventListener("click", closeSheet); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && sheet.classList.contains("open")) closeSheet(); });
    $$("[data-set]", sheet).forEach(function (b) {
      b.addEventListener("click", function () { S[b.getAttribute("data-set")] = b.getAttribute("data-val"); save(S); applyLook(); });
    });
    var sel = $("#set-state"), zip = $("#set-zip");
    if (sel) { sel.value = S.state || ""; sel.addEventListener("change", function () { S.state = sel.value; save(S); applyPlace(); }); }
    if (zip) { zip.value = S.zip || ""; zip.addEventListener("input", function () { var z = zip.value.replace(/\D/g, "").slice(0, 5); S.zip = z.length === 5 ? z : ""; save(S); applyPlace(); }); }
  }

  /* ── place-aware bits ── */
  function applyPlace() {
    var st = STATES[S.state];
    $$("[data-state-note]").forEach(function (el) {
      var kind = el.getAttribute("data-state-note");
      if (el.hasAttribute("data-hide-empty")) el.hidden = !st;
      if (!st) { el.innerHTML = T.noState; }
      else if (kind === "ei") { el.innerHTML = fill(T.ei, { n: st.n, e: st.e }); }
      else if (kind === "medicaid") { el.innerHTML = fill(T.med, { n: st.n, m: st.m, post: S.state === "AR" ? T.postAR : T.post12 }); }
    });
    $$("[data-ei-name]").forEach(function (el) { el.textContent = st ? st.e.replace(/^the /, "") : T.eiYours; });
    $$("[data-zip-link]").forEach(function (a) {
      var base = a.getAttribute("data-base"), tpl = a.getAttribute("data-zip-link");
      a.href = S.zip ? tpl.replace("{zip}", S.zip) : base;
      var lab = $(".zl", a); if (lab) lab.textContent = S.zip ? fill(T.searchNear, { z: S.zip }) : T.searchZip;
    });
    $$("[data-place-label]").forEach(function (el) { el.textContent = st ? st.n : T.chooseState; });
    $$("[data-only-state]").forEach(function (el) { el.hidden = S.state !== el.getAttribute("data-only-state"); });
    var near = S.zip && /^86[0-5]/.test(S.zip);
    $$("[data-flagstaff]").forEach(function (el) { el.hidden = !near; });
    $$("[data-open-settings]").forEach(function (b) {
      if (b._bound) return; b._bound = true;
      b.addEventListener("click", function () { openSheet(b.hasAttribute("data-focus-state")); });
    });
  }
  $$("[data-open-settings]").forEach(function (b) { b._bound = true; });
  applyPlace();

  /* ── home greeting & verse ── */
  var g = $("#greet");
  if (g) { var h = new Date().getHours(); var G = T.greet; g.textContent = h < 5 ? G[0] : h < 12 ? G[1] : h < 17 ? G[2] : h < 21 ? G[3] : G[0]; }
  var vs = window.MS_VERSES;
  if (vs && $("#hverse")) {
    var hr = new Date().getHours(), v = vs[hr < 12 ? 0 : hr < 17 ? 1 : 2];
    $("#hverse q").textContent = v.t; var a = $("#hverse a"); a.textContent = v.r; a.href = v.u;
  }

  /* ── search ── */
  var IDX = window.MS_INDEX || [];
  var DANGER = (T.dangerWords || []).concat(["kill myself","want to die","wanna die","end my life","suicide","suicidal","hurt myself","harm myself","hurt the baby","hurt my baby","harm the baby","harm my baby","not want to be here","dont want to be here","don't want to be here","better off without me","shake the baby","shaking the baby"]);
  var HEAVY = (T.heavyWords || []).concat(["not okay","not ok","cant do this","can't do this","hopeless","depressed","depression","ppd","anxious","anxiety","panic","crying all","cry all","lonely","so alone","all alone","overwhelmed","scary thoughts","intrusive","numb","rage","hate my life","regret","breaking down","no one helps","exhausted"]);
  function norm(s) { return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’']/g, "'").replace(/\s+/g, " ").trim(); }
  $$("[data-search]").forEach(function (box) {
    var input = $("input", box), out = $(".sres", box);
    function render() {
      var q = norm(input.value);
      if (q.length < 2) { out.hidden = true; out.innerHTML = ""; return; }
      var html = "";
      var qq = q.replace(/'/g, "");
      if (DANGER.some(function (w) { w = norm(w); return q.indexOf(w) > -1 || qq.indexOf(w.replace(/'/g, "")) > -1; })) {
        html += '<div class="alert danger">' + T.danger + '</div>';
      } else if (HEAVY.some(function (w) { w = norm(w); return q.indexOf(w) > -1 || qq.indexOf(w.replace(/'/g, "")) > -1; })) {
        html += '<a class="alert" href="' + T.support + '">' + T.heavy + '</a>';
      }
      var words = q.split(" ").filter(function (w) { return w.length > 1; });
      var scored = IDX.map(function (it) {
        var hay = it.h, s = 0, hit = 0;
        words.forEach(function (w) { if (hay.indexOf(w) > -1) { hit++; s += it.t.toLowerCase().indexOf(w) > -1 ? 3 : 1; } });
        if (words.length > 1 && hay.indexOf(q) > -1) s += 8;
        var pass = words.length <= 1 ? hit >= 1 : hit >= Math.ceil(words.length * 0.6);
        return { it: it, s: s, pass: pass };
      }).filter(function (x) { return x.pass; }).sort(function (a, b) { return b.s - a.s; }).slice(0, 6);
      scored.forEach(function (x) { html += '<a href="' + x.it.u + '"><span class="t">' + x.it.t + '</span><span class="s">' + x.it.k + '</span></a>'; });
      if (!html) html = '<div class="alert" style="background:transparent"><span class="s">' + T.none + '</span></div>';
      out.innerHTML = html; out.hidden = false;
    }
    input.addEventListener("input", render);
    box.addEventListener("submit", function (e) { e.preventDefault(); var first = $("a", out); if (first) location.href = first.getAttribute("href"); });
  });

  /* ── share & print ── */
  $$("[data-share]").forEach(function (b) {
    b.addEventListener("click", function () {
      var data = { title: document.title, url: location.href.split("#")[0] };
      if (navigator.share) { navigator.share(data).catch(function () {}); return; }
      if (navigator.clipboard) navigator.clipboard.writeText(data.url).then(function () { var l = $(".lbl", b); if (l) { var o = l.textContent; l.textContent = T.copied; setTimeout(function () { l.textContent = o; }, 2200); } });
    });
  });
  $$("[data-print]").forEach(function (b) { b.addEventListener("click", function () { window.print(); }); });

  /* ── quick exit ── */
  $$("[data-quick-exit]").forEach(function (b) {
    b.addEventListener("click", function () { location.replace("https://www.weather.gov/"); });
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && $("[data-quick-exit]") && !(sheet && sheet.classList.contains("open"))) location.replace("https://www.weather.gov/"); });

  /* ── Flagstaff directory filter ── */
  var dir = $("#dir");
  if (dir) {
    var chips = $$("[data-cat]"), items = $$(".res", dir), q = $("#dir-q"), cat = "All";
    var hash = decodeURIComponent((location.hash || "").slice(1));
    function filter() {
      var t = q ? norm(q.value) : "", n = 0;
      items.forEach(function (it) {
        var ok = (cat === "All" || it.getAttribute("data-c") === cat) && (!t || it.textContent.toLowerCase().indexOf(t) > -1);
        it.hidden = !ok; if (ok) n++;
      });
      chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c.getAttribute("data-cat") === cat)); });
      var e = $("#dir-empty"); if (e) e.hidden = n > 0;
    }
    chips.forEach(function (c) { c.addEventListener("click", function () { cat = c.getAttribute("data-cat"); filter(); }); });
    if (q) q.addEventListener("input", filter);
    chips.forEach(function (c) { if (c.getAttribute("data-slug") === hash) cat = c.getAttribute("data-cat"); });
    filter();
  }
})();
