/* ============================================================
   js/article.js — Article detail page renderer
   Reads ?id= from the URL and renders the matching article.
   ============================================================ */

(function () {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const container = document.getElementById("article-body");
  const article = ARTICLES.find((a) => a.id === id);

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  if (!article) {
    container.innerHTML =
      '<p class="empty-msg">Article not found. <a href="index.html#articles">Back to all articles</a>.</p>';
    return;
  }

  document.title = `${article.title} — OpenIE Hub`;

  container.innerHTML = `
    <div class="card-meta"><span>${article.date}</span><span>${article.readTime} read</span></div>
    <h1>${article.title}</h1>
    <div class="card-tags" style="margin-bottom:18px">
      ${article.tags.map((t) => `<span class="chip">${t}</span>`).join("")}
    </div>
    <img src="${article.image}" alt="" class="article-cover" />
    ${article.body}
    <div class="repo-cta">
      💻 <strong>Full code:</strong> the complete, runnable implementation is available on
      GitHub at <a href="${article.repo}" target="_blank" rel="noopener">${article.repo.replace("https://", "")}</a>.
      Clone it, run it, and adapt it to your own process.
    </div>`;
})();
