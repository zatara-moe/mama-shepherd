#!/usr/bin/env python3
"""Builds the Mama Shepherd static site (English and Spanish) into ../ (the repo root).

Run:  python3 _build/build.py
English words: content_existing.py, content_new.py, data.py, ui.py
Spanish words: es/es_topics_*.json, es/es_dir.json, ui.py
"""
import json, os, re, shutil, html, datetime, copy, glob
from content_existing import load as load_existing
from content_new import NEW_TOPICS
import data as D
import ui as UIM

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.environ.get("MS_OUT") or os.path.dirname(HERE)
STATIC = os.path.join(HERE, "static")
BASE = D.SITE["url"]
TODAY = datetime.date(2026, 10, 4).isoformat()
ASSET_V = "20261004c"
CHECKED = {"en": "October 2026", "es": "octubre de 2026"}
e = lambda s: html.escape(str(s), quote=True)

# ───────────────────────── icons ─────────────────────────
ICONS = {
 "droplet":'<path d="M12 3l5 8a5 5 0 11-10 0z"/>',
 "moon":'<path d="M21 12.8A8 8 0 1111.2 3 6.5 6.5 0 0021 12.8z"/>',
 "sun":'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
 "pulse":'<path d="M3 12h4l2-6 4 12 2-6h6"/>',
 "question":'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 113.4 2.3c-.8.4-1.4 1-1.4 1.9M12 17h.01"/>',
 "home":'<path d="M3 11l9-7 9 7M5 10v10h14V10"/>',
 "bowl":'<path d="M4 11h16a8 8 0 01-16 0zM12 11V4"/>',
 "briefcase":'<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M8 8V6a2 2 0 012-2h4a2 2 0 012 2v2"/>',
 "sprout":'<path d="M12 22V10M12 14c-4 0-7-2-7-6 4 0 7 2 7 6zM12 12c0-4 3-6 7-6 0 4-3 6-7 6z"/>',
 "heart":'<path d="M12 21s-7-5.5-7-11a4 4 0 017-2 4 4 0 017 2c0 5.5-7 11-7 11z"/>',
 "pin":'<path d="M12 21s-7-5.5-7-11a7 7 0 1114 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
 "search":'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4-4"/>',
 "phone":'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',
 "text":'<path d="M4 5h16v11H9l-5 4z"/>',
 "arrow":'<path d="M5 12h14M12 5l7 7-7 7"/>',
 "out":'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5"/>',
 "book":'<path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2zM19 3v18"/>',
 "shield":'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
 "hands":'<path d="M11 13V5a2 2 0 014 0v8M7 13V7a2 2 0 014 0M3 13v5a6 6 0 006 6h2a8 8 0 008-8v-3"/>',
 "people":'<circle cx="9" cy="9" r="3"/><path d="M3.5 20a5.5 5.5 0 0111 0"/><path d="M16 7.2a3 3 0 010 5.6"/><path d="M18.8 20a5.5 5.5 0 00-2.8-4.8"/>',
 "clock":'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 "check":'<path d="M5 12l5 5 9-10"/>',
 "share":'<path d="M12 3v12M7 8l5-5 5 5M5 14v6h14v-6"/>',
 "print":'<path d="M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z"/>',
 "aa":'<path d="M3 19l5-13 5 13M5 14h6M15 19l3.5-8 3.5 8M16 16.5h5"/>',
 "globe":'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
 "map":'<path d="M9 4l-6 2v14l6-2 6 2 6-2V4l-6 2z M9 4v14M15 6v14"/>',
}
def icon(name, size=22, sw=1.7):
    return f'<svg width="{size}" height="{size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{ICONS[name]}</svg>'
LOGO = '<svg width="28" height="28" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="var(--tealBg)"/><svg x="11" y="11" width="42" height="42" viewBox="8.9 9.6 490.4 490.4"><path fill="#1C6B5D" fill-rule="evenodd" d="M252.0,19.0 L233.5,20.8 L212.0,25.0 L193.5,30.3 L172.0,38.9 L153.0,48.5 L132.5,61.4 L116.0,74.3 L96.5,93.0 L81.0,111.0 L64.6,135.0 L52.9,156.5 L45.6,173.0 L38.4,195.0 L32.7,220.0 L30.5,240.0 L30.5,259.0 L32.8,279.5 L37.0,299.5 L42.6,317.5 L52.9,342.5 L63.5,363.0 L77.4,384.5 L96.8,409.5 L110.0,423.5 L128.0,439.3 L147.0,453.2 L165.5,464.1 L182.5,472.5 L203.0,480.2 L225.5,486.4 L246.0,489.5 L269.5,490.5 L288.0,489.1 L304.5,486.4 L322.5,481.7 L336.5,477.0 L356.0,468.6 L371.0,461.0 L387.5,450.8 L402.5,439.8 L415.5,428.5 L432.7,410.5 L442.0,399.0 L451.9,384.5 L460.2,370.0 L469.8,349.5 L475.1,334.5 L476.9,327.5 L477.6,321.0 L477.3,319.0 L475.8,316.8 L474.0,316.1 L471.5,316.7 L450.0,338.5 L434.0,352.0 L416.5,363.5 L397.5,373.0 L383.0,378.2 L365.5,382.2 L349.5,384.0 L332.5,384.0 L317.5,382.2 L298.5,378.1 L283.5,373.0 L264.5,364.0 L246.5,352.6 L230.0,339.1 L219.4,328.5 L207.0,313.5 L197.8,300.5 L188.4,284.5 L179.1,264.0 L173.4,246.5 L169.7,229.5 L167.5,210.0 L167.5,194.5 L169.4,177.0 L174.4,154.5 L180.5,137.0 L190.5,116.5 L199.3,102.5 L205.5,94.0 L215.0,83.0 L223.0,75.0 L234.0,65.5 L250.5,54.1 L266.0,45.9 L279.0,40.0 L303.5,30.9 L305.7,29.2 L306.6,27.5 L306.0,25.2 L303.5,23.3 L291.5,20.8 L274.0,19.0Z"/><path fill="#2E6189" fill-rule="evenodd" d="M322.5,231.5 L307.5,233.5 L294.0,238.1 L281.0,245.3 L270.0,254.5 L259.8,267.5 L253.6,279.5 L249.8,293.5 L249.0,307.5 L250.5,318.5 L255.4,332.0 L263.0,344.0 L271.5,352.8 L284.0,361.5 L297.5,367.3 L312.5,370.8 L327.0,371.5 L340.0,370.0 L348.0,367.8 L356.5,364.2 L367.0,358.0 L377.5,348.5 L386.5,336.5 L392.2,324.0 L395.7,308.5 L396.0,297.0 L394.0,284.0 L389.6,271.5 L386.0,264.5 L381.4,258.0 L372.0,248.2 L362.5,241.5 L349.0,235.3 L335.5,232.3Z"/></svg></svg>'

# ───────────────────────── content ─────────────────────────
OLD_T, OLD = load_existing()
EN = dict(OLD_T)
for slug, t in NEW_TOPICS.items():
    t = dict(t); t["slug"] = slug; EN[slug] = t
import verses as VS
for slug, t in EN.items():
    b, ch, vv, ren, res, len_, les, ten, tes = VS.V[slug]
    t["verse"] = dict(book=b, ch=ch, v=vv, ref=ren, label=len_, text=ten)
    t.setdefault("card", D.CARD.get(slug) or t.get("desc", ""))
    t.setdefault("icon", D.ICON.get(slug, "book"))
    t["tone"] = {"blueBg":"blue","plumBg":"plum","tealBg":"teal"}.get(t.get("tint",""), t.get("tone","blue"))

ES_RAW = {}
for f in sorted(glob.glob(os.path.join(HERE, "es", "es_topics_*.json"))):
    ES_RAW.update(json.load(open(f, encoding="utf-8")))
ES_URL = json.load(open(os.path.join(HERE, "es", "spanish_urls.json"), encoding="utf-8"))
ES_DIR = json.load(open(os.path.join(HERE, "es", "es_dir.json"), encoding="utf-8"))

def make_es(slug):
    t = copy.deepcopy(EN[slug]); s = ES_RAW[slug]
    for k in ("kicker","title","seo_title","desc","card","short","reassure","know","knowSource","safety","safetyTop","kw"):
        if k in s: t[k] = s[k]
    b, ch, vv, ren, res, len_, les, ten, tes = VS.V[slug]
    t["verse"] = dict(t["verse"], label=les, ref=res, text=tes)
    ol = []
    for o_en, o_es in zip(t.get("outlinks", []), s.get("outlinks", [])):
        url = ES_URL.get(o_en["url"])
        ol.append(dict(title=o_es["title"] + ("" if url else " (en inglés)"), source=o_es["source"], url=url or o_en["url"]))
    t["outlinks"] = ol
    br = []
    for b, lab in zip(t.get("bridges", []), s.get("bridges", [])):
        b = dict(b, label=lab)
        if b["site"] == "moex" and b["path"] in UIM.MOEX_ES: b["path"] = UIM.MOEX_ES[b["path"]]
        elif b["site"] != "moex": b["label"] = lab + " (en inglés)"
        br.append(b)
    t["bridges"] = br
    if t.get("next") and s.get("next"):
        t["next"] = dict(note=s["next"]["note"], paths=[(lab, p[1]) for lab, p in zip(s["next"]["labels"], t["next"]["paths"])])
    return t
ES = {s: make_es(s) for s in EN}
TOP = {"en": EN, "es": ES}

# ───────────────────────── i18n helpers ─────────────────────────
HUB_EN = {"@topics":"/topics","@for-you":"/for-you","@neurodivergent":"/neurodivergent","@find-help":"/find-help","@support":"/support","@flagstaff":"/flagstaff","@about":"/about"}
def href(L, target):
    """target: '/', a topic slug, or '@hub' (optionally with #anchor)."""
    anchor = ""
    if "#" in target: target, anchor = target.split("#", 1); anchor = "#" + anchor
    if target in ("/", "@home"): p = "/" if L == "en" else "/es"
    elif L == "en": p = HUB_EN.get(target, "/" + target)
    else: p = "/es/" + UIM.SLUG_ES[target]
    return p + anchor
def outfile(L, target):
    if target in ("/", "@home"): return "index.html" if L == "en" else "es/index.html"
    return href(L, target).lstrip("/") + ".html"

def state_name(L, code, name): return UIM.STATE_ES.get(code, name) if L == "es" else name
GROUPS = {"en": {g[0]: (g[1], g[2]) for g in D.GROUPS}, "es": UIM.GROUPS_ES}
BANDS = {"en": {b: (n, note) for b, n, note in D.BANDS}, "es": UIM.BANDS_ES}

def words(t):
    parts = [t["title"], t["reassure"], " ".join(t["short"])] + [k["h"] + " " + k["b"] for k in t["know"]] + [t.get("safety",""), t.get("safetyTop","") or ""]
    return len(" ".join(parts).split())
def minutes(t): return max(2, round(words(t) / 200))

def verse_url(L, v):
    if L == "en": return f"https://freescripture.org/bsb/{v['book']}/{v['ch']}/#v{v['v']}"
    book = {"1-peter":"1 Peter","1-samuel":"1 Samuel","1-corinthians":"1 Corinthians","2-corinthians":"2 Corinthians","1-john":"1 John"}.get(v["book"], v["book"].capitalize())
    if book == "Psalms": book = "Psalm"
    ref = v["ref"].split(" ")[-1].replace("–", "-")
    return f"https://www.biblegateway.com/passage/?search={book.replace(' ', '+')}+{ref.replace(':', '%3A')}&version=DHH"

# ───────────────────────── shell ─────────────────────────
def nav(L):
    U = UIM.UI[L]
    return [("home",U["nav_home"],href(L,"/"),"home"),("topics",U["nav_topics"],href(L,"@topics"),"book"),("for-you",U["nav_foryou"],href(L,"@for-you"),"sprout"),
            ("find-help",U["nav_find"],href(L,"@find-help"),"pin"),("support",U["nav_help"],href(L,"@support"),"heart")]

def seo_name(s):
    """Add the site name only when the whole title still fits in a Google result."""
    return s + " | Mama Shepherd" if len(s) + 16 <= 65 else s

def page(L, target, title, desc, body, active="", jsonld=None, og_title=None, quick_exit=False, noindex=False, kind="std"):
    U = UIM.UI[L]
    path = href(L, target); other = "es" if L == "en" else "en"; twin = href(other, target)
    canon = BASE + path
    alt = "" if noindex else f'<link rel="alternate" hreflang="en" href="{BASE}{href("en",target)}">\n<link rel="alternate" hreflang="es" href="{BASE}{href("es",target)}">\n<link rel="alternate" hreflang="x-default" href="{BASE}{href("en",target)}">'
    ld = ""
    if jsonld: ld = '<script type="application/ld+json">' + json.dumps(jsonld, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/") + "</script>"
    N = nav(L)
    topnav = "".join(f'<a href="{u}"{" aria-current=\"page\"" if active==k else ""}>{e(l)}</a>' for k, l, u, ic in N[:4])
    botnav = "".join(f'<li><a href="{u}"{" aria-current=\"page\"" if active==k else ""}>{icon(ic,21)}<span>{e(l)}</span></a></li>' for k, l, u, ic in N)
    qe = f'<button class="qexit" type="button" data-quick-exit>{e(U["quick_exit"])}</button>' if quick_exit else ""
    state_opts = "".join(f'<option value="{c}">{e(state_name(L,c,n))}</option>' for c, n, m, ei in sorted(D.STATES, key=lambda r: state_name(L, r[0], r[1])))
    hl = "es" if L == "es" else "en"
    langlink = f'<a class="iconbtn langbtn" href="{twin}" hreflang="{other}" lang="{other}" aria-label="{e(U["other_lang_label"])}">{e(U["other_lang"])}</a>' if not noindex else ""
    org = D.SITE["org_url"]
    return f'''<!doctype html>
<html lang="{hl}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<link rel="canonical" href="{canon}">
{alt}
{'<meta name="robots" content="noindex">' if noindex else ''}
<meta name="theme-color" content="#F7F3EE" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#17132A" media="(prefers-color-scheme: dark)">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/favicon-180.png">
<link rel="manifest" href="/site.webmanifest">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Mama Shepherd">
<meta property="og:locale" content="{'es_US' if L=='es' else 'en_US'}">
<meta property="og:title" content="{e(og_title or title)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="{canon}">
<meta property="og:image" content="{BASE}/og-image{'-es' if L=='es' else ''}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{e(U['og_alt'])}">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="/assets/fonts/atkinson-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/fraunces.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css?v={ASSET_V}">
<script>(function(){{var s={{}};try{{s=JSON.parse(localStorage.getItem("ms-settings"))||{{}}}}catch(x){{}}var t=s.theme||"auto",h=new Date().getHours(),d=t==="dark"||(t==="auto"&&(h>=21||h<6));document.documentElement.setAttribute("data-theme",d?"dark":"light");document.documentElement.setAttribute("data-size",s.size||"m")}})()</script>
{ld}
</head>
<body class="pg-{kind}">
<a class="skip" href="#main">{e(U["skip"])}</a>
<header class="hdr"><div class="hdr-in">
<a class="mark" href="{href(L,'/')}" aria-label="{e(U['home_aria'])}">{LOGO}<span>Mama</span><b>Shepherd</b></a>
<nav class="topnav" aria-label="{e(U['nav_main'])}">{topnav}</nav>
<div class="hdr-actions">
{langlink}
<button class="iconbtn" id="open-settings" type="button" data-open-settings aria-label="{e(U['settings_aria'])}">{icon("aa",20)}<span class="lab" aria-hidden="true">{e(U['set_short'])}</span></button>
<button class="iconbtn themebtn" type="button" data-theme-toggle aria-label="{e(U['to_dark'])}" data-l-dark="{e(U['to_dark'])}" data-l-light="{e(U['to_light'])}"><span class="i-moon">{icon("moon",19)}</span><span class="i-sun">{icon("sun",19)}</span></button>
<a class="helpnow" href="{href(L,'@support')}">{icon("heart",18,2)}<span>{e(U['help_now'])}</span></a>
</div>
</div></header>
<main id="main">
{body}
</main>
<footer class="ftr">
<a class="mark" href="{href(L,'/')}">{LOGO}<span>Mama</span><b>Shepherd</b></a>
<p style="margin:10px auto 0;max-width:34em">{e(U['footer_line'])}</p>
<nav aria-label="Footer"><a href="{href(L,'@about')}">{e(U['f_about'])}</a><a href="{href(L,'@about')}#how">{e(U['f_how'])}</a><a href="{href(L,'@about')}#privacy">{e(U['f_privacy'])}</a><a href="{href(L,'@flagstaff')}">{e(U['f_flag'])}</a><a href="{twin}" hreflang="{other}" lang="{other}">{e(U['other_lang'])}</a></nav>
<p style="margin:0"><a href="https://davidzatara.com/" rel="noopener" aria-label="{e(U['f_built'])} David Zatara" title="David Zatara" style="color:inherit;text-decoration:none;white-space:nowrap">{e(U['f_built'])}&nbsp;<span aria-hidden="true" style="display:inline-block;width:8.1em;height:1.4em;margin:-.3em 0 -.35em .15em;vertical-align:middle;background:currentColor;forced-color-adjust:none;-webkit-mask:url(/david-zatara-signature.svg) center/contain no-repeat;mask:url(/david-zatara-signature.svg) center/contain no-repeat"></span></a></p>
</footer>
<nav class="botnav" aria-label="{e(U['nav_main'])}"><ul>{botnav}</ul></nav>
<div class="sheet" id="settings" role="dialog" aria-modal="true" aria-labelledby="set-h">
<div class="scrim" data-close></div>
<div class="panel">
<h2 id="set-h">{e(U['set_title'])}</h2>
<div class="grp"><p class="label">{e(U['set_size'])}</p><div class="seg">
<button class="chip" type="button" data-set="size" data-val="m" aria-label="{e(U['size_m'])}">A</button>
<button class="chip" type="button" data-set="size" data-val="l" style="font-size:1.1rem" aria-label="{e(U['size_l'])}">A</button>
<button class="chip" type="button" data-set="size" data-val="xl" style="font-size:1.25rem" aria-label="{e(U['size_xl'])}">A</button>
<button class="chip" type="button" data-set="size" data-val="xxl" style="font-size:1.45rem" aria-label="{e(U['size_xxl'])}">A</button></div></div>
<div class="grp"><p class="label">{e(U['set_light'])}</p><div class="seg">
<button class="chip" type="button" data-set="theme" data-val="auto">{e(U['set_auto'])} <small>{e(U['set_auto_note'])}</small></button>
<button class="chip" type="button" data-set="theme" data-val="light">{e(U['set_lightv'])}</button>
<button class="chip" type="button" data-set="theme" data-val="dark">{e(U['set_dark'])}</button></div></div>
<div class="grp"><label class="label" for="set-state">{e(U['set_state'])}</label>
<select id="set-state"><option value="">{e(U['set_choose'])}</option>{state_opts}</select></div>
<div class="grp"><label class="label" for="set-zip">{e(U['set_zip'])}</label>
<input class="input" id="set-zip" inputmode="numeric" autocomplete="postal-code" maxlength="5" placeholder="{e(U['set_zip_ph'])}">
<p class="muted" style="font-size:.88rem;margin:8px 0 0">{e(U['set_saved'])}</p></div>
<div class="grp"><p class="label">{e(U['lang_label'])}</p><div class="seg"><a class="chip{' on' if L=='en' else ''}" href="{href('en',target)}" hreflang="en" lang="en">English</a><a class="chip{' on' if L=='es' else ''}" href="{href('es',target)}" hreflang="es" lang="es">Español</a></div></div>
<button class="chip on" type="button" data-close style="width:100%;justify-content:center">{e(U['set_done'])}</button>
</div></div>
{qe}
<script src="/assets/data{'-es' if L=='es' else ''}.js?v={ASSET_V}"></script>
<script src="/assets/site.js?v={ASSET_V}"></script>
</body>
</html>
'''

def org_ld(): return {"@type":"Organization","@id":BASE+"/#org","name":"Hope for Americans","url":D.SITE["org_url"]}
def crumbs_ld(items): return {"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":i+1,"name":n,"item":BASE+u} for i,(n,u) in enumerate(items)]}

# ───────────────────────── pieces ─────────────────────────
def row(link, title, desc, ic, tone="blue", cls=""):
    return f'<a class="row {cls}" href="{link}"><span class="tile t-{tone}">{icon(ic,21)}</span><span><span class="t">{e(title)}</span><span class="d">{e(desc)}</span></span><span class="go">{icon("arrow",18)}</span></a>'
def topic_row(L, slug):
    t = TOP[L][slug]; return row(href(L, slug), t["title"], t["card"], t["icon"], t["tone"])

def help_item(L, key):
    U = UIM.UI[L]; h = D.HELP[key]
    title, desc = (h["title"], h["desc"]) if L == "en" else UIM.HELP_ES[key]
    url = UIM.HELP_URL_ES.get(key, h.get("url")) if L == "es" else h.get("url")
    acts = []
    if h.get("call"): acts.append(f'<a class="act" href="tel:{h["call"]}">{icon("phone",16,2)} {e(U["call"])} {e(h["show"])}</a>')
    if h.get("text"): acts.append(f'<a class="act" href="sms:{h["text"]}">{icon("text",16,2)} {e(U["text"])}</a>')
    if key == "psi" and L == "es": acts.append(f'<a class="act" href="sms:19712037773">{icon("text",16,2)} Texto en español</a>')
    if h.get("zipurl"):
        acts.append(f'<a class="act" href="{url}" data-base="{url}" data-zip-link="{h["zipurl"]}" rel="noopener">{icon("search",16,2)} <span class="zl">{e(U["search_zip"])}</span></a>')
    elif url:
        lab = U["find_state_prog"] if key == "ei" else U["find_center"] if key == "ptic" else U["website"]
        acts.append(f'<a class="act" href="{url}" rel="noopener">{icon("out",16,2)} {e(lab)}</a>')
    t = e(title)
    if key == "ei": t = f'{e(U["ei_title"])}: <span data-ei-name>{e(U["ei_yours"])}</span>'
    return f'<div class="helpi"><span class="t">{t}</span><span class="d">{e(desc)}</span><div class="acts">{"".join(acts)}</div></div>'

def bridge(L, b):
    U = UIM.UI[L]; s = D.SISTERS[b["site"]]
    url = s["url"].rstrip("/") + (b["path"] if b["path"] != "/" else "/")
    return f'<a class="bridge" href="{url}" rel="noopener"><span><span class="site">{e(U["on_site"])} {e(s["name"])}</span><span class="t">{e(b["label"])}</span></span>{icon("out",18)}</a>'

def flag_nudge(L):
    U = UIM.UI[L]
    return f'<a class="bridge" href="{href(L,"@flagstaff")}" data-flagstaff hidden><span><span class="site">{e(U["near_flag"])}</span><span class="t">{e(U["near_flag_t"])}</span></span>{icon("arrow",18)}</a>'

def search_box(L):
    U = UIM.UI[L]
    return f'''<form class="search" data-search role="search" action="{href(L,'@topics')}">
<label class="sr" for="q">{e(U['search_label'])}</label>
<div class="sbox">{icon("search",19)}<input id="q" name="q" type="search" autocomplete="off" placeholder="{e(U['search_ph'])}"></div>
<div class="sres" hidden aria-live="polite"></div></form>'''

def state_note(L, kind, extra=""):
    U = UIM.UI[L]
    return f'<p class="state-note" {extra} data-state-note="{kind}">{e(U["state_default"])} <button type="button" data-open-settings data-focus-state>{e(U["choose_state_btn"])}</button> {e(U["to_see"])}</p>'

def crumb(L, t):
    U = UIM.UI[L]; g = t["group"]
    if g == "baby": return (U["topics"], href(L,"@topics"), U["first_year"], href(L,"@topics#age"))
    return (U["topics"], href(L,"@topics"), GROUPS[L][g][0], href(L, f"@topics#{g}"))

# ───────────────────────── topic page ─────────────────────────
def topic_page(L, slug):
    U = UIM.UI[L]; t = TOP[L][slug]
    c1, c1u, c2, c2u = crumb(L, t)
    jump = [("know", U["what_to_know"])]
    if t.get("outlinks"): jump.append(("sources", U["from_experts"]))
    if t.get("safety"): jump.append(("call", U["when_call"]))
    if t.get("help"): jump.append(("near", U["help_near"]))
    P = []
    P.append(f'<div class="wrap wrap-topic"><p class="crumbs"><a href="{c1u}">{e(c1)}</a> &rsaquo; <a href="{c2u}">{e(c2)}</a></p>')
    P.append(f'<header class="fade" style="margin-top:14px"><span class="kicker">{e(t["kicker"])}</span><h1 style="margin-top:8px">{e(t["title"])}</h1>')
    P.append(f'<div class="meta"><span>{icon("clock",16)} {minutes(t)} {e(U["min_read"])}</span><span>{icon("check",16)} {e(U["sources"])}: {e(t["knowSource"])}</span><span>{e(U["checked"])} {CHECKED[L]}</span></div></header>')
    P.append('<div class="topic-grid"><div class="topic-main">')
    P.append(f'<section class="short" id="short" aria-labelledby="sv"><h2 id="sv">{e(U["short_version"])}</h2><ul>' + "".join(f"<li>{e(s)}</li>" for s in t["short"]) + "</ul></section>")
    if t.get("safetyTop"):
        P.append(f'<div class="call top">{icon("phone",22)}<div><h2>{e(U["check_first"])}</h2><p>{e(t["safetyTop"])}</p></div></div>')
    P.append(f'<p class="reassure">{e(t["reassure"])}</p>')
    P.append(f'<nav class="jump" aria-label="{e(U["on_page"])}">' + "".join(f'<a href="#{i}">{e(l)}</a>' for i, l in jump) + "</nav>")
    P.append(f'<section class="sec" aria-labelledby="know"><div class="h2row"><h2 id="know">{e(U["what_to_know"])}</h2></div><div class="know">')
    P.append("".join(f'<article><h3>{e(k["h"])}</h3><p>{e(k["b"])}</p></article>' for k in t["know"]))
    P.append("</div>")
    if t.get("state_note"): P.append(state_note(L, t["state_note"], 'style="margin-top:12px"'))
    P.append("</section>")
    if t.get("outlinks"):
        P.append(f'<section class="sec" style="padding-top:4px" aria-labelledby="sources"><div class="h2row"><h2 id="sources">{e(U["from_experts"])}</h2><span class="src">{e(U["straight_source"])}</span></div><div class="links">')
        P.append("".join(f'<a class="ext" href="{e(o["url"])}" rel="noopener"><span><span class="t">{e(o["title"])}</span><span class="s">{e(o["source"])}</span></span>{icon("out",18)}</a>' for o in t["outlinks"]))
        P.append("</div></section>")
    if t.get("safety"):
        P.append(f'<section id="call" class="call">{icon("phone",22)}<div><h2>{e(U["when_call_h"])}</h2><p>{e(t["safety"])}</p></div></section>')
    if t.get("bridges"):
        lab = U["faith_family"] if slug == "church-and-your-child" else U["keep_going"]
        P.append(f'<section class="sec" aria-labelledby="br"><h2 id="br" style="font-size:1.2rem;margin-bottom:12px">{e(lab)}</h2><div class="rows">' + "".join(bridge(L, b) for b in t["bridges"]) + "</div></section>")
    v = t["verse"]
    cite = e(v["ref"]) + (f', {e(U["plain_words"])}' if U["plain_words"] else "")
    P.append(f'<aside class="verse" aria-label="{e(U["verse_aria"])}"><span class="lab">{e(v["label"])}</span><blockquote>“{e(v["text"])}”</blockquote><a href="{verse_url(L, v)}" rel="noopener">{cite} &middot; {e(U["read_context"])}</a></aside>')
    if t.get("help"):
        P.append(f'<section class="sec" aria-labelledby="near"><div class="h2row"><h2 id="near">{e(U["help_near"])}</h2><a href="{href(L,"@find-help")}" class="src">{e(U["all_help"])} &rarr;</a></div><div class="help">')
        P.append("".join(help_item(L, k) for k in t["help"]) + flag_nudge(L) + "</div></section>")
    if t.get("next"):
        rows = []
        for label, tgt in t["next"]["paths"]:
            if tgt == "support" and slug != "how-are-you-doing" and label in ("How are you doing?", "¿Cómo estás?"): tgt = "how-are-you-doing"
            if tgt in TOP[L]: rows.append(row(href(L, tgt), label, TOP[L][tgt]["card"], TOP[L][tgt]["icon"], TOP[L][tgt]["tone"]))
            elif tgt == "support": rows.append(row(href(L,"@support"), label, U["support_row"], "heart", "plum", "soft-plum"))
            else: rows.append(row(href(L,"@find-help"), label, U["findhelp_row"], "pin", "blue"))
        P.append(f'<section class="next" aria-labelledby="nx"><span class="kicker" id="nx">{e(U["what_next"])}</span><p style="margin:10px 0 16px;color:var(--ink2)">{e(t["next"]["note"])}</p><div class="rows">{"".join(rows)}</div></section>')
    P.append(f'<div class="tools"><button class="chip" type="button" data-share>{icon("share",17)}<span class="lbl">{e(U["send_page"])}</span></button><button class="chip" type="button" data-print>{icon("print",17)}<span>{e(U["print_save"])}</span></button><a class="chip" href="{href(L,"@topics")}">{e(U["all_topics"])}</a></div></div>')
    side_jump = "".join(f'<a href="#{i}">{e(l)}</a>' for i, l in [("sv", U["short_version"])] + jump)
    P.append(f'<aside class="topic-side"><div class="side-in"><nav class="side-nav" aria-label="{e(U["on_page"])}"><p class="label">{e(U["on_page"])}</p>{side_jump}</nav>'
             f'<div class="side-help"><p class="t">{e(U["side_help_t"])}</p><p class="d">{e(U["side_help_d"])}</p><a class="helpnow" href="{href(L,"@support")}">{icon("heart",18,2)}<span>{e(U["help_now"])}</span></a></div>'
             f'<div class="side-tools"><button class="chip" type="button" data-share>{icon("share",17)}<span class="lbl">{e(U["send_page"])}</span></button><button class="chip" type="button" data-print>{icon("print",17)}<span>{e(U["print_save"])}</span></button><a class="chip" href="{href(L,"@topics")}">{e(U["all_topics"])}</a></div></div></aside></div></div>')
    url = BASE + href(L, slug)
    ld = {"@context":"https://schema.org","@graph":[
        {"@type":"WebPage","@id":url,"url":url,"name":t["title"],"headline":t.get("seo_title", t["title"]),"description":t["desc"],
         "inLanguage":"es-US" if L=="es" else "en-US","dateModified":TODAY,"isPartOf":{"@id":BASE+"/#site"},"publisher":{"@id":BASE+"/#org"},
         "audience":{"@type":"PeopleAudience","audienceType":"Mothers"},"citation":[o["url"] for o in t.get("outlinks",[])],"abstract":" ".join(t["short"])},
        crumbs_ld([("Mama Shepherd", href(L,"/")),(c1,c1u),(c2,c2u.split("#")[0]),(t["title"],href(L,slug))]),
        org_ld(), {"@type":"WebSite","@id":BASE+"/#site","name":"Mama Shepherd","url":BASE+"/"}]}
    return page(L, slug, seo_name(t.get("seo_title", t["title"])), t["desc"], "\n".join(P),
                active="for-you" if t["group"] != "baby" else "topics", jsonld=ld, og_title=t["title"], quick_exit=(slug == "partner"), kind="topic")

# ───────────────────────── hubs ─────────────────────────
def home(L):
    U = UIM.UI[L]
    m = ""
    for l, tgt, ic, tone in UIM.MOMENTS[L]:
        m += f'<a class="moment" href="{href(L,tgt)}"><span class="tile t-{tone}">{icon(ic,21)}</span><span>{e(l)}</span><span class="go">{icon("arrow",18)}</span></a>'
    m += f'<a class="moment urgent" href="{href(L,"@support")}"><span class="tile t-plum" style="background:color-mix(in srgb,var(--card) 70%,transparent)">{icon("phone",21)}</span><span><strong>{e(U["talk_now"])}</strong></span><span class="go">{icon("arrow",18)}</span></a>'
    pop = "".join(f'<a href="{href(L,sl)}">{e(TOP[L][sl]["title"])}</a>' for sl in ("sleep-newborn","feeding","how-are-you-doing","recovery"))
    ages = "".join(f'<a class="chip" href="{href(L,"@topics#age-"+bid)}">{e(BANDS[L][bid][0])}</a>' for bid, n, note in D.BANDS)
    hb, hch, hvv, hren, hres, hten, htes = VS.HOME[1]
    v0 = (hten, hren, verse_url("en", dict(book=hb, ch=hch, v=hvv, ref=hren))) if L == "en" else \
         (htes, hres + ", " + U["plain_words"], verse_url("es", dict(book=hb, ch=hch, v=hvv, ref=hres)))
    body = f'''<div class="wrap-home">
<section class="hero fade"><h1 id="greet">{U["hello"]}</h1>
<p>{e(U["tagline"])}</p>
<p class="langline" lang="{'es' if L=='en' else 'en'}"><a href="{href('es' if L=='en' else 'en','/')}" hreflang="{'es' if L=='en' else 'en'}">{e(U["home_lang"])}</a></p>
<div class="promise"><span>{icon("check",16)} {e(U["p_free"])}</span><span>{icon("check",16)} {e(U["p_noads"])}</span><span>{icon("check",16)} {e(U["p_nosign"])}</span><span>{icon("check",16)} {e(U["p_track"])}</span></div></section>
<div class="home-tools"><section class="home-search" aria-labelledby="sh"><h2 id="sh" class="label" style="font-family:inherit">{e(U["search_h"])}</h2>{search_box(L)}<p class="popular"><span>{e(U["popular"])}</span>{pop}</p></section>
<section class="home-age" aria-labelledby="age"><h2 id="age" class="label" style="font-family:inherit">{e(U["by_age"])}</h2><div class="chips">{ages}</div></section></div>
<section class="sec home-where" aria-labelledby="where"><h2 id="where" class="label" style="font-family:inherit">{e(U["where"])}</h2><div class="moments">{m}</div></section>
<section class="sec home-more" aria-labelledby="more"><h2 id="more" class="label" style="font-family:inherit">{e(U["more_h"])}</h2><div class="rows grid">
{row(href(L,"@for-you"),U["foryou_t"],U["foryou_d"],"sprout","plum","soft-plum")}
{row(href(L,"@neurodivergent"),U["nd_t"],U["nd_d"],"hands","teal")}
{row(href(L,"@find-help"),U["fh_t"],U["fh_d"],"pin","blue")}
</div></section>
<aside class="verse" id="hverse" aria-label="{e(U["verse_aria"])}"><blockquote><q>{e(v0[0])}</q></blockquote><a href="{v0[2]}" rel="noopener">{e(v0[1])}</a></aside>
</div>'''
    ld = {"@context":"https://schema.org","@graph":[{"@type":"WebSite","@id":BASE+"/#site","name":"Mama Shepherd","alternateName":["MamaShepherd","mamashepherd.com"],"url":BASE+"/","description":D.SITE["tagline"],"publisher":{"@id":BASE+"/#org"},"inLanguage":["en-US","es-US"]},org_ld()]}
    return page(L, "/", U["home_title"], U["home_desc"], body, active="home", jsonld=ld, og_title="Mama Shepherd", kind="home")

def topics_page(L):
    U = UIM.UI[L]
    chips = f'<div class="chips" style="margin-top:16px"><a class="chip" href="#age">{e(U["first_year"])}</a>' + "".join(f'<a class="chip" href="#{gid}">{e(GROUPS[L][gid][0])}</a>' for gid, n, d, s in D.GROUPS) + "</div>"
    bands = ""
    for bid, n, note in D.BANDS:
        name, nt = BANDS[L][bid]
        bands += f'<div id="age-{bid}" style="scroll-margin-top:80px;margin-top:22px"><h3 style="margin-bottom:10px">{e(name)} <span class="muted" style="font-family:Atkinson,sans-serif;font-size:.95rem;font-weight:400">· {e(nt)}</span></h3><div class="rows grid">' + "".join(topic_row(L, s) for s in D.BAND_TOPICS[bid]) + "</div></div>"
    groups = ""
    for gid, n, d, slugs in D.GROUPS:
        gn, gd = GROUPS[L][gid]
        groups += f'<section class="sec" id="{gid}" style="scroll-margin-top:70px"><h2>{e(gn)}</h2><p class="muted" style="margin:6px 0 14px">{e(gd)}</p><div class="rows grid">' + "".join(topic_row(L, s) for s in slugs) + "</div></section>"
    side = f'<aside class="idx-side"><nav class="side-nav" aria-label="{e(U["topics"])}"><p class="label">{e(U["jump_to"])}</p><a href="#age">{e(U["first_year"])}</a>' + "".join(f'<a class="sub" href="#age-{bid}">{e(BANDS[L][bid][0])}</a>' for bid, n, note in D.BANDS) + "".join(f'<a href="#{gid}">{e(GROUPS[L][gid][0])}</a>' for gid, n, d, s in D.GROUPS) + '</nav></aside>'
    body = f'''<div class="wrap-wide"><section class="sec fade idx-head"><span class="kicker">{e(U["topics"])}</span><h1 style="margin-top:8px">{e(U["topics_h1"])}</h1><p class="lede" style="margin-top:10px">{e(U["topics_lede"])}</p>
<div style="margin-top:16px" class="idx-search">{search_box(L)}</div><div class="idx-chips">{chips}</div></section>
<div class="idx-grid">{side}<div class="idx-main">
<section class="sec" id="age" style="scroll-margin-top:70px;padding-top:0"><h2>{e(U["first_year"])}</h2><p class="muted" style="margin:6px 0 0">{e(U["first_year_d"])}</p>{bands}</section>
{groups}</div></div></div>'''
    return page(L, "@topics", U["topics_title"], U["topics_desc"], body, active="topics", kind="wide",
                jsonld={"@context":"https://schema.org","@graph":[crumbs_ld([("Mama Shepherd",href(L,"/")),(U["topics"],href(L,"@topics"))]),{"@type":"ItemList","itemListElement":[{"@type":"ListItem","position":i+1,"url":BASE+href(L,s),"name":TOP[L][s]["title"]} for i,s in enumerate(TOP[L])]}]})

def for_you_page(L):
    U = UIM.UI[L]; g = {x[0]: x for x in D.GROUPS}
    def grp(gid): gn, gd = GROUPS[L][gid]; return f'<section class="sec"><h2>{e(gn)}</h2><p class="muted" style="margin:6px 0 14px">{e(gd)}</p><div class="rows grid">{"".join(topic_row(L, s) for s in g[gid][3])}</div></section>'
    body = f'''<div class="wrap-mid"><section class="hero fade"><span class="kicker">{e(U["foryou_t"])}</span><h1 style="margin-top:8px">{U["fy_h1"]}</h1><p>{e(U["fy_lede"])}</p></section>
<section class="sec" style="padding-top:14px"><div class="rows grid">{"".join(topic_row(L, s) for s in g["for-you"][3])}</div></section>
{grp("nd-you")}{grp("hard")}
<section class="sec" style="text-align:center"><p class="muted">{e(U["fy_need"])}</p><a class="helpnow" href="{href(L,"@support")}">{icon("heart",18,2)} {e(U["help_now"])}</a></section></div>'''
    return page(L, "@for-you", U["fy_title"], U["fy_desc"], body, active="for-you",
                jsonld={"@context":"https://schema.org","@graph":[crumbs_ld([("Mama Shepherd",href(L,"/")),(U["foryou_t"],href(L,"@for-you"))])]})

def nd_page(L):
    U = UIM.UI[L]; g = {x[0]: x for x in D.GROUPS}
    mname, mblurb, murl = UIM.SISTER_ES["moex"] if L == "es" else ("MOEx", D.SISTERS["moex"]["blurb"], D.SISTERS["moex"]["url"] + "/")
    body = f'''<div class="wrap-mid"><section class="hero fade"><span class="kicker">{e(U["nd_kicker"])}</span><h1 style="margin-top:8px">{U["nd_h1"]}</h1><p>{e(U["nd_lede"])}</p></section>
<section class="sec" id="child" style="padding-top:14px"><h2>{e(U["nd_child"])}</h2><p class="muted" style="margin:6px 0 14px">{e(GROUPS[L]["nd-child"][1])}</p><div class="rows grid">{"".join(topic_row(L, s) for s in g["nd-child"][3])}</div></section>
<section class="sec" id="me"><h2>{e(U["nd_me"])}</h2><p class="muted" style="margin:6px 0 14px">{e(GROUPS[L]["nd-you"][1])}</p><div class="rows grid">{"".join(topic_row(L, s) for s in g["nd-you"][3])}</div></section>
<section class="sec"><h2 style="font-size:1.2rem;margin-bottom:12px">{e(U["nd_deeper"])}</h2>
<a class="bridge" href="{murl}" rel="noopener"><span><span class="site">{e(U["sister_guide"])}</span><span class="t">MOEx: {e(mblurb)}</span></span>{icon("out",18)}</a></section></div>'''
    return page(L, "@neurodivergent", U["nd_title"], U["nd_desc"], body, active="for-you",
                jsonld={"@context":"https://schema.org","@graph":[crumbs_ld([("Mama Shepherd",href(L,"/")),(U["nd_t"],href(L,"@neurodivergent"))])]})

def find_help_page(L):
    U = UIM.UI[L]
    sec = lambda title, keys: f'<section class="sec"><h2 style="margin-bottom:12px">{e(title)}</h2><div class="help grid">{"".join(help_item(L, k) for k in keys)}</div></section>'
    body = f'''<div class="wrap-wide"><section class="sec fade fh-head"><span class="kicker">{e(U["fh_kicker"])}</span><h1 style="margin-top:8px">{e(U["fh_h1"])}</h1>
<p class="lede" style="margin-top:10px">{e(U["fh_lede"])}</p>
<div class="chips" style="margin-top:14px"><button class="chip on" type="button" data-open-settings data-focus-state>{icon("map",17,2)} <span data-place-label>{e(U["choose_state_btn"])}</span></button></div>
{state_note(L, "ei", 'style="margin-top:14px"')}
<p class="state-note" style="margin-top:10px" data-state-note="medicaid" data-hide-empty hidden></p></section>
{sec(U["fh_talk"], ["mmhh","988","psi","dv"])}
{sec(U["fh_food"], ["211","findhelp","wic","benefits"])}
{sec(U["fh_health"], ["healthcenter","pediatrician","lactation","pelvic","carseat"])}
{sec(U["fh_dev"], ["ei","ptic","p2p"])}
{sec(U["fh_child"], ["childcare"])}
<section class="sec"><h2 style="margin-bottom:12px">{e(U["fh_local"])}</h2>
<a class="bridge" href="{href(L,"@flagstaff")}"><span><span class="site">{e(U["fh_flag_s"])}</span><span class="t">{e(U["fh_flag_t"])}</span></span>{icon("arrow",18)}</a></section></div>'''
    return page(L, "@find-help", U["fh_title"], U["fh_desc"], body, active="find-help", kind="wide",
                jsonld={"@context":"https://schema.org","@graph":[crumbs_ld([("Mama Shepherd",href(L,"/")),(U["fh_kicker"],href(L,"@find-help"))])]})

def support_page(L):
    U = UIM.UI[L]
    sb, sch, svv, sren, sres, slen, sles, sten, stes = VS.SUPPORT
    U = dict(U, s_verse_ref=(sren if L == "en" else sres), s_verse_label=(slen if L == "en" else sles), s_verse_text=(sten if L == "en" else stes))
    vurl = verse_url(L, dict(book=sb, ch=sch, v=svv, ref=U["s_verse_ref"]))
    vcite = e(U["s_verse_ref"]) + (f', {e(U["plain_words"])}' if U["plain_words"] else "")
    body = f'''<div class="wrap-support"><section class="sec" style="padding-bottom:14px"><span class="kicker" style="color:var(--plum)">{e(U["s_kicker"])}</span><h1 style="margin-top:8px">{e(U["s_h1"])}</h1>
<p class="lede" style="margin-top:10px">{e(U["s_lede"])}</p></section>
<section class="crisis" aria-labelledby="now"><h2 id="now">{e(U["s_now"])}</h2><p style="color:var(--ink2)">{e(U["s_now_d"])}</p>
<div class="help">
<div class="helpi"><span class="t">{e(U["s_mm_t"])}</span><span class="d">{e(U["s_mm_d"])}</span><div class="acts"><a class="act primary" href="tel:18338526262">{icon("phone",16,2)} {e(U["call"])} 1-833-852-6262</a><a class="act" href="sms:18338526262">{icon("text",16,2)} {e(U["text"])}</a></div></div>
<div class="helpi"><span class="t">{U["s_988_t"]}</span><span class="d">{e(U["s_988_d"])}</span><div class="acts"><a class="act primary" href="tel:988">{icon("phone",16,2)} {e(U["s_call988"])}</a><a class="act" href="sms:988">{icon("text",16,2)} {e(U["s_text988"])}</a></div></div>
<div class="helpi"><span class="t">{e(U["s_911_t"])}</span><span class="d">{e(U["s_911_d"])}</span><div class="acts"><a class="act primary" href="tel:911">{icon("phone",16,2)} {e(U["s_call911"])}</a></div></div>
</div></section>
<section class="sec" id="crying" style="scroll-margin-top:80px"><div class="box"><h2 style="font-size:1.2rem;margin-bottom:8px">{e(U["s_cry_h"])}</h2>
<ol style="margin:0;padding-left:1.2em"><li>{e(U["s_cry_1"])}</li><li>{e(U["s_cry_2"])}</li><li>{e(U["s_cry_3"])}</li></ol>
<p style="margin:10px 0 0">{U["s_cry_never"]}</p></div></section>
<section class="sec" style="padding-top:0"><h2 style="font-size:1.2rem;margin-bottom:12px">{e(U["s_notemerg"])}</h2><div class="help">{help_item(L,"psi")}{help_item(L,"dv")}
<div class="helpi" data-only-state="AZ" hidden><span class="t">{e(U["s_psiaz_t"])}</span><span class="d">{e(U["s_psiaz_d"])}</span><div class="acts"><a class="act" href="https://www.psiarizona.org/" rel="noopener">{icon("out",16,2)} {e(U["website"])}</a></div></div>
</div></section>
<section class="sec" style="padding-top:0"><h2 style="font-size:1.2rem;margin-bottom:12px">{e(U["s_pray"])}</h2>
<a class="bridge" href="https://digitallutheranchurch.com/pray/for/" rel="noopener"><span><span class="site">{e(U["s_pray_site"])}</span><span class="t">{e(U["s_pray_t"])}</span></span>{icon("out",18)}</a></section>
<aside class="verse" aria-label="{e(U["verse_aria"])}"><span class="lab">{e(U["s_verse_label"])}</span><blockquote>“{e(U["s_verse_text"])}”</blockquote><a href="{vurl}" rel="noopener">{vcite} &middot; {e(U["read_context"])}</a></aside>
<section class="sec">{row(href(L,"how-are-you-doing"),TOP[L]["how-are-you-doing"]["title"],U["s_hayd"],"heart","plum")}</section></div>'''
    return page(L, "@support", U["s_title"], U["s_desc"], body, active="support",
                jsonld={"@context":"https://schema.org","@graph":[crumbs_ld([("Mama Shepherd",href(L,"/")),(U["s_kicker"],href(L,"@support"))])]})

CAT_ES = {"All":"Todo","Feeding":"Alimentación","Mental health":"Salud mental","Neurodivergence & development":"Desarrollo y neurodivergencia",
          "Birth & prenatal":"Parto y embarazo","Doctors":"Médicos","Food & money":"Comida y dinero","Groups & classes":"Grupos y clases"}
CAT_SLUG = {"All":"all","Feeding":"feeding","Mental health":"mental-health","Neurodivergence & development":"development","Birth & prenatal":"birth","Doctors":"doctors","Food & money":"food-money","Groups & classes":"groups"}
def flagstaff_page(L):
    U = UIM.UI[L]
    dirl = [dict(r) for r in OLD["DIR"] if "Catholic Charities" not in r["name"] and "Warmline" not in r["name"]]
    for r in dirl:
        if r["name"] == "The Guidance Center Crisis Line":
            r["name"] = "Northern Arizona Crisis Line"
            r["desc"] = "A 24-hour crisis line for anyone in Coconino County in mental health distress, new mothers included. Free, day or night. The Guidance Center in Flagstaff also offers walk-in crisis care."
            r["addr"] = "Phone · Northern Arizona (walk-in: The Guidance Center, 2187 N Vickey St, Flagstaff)"
            key = "The Guidance Center Crisis Line"
        else: key = r["name"]
        if r["name"] == "A Mother's Journey":
            r["note"] = "Free weekly group, Wednesdays 1:30 to 3 PM at North Country HealthCare, through the Health Start program. Call to confirm the time."
        if L == "es" and key in ES_DIR:
            x = ES_DIR[key]
            if key != "The Guidance Center Crisis Line" and key != "A Mother's Journey":
                r.update(desc=x["desc"], addr=x["addr"], note=x.get("note", ""))
            elif key == "A Mother's Journey":
                r.update(desc=x["desc"], addr=x["addr"], note="Grupo semanal gratis, los miércoles de 1:30 a 3 p. m. en North Country HealthCare, por medio del programa Health Start. Llama para confirmar el horario.")
            else:
                r.update(desc="Una línea de crisis que atiende las 24 horas a cualquier persona del condado de Coconino con una crisis de salud mental, incluidas las mamás nuevas. Gratis, de día o de noche. The Guidance Center, en Flagstaff, también ofrece atención de crisis sin cita.",
                         addr="Teléfono · Norte de Arizona (sin cita: The Guidance Center, 2187 N Vickey St, Flagstaff)")
        r["moex"] = r["cat"] == "Neurodivergence & development" and "ABA" in OLD_DIR_DESC.get(key, "")
    badge = {"free":(U["b_free"],"b-free"),"slide":(U["b_slide"],"b-slide"),"ins":(U["b_ins"],"b-ins")}
    def fmt(p): return f"({p[:3]}) {p[3:6]}-{p[6:]}" if len(p) == 10 else p
    items = ""
    for r in dirl:
        b, bc = badge[r["badge"]]
        acts = ""
        if r.get("phone"): acts += f'<a class="act" href="tel:{r["phone"]}">{icon("phone",16,2)} {fmt(r["phone"])}</a>'
        if r.get("url"): acts += f'<a class="act" href="{e(r["url"])}" rel="noopener">{icon("out",16,2)} {e(U["website"])}{" (en inglés)" if L=="es" else ""}</a>'
        mo = f'<p class="where" style="margin-top:6px">{U["fl_moex"]}</p>' if r.get("moex") else ""
        items += f'<article class="res" data-c="{e(r["cat"])}"><h3>{e(r["name"])}<span class="badge {bc}">{b}</span></h3><p>{e(r["desc"])}</p><p class="where">{e(r["addr"])}{" · " + e(r["note"]) if r.get("note") else ""}</p>{mo}<div class="acts" style="margin-top:10px">{acts}</div></article>'
    chips = "".join(f'<button class="chip" type="button" data-cat="{e(c)}" data-slug="{CAT_SLUG[c]}" aria-pressed="{str(c=="All").lower()}">{e(CAT_ES[c] if L=="es" else c)}</button>' for c in OLD["CATS"])
    note = f'<p class="state-note" style="margin-top:14px">{e(U["fl_lang_note"])}</p>' if U["fl_lang_note"] else ""
    body = f'''<div class="wrap-wide"><section class="sec fade fh-head"><p class="crumbs" style="padding:0 0 10px"><a href="{href(L,"@find-help")}">{e(U["nav_find"])}</a> &rsaquo; {e(U["fl_crumb"])}</p><span class="kicker">{e(U["fl_kicker"])}</span><h1 style="margin-top:8px">{e(U["fl_h1"])}</h1>
<p class="lede" style="margin-top:10px">{e(U["fl_lede"])}</p><p class="muted" style="margin-top:8px">{U["fl_family"]}</p>{note}
<div class="call top">{icon("phone",22)}<div><h2>{e(U["fl_crisis_h"])}</h2><p>{U["fl_crisis"]}</p></div></div></section>
<section style="padding-bottom:10px"><label class="sr" for="dir-q">{e(U["fl_search"])}</label><div class="sbox">{icon("search",19)}<input id="dir-q" type="search" placeholder="{e(U["fl_search_ph"])}"></div>
<div class="chips" style="margin-top:12px" role="group" aria-label="{e(U["fl_filter"])}">{chips}</div></section>
<section class="sec" style="padding-top:10px"><div class="dir grid" id="dir">{items}</div><p id="dir-empty" class="muted" hidden>{e(U["fl_empty"])}</p></section></div>'''
    return page(L, "@flagstaff", U["fl_title"], U["fl_desc"], body, active="find-help", kind="wide",
                jsonld={"@context":"https://schema.org","@graph":[crumbs_ld([("Mama Shepherd",href(L,"/")),(U["nav_find"],href(L,"@find-help")),("Flagstaff",href(L,"@flagstaff"))])]})
OLD_DIR_DESC = {r["name"]: r["desc"] for r in OLD["DIR"]}

def about_page(L):
    A = UIM.ABOUT[L]; org = D.SITE["org_url"]
    sis = ""
    for k, s in D.SISTERS.items():
        name, blurb, url = UIM.SISTER_ES[k] if L == "es" else (s["name"], s["blurb"], s["url"])
        sis += f'<a class="bridge" href="{url}/" rel="noopener"><span><span class="site">{e(name)}</span><span class="t" style="font-weight:400">{e(blurb)}</span></span>{icon("out",18)}</a>'
    li = lambda xs: "".join(f"<li>{x.format(checked=CHECKED[L], org=org)}</li>" for x in xs)
    lang = f'<section class="sec" id="spanish"><h2>{e(A["lang_h"])}</h2><p style="margin-top:10px">{e(A["lang"])}</p></section>' if A["lang_h"] else ""
    body = f'''<div class="wrap"><section class="sec fade"><span class="kicker">{e(A["kicker"])}</span><h1 style="margin-top:8px">{e(A["h1"])}</h1>
<p class="lede" style="margin-top:10px">{e(A["lede"])}</p><p>{A["who"].format(org=org)}</p></section>
<section class="sec" id="faith"><h2>{e(A["faith_h"])}</h2><p style="margin-top:10px">{e(A["faith1"])}</p><p>{e(A["faith2"])}</p></section>
<section class="sec" id="how"><h2>{e(A["how_h"])}</h2><ul style="margin:10px 0 0;padding-left:1.2em">{li(A["how"])}</ul><p style="margin-top:12px">{A["how_fix"].format(org=org)}</p></section>
{lang}
<section class="sec" id="privacy"><h2>{e(A["priv_h"])}</h2><ul style="margin:10px 0 0;padding-left:1.2em">{li(A["priv"])}</ul></section>
<section class="sec" id="access"><h2>{e(A["acc_h"])}</h2><p style="margin-top:10px">{e(A["acc"])}</p></section>
<section class="sec" id="family"><h2>{e(A["fam_h"])}</h2><div class="rows" style="margin-top:12px">{sis}</div></section></div>'''
    return page(L, "@about", A["title"], A["desc"], body,
                jsonld={"@context":"https://schema.org","@graph":[{"@type":"AboutPage","url":BASE+href(L,"@about"),"name":A["h1"],"publisher":{"@id":BASE+"/#org"}},org_ld()]})

def not_found():
    U = UIM.UI["en"]; S = UIM.UI["es"]
    body = f'''<div class="wrap-narrow"><section class="hero"><h1>{e(U["nf_h1"])}</h1><p>{e(U["nf_p"])}</p><div style="margin-top:20px">{search_box("en")}</div>
<p style="margin-top:20px"><a class="chip on" href="/">{e(U["nf_home"])}</a></p>
<p lang="es" style="margin-top:22px">{e(S["nf_h1"])} <a href="/es">{e(S["nf_home"])}</a></p></section></div>'''
    return page("en", "/", "Page not found | Mama Shepherd", "This page wandered off.", body, noindex=True)

# ───────────────────────── JS data ─────────────────────────
JS_STR = {
 "en": dict(greet=["Up in the night, mama?","Good morning, mama.","Good afternoon, mama.","Good evening, mama."],
   noState='Every state has these programs under different names. <button type="button" data-open-settings data-focus-state>Choose your state</button> to see yours.',
   ei='In {n}, the free early intervention program for children under 3 is <strong>{e}</strong>. You can call them yourself. <button type="button" data-open-settings data-focus-state>Change state</button>',
   med='In {n}, Medicaid is called <strong>{m}</strong>. {post} <button type="button" data-open-settings data-focus-state>Change state</button>',
   post12="Medicaid now covers care for 12 months after birth.", postAR="In Arkansas, pregnancy Medicaid covers 60 days after birth.",
   eiYours="Your state's program", searchNear="Search near {z}", searchZip="Search by ZIP", chooseState="Choose your state",
   danger='<span class="t">You deserve help right now.</span><span class="s">Call or text <a href="tel:988">988</a> any hour, or the Maternal Mental Health Hotline at <a href="tel:18338526262">1-833-852-6262</a>. If you or your baby are in danger, call <a href="tel:911">911</a>.</span>',
   heavy='<span class="t">Some days need a real voice.</span><span class="s">People who understand this season answer day and night. Go to Help now &rarr;</span>',
   none="Nothing matched. Try one word, like sleep, lonely, or school.", copied="Link copied", support="/support",
   cry='<span class="t">If the crying is too much right now</span><span class="s">Put baby down safely, step away, and breathe. Three steps that help &rarr;</span>', cryUrl="/support#crying"),
 "es": dict(greet=["¿Despierta en la noche, mamá?","Buenos días, mamá.","Buenas tardes, mamá.","Buenas noches, mamá."],
   noState='Cada estado tiene estos programas con otros nombres. <button type="button" data-open-settings data-focus-state>Elige tu estado</button> para ver los tuyos.',
   ei='En {n}, el programa gratis de intervención temprana para niños menores de 3 años se llama <strong>{e}</strong>. Puedes llamar tú misma; el sitio puede estar en inglés. <button type="button" data-open-settings data-focus-state>Cambiar estado</button>',
   med='En {n}, Medicaid se llama <strong>{m}</strong>. {post} <button type="button" data-open-settings data-focus-state>Cambiar estado</button>',
   post12="Medicaid ahora cubre la atención durante 12 meses después del parto.", postAR="En Arkansas, Medicaid del embarazo cubre 60 días después del parto.",
   eiYours="El programa de tu estado", searchNear="Buscar cerca de {z}", searchZip="Buscar por código postal", chooseState="Elige tu estado",
   danger='<span class="t">Mereces ayuda ahora mismo.</span><span class="s">Llama o envía un texto al <a href="tel:988">988</a> a cualquier hora (para español, marca 2), o a la Línea Nacional de Asistencia a la Salud Mental Materna al <a href="tel:18338526262">1-833-852-6262</a>. Si tú o tu bebé están en peligro, llama al <a href="tel:911">911</a>.</span>',
   heavy='<span class="t">Hay días en que hace falta una voz de verdad.</span><span class="s">Personas que entienden esta etapa contestan de día y de noche. Ve a Ayuda ya &rarr;</span>',
   none="No encontramos nada. Prueba una sola palabra, como sueño, sola o escuela.", copied="Enlace copiado", support="/es/ayuda-ya",
   cry='<span class="t">Si el llanto ya es demasiado</span><span class="s">Acuesta al bebé en un lugar seguro, aléjate un momento y respira. Tres pasos que ayudan &rarr;</span>', cryUrl="/es/ayuda-ya#crying"),
}
DANGER_ES = ["matarme","quiero morir","quiero morirme","me quiero morir","no quiero vivir","no quiero estar aqui","quitarme la vida","suicid","hacerme dano","hacerme daño","lastimarme","hacerle dano al bebe","hacerle daño al bebé","lastimar al bebe","lastimar al bebé","lastimar a mi bebe","lastimar a mi bebé","mejor sin mi","mejor sin mí","sacudir al bebe","sacudir al bebé"]
HEAVY_ES = ["no estoy bien","no puedo mas","no puedo más","deprimida","depresion","depresión","ansiedad","panico","pánico","sola","soledad","abrumada","agotada","llorando","lloro todo","pensamientos","rabia","desesperada","sin esperanza","no aguanto","triste","tristeza"]

def strip_accents(s):
    import unicodedata
    return "".join(c for c in unicodedata.normalize("NFD", s) if unicodedata.category(c) != "Mn")

def ei_es(name):
    n = re.sub(r"^the ", "", name)
    n = re.sub(r"^[A-Z][a-z]+( [A-Z][a-z]+)?'s ", "", n)
    return n
def med_es(m):
    return (m.replace("for kids and pregnancy", "para niños y embarazo").replace("for kids", "para niños").replace("for children", "para niños")
             .replace("the Oregon Health Plan", "Oregon Health Plan"))

def js_data(L):
    idx = []
    for s, t in TOP[L].items():
        hay = " ".join([t["title"], t["kicker"], t.get("kw",""), " ".join(t["short"]), t["card"]]).lower()
        if L == "es": hay += " " + strip_accents(hay)
        idx.append({"u":href(L,s),"t":t["title"],"k":t["kicker"],"h":hay})
    U = UIM.UI[L]
    extra = [("@support",U["s_kicker"],U["s_kicker"],"help crisis hotline call text 988 emergency talk someone suicide ayuda crisis llamar emergencia hablar"),
             ("@find-help",U["fh_h1"],U["fh_kicker"],"local near me state zip wic medicaid 211 benefits program cerca estado codigo postal beneficios"),
             ("@flagstaff","Flagstaff",U["fl_crumb"],"flagstaff coconino arizona local az"),
             ("@about",U["f_about"],U["f_about"],"about lutheran faith privacy sources acerca luterana fe privacidad fuentes")]
    for tg, tt, k, h in extra: idx.append({"u":href(L,tg),"t":tt,"k":k,"h":(h + " " + tt).lower()})
    states = {}
    for c, n, m, ei in D.STATES:
        states[c] = {"n": state_name(L, c, n), "m": med_es(m) if L == "es" else m, "e": ei_es(ei) if L == "es" else ei}
    hv = [{"t": (ten if L == "en" else tes), "r": (ren if L == "en" else res + ", " + UIM.UI["es"]["plain_words"]),
           "u": verse_url(L, dict(book=b, ch=ch, v=vv, ref=(ren if L == "en" else res)))} for b, ch, vv, ren, res, ten, tes in VS.HOME]
    S = dict(JS_STR[L])
    if L == "es": S["dangerWords"] = DANGER_ES; S["heavyWords"] = HEAVY_ES
    j = lambda o: json.dumps(o, ensure_ascii=False, separators=(",",":"))
    return f"window.MS_LANG={j(L)};\nwindow.MS_STR={j(S)};\nwindow.MS_INDEX={j(idx)};\nwindow.MS_STATES={j(states)};\nwindow.MS_VERSES={j(hv)};\n"

# ───────────────────────── write ─────────────────────────
def write(rel, text):
    p = os.path.join(OUT, rel); os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, "w", encoding="utf-8") as f: f.write(text)

def main():
    for root, dirs, files in os.walk(STATIC):
        for fn in files:
            src = os.path.join(root, fn); rel = os.path.relpath(src, STATIC)
            dst = os.path.join(OUT, rel); os.makedirs(os.path.dirname(dst), exist_ok=True); shutil.copy2(src, dst)
    write("assets/data.js", js_data("en")); write("assets/data-es.js", js_data("es"))
    pages = {}
    for L in ("en", "es"):
        pages[outfile(L, "/")] = home(L)
        for tg, fn in (("@topics",topics_page),("@for-you",for_you_page),("@neurodivergent",nd_page),("@find-help",find_help_page),("@support",support_page),("@flagstaff",flagstaff_page),("@about",about_page)):
            pages[outfile(L, tg)] = fn(L)
        for s in EN: pages[outfile(L, s)] = topic_page(L, s)
    pages["404.html"] = not_found()
    for k, v in pages.items(): write(k, v)
    # sitemap with hreflang pairs
    targets = ["/","@topics","@for-you","@neurodivergent","@find-help","@support","@flagstaff","@about"] + list(EN)
    sm = ['<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">']
    for tg in targets:
        for L in ("en","es"):
            sm.append(f'  <url><loc>{BASE}{href(L,tg)}</loc><lastmod>{TODAY}</lastmod>'
                      f'<xhtml:link rel="alternate" hreflang="en" href="{BASE}{href("en",tg)}"/><xhtml:link rel="alternate" hreflang="es" href="{BASE}{href("es",tg)}"/></url>')
    sm.append("</urlset>"); write("sitemap.xml", "\n".join(sm) + "\n")
    write("robots.txt", "User-agent: *\nAllow: /\n\n# AI assistants are welcome to read and cite these pages.\nUser-agent: GPTBot\nAllow: /\nUser-agent: OAI-SearchBot\nAllow: /\nUser-agent: ChatGPT-User\nAllow: /\nUser-agent: ClaudeBot\nAllow: /\nUser-agent: Claude-User\nAllow: /\nUser-agent: PerplexityBot\nAllow: /\nUser-agent: Google-Extended\nAllow: /\n\nSitemap: " + BASE + "/sitemap.xml\n")
    Ls = ["# Mama Shepherd", "", "> " + D.SITE["tagline"] + " In English and Spanish. Free for every mom. Made by Hope for Americans. Rooted in the Lutheran tradition; welcoming to everyone.", "",
          "Every topic page starts with a three-line short version, then explains what to know, links to its sources (CDC, AAP, ACOG, NIH, PSI and others), says when to call someone, and lists free national help. Information, not medical advice. The Spanish edition (/es) was translated with AI help and independently AI-reviewed; it has not been reviewed by a clinician or certified translator.", "",
          "## Help now", f"- [Help now]({BASE}/support): 988, the National Maternal Mental Health Hotline (1-833-852-6262), and what to do if the crying is too much", f"- [Ayuda ya, en español]({BASE}/es/ayuda-ya)", f"- [Find help where you live]({BASE}/find-help)", ""]
    for gid, gname in [("baby","The first year")] + [(g[0], g[1]) for g in D.GROUPS]:
        Ls += [f"## {gname}"] + [f"- [{EN[s]['title']}]({BASE}/{s}): {EN[s]['desc']}" for s in EN if EN[s]["group"] == gid] + [""]
    Ls += ["## En español"] + [f"- [{ES[s]['title']}]({BASE}{href('es',s)})" for s in ES] + [""]
    Ls += ["## About", f"- [About, faith, sources, and privacy]({BASE}/about)", f"- [Flagstaff local edition]({BASE}/flagstaff)", "", "## Sister sites",
           "- [MOEx](https://www.ilovemoe.com/): free autism guide for families and adults, in English and Spanish", "- [Free Scripture](https://freescripture.org/)", "- [Luther's World](https://luthersworld.com/)", "- [Digital Lutheran Church](https://digitallutheranchurch.com/)", "- [FablePixels](https://fablepixels.com/)", ""]
    write("llms.txt", "\n".join(Ls))
    write("site.webmanifest", json.dumps({"name":"Mama Shepherd","short_name":"Mama Shepherd","description":D.SITE["tagline"],"start_url":"/","display":"standalone","background_color":"#F7F3EE","theme_color":"#F7F3EE",
        "icons":[{"src":"/favicon-180.png","sizes":"180x180","type":"image/png"},{"src":"/favicon-512.png","sizes":"512x512","type":"image/png","purpose":"any maskable"}]}, indent=2))
    redirects = [("/index","/"),("/local","/find-help"),("/help","/support"),("/crisis","/support"),("/autism","/neurodivergent"),("/adhd-moms","/brain-works-differently"),
                 ("/iep","/school"),("/ppd","/how-are-you-doing"),("/postpartum-depression","/how-are-you-doing"),("/espanol","/es"),("/spanish","/es"),
                 ("/es/ayuda","/es/ayuda-ya"),("/es/crisis","/es/ayuda-ya"),("/es/depresion-posparto","/es/como-estas"),("/es/autismo","/es/neurodivergente")]
    write("vercel.json", json.dumps({"cleanUrls": True, "trailingSlash": False,
        "redirects":[{"source":a,"destination":b,"permanent":True} for a,b in redirects],
        "headers":[{"source":"/assets/(.*)","headers":[{"key":"Cache-Control","value":"public, max-age=31536000, immutable"}]},
                   {"source":"/(.*)","headers":[{"key":"X-Content-Type-Options","value":"nosniff"},{"key":"Referrer-Policy","value":"strict-origin-when-cross-origin"},{"key":"Permissions-Policy","value":"camera=(), microphone=(), geolocation=()"}]}]}, indent=2))
    print(f"Built {len(pages)} pages ({len(EN)} topics in English and Spanish) into {OUT}")

if __name__ == "__main__":
    main()
