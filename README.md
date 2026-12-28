# Haydar E Karrar — Author Website

Static site. No server, no database, no login, no plugins, no trackers. Nothing to break into.

## Put it live on GitHub Pages (free, about 5 minutes)

1. Make a GitHub account (or log in). **Turn on two-factor authentication first:** Settings > Password and authentication. Your GitHub login is now the only real way into this site, so lock it down.
2. Create a new repository named exactly `YOURUSERNAME.github.io` and set it to Public.
3. Click **Add file > Upload files**. Drag in everything inside this folder (index.html, 404.html, css, js, assets, .well-known, .nojekyll, robots.txt, _headers). Click **Commit changes**.
4. Go to **Settings > Pages**. Source: *Deploy from a branch*. Branch: `main`, folder `/ (root)`. Save.
5. Wait 1 to 2 minutes. Your site is live at `https://YOURUSERNAME.github.io`
6. On the same Pages screen tick **Enforce HTTPS**.

Tip: hidden files like `.nojekyll` and `.well-known` may not show when you drag from your phone. The site still works without them.

## Change anything

Open `js/config.js` on GitHub, tap the pencil icon, edit, then **Commit changes**. The site updates in about a minute.

- **Bio, skills, tagline:** top of the file
- **Add email or socials:** fill the `contact` section. Empty ones stay hidden
- **Buy cards in Contact:** made automatically from the `links` of every book
- **Daastan link:** paste it in `daastan: ""`
- **Latest release:** change `latestBook` (1 is the first book in the list, 2 the second). That book comes right after your name, the others follow
- **New cover for an upcoming book:** upload the image into `assets/img`, then put its path in `cover: ""` for that book in `upcoming`. It replaces the blurred teaser
- **Book released:** set `latestBook` to its number and move it from `upcoming` up into `books` (copy the When Love Meets Duty block as a template). Every book in `books` gets its own 3D section
- **Turn off the intro or code rain:** set `bootSequence` or `codeRain` to `false`

## Custom domain later

Buy the domain, then in **Settings > Pages > Custom domain** type it in and follow GitHub's DNS steps. Also put it in `domain: ""` inside config.js.

## What keeps it safe

- Content Security Policy blocks any script that isn't one of the site's own files, so injected code can't run
- No third-party scripts, fonts, analytics or cookies
- All text from config is written as plain text, never as HTML
- External links open with `noopener noreferrer`
- Refuses to load inside another site's frame (clickjacking guard)
- `_headers` adds HSTS, X-Frame-Options and more if you ever move to Netlify or Cloudflare Pages

The weakest point of any static site is the account that hosts it. Use a strong unique password and 2FA on GitHub.
