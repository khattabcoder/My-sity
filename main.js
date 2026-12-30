const link = ""; // ضع رابط التحميل هنا
const $ = id => document.getElementById(id);
$("download").onclick = () => {
  if (link) location.href = link;
  else $("msg").textContent = "رابط التحميل يُضاف قريباً.";
};

// تطبيقاتك: الاسم، التصنيف، الإصدار، الرابط
const apps = [
  { name: "تطبيق 1", cat: "أدوات", ver: "1.0", link: "" },
  { name: "تطبيق 2", cat: "ألعاب", ver: "2.1", link: "" },
  { name: "تطبيق 3", cat: "إنتاجية", ver: "1.4", link: "" },
  { name: "تطبيق 4", cat: "ألعاب", ver: "3.0", link: "" }
];

// نصوص الصفحات
const pages = {
  about: ["حول المتجر", [["رؤيتنا", "متجر appGold يجمع تطبيقاتك في مكان واحد."], ["ما يميزنا", "تصميم بسيط وبحث سريع."], ["التواصل", "اكتب طريقة التواصل هنا."]]],
  privacy: ["الخصوصية والأمان", [["بياناتك", "اكتب سياسة الخصوصية هنا."]]],
  terms: ["الشروط والأحكام", [["الاستخدام", "اكتب الشروط هنا."]]]
};

// زر المظهر
const sun = $("theme").innerHTML;
const moon = sun.replace(/d="[^"]*"/, 'd="M20 14A8 8 0 1110 4a7 7 0 0010 10z"');
$("theme").onclick = () => {
  const light = document.documentElement.classList.toggle("light");
  $("theme").innerHTML = light ? moon : sun;
};

// القائمة
const menu = $("menu");
function setMenu(open) {
  menu.hidden = !open;
  $("menuBtn").setAttribute("aria-expanded", open);
}
$("menuBtn").onclick = e => { e.stopPropagation(); setMenu(menu.hidden); };
document.addEventListener("click", () => setMenu(false));

// خلفية متحركة
const tiles = document.createElement("div");
tiles.className = "tiles";
for (let r = 0; r < 6; r++) {
  const row = document.createElement("div");
  for (let i = 0; i < 28; i++) {
    const t = document.createElement("i");
    t.style.setProperty("--h", ((r * 5 + i % 14) * 47) % 360);
    row.appendChild(t);
  }
  tiles.appendChild(row);
}
document.body.prepend(tiles);

// قائمة التطبيقات
let cat = "الكل";
function showApps() {
  const q = $("search").value.trim();
  const found = apps.filter(a => (cat === "الكل" || a.cat === cat) && a.name.includes(q));
  $("count").textContent = found.length + " تطبيق";
  $("list").innerHTML = found.map(a => `<li><i></i><div><b>${a.name}</b><small>${a.cat} • v${a.ver}</small></div><button data-link="${a.link}">عرض</button></li>`).join("");
}
["الكل", ...new Set(apps.map(a => a.cat))].forEach(c => {
  const b = document.createElement("button");
  b.textContent = c;
  b.className = c === cat ? "on" : "";
  b.onclick = () => {
    cat = c;
    [...$("chips").children].forEach(x => x.className = x === b ? "on" : "");
    showApps();
  };
  $("chips").appendChild(b);
});
$("search").oninput = showApps;
$("list").onclick = e => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.link) location.href = b.dataset.link;
  else b.textContent = "قريباً";
};
showApps();

// التنقل بين الصفحات
function route() {
  const name = location.hash.slice(1);
  const id = name === "apps" ? "apps" : pages[name] ? "info" : "home";
  document.querySelectorAll(".view").forEach(v => v.hidden = v.id !== id);
  tiles.hidden = id !== "home";
  if (id === "info") {
    const [title, list] = pages[name];
    document.querySelector("#info .title").textContent = title;
    $("sections").innerHTML = list.map(([t, d], i) => `<div class="card"><h3>${i + 1}. ${t}</h3><p>${d}</p></div>`).join("");
  }
  scrollTo(0, 0);
}
addEventListener("hashchange", route);
route();

// ظهور البطاقات عند التمرير
const watcher = new IntersectionObserver(items => items.forEach(x => {
  if (x.isIntersecting) x.target.classList.add("seen");
}));
document.querySelectorAll("#home .card").forEach(c => { c.classList.add("reveal"); watcher.observe(c); });

// خلفية الأيقونات خلف البطاقات حتى يظهر الملمس الزجاجي
const glass = document.createElement("div");
glass.className = "glass";
const cards = document.querySelectorAll("#home .card");
cards[0].before(glass);
glass.append(...cards);
const behind = tiles.cloneNode(true);
behind.hidden = false;
[...behind.children].forEach(row => behind.appendChild(row.cloneNode(true)));
glass.prepend(behind);

// زر البطاقة يصعد عند الضغط، وينزل عند الضغط على زر بطاقة أخرى
const icons = glass.querySelectorAll(".card span");
icons.forEach(icon => {
  icon.setAttribute("role", "button");
  icon.tabIndex = 0;
  icon.setAttribute("aria-label", icon.parentElement.querySelector("h3").textContent);
  icon.setAttribute("aria-pressed", "false");
  icon.onclick = () => {
    const up = !icon.classList.contains("up");
    icons.forEach(x => {
      const on = x === icon && up;
      x.classList.toggle("up", on);
      x.setAttribute("aria-pressed", on);
    });
  };
  icon.onkeydown = e => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); icon.click(); }
  };
});
