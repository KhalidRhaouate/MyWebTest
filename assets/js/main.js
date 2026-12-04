(function(){
const root=document.body.dataset.root||"";
const page=document.body.dataset.page||"";
const saved=localStorage.getItem("theme");
if(saved)document.documentElement.dataset.theme=saved;
else if(matchMedia("(prefers-color-scheme: dark)").matches)document.documentElement.dataset.theme="dark";

const link=(h,t,k)=>`<a href="${root}${h}"${page===k?' aria-current="page"':""}>${t}</a>`;
document.getElementById("header").innerHTML=`<header class="site-header"><div class="wrap">
<a class="brand" href="${root}index.html"><img src="${root}assets/images/logo.svg" alt="">${SITE.name}</a>
<nav>${link("index.html","Home","home")}${link("articles.html","Articles","articles")}${link("about.html","About","about")}
<button id="theme" aria-label="Toggle dark mode">◐</button></nav></div></header>`;
document.getElementById("footer").innerHTML=`<footer><div class="wrap">© ${new Date().getFullYear()} ${SITE.name}. Code under MIT license, articles under CC BY 4.0. <a href="${SITE.repo}">Source on GitHub</a></div></footer>`;
document.getElementById("theme").onclick=()=>{
 const d=document.documentElement.dataset.theme==="dark"?"light":"dark";
 document.documentElement.dataset.theme=d;localStorage.setItem("theme",d);};

const card=a=>`<article class="card"><div class="meta">${a.date} · ${a.tag}</div><h3><a href="${root}${a.slug}">${a.title}</a></h3><p>${a.summary}</p></article>`;
const latest=document.getElementById("latest");
if(latest)latest.innerHTML=ARTICLES.slice(0,3).map(card).join("");

const list=document.getElementById("list");
if(list){
 const tags=[...new Set(ARTICLES.map(a=>a.tag))];let tag="",q="";
 const chips=document.getElementById("chips");
 chips.innerHTML=["All",...tags].map((t,i)=>`<button class="chip" aria-pressed="${i===0}" data-t="${i?t:""}">${t}</button>`).join("");
 const draw=()=>{const r=ARTICLES.filter(a=>(!tag||a.tag===tag)&&(a.title+a.summary+a.tag).toLowerCase().includes(q));
  list.innerHTML=r.length?r.map(card).join(""):'<p class="empty">No article matches. Try another keyword.</p>';};
 chips.onclick=e=>{const b=e.target.closest(".chip");if(!b)return;tag=b.dataset.t;
  chips.querySelectorAll(".chip").forEach(c=>c.setAttribute("aria-pressed",c===b));draw();};
 document.getElementById("search").oninput=e=>{q=e.target.value.toLowerCase();draw();};
 draw();
}

document.querySelectorAll(".article pre").forEach(p=>{
 const w=document.createElement("div");w.className="pre-wrap";p.replaceWith(w);w.appendChild(p);
 const b=document.createElement("button");b.className="copy";b.textContent="Copy";
 b.onclick=()=>navigator.clipboard.writeText(p.innerText).then(()=>{b.textContent="Copied";setTimeout(()=>b.textContent="Copy",1500)});
 w.appendChild(b);
});
})();
