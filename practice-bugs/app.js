// ===========================================================================
// نظام التدريب: a small system to test. No server: data is kept in this tab
// (sessionStorage), so every test run, in its own new browser, starts from the
// same data.
//
// The same file runs at two addresses:
//   /practice/       everything works
//   /practice-bugs/  the bugs listed in BUGS are switched on
// A bug is always written as  if (bug("name")) ...  so each one is easy to find.
// ===========================================================================
const BUGGY = location.pathname.includes("practice-bugs");
const BUGS = {
  login:     "بيدخل بأي كلمة مرور",
  email:     "بيحفظ متدرب من غير بريد إلكتروني",
  search:    "البحث مش بيصفّي الجدول",
  edit:      "رسالة نجاح بعد التعديل، والاسم ما اتغيرش",
  delete:    "رسالة نجاح بعد الحذف، والمتدرب لسه موجود",
  role:      "المتدرب شايف صفحة الطلبات",
  reason:    "بيرفض الطلب من غير سبب",
  seats:     "زر التسجيل شغال في ورشة مكتملة",
  language:  "عنوان صفحة الورش بيفضل عربي في الواجهة الإنجليزية"
};
const bug = name => BUGGY && name in BUGS;

// ---------------------------------------------------------------------------
// Words of the screen: [Arabic, English]. T("key") gives the current language.
// ---------------------------------------------------------------------------
const WORDS = {
  app: ["منصة التدريب", "Training Platform"], login: ["تسجيل الدخول", "Sign in"], user: ["اسم المستخدم", "Username"], pass: ["كلمة المرور", "Password"],
  enter: ["دخول", "Login"], wrong: ["اسم المستخدم أو كلمة المرور غير صحيحة", "Incorrect username or password"], out: ["خروج", "Logout"], hello: ["أهلًا", "Hello"],
  home: ["الرئيسية", "Dashboard"], trainees: ["المتدربون", "Trainees"], workshops: ["الورش", "Workshops"], requests: ["الطلبات", "Requests"], files: ["الملفات", "Files"],
  add: ["إضافة متدرب", "Add trainee"], editT: ["تعديل متدرب", "Edit trainee"], name: ["الاسم", "Name"], email: ["البريد الإلكتروني", "Email"], city: ["المدينة", "City"],
  date: ["تاريخ التسجيل", "Registration date"], status: ["الحالة", "Status"], agree: ["أوافق على الشروط", "I accept the terms"], active: ["نشط", "Active"], stopped: ["موقوف", "Stopped"], all: ["الكل", "All"],
  save: ["حفظ", "Save"], cancel: ["إلغاء", "Cancel"], edit: ["تعديل", "Edit"], del: ["حذف", "Delete"], yes: ["نعم", "Yes"], no: ["لا", "No"], search: ["بحث", "Search"], actions: ["الإجراءات", "Actions"],
  needName: ["الاسم مطلوب", "Name is required"], needEmail: ["البريد الإلكتروني مطلوب", "Email is required"], badEmail: ["البريد الإلكتروني غير صحيح", "Email is invalid"], needUser: ["اسم المستخدم مطلوب", "Username is required"], needPass: ["كلمة المرور مطلوبة", "Password is required"],
  needAgree: ["يجب الموافقة على الشروط", "You must accept the terms"], needReason: ["سبب الرفض مطلوب", "A reason is required"],
  added: ["تمت إضافة المتدرب بنجاح", "Trainee added successfully"], edited: ["تم تعديل المتدرب بنجاح", "Trainee updated successfully"], deleted: ["تم حذف المتدرب بنجاح", "Trainee deleted successfully"],
  sure: ["هل أنت متأكد من حذف", "Are you sure you want to delete"], none: ["لا توجد بيانات", "No data"], next: ["التالي", "Next"], prev: ["السابق", "Previous"], page: ["صفحة", "Page"],
  open: ["الورش المتاحة", "Available workshops"], mine: ["ورشي", "My workshops"], seats: ["المقاعد المتبقية", "Seats left"], full: ["مكتملة", "Full"], join: ["تسجيل", "Register"], joined: ["تم التسجيل في الورشة بنجاح", "Registered successfully"], title: ["العنوان", "Title"],
  request: ["الطلب", "Request"], owner: ["مقدم الطلب", "Requested by"], waiting: ["قيد المراجعة", "Pending"], approved: ["معتمد", "Approved"], rejected: ["مرفوض", "Rejected"], approve: ["اعتماد", "Approve"], reject: ["رفض", "Reject"], reason: ["سبب الرفض", "Reason"], confirmReject: ["تأكيد الرفض", "Confirm rejection"],
  approvedMsg: ["تم اعتماد الطلب بنجاح", "Request approved successfully"], rejectedMsg: ["تم رفض الطلب", "Request rejected"],
  choose: ["اختر ملف PDF", "Choose a PDF file"], upload: ["رفع الملف", "Upload"], uploaded: ["تم رفع الملف بنجاح", "File uploaded successfully"], pdfOnly: ["يجب أن يكون الملف PDF", "The file must be a PDF"], noAccess: ["لا تملك صلاحية لهذه الصفحة", "You cannot open this page"]
};
const T = key => WORDS[key][S.lang === "en" ? 1 : 0];

// ---------------------------------------------------------------------------
// Data and accounts
// ---------------------------------------------------------------------------
const USERS = { admin: { pass: "123", role: "admin", name: ["مدير النظام", "Administrator"] }, trainee: { pass: "123", role: "trainee", name: ["سارة أحمد", "Sara Ahmed"] } };
const CITIES = [["الرياض", "Riyadh"], ["جدة", "Jeddah"], ["الخبر", "Al Khobar"], ["الدمام", "Dammam"]];
const PER_PAGE = 5;
const fresh = () => ({ lang: "ar", user: "", nextId: 8,
  trainees: [["أحمد علي", "ahmed", 0, 1], ["سارة محمد", "sara", 1, 1], ["خالد حسن", "khaled", 2, 0], ["منى سعيد", "mona", 0, 1], ["يوسف عمر", "yousef", 3, 1], ["ليلى إبراهيم", "laila", 1, 0], ["فهد ناصر", "fahad", 2, 1]]
    .map(([name, mail, city, on], i) => ({ id: i + 1, name, email: mail + "@example.com", city, date: `2026-1${i % 3}-0${i + 1}`, active: !!on })),
  workshops: [{ id: 1, title: ["أساسيات إكسل", "Excel basics"], left: 4 }, { id: 2, title: ["مهارات العرض", "Presentation skills"], left: 0 }, { id: 3, title: ["إدارة الوقت", "Time management"], left: 9 }], mine: [],
  requests: [{ id: 101, by: "أحمد علي", state: "waiting" }, { id: 102, by: "سارة محمد", state: "waiting" }, { id: 103, by: "خالد حسن", state: "approved" }], files: [] });
let S;                                                     // the whole state of the system
try { S = JSON.parse(sessionStorage.getItem(BUGGY ? "practice-bugs" : "practice")) || fresh(); } catch (e) { S = fresh(); }
const keep = () => { try { sessionStorage.setItem(BUGGY ? "practice-bugs" : "practice", JSON.stringify(S)); } catch (e) {} };
let view = { q: "", status: "", page: 1, tab: "open" };    // what the lists show now (not kept after a refresh)

// ---------------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------------
const app = document.getElementById("app");
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const $ = id => document.getElementById(id);
const isAdmin = () => USERS[S.user].role === "admin";
/** A message in the corner that leaves after 4 seconds. */
function toast(text, bad){
  const d = document.createElement("div");
  d.className = "toast" + (bad ? " error" : ""); d.setAttribute("role", bad ? "alert" : "status"); d.textContent = text;
  $("toasts").append(d); setTimeout(() => d.remove(), 4000);
}
/** A labelled field with a place for its error. */
const field = (id, label, input) => `<label class="field"><span>${label}</span>${input}<p class="err" id="${id}_err" hidden></p></label>`;
function error(id, text){ const e = $(id + "_err"); e.textContent = text; e.hidden = !text; return !!text; }
/** A window over the page. Returns a function that closes it. */
function modal(title, body, buttons){
  const m = document.createElement("div"); m.className = "modal";
  m.innerHTML = `<div role="dialog" aria-modal="true" aria-label="${esc(title)}"><h2>${esc(title)}</h2>${body}<div class="end">${buttons}</div></div>`;
  document.body.append(m);
  const first = m.querySelector("input,select,textarea,button"); if (first) first.focus();
  const close = () => m.remove();
  m.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  m.querySelector("[data-close]").onclick = close;
  return close;
}
const pretty = iso => iso.split("-").reverse().join("/");
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

// ---------------------------------------------------------------------------
// Login
// ---------------------------------------------------------------------------
function drawLogin(){
  app.innerHTML = `<form class="login" novalidate><h1>${T("app")}</h1><h2>${T("login")}</h2><div class="alert" role="alert" id="l_bad" hidden></div>
    ${field("l_user", T("user"), '<input id="l_user" autocomplete="off">')}${field("l_pass", T("pass"), '<input id="l_pass" type="password" autocomplete="off">')}
    <button class="btn main">${T("enter")}</button><p style="text-align:center"><button type="button" class="btn small" id="lang">${S.lang === "ar" ? "English" : "العربية"}</button></p></form>`;
  $("lang").onclick = swapLang;
  app.querySelector("form").onsubmit = e => {
    e.preventDefault();
    const name = $("l_user").value.trim(), pass = $("l_pass").value;
    $("l_bad").hidden = true;
    const a = error("l_user", name ? "" : T("needUser")), b = error("l_pass", pass ? "" : T("needPass"));
    if (a || b) return;
    const u = USERS[name];
    if (!u || (u.pass !== pass && !bug("login"))){ $("l_bad").textContent = T("wrong"); $("l_bad").hidden = false; return; }
    S.user = name; keep(); location.hash = "#/home"; draw();
  };
}
function swapLang(){ S.lang = S.lang === "ar" ? "en" : "ar"; keep(); draw(); }

// ---------------------------------------------------------------------------
// Pages
// ---------------------------------------------------------------------------
const PAGES = { home: drawHome, trainees: drawTrainees, workshops: drawWorkshops, requests: drawRequests, files: drawFiles };
/** Which pages this person sees in the menu. */
const allowed = () => isAdmin() ? ["home", "trainees", "workshops", "requests", "files"] : ["home", "workshops", ...(bug("role") ? ["requests"] : []), "files"];

function draw(){
  document.documentElement.lang = S.lang; document.documentElement.dir = S.lang === "ar" ? "rtl" : "ltr"; document.title = T("app") + (BUGGY ? " (نسخة العيوب)" : "");      // to tell the two tabs apart
  document.querySelectorAll(".modal").forEach(m => m.remove());
  if (!S.user) return drawLogin();
  const page = location.hash.slice(2) in PAGES ? location.hash.slice(2) : "home";
  app.innerHTML = `<header><b>${T("app")}</b><span class="grow"></span><span>${T("hello")}، ${esc(USERS[S.user].name[S.lang === "ar" ? 0 : 1])}</span>
      <button class="btn small" id="lang">${S.lang === "ar" ? "English" : "العربية"}</button><button class="btn small" id="out">${T("out")}</button></header>
    <div class="frame"><nav class="side" aria-label="${S.lang === "ar" ? "القائمة" : "Menu"}">${allowed().map(p => `<a href="#/${p}" class="${p === page ? "on" : ""}">${T(p)}</a>`).join("")}</nav><main id="main"></main></div>`;
  $("lang").onclick = swapLang;
  $("out").onclick = () => { S.user = ""; keep(); location.hash = ""; draw(); };
  if (!allowed().includes(page)) $("main").innerHTML = `<div class="alert" role="alert">${T("noAccess")}</div>`;
  else PAGES[page]($("main"));
}
window.addEventListener("hashchange", () => { view = { q: "", status: "", page: 1, tab: "open" }; draw(); });

function drawHome(box){
  box.innerHTML = `<h1>${T("home")}</h1><div class="nums">${[["trainees", S.trainees.length], ["workshops", S.workshops.length], ["requests", S.requests.filter(r => r.state === "waiting").length]].filter(([k]) => allowed().includes(k)).map(([k, n]) => `<div>${T(k)}<b>${n}</b></div>`).join("")}</div>`;
}

// ---- trainees: list, search, filter, pages, add, edit, delete
function drawTrainees(box){
  box.innerHTML = `<h1>${T("trainees")}</h1><div class="card"><div class="bar"><label><span>${T("search")}</span><input id="q" type="search" value="${esc(view.q)}"></label>
      <label><span>${T("status")}</span><select id="st"><option value="">${T("all")}</option><option value="1">${T("active")}</option><option value="0">${T("stopped")}</option></select></label>
      <button class="btn main" id="add">${T("add")}</button></div><div id="list"></div></div>`;
  $("st").value = view.status;
  $("q").oninput = e => { view.q = e.target.value; view.page = 1; rows(); };
  $("st").onchange = e => { view.status = e.target.value; view.page = 1; rows(); };
  $("add").onclick = () => traineeForm();
  rows();
}
function rows(){
  const q = bug("search") ? "" : view.q.trim().toLowerCase();
  const found = S.trainees.filter(t => (!q || (t.name + " " + t.email).toLowerCase().includes(q)) && (!view.status || t.active === (view.status === "1")));
  const pages = Math.max(1, Math.ceil(found.length / PER_PAGE)); view.page = Math.min(view.page, pages);
  const part = found.slice((view.page - 1) * PER_PAGE, view.page * PER_PAGE);
  $("list").innerHTML = `<div class="scroll"><table><thead><tr>${["name", "email", "city", "date", "status", "actions"].map(k => `<th>${T(k)}</th>`).join("")}</tr></thead><tbody>${part.map(t => `<tr><td>${esc(t.name)}</td><td>${esc(t.email)}</td><td>${CITIES[t.city][S.lang === "ar" ? 0 : 1]}</td><td>${pretty(t.date)}</td>
      <td><span class="tag ${t.active ? "good" : ""}">${T(t.active ? "active" : "stopped")}</span></td><td><button class="btn small" data-edit="${t.id}">${T("edit")}</button><button class="btn small del" data-del="${t.id}">${T("del")}</button></td></tr>`).join("") || `<tr><td colspan="6">${T("none")}</td></tr>`}</tbody></table></div>
    <div class="pages"><button class="btn small" id="prev" ${view.page === 1 ? "disabled" : ""}>${T("prev")}</button><span>${T("page")} ${view.page} / ${pages}</span><button class="btn small" id="next" ${view.page === pages ? "disabled" : ""}>${T("next")}</button></div>`;
  $("prev").onclick = () => { view.page--; rows(); }; $("next").onclick = () => { view.page++; rows(); };
  $("list").onclick = e => {
    const id = Number(e.target.dataset.edit || e.target.dataset.del), t = S.trainees.find(x => x.id === id);
    if (t) e.target.dataset.edit ? traineeForm(t) : askDelete(t);
  };
}
function traineeForm(t){
  const close = modal(T(t ? "editT" : "add"), `${field("f_name", T("name") + " *", `<input id="f_name" value="${esc(t ? t.name : "")}">`)}${field("f_mail", T("email") + " *", `<input id="f_mail" value="${esc(t ? t.email : "")}">`)}
      ${field("f_city", T("city"), `<select id="f_city">${CITIES.map((c, i) => `<option value="${i}">${c[S.lang === "ar" ? 0 : 1]}</option>`).join("")}</select>`)}${field("f_date", T("date"), `<input id="f_date" type="date" value="${t ? t.date : today()}">`)}
      ${field("f_on", T("status"), `<select id="f_on"><option value="1">${T("active")}</option><option value="0">${T("stopped")}</option></select>`)}
      ${t ? "" : `<label class="check"><input type="checkbox" id="f_ok"> ${T("agree")}</label><p class="err" id="f_ok_err" style="color:var(--bad)" hidden></p>`}`,
    `<button class="btn" data-close>${T("cancel")}</button><button class="btn main" id="f_save">${T("save")}</button>`);
  if (t){ $("f_city").value = t.city; $("f_on").value = t.active ? "1" : "0"; }
  $("f_save").onclick = () => {
    const name = $("f_name").value.trim(), mail = $("f_mail").value.trim();
    const bad = [error("f_name", name ? "" : T("needName")),
      error("f_mail", !mail ? (bug("email") ? "" : T("needEmail")) : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail) ? "" : T("badEmail")),
      t ? false : error("f_ok", $("f_ok").checked ? "" : T("needAgree"))];
    if (bad.some(Boolean)) return;
    const data = { name, email: mail, city: Number($("f_city").value), date: $("f_date").value || today(), active: $("f_on").value === "1" };
    if (t && bug("edit")) data.name = t.name;
    if (t) Object.assign(t, data); else S.trainees.unshift({ id: S.nextId++, ...data });
    keep(); close(); rows(); toast(T(t ? "edited" : "added"));
  };
}
function askDelete(t){
  const close = modal(T("del"), `<p>${T("sure")} «${esc(t.name)}»؟</p>`, `<button class="btn" data-close>${T("no")}</button><button class="btn main" id="d_yes">${T("yes")}</button>`);
  $("d_yes").onclick = () => { if (!bug("delete")) S.trainees = S.trainees.filter(x => x !== t); keep(); close(); rows(); toast(T("deleted")); };
}

// ---- workshops: two tabs, register while there are seats
function drawWorkshops(box){
  const L = S.lang === "ar" ? 0 : 1, mine = view.tab === "mine", list = S.workshops.filter(w => !mine || S.mine.includes(w.id));
  box.innerHTML = `<h1>${bug("language") ? WORDS.workshops[0] : T("workshops")}</h1><div class="card"><div class="tabs" role="tablist">${["open", "mine"].map(k => `<button role="tab" data-tab="${k}" aria-selected="${view.tab === k}">${T(k)}</button>`).join("")}</div>
    <div class="scroll"><table><thead><tr><th>${T("title")}</th><th>${T("seats")}</th>${mine ? "" : `<th>${T("actions")}</th>`}</tr></thead><tbody>${list.map(w => `<tr><td>${w.title[L]}</td><td>${w.left ? w.left : `<span class="tag bad">${T("full")}</span>`}</td>${mine ? "" : `<td><button class="btn small" data-join="${w.id}" ${S.mine.includes(w.id) || (!w.left && !bug("seats")) ? "disabled" : ""}>${T("join")}</button></td>`}</tr>`).join("") || `<tr><td colspan="3">${T("none")}</td></tr>`}</tbody></table></div></div>`;
  box.onclick = e => {
    if (e.target.dataset.tab){ view.tab = e.target.dataset.tab; drawWorkshops(box); }
    const w = S.workshops.find(x => x.id === Number(e.target.dataset.join));
    if (w){ S.mine.push(w.id); w.left = Math.max(0, w.left - 1); keep(); drawWorkshops(box); toast(T("joined")); }
  };
}

// ---- requests: approve, or reject with a reason
function drawRequests(box){
  const look = { waiting: "", approved: "good", rejected: "bad" };
  box.innerHTML = `<h1>${T("requests")}</h1><div class="card scroll"><table><thead><tr>${["request", "owner", "status", "actions"].map(k => `<th>${T(k)}</th>`).join("")}</tr></thead><tbody>${S.requests.map(r => `<tr><td>${T("request").replace("ال", "")} ${r.id}</td><td>${esc(r.by)}</td><td><span class="tag ${look[r.state]}">${T(r.state)}</span></td>
    <td>${r.state === "waiting" ? `<button class="btn small" data-ok="${r.id}">${T("approve")}</button><button class="btn small del" data-no="${r.id}">${T("reject")}</button>` : "-"}</td></tr>`).join("")}</tbody></table></div>`;
  box.onclick = e => {
    const r = S.requests.find(x => x.id === Number(e.target.dataset.ok || e.target.dataset.no));
    if (!r) return;
    if (e.target.dataset.ok){ r.state = "approved"; keep(); drawRequests(box); return toast(T("approvedMsg")); }
    const close = modal(T("reject"), field("r_why", T("reason") + " *", '<textarea id="r_why" rows="3"></textarea>'), `<button class="btn" data-close>${T("cancel")}</button><button class="btn main" id="r_yes">${T("confirmReject")}</button>`);
    $("r_yes").onclick = () => {
      if (!bug("reason") && error("r_why", $("r_why").value.trim() ? "" : T("needReason"))) return;
      r.state = "rejected"; keep(); close(); drawRequests(box); toast(T("rejectedMsg"));
    };
  };
}

// ---- files: only a PDF is accepted; the button waits for a file
function drawFiles(box){
  box.innerHTML = `<h1>${T("files")}</h1><div class="card">${field("u_file", T("choose"), '<input type="file" id="u_file">')}<button class="btn main" id="u_go" disabled>${T("upload")}</button></div>
    <div class="card"><ul id="u_list">${S.files.map(f => `<li>${esc(f)}</li>`).join("") || `<li>${T("none")}</li>`}</ul></div>`;
  $("u_file").onchange = () => { const f = $("u_file").files[0]; $("u_go").disabled = !f || error("u_file", /\.pdf$/i.test(f.name) ? "" : T("pdfOnly")); };
  $("u_go").onclick = () => { S.files.unshift($("u_file").files[0].name); keep(); drawFiles(box); toast(T("uploaded")); };
}

draw();
