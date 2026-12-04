# OpenIE Lab
Static site (HTML/CSS/JS) for industrial engineering articles with open-source implementations.

## Add an article
1. Copy `articles/_template.html`, rename it, write your content.
2. Add an entry at the top of `ARTICLES` in `assets/js/data.js`.
3. Commit and push.

## Deploy
Repo Settings → Pages → Deploy from branch → `main` / root.
Edit `SITE.repo` in `assets/js/data.js`. For a project site (not `username.github.io`), change the absolute links in `404.html` to your repo path.
