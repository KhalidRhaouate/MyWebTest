(() => {
  const grid = document.querySelector("#article-grid");
  const filterRow = document.querySelector("#filter-row");
  const empty = document.querySelector("#empty-state");
  const articles = window.CEL_ARTICLES || [];
  if (!grid || !filterRow) return;

  const categories = ["All topics", ...new Set(articles.map(a => a.category))];
  let active = "All topics";

  function renderFilters() {
    filterRow.innerHTML = categories.map(category =>
      `<button class="filter-chip ${category === active ? "active" : ""}" type="button" data-category="${category}">${category}</button>`
    ).join("");
    filterRow.querySelectorAll("button").forEach(button => {
      button.addEventListener("click", () => {
        active = button.dataset.category;
        renderFilters();
        renderArticles();
      });
    });
  }

  function renderArticles() {
    const visible = articles.filter(a => active === "All topics" || a.category === active);
    empty.hidden = visible.length !== 0;
    grid.innerHTML = visible.map(article => `
      <article class="article-card">
        <div class="article-art"><img src="${article.image}" alt="" loading="lazy"></div>
        <div class="article-body">
          <div class="article-meta"><span>${article.category}</span><span>${article.readTime}</span></div>
          <h3>${article.title}</h3>
          <p>${article.excerpt}</p>
          <span class="article-read">${article.status === "published" ? "Read article ↗" : "Article in preparation"}</span>
        </div>
      </article>`).join("");
  }

  document.querySelector("#clear-filters")?.addEventListener("click", event => {
    event.preventDefault();
    active = "All topics";
    renderFilters();
    renderArticles();
  });

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  menuButton?.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
  nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  }));
  document.querySelector("#year").textContent = new Date().getFullYear();
  renderFilters();
  renderArticles();
})();
