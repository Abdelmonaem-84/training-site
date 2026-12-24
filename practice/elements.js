// ===========================================================================
// ساحة العناصر: each entry of CARDS is one card.
//   title  what it is        html  the thing itself        start  what makes it work
// The sentences that test a card are in elements_tests.js, under the same title:
// the page shows them closed, and tc_builder/practice.py saves them as ready tests.
// ===========================================================================
const by = id => document.getElementById(id);
const say = (id, text) => { by(id).textContent = text; };

const CARDS = [
  { title: "مربعات من غير عنوان مربوط",
    // the words are only beside the box: no <label>
    html: `<div><input type="checkbox" data-testid="news"> النشرة الأسبوعية<br><input type="checkbox" data-testid="mail" checked> رسائل البريد<br><input type="checkbox" data-testid="sms"> رسائل الجوال</div>` },

  { title: "عنوان مربوط بخانة غلط",
    // the code ties «البريد» to the salary field; the eye sees it beside its own
    html: `<div class="line"><label for="w_name">الاسم</label><input id="w_name" data-testid="w-name"></div><div class="line"><label for="w_pay">البريد</label><input id="w_mail" data-testid="w-mail"></div><div class="line"><label>الراتب</label><input id="w_pay" data-testid="w-pay"></div>` },

  { title: "قائمة عادية وقائمة مصممة",
    html: `<label class="field"><span>المدينة</span><select data-testid="city"><option value="">اختر</option><option>الرياض</option><option>جدة</option><option>الخبر</option></select></label>
      <div class="field"><span id="d_name">نوع الاشتراك</span><div class="drop"><button class="btn" type="button" id="d_btn" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="d_name" data-testid="plan">اختر</button><ul id="d_list" role="listbox" hidden><li role="option">يومي</li><li role="option">شهري</li><li role="option">سنوي</li></ul></div><p class="result" id="d_out"></p></div>`,
    start(){ const open = on => { by("d_list").hidden = !on; by("d_btn").setAttribute("aria-expanded", on); }; by("d_btn").onclick = () => open(by("d_list").hidden);
      by("d_list").onclick = e => { by("d_btn").textContent = e.target.textContent; say("d_out", "اخترت: " + e.target.textContent); open(false); }; } },

  { title: "زر بيشتغل بعد شوية",
    html: `<button class="btn" id="b_start" data-testid="review">ابدأ المراجعة</button> <button class="btn main" id="b_end" data-testid="approve" disabled>اعتماد نهائي</button><p class="result" id="b_out"></p>`,
    start(){ by("b_start").onclick = () => { by("b_out").innerHTML = '<span class="spin"></span>'; setTimeout(() => { by("b_out").textContent = ""; by("b_end").disabled = false; }, 2500); }; by("b_end").onclick = () => say("b_out", "تم الاعتماد النهائي"); } },

  { title: "كلام بيظهر ويختفي بسرعة",
    // the message stays one second only
    html: `<button class="btn" id="t_go" data-testid="draft">احفظ المسودة</button><p class="result" id="t_out"></p>`,
    start(){ by("t_go").onclick = () => setTimeout(() => { const d = document.createElement("span"); d.textContent = "المسودة اتحفظت"; by("t_out").append(d); setTimeout(() => d.remove(), 1000); }, 400); } },

  { title: "ضغطتين وكليك يمين",
    html: `<div class="task" id="m_box" data-testid="report" tabindex="0" style="cursor:pointer">عنوان التقرير</div><p class="result" id="m_out"></p>`,
    start(){ by("m_box").ondblclick = () => say("m_out", "وضع التعديل"); by("m_box").oncontextmenu = e => { e.preventDefault(); say("m_out", "نسخ الرابط"); }; } },

  { title: "كلام بيظهر لما الماوس يقف عليه",
    html: `<div class="tip" data-testid="tip"><b tabindex="0">سياسة الإجازات</b><span>30 يوم في السنة</span></div>` },

  { title: "سحب وإفلات",
    html: `<div class="board"><div class="col" id="k_todo"><b>جديد</b><div class="task" draggable="true" id="k_a" data-testid="task-a">كتابة التقرير</div><div class="task" draggable="true" id="k_b" data-testid="task-b">مراجعة العقد</div></div><div class="col" id="k_done" data-testid="done"><b>تم</b></div></div><p class="result" id="k_out">المهام المنتهية: 0</p>`,
    start(){ for (const t of [by("k_a"), by("k_b")]) t.ondragstart = e => e.dataTransfer.setData("text/plain", t.id);
      for (const c of [by("k_todo"), by("k_done")]){ c.ondragover = e => e.preventDefault(); c.ondrop = e => { e.preventDefault(); c.append(by(e.dataTransfer.getData("text/plain"))); say("k_out", "المهام المنتهية: " + by("k_done").querySelectorAll(".task").length); }; } } },

  { title: "رسالة من المتصفح",
    html: `<button class="btn del" id="a_go" data-testid="unsubscribe">إلغاء الاشتراك</button><p class="result" id="a_out"></p>`,
    start(){ by("a_go").onclick = () => say("a_out", confirm("متأكد إنك عايز تلغي؟") ? "الاشتراك اتلغى" : "الاشتراك لسه شغال"); } },

  { title: "صفوف أسماؤها قريبة من بعض",
    html: `<div class="scroll"><table data-testid="orders"><thead><tr><th>الطلب</th><th>الحالة</th><th></th></tr></thead><tbody id="r_body">${["طلب 101", "طلب 10", "طلب 100"].map(n => `<tr><td>${n}</td><td>جديد</td><td><button class="btn small">اعتماد</button></td></tr>`).join("")}</tbody></table></div>`,
    start(){ by("r_body").onclick = e => { if (e.target.tagName !== "BUTTON") return; const c = e.target.closest("tr").children; e.target.disabled = true; setTimeout(() => { c[1].textContent = "معتمد"; }, 600); }; } },

  { title: "بحث مش بيشتغل بـ Enter",
    html: `<div class="line"><input id="q_in" type="text" placeholder="بحث في الملفات" data-testid="search"><button class="btn" id="q_go" title="بحث" data-testid="search-go">🔍</button></div><p class="result" id="q_out"></p>`,
    start(){ by("q_go").onclick = () => say("q_out", "نتايج البحث عن: " + by("q_in").value); } },

  { title: "مكان رفع ظاهر ومكان مخفي",
    html: `<div class="files"><input type="file" id="f_in" data-testid="file"><input type="file" class="hidden-file"></div><p class="result" id="f_out"></p>`,
    start(){ by("f_in").onchange = () => say("f_out", "الملف جاهز: " + by("f_in").files[0].name); } },

  { title: "صفحة جوه صفحة جوه صفحة",
    html: `<iframe title="صفحة داخلية" data-testid="frame" id="i_out"></iframe>`,
    start(){ const inner = `<body dir=rtl style="font:16px Tahoma;margin:8px"><label>اسم الضيف <input id=g></label> <button onclick="o.textContent='أهلًا '+g.value">سجّل الضيف</button><p id=o></p>`;
      by("i_out").srcdoc = `<body style="margin:4px"><iframe style="width:100%;height:125px;border:0" srcdoc='${inner.replace(/'/g, "&#39;")}'></iframe>`; } },

  { title: "عنصر مقفول على نفسه (Shadow DOM)",
    html: `<fav-box data-testid="fav"></fav-box>`,
    start(){ customElements.define("fav-box", class extends HTMLElement { connectedCallback(){ const s = this.attachShadow({ mode: "open" }); let n = 0; s.innerHTML = `<style>button{font:inherit;padding:8px 16px;border-radius:8px;border:1px solid #d5e0dc;background:#fff}</style><button>أضف للمفضلة</button><p>في المفضلة: 0</p>`; s.querySelector("button").onclick = () => { s.querySelector("p").textContent = "في المفضلة: " + ++n; }; } }); } },

  { title: "رابط بيفتح تاب جديد",
    html: `<a href="terms.html" target="_blank" rel="noopener" data-testid="terms">افتح الشروط والأحكام</a>` },

  { title: "كلام بيتحمّل لما تنزل",
    html: `<p style="margin:0">انزل لآخر الصفحة، وهيظهر سطر جديد تحت.</p>`,
    start(){ const end = document.createElement("div"); end.style.cssText = "min-height:70vh;display:flex;align-items:end;justify-content:center;padding:20px"; document.body.append(end);
      const look = () => { if (scrollY > 100 && innerHeight + scrollY >= document.documentElement.scrollHeight - 30 && !end.textContent) setTimeout(() => { end.textContent = "وصلت لآخر الصفحة"; }, 500); }; addEventListener("scroll", look); } }
];

by("grid").innerHTML = CARDS.map(c => `<section class="card"><h2>${c.title}</h2>${c.html}<details><summary>اكتبها كده</summary><pre>${TESTS.find(t => t.title === c.title).text}</pre></details></section>`).join("");
CARDS.forEach(c => c.start && c.start());
