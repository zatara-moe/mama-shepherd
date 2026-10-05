# Mama Shepherd

Free, plain help for mothers — English and Spanish — from the first weeks through the school years.
A free resource from **Hope for Americans**, rooted in the Lutheran tradition.

🌐 **Live site:** https://mamashepherd.com

---

## Quick links

| I want to… | Go to |
|---|---|
| Push the site to Vercel | [How to publish](#how-to-publish) |
| Edit words or topics | [How to change content](#how-to-change-content-later) |
| Rebuild all 78 pages | [Rebuild the site](#rebuilding-the-site) |
| Bump the cache version | [Cache & asset version](#cache--asset-version) |
| Check before going live | [Review checklist](#review-before-launch) |

---

## How to publish

> **No build step needed.** All 78 pages are already generated and committed.

- [ ] Copy everything in this folder over your local `mama-shepherd` folder
- [ ] Delete these 3 files **if they're still there:**
  - `mama-shepherd-app-v9.jsx`
  - `mama-shepherd-schema.sql`
  - `.DS_Store`
- [ ] Open **GitHub Desktop**
- [ ] Write a short summary (e.g. `National edition October 2026`)
- [ ] Click **Commit to main**
- [ ] Click **Push origin**
- [ ] Wait ~1 minute → Vercel publishes automatically

✅ Done. No Vercel settings changes needed.

---

## How to change content later

### Where the words live

All editable content is inside the `_build/` folder:

| File | What it controls |
|---|---|
| `_build/content_new.py` | The 12 new topics (neurodivergent, NICU, hard birth, loss, autism, ADHD, dyslexia) |
| `_build/content_existing.py` | The original 18 topics and their national edits |
| `_build/data.py` | Help lines, state program names, sister sites, topic groups |
| `_build/ui.py` | All interface text — English and Spanish |
| `_build/verses.py` | Every Bible verse on every page |
| `_build/es/es_topics_1-3.json` | Spanish topic pages |
| `_build/es/es_dir.json` | Spanish Flagstaff listings |
| `old.json` | Original topic text (reference only — do not delete) |

### Steps to make an edit

- [ ] Open the right file above in any text editor
- [ ] Make your change
- [ ] [Rebuild the site](#rebuilding-the-site)
- [ ] [Bump the cache version](#cache--asset-version) if you changed `site.css` or `site.js`
- [ ] Commit and push (see [How to publish](#how-to-publish))

> **Tip:** Ask Claude to make the edit and hand back the full rebuilt folder — it knows the file structure.

---

## Rebuilding the site

Run this one command from the `mama-shepherd` folder:

```
python3 _build/build.py
```

This rewrites all 78 HTML pages from the Python templates.
Vercel ignores the `_build` folder — only the output HTML goes live.

---

## Cache & asset version

> **Why this matters:** Vercel caches `site.css` and `site.js` for 1 year.
> If you change either file, visitors will keep seeing the old version unless you bump the version tag.

### When to bump the version

- [ ] You edited `assets/site.css`
- [ ] You edited `assets/site.js`

### How to bump it

1. Open `_build/build.py`
2. Find line 19: `ASSET_V = "20261004d"`
3. Change the letter at the end — e.g. `"20261004d"` → `"20261004e"`
4. Save, then [rebuild the site](#rebuilding-the-site)

All 78 pages will reference the new version automatically.

---

## Review before launch

### Content accuracy

- [ ] Health and safety content follows CDC, AAP, ACOG, NIH, and PSI guidance
- [ ] The **About** page says content was checked by AI, not a clinician — verify this is still accurate
- [ ] The Spanish **Acerca de** page says translation used AI and has not been clinician-reviewed

### Flagstaff listings

- [ ] Hand-gathered; recheck hours and phone numbers **~twice a year** — they change
- [ ] Directory is in `_build/es/es_dir.json` (Spanish) and the main `data.py`

### State program names

- [ ] State Medicaid and early intervention names change occasionally
- [ ] The official national list is linked on every page that shows state programs
- [ ] Recheck after any state-level policy announcements

### Safety & crisis features

- [ ] **Help now** is in the header on every page → test the link
- [ ] **988**, Maternal Mental Health Hotline, and 911 are all listed on the Help now page
- [ ] Spanish crisis phrases (e.g. "quiero morirme") show 988 and 911 immediately in search → test it
- [ ] Double-press Escape leaves the site → test it (single press should do nothing)

---

## What's in this release

### National edition — October 2026

**Pages**
- 39 English pages + 39 Spanish pages = **78 pages total**
- English: home, 30 topics, Topics, For you, Different wiring, Find help, Help now, Flagstaff edition, About, 404
- Spanish twins at `/es/` with Spanish web addresses (e.g. `/es/como-estas`)

**12 new topics**
- Neurodivergent moms (3 pages)
- Moms of kids with autism, ADHD, or dyslexia (7 pages, including school, IEPs, and church)
- Hard seasons: NICU, hard birth, loss

**Features**
- Every topic starts with a **3-line short version** + reading time + sources
- **Choose your state** (Aa button) → pages show your state's Medicaid name and early intervention program
- Optional ZIP code → powers "help near you" searches
- State and ZIP are saved only on the visitor's device (no server, no account)
- Three text sizes + dark mode (auto: light 6 a.m.–9 p.m., dark at night)
- **Moon/sun button** in the header — one tap switches light and dark
- **Night colors:** deep twilight plum, all WCAG AA contrast (lowest: 6.4:1)
- Works without JavaScript
- No ads, accounts, analytics, or cookies; fonts hosted on this site

**Search**
- Everyday words map to topic pages ("weepy" → blues, "latch" → feeding)
- "Won't stop crying" → goes straight to the crying steps on Help now
- Crisis phrases show only crisis help, no topic links underneath
- Spanish search included

**Bible verses**
- Berean Standard Bible (English), plain-words retelling (Spanish)
- Each verse is a complete, comforting thought
- English checked word-for-word against freescripture.org
- All verses listed in `_build/verses.py`

**SEO and AI assistants**
- Per-page titles and descriptions
- Structured data, `sitemap.xml`, `robots.txt`, `llms.txt`
- `hreflang` tags linking each English page to its Spanish twin

---

### Spanish edition — October 4, 2026

**Quality checks (no clinician)**
- AI translation following one style guide + glossary (`_build/es/MS_ES_GUIDE.md`)
- Blind back-translation of every safety passage → compared line by line
- Independent bilingual review of interface text
- Automated checks that every phone number and warning survived

**Review logs**
- `_build/es/review_1-3.md`
- `_build/es/backtranslation_1-3.md`

---

## Disclaimer

This site shares information. **It is not medical advice.**
