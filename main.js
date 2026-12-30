const link = ""; // ضع رابط التحميل هنا
document.getElementById("download").onclick = () => {
  if (link) location.href = link;
  else document.getElementById("msg").textContent = "رابط التحميل يُضاف قريباً.";
};
document.getElementById("theme").onclick = () =>
  document.documentElement.classList.toggle("light");

// مربعات الخلفية (لاحقاً تبدلها بصور تطبيقاتك)
const tiles = document.createElement("div");
tiles.className = "tiles";
for (let i = 0; i < 60; i++) {
  const t = document.createElement("i");
  t.style.setProperty("--h", (i * 47) % 360);
  tiles.appendChild(t);
}
document.body.prepend(tiles);

// القائمة
const menu = document.getElementById("menu");
const menuBtn = document.getElementById("menuBtn");
function setMenu(open) {
  menu.hidden = !open;
  menuBtn.setAttribute("aria-expanded", open);
}
menuBtn.onclick = e => { e.stopPropagation(); setMenu(menu.hidden); };
document.addEventListener("click", () => setMenu(false));

// صفحات القائمة: غيّر النصوص هنا
const pages = {
  privacy: ["الخصوصية والأمان", "اكتب سياسة الخصوصية هنا."],
  about: ["حول", "APPGold متجر تطبيقات للآيفون."],
  terms: ["الشروط والأحكام", "اكتب الشروط هنا."]
};
const page = document.getElementById("page");
menu.querySelectorAll("[data-page]").forEach(b => b.onclick = () => {
  const [title, text] = pages[b.dataset.page];
  page.querySelector("h3").textContent = title;
  page.querySelector("p").textContent = text;
  page.showModal();
});
page.querySelector("button").onclick = () => page.close();
