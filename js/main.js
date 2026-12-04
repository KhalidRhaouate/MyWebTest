/* ============================================================
   js/main.js — Home page logic: render cards, filter, search
   ============================================================ */

const tagBar = document.getElementById("tag-bar");
const cardsEl = document.getElementById("article-cards");
const searchEl = document.getElementById("search");
const emptyMsg = document.getElementById("empty-msg");

let activeTag = "All";

function allTags() {
  const tags = new Set();
  ARTICLES.forEach((a) => a.tags.forEach((t) => tags.add(t)));
  return ["All", ...[...tags].sort()];
}

function renderTagBar() {
  tagBar.innerHTML = "";
  allTags().forEach((tag) => {
    const b = document.createElement("button");
    b.className = "tag-btn" + (tag === activeTag ? " active" : "");
    b.textContent = tag;
    b.addEventListener("click", () => {
      activeTag = tag;
      renderTagBar();
      renderCards();
    });
    tagBar.appendChild(b);
  });
}

function renderCards() {
  const q = (searchEl?.value || "").trim().toLowerCase();
  const list = ARTICLES.filter((a) => {
    const matchTag = activeTag === "All" || a.tags.includes(activeTag);
    const matchSearch =
      !q ||
      a.title.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q) ||
      a.tags.some((t) => t.toLowerCase().includes(q));
    return matchTag && matchSearch;
  });

  cardsEl.innerHTML = "";
  emptyMsg.classList.toggle("hidden", list.length > 0);

  list.forEach((a) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <img src="${a.image}" alt="" class="card-img" loading="lazy" />
      <div class="card-body">
        <div class="card-meta"><span>${a.date}</span><span>${a.readTime} read</span></div>
        <h3>${a.title}</h3>
        <p>${a.excerpt}</p>
        <div class="card-tags">${a.tags.map((t) => `<span class="chip">${t}</span>`).join("")}</div>
        <a class="read" href="article.html?id=${encodeURIComponent(a.id)}">Read article →</a>
      </div>`;
    cardsEl.appendChild(card);
  });
}

/* Mobile navigation */
const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("main-nav");
if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
  nav.querySelectorAll("a").forEach((l) =>
    l.addEventListener("click", () => nav.classList.remove("open"))
  );
}

/* Footer year */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* Init */
if (tagBar && cardsEl) {
  renderTagBar();
  renderCards();
  searchEl?.addEventListener("input", renderCards);
}
