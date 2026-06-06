# Mama Shepherd

A warm, locally-curated web app for mothers in the early days, built for Shepherd of the Hill church in Flagstaff, Arizona.

It offers plain answers vetted against CDC and AAP guidance, a hand-checked directory of real Coconino County resources, and a quiet faith layer. A companion to its sister site, MOEx (ilovemoe.com), for families further down the trail.

## What's in this folder

| File | What it is |
|------|-----------|
| `index.html` | The entire app. One self-contained file, no build step. |
| `404.html` | A gentle "page not found" screen. |
| `favicon.svg`, `favicon-32.png`, `favicon-180.png`, `favicon-512.png` | Site icons. |
| `og-image.png` | The preview image shown when the link is shared. |
| `site.webmanifest` | Lets the app be saved to a phone home screen. |
| `robots.txt`, `sitemap.xml` | Help search engines find the site. |
| `vercel.json` | Hosting and security settings. |

## How to put it online

Follow the separate deployment runbook (`Mama_Shepherd_Deployment_Runbook.docx`). In short: upload this whole folder to a GitHub repository, then connect that repository to Vercel. Vercel serves the files as-is; there is nothing to build.

## How to update the app later

Replace `index.html` with a new version and commit the change. Vercel updates the live site automatically within about a minute.

## A note on the address

The meta tags and sitemap currently use `https://mamashepherd.org` as a placeholder. If the final web address is different, update it in `index.html` (the lines with `og:url`, `og:image`, and `canonical`), in `robots.txt`, and in `sitemap.xml`.

## Important

This app shares information. It is not medical advice. Scripture, church offerings, and directory phone numbers should be reviewed by the church before launch.
