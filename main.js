const link = ""; // ضع رابط التحميل هنا
const $ = id => document.getElementById(id);
$("download").onclick = () => {
  if (link) location.href = link;
  else $("msg").textContent = "رابط التحميل يُضاف قريباً.";
};

// التطبيقات تُجلب من قوائم Apple الرسمية للأكثر تحميلاً
const country = "iq"; // متجر العراق
let apps = [];
let loading = true;
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
async function chart(genre) {
  const res = await fetch(`https://itunes.apple.com/${country}/rss/topfreeapplications/limit=50${genre}/json`);
  const data = await res.json();
  return [].concat(data.feed.entry || []).map(x => ({
    name: x["im:name"].label,
    dev: x["im:artist"].label,
    cat: x.category.attributes["im:id"] === "6014" ? "ألعاب" : "تطبيقات",
    icon: x["im:image"].at(-1).label,
    link: x.id.label
  }));
}

// نصوص الصفحات
const pages = {
  about: ["حول المتجر", []],
  privacy: ["الخصوصية والأمان", []],
  terms: ["الشروط والأحكام", []]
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
function showDoc(data) {
  $("sections").innerHTML = data.map(([icon, t, intro, items, extra = "", top = ""], i) => `<div class="card"><div class="head"><i>${svg(icon)}</i><h3>${i + 1}. ${t}</h3></div>${top}${intro ? `<p>${intro}</p>` : ""}<ul>${items.map(x => `<li>${x}</li>`).join("")}</ul>${extra}</div>`).join("");
}

const contact = `<a class="contact" href="https://t.me/khattabdev" target="_blank" rel="noopener"><i><svg viewBox="0 0 24 24" fill="currentColor"><path d="M21 4L2.5 11.3l5.5 2 2 6 3-3.500 4.800 3.500zM9 13l8-5-6.500 6.500-.500 3z" fill-rule="evenodd"/></svg></i><span><b dir="ltr">@khattabdev</b><small>الإدارة والدعم الرسمي</small></span></a>`;

// صفحة حول المتجر
const about = [
  ["M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z", "رؤيتنا ورسالتنا", "تم بناء متجر <b>appGold</b> لتقديم أفضل وأحدث تجربة ممكنة لمستخدمي نظام iOS. نوفر بيئة سحابية متطورة تتيح لك تثبيت تطبيقاتك المفضلة وتطبيقات البلس والأدوات الاحترافية مباشرة على جهازك دون الحاجة لجهاز كمبيوتر أو كسر حماية (Jailbreak).", [],
    "<p>نلتزم بأعلى معايير الأمان وسرعة الإنجاز، مع تقديم واجهة مستخدم سلسة مصممة وفق أحدث إرشادات تصميم Apple لتمنحك شعور التطبيقات الأصلية.</p>"],
  ["M4 5h7v14H4zM13 5h7v14h-7z", "ما الذي يميز متجر appGold؟", "", [
    "<b>تكرار التطبيقات (Duplicate Apps):</b> إمكانية استنساخ التطبيقات بهويات مستقلة بالكامل، مما يتيح لك فتح أكثر من حساب في التطبيق نفسه وبشكل متزامن.",
    "<b>التوقيع الفوري (Instant Signing):</b> خوارزمية توقيع وتثبيت سحابية فائقة السرعة تُعد تطبيقاتك في ثوانٍ معدودة.",
    "<b>تخصيص كامل:</b> حرية تغيير أسماء التطبيقات وأيقوناتها ومعرفاتها (Bundle IDs) قبل التثبيت.",
    "<b>مكتبة متجددة:</b> تشكيلة واسعة تضم أحدث تطبيقات التصميم، التواصل الاجتماعي بلس، ألعاب حصرية، وأدوات إنتاجية."]],
  ["M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6zM9 12l2 2 4-4", "التزامنا التام بالأمان والخصوصية", "نحن في appGold نعتبر خصوصيتك وأمان جهازك خطاً أحمر. تطبيقاتنا خالية تماماً من الخوادم الوسيطة، لا تجمع أي بيانات شخصية، ولا تتتبع نشاطك. كما يتم فحص الحزم بدقة لضمان خلوها من أي برمجيات ضارة.", []],
  ["M9 4a4 4 0 100 8 4 4 0 000-8zM2 20c0-7 14-7 14 0M16 4.5a3.5 3.5 0 010 7M18 14.5c2.5.5 4 2.5 4 5.500", "فريق العمل والتواصل الرسمي", "فريقنا يعمل بشكل مستمر على صيانة وتحديث التطبيقات وإضافة كل ما هو جديد ومميز لخدمتكم:", [],
    contact]
];

// صفحة الشروط والأحكام
const terms = [
  ["M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v6M12 17h.01", "سياسة الاشتراك والتطبيقات الفردية",
    "", [
    "<b>الاشتراكات الشهرية داخل التطبيقات:</b> بعض التطبيقات تتطلب اشتراكاً شهرياً مستقلاً أو مفاتيح ترخيص خاصة بمطوري تلك الإضافات (مثل اشتراكات سناب بلس الشهرية). متجر appGold غير مسؤول عن دفع أو توفير هذه الاشتراكات الخارجية، واشتراك المتجر يغطي التوقيع والتثبيت فقط.",
    "تحديثات التطبيقات وتوافرها يعتمد على المطورين الخارجيين، ولا نضمن استمرار عمل أي تطبيق طرف ثالث بشكل دائم في حال توقف مطوره عن دعمه."], "",
    `<div class="warn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4l9 16H3zM12 10v4M12 17h.01"/></svg><div><b>تنبيه صريح ومهم:</b> لا نقبل اشتراك أي مستخدم بهدف الحصول على تطبيق واحد بعينه. اشتراكك يمنحك حق الوصول للمنصة وكافة مكتبة التطبيقات المتاحة كباقة متكاملة.</div></div>`],
  ["M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z", "طبيعة الخدمة وشهادات المطورين", "متجر appGold يقدم خدمة توقيع وتثبيت تطبيقات iOS بصيغة IPA باستخدام شهادات مطورين خاصة تابعة لـ Apple:", [
    "<b>ارتباط الجهاز:</b> الاشتراك مرتبط بجهاز واحد محدد عبر معرّف الجهاز (UDID)، ولا يمكن نقل الاشتراك إلى جهاز آخر بعد التفعيل.",
    "<b>مدة الخدمة:</b> يستمر الاشتراك للفترة الزمنية المحددة في الباقة المعتمدة ويبدأ من تاريخ تفعيل الشهادة.",
    "<b>استقرار الخدمة:</b> نحرص دائماً على توفير أعلى درجات الاستقرار للشهادات لضمان عمل تطبيقاتك دون انقطاع."]],
  ["M20 12a8 8 0 11-3-6.200M20 3v5h-5", "سياسة التعويض في حال إغلاق الشهادة", "في حال قامت شركة Apple بإلغاء أو حظر الشهادة قبل انتهاء فترة الاشتراك:", [
    "<b>الضمان والتعويض:</b> يلتزم المتجر بتقديم شهادة بديلة مجانية للعميل وفق شروط الضمان المعتمدة في باقته.",
    "<b>فترة المعالجة:</b> إصدار الشهادة البديلة يخضع للإجراءات الزمنية لخوادم Apple المعتمدة، ويتم إشعار المستخدم فور جاهزية الشهادة الجديدة.",
    "الضمان لا يغطي حالات تغيير الجهاز، أو بيعه، أو فرمتته بطريقة تغير المعرفات، أو إساءة الاستخدام."]],
  ["M3 6h18v12H3zM3 10h18", "سياسة الاسترجاع المالي", "", [
    "نظراً لأن تسجيل وتفعيل معرّف الجهاز (UDID) على حسابات Apple Developer يتطلب دفع رسوم رسمية غير قابلة للاسترداد من شركة Apple فور إتمام التسجيل، فإن <b>رسوم الاشتراك غير قابلة للاسترجاع</b> بعد تفعيل الشهادة للجهاز.",
    "يرجى التأكد من رغبتك بالاشتراك وقراءة الشروط والأحكام كاملاً قبل إتمام الدفع."]],
  ["M4 5h16v11H9l-5 4z", "الدعم الفني والتواصل الرسمي", "نوفر دعماً فنياً للمشتركين طوال مدة اشتراكهم الفعّال. التعامل بين فريق العمل والعميل مبني دائماً على الاحترام والتقدير المتبادل.", [], contact]
];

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
    row.appendChild(t);
  }
  tiles.appendChild(row);
}
document.body.prepend(tiles);

// قائمة التطبيقات
let cat = "الكل";
function showApps() {
  const q = $("search").value.trim().toLowerCase();
  const found = apps.filter(a => (cat === "الكل" || a.cat === cat) && a.name.toLowerCase().includes(q));
  $("count").textContent = loading ? "جارِ التحميل..." : apps.length ? found.length + " تطبيق" : "تعذر تحميل القائمة، حدّث الصفحة.";
  $("list").innerHTML = found.map(a => `<li><img src="${esc(a.icon)}" alt="" loading="lazy"><div><b dir="auto">${esc(a.name)}</b><small>${a.cat} • ${esc(a.dev)}</small></div><a href="${esc(a.link)}" target="_blank" rel="noopener">عرض</a></li>`).join("");
}
["الكل", "ألعاب", "تطبيقات"].forEach(c => {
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
showApps();
Promise.allSettled([chart(""), chart("/genre=6014")]).then(results => {
  const all = results.flatMap(r => r.status === "fulfilled" ? r.value : []);
  apps = [...new Map(all.map(a => [a.link, a])).values()];
  loading = false;
  showApps();
  // أيقونات حقيقية في الخلفية المتحركة
  if (apps.length >= 14) tiles.querySelectorAll("i").forEach((t, n) => {
    const a = apps[(Math.floor(n / 28) * 14 + n % 14) % apps.length];
    t.innerHTML = `<img src="${esc(a.icon)}" alt="">`;
  });
});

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
    const doc = { privacy: [privacy, "سياسة الخصوصية ومعايير الأمان في appGold"], about: [about, "تعرف أكثر على منصة appGold ومميزاتها"], terms: [terms, "شروط وأحكام استخدام متجر appGold"] }[name];
    $("info").classList.toggle("doc", !!doc);
    if (doc) {
      showDoc(doc[0]);
      document.querySelector("#info .badge span").textContent = title;
      document.querySelector("#info .badge path").setAttribute("d", { privacy: "M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z", about: "M12 3a9 9 0 100 18 9 9 0 000-18zM12 11v6M12 7h.01", terms: "M6 3h9l4 4v14H6zM14 3v5h5" }[name]);
      document.querySelector("#info .intro p").textContent = doc[1];
    }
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
