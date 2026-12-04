# Crafted Efficiency Labs

A responsive, static website starter for publishing industrial engineering articles and open-source implementations. It is designed for GitHub Pages and requires no build system, package manager or backend.

## 1. Preview locally

Open `index.html` in a browser. For a local HTTP server, run this from the project directory:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## 2. Publish with GitHub Pages

1. Create a GitHub repository, for example `crafted-efficiency-labs`.
2. Copy the contents of this folder into the repository root (so `index.html` is at the root).
3. Commit and push to the `main` branch.
4. In GitHub, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch `main` and folder `/ (root)`, then Save.
7. Wait for the deployment. Your site will be available at the GitHub Pages URL shown in Settings → Pages.

For a user/organization site, the repository name must be `<username>.github.io`. For a project site, GitHub provides a URL like `https://<username>.github.io/<repository>/`.

## 3. Add an article

### Current starter approach
The homepage cards are data-driven from `assets/js/articles.js`. Add an object to `window.CEL_ARTICLES`:

```js
{
  slug: "my-new-case-study",
  title: "A practical industrial engineering case study",
  category: "Supply chain",
  date: "2026-12-15",
  readTime: "9 min read",
  excerpt: "A short summary of the problem and implementation.",
  image: "assets/images/article-inventory.svg",
  status: "preview"
}
```

The homepage currently presents article cards as previews. To publish full articles, create a dedicated HTML page under `articles/` (copy `articles/article-template.html`), replace its title and content, and link the card to that page. The template includes the shared stylesheet and a link back to the homepage.

When the article page is ready, set its record's `status` to `published` and add a `url` field such as `articles/my-new-case-study.html`. The card renderer can be extended to use that URL; for now, the template is ready for manual linking.

## 4. Suggested article structure

1. Engineering problem and operational context
2. Objectives, scope and assumptions
3. Data and input parameters (with source / synthetic-data note)
4. Mathematical or conceptual model
5. Open-source software and environment
6. Implementation (code, workbook, model or database)
7. Results, validation and sensitivity analysis
8. Limitations and practical recommendations
9. Reproduction instructions and downloadable files

## 5. Customize before launch

- Replace `hello@example.com` in `index.html` with your public contact address.
- Add your GitHub profile/repository URL to the footer.
- Update the About section with your final editorial positioning.
- Add real article content and replace the preview records.
- If you use a custom domain, configure it in GitHub Pages and add the required DNS records at your domain provider.
- Add a privacy notice if you later embed analytics, contact forms or third-party services.

## 6. Project structure

```text
crafted-efficiency-labs/
├── index.html
├── README.md
├── articles/
│   └── article-template.html
└── assets/
    ├── css/
    │   └── styles.css
    ├── js/
    │   ├── articles.js
    │   └── main.js
    └── images/
        ├── favicon.svg
        ├── brand-mark.svg
        ├── engineering-blueprint.svg
        ├── article-inventory.svg
        ├── article-scheduling.svg
        └── article-quality.svg
```

## Technical notes

- Static HTML, CSS and vanilla JavaScript; no dependencies.
- Relative asset paths are used so project pages under `/<repository>/` work.
- SVG assets are editable vector files and scale cleanly.
- The sample cards are clearly marked as content previews, not published articles.
