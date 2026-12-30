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
  privacy: ["الخصوصية والأمان", []],
  terms: ["الشروط والأحكام", [["الاستخدام", "اكتب الشروط هنا."]]]
};

// صفحة الخصوصية والأمان: [الأيقونة، العنوان، المقدمة، النقاط]
const privacy = [
  ["M4 4h16v7H4zM4 13h16v7H4zM7 7.5h.01M7 16.5h.01", "خالية تماماً من الخوادم الوسيطة", "التطبيقات التي نوفرها عبر متجر appGold مصممة للاتصال المباشر بخوادم خدماتها الأصلية:", [
    "<b>انعدام البروكسي (No Proxy):</b> لا تمر بيانات اتصالك أو نشاطك بأي سيرفرات وسيطة تابعة لنا أو لطرف ثالث.",
    "<b>عدم اعتراض البيانات:</b> لا نقوم بالتنصت على حزم البيانات أو فك تشفير اتصالاتك المشفرة (SSL/TLS)."]],
  ["M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6zM4 4l16 16", "لا تتبع ولا تجسس على الإطلاق", "نحن نحترم خصوصية المستخدم وحقه الكامل في استخدام أجهزته بحرية وأمان:", [
    "<b>عدم تتبع النشاط:</b> لا تتضمن تطبيقاتنا أي مكتبات تتبع إعلاني خفي أو أدوات مراقبة لسلوك المستخدم.",
    "<b>الصلاحيات الصارمة:</b> التطبيقات لا تطلب أو تصل إلى أي صلاحيات تتجاوز ما هو ضروري لتشغيل ميزات التطبيق ذاته."]],
  ["M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6zM9 12l2 2 4-4", "خالية من الفيروسات والبرمجيات الخبيثة", "", [
    "<b>فحص دوري وصارم:</b> تخضع جميع ملفات IPA لفحص أمني آلي ويدوي قبل اعتمادها ورفعها للمتجر لضمان سلامتها التامة.",
    "<b>تكامل نظام iOS:</b> التثبيت يتم عبر آلية التوقيع والشهادات الرسمية المعترف بها في نظام iOS، والتي تحافظ على حماية العزل (Sandbox) الخاصة بكل تطبيق."]],
  ["M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 017 0v3", "بياناتك في جهازك ولا تغادره أبداً", "كل ما تحفظه أو تستخدمه داخل التطبيقات، من صور أو مستندات أو محادثات، يتم حفظه محلياً في الذاكرة التخزينية لجهازك:", [
    "نحن لا نقوم برفع أو مزامنة أي بيانات خاصة أو ملفات شخصية إلى خوادم المتجر.",
    "حذف التطبيق من جهازك يؤدي إلى حذف كامل بياناته المحلية المرتبطة به."]],
  ["M7 3h10v18H7zM12 17.5h.01", "شفافية تسجيل الجهاز (UDID)", "البيانات الوحيدة التي يتم جمعها أثناء تثبيت ملف التعريف الأولي هي:", [
    "معرّف الجهاز الفريد (UDID) وطراز الجهاز (مثل iPhone 16 Pro) وإصدار النظام.",
    "هذه البيانات مطلوبة حصراً من قِبل نظام Apple لتسجيل جهازك وتوقيع الشهادات المناسبة له، ولا يتم بيعها أو مشاركتها مع أي جهة خارجية."]]
];
const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
function showPrivacy() {
  $("sections").innerHTML = privacy.map(([icon, t, intro, items], i) => `<div class="card"><div class="head"><i>${svg(icon)}</i><h3>${i + 1}. ${t}</h3></div>${intro ? `<p>${intro}</p>` : ""}<ul>${items.map(x => `<li>${x}</li>`).join("")}</ul></div>`).join("");
}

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
    $("info").classList.toggle("privacy", name === "privacy");
    if (name === "privacy") showPrivacy();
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

// بطاقة واحدة مرفوعة: الضغط على بطاقة ثانية ينزل الأولى
const cards = document.querySelectorAll("#home .card");
cards.forEach(card => card.onclick = () => {
  const up = !card.classList.contains("up");
  cards.forEach(x => x.classList.toggle("up", x === card && up));
});
