# nirodya.com

Personal site for Nirodya Pussadeniya — PhD researcher, explainable AI and human–machine trust.

Static HTML, CSS and ~60 lines of vanilla JS. No build step, no framework, no dependencies.

```
index.html                  the whole page
styles.css                  design system + layout
blog.css                    blog-only styles, built on the same tokens
main.js                     scroll reveal, nav hairline, scroll-spy (progressive enhancement)
blog/                       blog index + one folder per post (HTML, video, posters)
assets/
  portrait.jpg/.webp        hero portrait
  speaking.jpg/.webp        Google I/O Extended keynote
  og.jpg                    1200×630 social preview card
  favicon.svg
Nirodya_Pussadeniya_CV.pdf  linked from the hero and contact sections
robots.txt, sitemap.xml, CNAME
Images/                     original photo sources — gitignored, not deployed
```

## Local preview

```bash
python3 -m http.server 4321
```

Then open http://localhost:4321.

## Deploying

The site is plain static files, so any host works. Publish the repository root
(excluding `Images/`), with no build command.

**Cloudflare Pages / Netlify / Vercel** — connect the repo, leave the build command
empty, set the output directory to `/`, then add `nirodya.com` as a custom domain and
follow the DNS instructions each gives you.

**GitHub Pages** — push to a public repo, then Settings → Pages → deploy from branch
(`main`, `/root`). The `CNAME` file already contains `nirodya.com`; point an `ALIAS`/`A`
record at GitHub's IPs and a `CNAME` for `www` at `<user>.github.io`.

Whichever host you use, make sure HTTPS and the `www` → apex redirect are both on.

## Editing

Content lives directly in `index.html` — sections are commented and in page order.
Design tokens (colours, fonts, spacing) are the custom properties at the top of
`styles.css`; changing `--accent` or `--paper` re-themes the whole page.

Posts live in `blog/<slug>/index.html` with their media beside them. To add one,
copy an existing post folder, then add a card to `blog/index.html` and to the
Writing section of `index.html`.

## Visitor analytics

`analytics.js` is wired into every page but stays dormant until you configure it.
It sets no cookies and collects no personal data, so no consent banner is needed —
which matters for EU and UK readers. It also skips localhost and honours Do Not Track.

Pick one provider, paste the key at the top of `analytics.js`, commit, done.

**Cloudflare Web Analytics** — free, unlimited, no cookies. You do not need to move
your DNS to Cloudflare; the standalone JS beacon works on GitHub Pages.
1. dash.cloudflare.com → Analytics & Logs → Web Analytics → Add a site → `nirodya.com`
2. Copy the `token` value out of the snippet it shows you
3. In `analytics.js`: `provider: 'cloudflare'`, `cloudflareToken: '<token>'`

**GoatCounter** — free for personal use, open source, even lighter.
1. goatcounter.com → sign up, choose a subdomain (e.g. `nirodya`)
2. In `analytics.js`: `provider: 'goatcounter'`, `goatcounterSite: 'nirodya'`

To switch off again, set `provider: ''`.
