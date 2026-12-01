# Mama Shepherd

**What it is:** Free, plain, sourced help for mothers in English and Spanish, from the first weeks through the school years.

**Who it's for:** Mothers who are overwhelmed by advice, including neurodivergent moms, moms of neurodivergent kids, and moms in hard seasons like NICU stays or loss.

**Live:** [mamashepherd.com](https://mamashepherd.com)

Built by [David Zatara](https://davidzatara.com).

---

*The notes below are for maintaining the project.*

Free, plain help for mothers, in English and Spanish, from the first weeks through the school years. A free resource from Hope for Americans, rooted in the Lutheran tradition.

Live at https://mamashepherd.com

## What's in this release (national edition, October 2026)

- **39 English pages, each with its own link**: home, 30 topic pages, Topics, For you, Different wiring, Find help, Help now, the Flagstaff edition, About, and 404.
- **12 new topics**: neurodivergent moms (3), moms of kids with autism, ADHD, or dyslexia (7, including school and IEPs, and church), and hard seasons (NICU, hard birth, loss).
- **Every topic starts with a three-line short version** and shows its reading time and sources.
- **Choose your state** (the Aa button): pages then show what your state calls Medicaid and its early intervention program. An optional ZIP code powers "help near you" searches. Both are saved only on the visitor's device.
- **Help now** is in the header on every page, with 988, the Maternal Mental Health Hotline, 911, and what to do if the crying is too much.
- **Bible verses**: Berean Standard Bible wording, each linking to Free Scripture.
- **Easier to read**: three text sizes, and dark mode that turns on at night by itself. Meets WCAG AA contrast and works without JavaScript.
- **Privacy**: no ads, accounts, analytics, or cookies. Fonts are hosted on this site.
- **Search and AI assistants**: per-page titles and descriptions, structured data, `sitemap.xml`, `robots.txt`, and `llms.txt`.

## Watch page (added October 19, 2026)

- **New `/watch` page**: 41 short videos from official channels (children's hospitals, CDC, AAP, NICHD, Postpartum Support International, HRSA, SAMHSA, Understood, Child Mind Institute, TED, Lutheran Hour Ministries), grouped the same way as Topics and linked to the page where you can read more.
- **Privacy kept**: nothing from YouTube loads until the visitor presses play (then the video plays from `youtube-nocookie.com`). Preview pictures are off by default; a "Show previews" button turns them on and remembers the choice on the device. Without JavaScript, each card is a plain link to the video on YouTube. The About page's privacy section says this.
- **Linked from**: the desktop top nav, the footer, and a "Watch" card on the home page. Added to `sitemap.xml` and `llms.txt`. Structured data: `CollectionPage` + `ItemList` of `VideoObject`.
- **Night colors**: the twilight plum was replaced with a neutral near-black (`--paper:#0F1014`), per feedback that it read as brown.
- **Build note**: `watch.html` was written by hand (`_build/` does not generate it yet). Its video list is in the page itself. The "Watch" links in the nav/footer/home were added to the built HTML; if `_build/build.py` is run again, add them there too.
- **Videos linked throughout (October 19, later)**: 23 topic pages have a "See it" section after "From the experts" with up to three matching videos playing in place; "See it" is in the "On this page" sidebar and jump list. Help now has "What happens when you call" (988, Maternal Mental Health Hotline) and "Why the crying is like this" (PURPLE crying). For you, Different wiring, and Topics link to their filtered section of /watch. Each video's `VideoObject` schema is on the page where it appears, and `/watch#v-<id>` deep-links to one video. The video-card code moved to `site.js`; asset version bumped to `20261019`.
- **No Spanish twin yet** (`/es/ver`). Several videos have official Spanish versions (Global Health Media, CDC Hear Her, NICHD, Nicklaus Children's); those IDs are noted in the build data.

## Spanish edition (added October 4, 2026)

- **Every page has a Spanish twin under `/es`**: 38 Spanish pages, with Spanish web addresses like `/es/como-estas` and `/es/ayuda-ya`. Each page links to its twin, and search engines are told which page is which language.
- **Language switch:** the header on tablets and computers, the settings sheet (Aa), the footer, and a line at the top of the home page.
- **Spanish help lines:** 988 (press 2, or text AYUDA), the Maternal Mental Health Hotline, PSI's Spanish text line, and the Spanish domestic violence site.
- **Spanish search:** typing phrases like "quiero morirme" shows 988 and 911 right away.
- **Links go to Spanish sources** when the source has a verified Spanish version. All other links say "(en inglés)".
- **Bible verses** are retold "en palabras sencillas" (in plain words) and link to the Dios Habla Hoy translation. No published Spanish Bible is quoted, and no "Jehová" (the same rule as Luther's World).
- **How it was checked, with no clinician:**
  - an AI translation that follows one style guide and glossary (`_build/es/MS_ES_GUIDE.md`)
  - a separate blind back-translation of every safety passage into English, compared line by line
  - an independent bilingual review of the interface text
  - automated checks that every phone number and warning survived
- **The Spanish "Acerca de" (About) page says this plainly:** the Spanish was translated with AI help and has not been reviewed by a clinician or a certified translator.
- **Review logs** are in `_build/es/` (`review_1-3.md`, `backtranslation_1-3.md`).

## Colors, verses, and home page update (October 4, 2026, evening)

- **Light mode shows by day.** "Auto" now means light from 6 a.m. to 9 p.m. and dark at night. A phone or computer set to dark mode no longer turns the site dark all day.
- **New moon/sun button in the header** switches light and dark in one tap, on tablets and computers. On phones, it's in the Aa panel.
- **New night colors:** a deep twilight plum in place of the brown. Every text color passes WCAG AA contrast, with the lowest at 6.4 to 1.
- **New Bible verses on every page**, all listed in one file: `_build/verses.py`.
  - Each verse is a complete, comforting thought that makes sense without knowing the chapter.
  - English is Berean Standard Bible wording, checked word for word against freescripture.org.
  - Spanish is retold in plain words, per the Spanish guide.
- **Home page:**
  - Search and "Browse by your baby's age" sit together in their own panel, right under the greeting.
  - On computers, popular pages appear under the search box.
  - On phones, the age buttons are one row you swipe sideways.
  - The other cards have room to breathe.
- **Smaller fixes:**
  - The hotline line on "How are you doing?" no longer shows "(call or text) (free, day or night)".
  - Search now knows mastitis, clogged ducts, and tantrums.

## Screen-size and readability update (October 4, 2026, later)

- **Desktop and tablet layouts.** Phones look the same as before. On tablets, the "Where are you right now?" cards sit in two columns. On laptops:
  - the home page uses three columns
  - topic pages keep a comfortable reading column, with an "On this page" sidebar and a Help now card that stays in view
  - the Topics page has a "Jump to" list on the left
  - Find help and the Flagstaff listings sit in a grid
- **Bigger text adapts the layout.** Columns are sized in text units, so at larger text sizes the page drops to fewer, wider columns by itself.
- **A fourth text size (150%)**, and the Aa button now says "Text size" ("Letra" in Spanish) on tablets and computers.
- **Fixes:**
  - The "Near Flagstaff" card showed for everyone. Now it shows only for northern Arizona ZIP codes.
  - On the partner page, one press of Escape no longer leaves the site. It takes two quick presses.
  - At large text sizes, the phone header no longer runs off the screen.
  - The settings panel now scrolls on short screens.
- **Search understands everyday words:**
  - "sleeping a lot", "weepy", and "bleeding more than yesterday" now find the right pages
  - "won't stop crying" goes straight to the crying steps on Help now
  - crisis phrases show only the crisis help, with no topic links underneath
- **Help now lists the Maternal Mental Health Hotline first**, then 988, then 911.
- **The build now matches the live stylesheet.** Before this update, `_build/static/assets/site.css` was older than the live one, so a rebuild would have quietly undone the warmer dark mode.

## How to publish

1. Copy everything in this folder over your local `mama-shepherd` folder.
2. If they're still there, delete these 3 old files: `mama-shepherd-app-v9.jsx`, `mama-shepherd-schema.sql`, `.DS_Store`.
3. Open GitHub Desktop, write a summary like "National edition", click **Commit**, then **Push**.
4. Vercel publishes within about a minute. No build step and no settings change needed.

## How to change content later

All the words live in `_build/`:

- `content_new.py`: the 12 new topics
- `content_existing.py`: the original 18 topics and their national edits (the original text is in `old.json`)
- `data.py`: help lines, state program names, sister sites, and topic groups
- `ui.py`: all interface text in English and Spanish
- `es/es_topics_1-3.json` and `es/es_dir.json`: the Spanish topic pages and Flagstaff listings

After editing, the site is rebuilt with `python3 _build/build.py`. Ask Claude to do this and hand back the full folder. Vercel ignores the `_build` folder.

## Review before launch

- Health and safety content follows CDC, AAP, ACOG, NIH, and PSI guidance. It was checked by an independent AI fact-check on October 4, 2026, not by a clinician, and the About page says so.
- The Flagstaff listings were hand-gathered. Hours and phone numbers change, so recheck them about twice a year.
- State program names change now and then. The official national list is linked on every page that shows them.

This site shares information. It is not medical advice.
