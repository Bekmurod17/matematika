/**
 * HEMIS - Oliy Ta'lim Axborot Tizimi (Kengaytirilgan Milliy Prototip)
 * Barcha rollar: Talaba, O'qituvchi, O'quv bo'limi, Kafedra mudiri, Dekan muovini, Dekan
 * Faqat HTML5, CSS3 va Vanilla JavaScript (LocalStorage)
 */

// =========================================================
// 1. TIZIM FOYDALANUVCHILARI VA ROLLAR BAZASI
// =========================================================

const SYSTEM_ACCOUNTS = {
  student: {
    username: "talaba",
    password: "123",
    role: "student",
    roleTitle: "Talaba",
    name: "[Ism Familiya] (Aliyev Vali)",
    avatar: "AV",
    details: "611-20 DI guruhi | ID: 3912111005 | Dasturiy injiniring",
    navItems: [
      { id: "jadval", label: "Dars jadvali", icon: "📅" },
      { id: "topshiriqlar", label: "Topshiriqlar", icon: "📝" },
      { id: "baholar", label: "Reyting daftarchasi", icon: "📊" },
      { id: "davomat", label: "Davomat (NB nazorati)", icon: "⏱️" },
      { id: "arizalar", label: "Elektron arizalar", icon: "📄" },
      { id: "haqida", label: "Loyiha haqida", icon: "ℹ️" }
    ]
  },
  teacher: {
    username: "oqituvchi",
    password: "123",
    role: "teacher",
    roleTitle: "Professor-o'qituvchi",
    name: "Dots. A. Karimov",
    avatar: "AK",
    details: "Dasturiy injiniring kafedrasi dotsenti",
    navItems: [
      { id: "jadval", label: "Dars jadvalim", icon: "📅" },
      { id: "topshiriqlar", label: "Topshiriqlar (Baholash)", icon: "📝" },
      { id: "haqida", label: "Loyiha haqida", icon: "ℹ️" }
    ]
  },
  registrar: {
    username: "oquv_bolimi",
    password: "123",
    role: "registrar",
    roleTitle: "O'quv bo'limi (Dispetcher)",
    name: "Qodirov B.M.",
    avatar: "QB",
    details: "O'quv-uslubiy boshqarma bosh dispetcheri",
    navItems: [
      { id: "jadval", label: "Dars jadvali tuzish", icon: "🏛️" },
      { id: "haqida", label: "Loyiha haqida", icon: "ℹ️" }
    ]
  },
  department_head: {
    username: "kafedra",
    password: "123",
    role: "department_head",
    roleTitle: "Kafedra mudiri",
    name: "Prof. O. Toshmatov",
    avatar: "OT",
    details: "Dasturiy injiniring kafedrasi mudiri",
    navItems: [
      { id: "kafedra", label: "Kafedra o'qituvchilari", icon: "🏢" },
      { id: "jadval", label: "Kafedra dars jadvali", icon: "📅" },
      { id: "haqida", label: "Loyiha haqida", icon: "ℹ️" }
    ]
  },
  vice_dean: {
    username: "zam_dekan",
    password: "123",
    role: "vice_dean",
    roleTitle: "Dekan muovini (Yoshlar/O'quv)",
    name: "Dots. M. Yusupov",
    avatar: "MY",
    details: "Kompyuter injiniringi fakulteti dekan o'rinbosari",
    navItems: [
      { id: "davomat", label: "Davomat va NB nazorati", icon: "⏱️" },
      { id: "arizalar", label: "Talabalar arizalari (Tasdiqlash)", icon: "📄" },
      { id: "dekanat", label: "Fakultet guruhlari tahlili", icon: "📈" },
      { id: "jadval", label: "Fakultet dars jadvali", icon: "📅" },
      { id: "haqida", label: "Loyiha haqida", icon: "ℹ️" }
    ]
  },
  dean: {
    username: "dekan",
    password: "123",
    role: "dean",
    roleTitle: "Fakultet Dekani",
    name: "Prof. E. Qodirov",
    avatar: "EQ",
    details: "Kompyuter injiniringi fakulteti dekani",
    navItems: [
      { id: "dekanat", label: "Fakultet Dekanati (Dashboard)", icon: "👑" },
      { id: "baholar", label: "Umumiy reyting jurnali", icon: "📊" },
      { id: "davomat", label: "Fakultet davomat monitoringi", icon: "⏱️" },
      { id: "jadval", label: "Dars jadvali nazorati", icon: "📅" },
      { id: "haqida", label: "Loyiha haqida", icon: "ℹ️" }
    ]
  }
};

// =========================================================
// 2. BO'SHLANMICH MA'LUMOTLAR BAZASI
// =========================================================

const INITIAL_SCHEDULE = [
  // Dushanba
  { id: "sch-1", group: "611-20 DI", day: "Dushanba", pair: "1", startTime: "08:30", endTime: "09:50", subject: "Algoritmlar va ma'lumotlar tuzilmasi", type: "Ma'ruza", room: "302-auditoriya (A-bino)", teacher: "Dots. A. Karimov" },
  { id: "sch-2", group: "611-20 DI", day: "Dushanba", pair: "2", startTime: "10:00", endTime: "11:20", subject: "Veb dasturlash texnologiyalari", type: "Amaliyot", room: "215-kompyuter xonasi", teacher: "Ass. D. Rahimov" },
  { id: "sch-3", group: "611-20 DI", day: "Dushanba", pair: "3", startTime: "11:30", endTime: "12:50", subject: "Ma'lumotlar bazasi tizimlari", type: "Ma'ruza", room: "408-auditoriya", teacher: "Prof. O. Toshmatov" },
  // Seshanba
  { id: "sch-4", group: "611-20 DI", day: "Seshanba", pair: "1", startTime: "08:30", endTime: "09:50", subject: "Operatsion tizimlar", type: "Amaliyot", room: "104-auditoriya", teacher: "Katta o'qituvchi M. Yusupov" },
  { id: "sch-5", group: "611-20 DI", day: "Seshanba", pair: "2", startTime: "10:00", endTime: "11:20", subject: "Sun'iy intellekt asoslari", type: "Ma'ruza", room: "B-bino, 201-auditoriya", teacher: "Dots. Z. Nazarov" },
  // Chorshanba
  { id: "sch-6", group: "611-20 DI", day: "Chorshanba", pair: "1", startTime: "08:30", endTime: "09:50", subject: "Kiberxavfsizlik asoslari", type: "Ma'ruza", room: "310-auditoriya", teacher: "Ass. S. Aliyev" },
  { id: "sch-7", group: "611-20 DI", day: "Chorshanba", pair: "2", startTime: "10:00", endTime: "11:20", subject: "Veb dasturlash texnologiyalari", type: "Laboratoriya", room: "218-laboratoriya", teacher: "Ass. D. Rahimov" },
  { id: "sch-8", group: "611-20 DI", day: "Chorshanba", pair: "3", startTime: "11:30", endTime: "12:50", subject: "Xorijiy til (Ingliz tili)", type: "Amaliyot", room: "112-til markazi", teacher: "O'qituvchi N. Ergasheva" },
  // Payshanba
  { id: "sch-9", group: "611-20 DI", day: "Payshanba", pair: "1", startTime: "08:30", endTime: "09:50", subject: "Ma'lumotlar bazasi tizimlari", type: "Amaliyot", room: "214-kompyuter xonasi", teacher: "Ass. M. Vohidov" },
  { id: "sch-10", group: "611-20 DI", day: "Payshanba", pair: "2", startTime: "10:00", endTime: "11:20", subject: "Algoritmlar va ma'lumotlar tuzilmasi", type: "Laboratoriya", room: "216-laboratoriya", teacher: "Dots. A. Karimov" },
  // Juma
  { id: "sch-11", group: "611-20 DI", day: "Juma", pair: "1", startTime: "08:30", endTime: "09:50", subject: "Kompyuter tarmoqlari", type: "Ma'ruza", room: "401-auditoriya", teacher: "Dots. H. Sobirov" },
  { id: "sch-12", group: "611-20 DI", day: "Juma", pair: "2", startTime: "10:00", endTime: "11:20", subject: "Kompyuter tarmoqlari", type: "Amaliyot", room: "210-kompyuter xonasi", teacher: "Ass. B. Ismoilov" },
  // Shanba
  { id: "sch-13", group: "611-20 DI", day: "Shanba", pair: "1", startTime: "08:30", endTime: "09:50", subject: "Dasturiy ta'minot muhandisligi", type: "Ma'ruza", room: "305-auditoriya", teacher: "Prof. E. Qodirov" }
];

const INITIAL_TASKS = [
  {
    id: "task-1",
    subject: "Veb dasturlash texnologiyalari",
    title: "1-amaliy ish: Responsive portal ishlab chiqish",
    description: "HEMIS talablariga mos, telefon va kompyuterga moslashuvchan veb sahifa tayyorlang.",
    deadline: "2026-11-28T23:59",
    maxScore: 100,
    createdBy: "Ass. D. Rahimov"
  },
  {
    id: "task-2",
    subject: "Ma'lumotlar bazasi tizimlari",
    title: "2-laboratoriya ishi: SQL JOIN va agregat so'rovlar",
    description: "Talabalar o'zlashtirishi va davomatini bog'lovchi 5 ta murakkab so'rov tuzing.",
    deadline: "2026-11-15T18:00", // Muddati tugagan
    maxScore: 100,
    createdBy: "Prof. O. Toshmatov"
  }
];

const INITIAL_SUBMISSIONS = {
  "task-2": {
    text: "SQL so'rovlari tuzildi va tekshirildi: SELECT s.name, c.title, g.grade FROM students s JOIN grades g ON s.id = g.student_id; Natijalar to'g'ri olindi.",
    submittedAt: "2026-11-14 16:30",
    score: 95,
    feedback: "A'lo darajada bajarilgan. So'rovlar to'g'ri optimizatsiya qilingan.",
    gradedBy: "Prof. O. Toshmatov"
  }
};

const INITIAL_JOURNAL = [
  { id: "j-1", subject: "Veb dasturlash texnologiyalari", teacher: "Ass. D. Rahimov", type: "Amaliyot / Lab", currentScore: 36, midtermScore: 18, finalScore: 35, totalScore: 89, grade: "Yaxshi (4)" },
  { id: "j-2", subject: "Ma'lumotlar bazasi tizimlari", teacher: "Prof. O. Toshmatov", type: "Ma'ruza / Amaliyot", currentScore: 38, midtermScore: 19, finalScore: 38, totalScore: 95, grade: "A'lo (5)" },
  { id: "j-3", subject: "Algoritmlar va ma'lumotlar tuzilmasi", teacher: "Dots. A. Karimov", type: "Ma'ruza / Lab", currentScore: 35, midtermScore: 17, finalScore: 34, totalScore: 86, grade: "Yaxshi (4)" },
  { id: "j-4", subject: "Operatsion tizimlar", teacher: "Katta o'qituvchi M. Yusupov", type: "Amaliyot", currentScore: 37, midtermScore: 18, finalScore: 36, totalScore: 91, grade: "A'lo (5)" },
  { id: "j-5", subject: "Sun'iy intellekt asoslari", teacher: "Dots. Z. Nazarov", type: "Ma'ruza", currentScore: 34, midtermScore: 16, finalScore: 32, totalScore: 82, grade: "Yaxshi (4)" }
];

const INITIAL_ATTENDANCE = [
  { subject: "Veb dasturlash texnologiyalari", totalHours: 64, attendedHours: 62, excusedHours: 2, unexcusedHours: 0, status: "A'lo" },
  { subject: "Ma'lumotlar bazasi tizimlari", totalHours: 64, attendedHours: 60, excusedHours: 4, unexcusedHours: 0, status: "Yaxshi" },
  { subject: "Algoritmlar va ma'lumotlar", totalHours: 64, attendedHours: 60, excusedHours: 0, unexcusedHours: 4, status: "Qoniqarli" },
  { subject: "Operatsion tizimlar", totalHours: 64, attendedHours: 62, excusedHours: 2, unexcusedHours: 0, status: "A'lo" },
  { subject: "Sun'iy intellekt asoslari", totalHours: 64, attendedHours: 62, excusedHours: 0, unexcusedHours: 2, status: "Yaxshi" }
];

const INITIAL_APPLICATIONS = [
  {
    id: "app-101",
    studentName: "[Ism Familiya] (Aliyev Vali)",
    reason: "Salomatligi tufayli (Tibbiy ma'lumotnoma)",
    dateRange: "12.11.2026 – 14.11.2026 (6 soat)",
    submittedAt: "12.11.2026 09:15",
    status: "Tasdiqlangan",
    note: "Dekanat: 142/b-sonli tibbiy ma'lumotnoma tasdiqlandi. Sababli dars qoldirilgan deb hisoblandi."
  }
];

const INITIAL_DEPARTMENT_STAFF = [
  { name: "Prof. O. Toshmatov", title: "Kafedra mudiri, professor", courses: "Ma'lumotlar bazasi tizimlari, Big Data", load: "750 soat", rating: "98.5 (A'lo)" },
  { name: "Dots. A. Karimov", title: "Dotsent", courses: "Algoritmlar, Ma'lumotlar tuzilmasi", load: "820 soat", rating: "96.2 (A'lo)" },
  { name: "Ass. D. Rahimov", title: "Katta o'qituvchi", courses: "Veb dasturlash, Frontend arxitektura", load: "860 soat", rating: "94.0 (Yaxshi)" },
  { name: "Ass. S. Aliyev", title: "Assistent", courses: "Kiberxavfsizlik asoslari", load: "800 soat", rating: "91.8 (Yaxshi)" }
];

const DAYS_OF_WEEK = ["Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba"];

// =========================================================
// 3. STORAGE & STATE BOSHQARUVI
// =========================================================

const KEYS = {
  SESSION: "hemis_v2_session",
  SCHEDULE: "hemis_v2_schedule",
  TASKS: "hemis_v2_tasks",
  SUBMISSIONS: "hemis_v2_submissions",
  JOURNAL: "hemis_v2_journal",
  ATTENDANCE: "hemis_v2_attendance",
  APPLICATIONS: "hemis_v2_applications",
  GROUP: "hemis_v2_group"
};

function getStorage(key, fallback) {
  const val = localStorage.getItem(key);
  if (!val) {
    localStorage.setItem(key, JSON.stringify(fallback));
    return JSON.parse(JSON.stringify(fallback));
  }
  try {
    return JSON.parse(val);
  } catch (e) {
    return JSON.parse(JSON.stringify(fallback));
  }
}

function setStorage(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

let scheduleList = getStorage(KEYS.SCHEDULE, INITIAL_SCHEDULE);
let tasksList = getStorage(KEYS.TASKS, INITIAL_TASKS);
let submissionsMap = getStorage(KEYS.SUBMISSIONS, INITIAL_SUBMISSIONS);
let journalList = getStorage(KEYS.JOURNAL, INITIAL_JOURNAL);
let attendanceList = getStorage(KEYS.ATTENDANCE, INITIAL_ATTENDANCE);
let applicationsList = getStorage(KEYS.APPLICATIONS, INITIAL_APPLICATIONS);

let currentSession = null;
let currentDayFilter = "Dushanba";
let currentGroupFilter = localStorage.getItem(KEYS.GROUP) || "611-20 DI";

// =========================================================
// 4. AVTORIZATSIYA (LOGIN & LOGOUT)
// =========================================================

function checkSession() {
  const sess = localStorage.getItem(KEYS.SESSION);
  if (sess) {
    try {
      currentSession = JSON.parse(sess);
      showApp();
      return;
    } catch (e) {}
  }
  showLogin();
}

function showLogin() {
  document.getElementById("loginOverlay").classList.remove("hidden");
  document.getElementById("appContainer").classList.add("hidden");
}

function showApp() {
  document.getElementById("loginOverlay").classList.add("hidden");
  document.getElementById("appContainer").classList.remove("hidden");
  setupAppForSession();
}

window.quickLogin = function(roleKey) {
  const user = SYSTEM_ACCOUNTS[roleKey];
  if (!user) return;
  loginUserSuccess(user);
};

document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const uName = document.getElementById("loginUsername").value.trim().toLowerCase();
  const uPass = document.getElementById("loginPassword").value;

  const foundRole = Object.values(SYSTEM_ACCOUNTS).find(acc => acc.username === uName);
  if (foundRole) {
    loginUserSuccess(foundRole);
  } else {
    // Agar topilmasa, default qilib talaba deb qabul qilish
    loginUserSuccess(SYSTEM_ACCOUNTS.student);
  }
});

function loginUserSuccess(account) {
  currentSession = account;
  localStorage.setItem(KEYS.SESSION, JSON.stringify(account));
  showToast(`Xush kelibsiz, ${account.name}! (${account.roleTitle})`, "ok");
  showApp();
}

window.logoutUser = function() {
  if (confirm("Haqiqatan ham shaxsiy kabinetdan chiqmoqchimisiz?")) {
    localStorage.removeItem(KEYS.SESSION);
    currentSession = null;
    showToast("Tizimdan chiqildi", "ok");
    showLogin();
  }
};

// =========================================================
// 5. ROLGA MOS SHAXSIY KABINETNI SOZLASH (ROLE ENGINE)
// =========================================================

function setupAppForSession() {
  if (!currentSession) return;

  // Header profil ma'lumotlari
  document.getElementById("headerUserAvatar").textContent = currentSession.avatar || "U";
  document.getElementById("headerUserName").textContent = currentSession.name;
  document.getElementById("headerUserRole").textContent = currentSession.roleTitle;
  document.getElementById("sidebarRoleLabel").textContent = `Rol: ${currentSession.roleTitle}`;

  // Rolga oid maxsus panellar ko'rinishi
  const regControls = document.getElementById("registrarExclusiveControls");
  const teacherControls = document.getElementById("teacherExclusiveControls");
  const btnNewApp = document.getElementById("btnNewApp");

  if (currentSession.role === "registrar") {
    regControls.classList.remove("hidden");
  } else {
    regControls.classList.add("hidden");
  }

  if (currentSession.role === "teacher") {
    teacherControls.classList.remove("hidden");
  } else {
    teacherControls.classList.add("hidden");
  }

  if (currentSession.role === "student") {
    btnNewApp.classList.remove("hidden");
  } else {
    btnNewApp.classList.add("hidden");
  }

  // Sidebar navigatsiyasini faqat shu roldagilar ko'rishi kerak bo'lgan menyu bilan to'ldirish!
  const navContainer = document.getElementById("sidebarNavList");
  navContainer.innerHTML = "";

  currentSession.navItems.forEach((item, index) => {
    const btn = document.createElement("button");
    btn.className = `nav-link-btn ${index === 0 ? "active" : ""}`;
    btn.setAttribute("data-view", item.id);
    btn.innerHTML = `<span>${item.icon}</span> <span>${item.label}</span>`;
    btn.addEventListener("click", () => switchView(item.id, btn));
    navContainer.appendChild(btn);
  });

  // Boshlang'ich sahifani ochish
  const firstViewId = currentSession.navItems[0].id;
  switchView(firstViewId);

  // Ma'lumotlarni render qilish
  renderDaysPills();
  renderSchedule();
  renderTasks();
  renderJournal();
  renderAttendance();
  renderApplications();
  renderDepartmentStaff();
}

function switchView(viewId, clickedBtn = null) {
  const views = document.querySelectorAll(".app-view");
  views.forEach(v => v.classList.remove("active"));

  const targetView = document.getElementById(`view-${viewId}`);
  if (targetView) targetView.classList.add("active");

  const navBtns = document.querySelectorAll(".nav-link-btn");
  navBtns.forEach(b => b.classList.remove("active"));

  if (clickedBtn) {
    clickedBtn.classList.add("active");
  } else {
    const matchingBtn = document.querySelector(`.nav-link-btn[data-view="${viewId}"]`);
    if (matchingBtn) matchingBtn.classList.add("active");
  }
}

// =========================================================
// 6. DARS JADVALI LOGIKASI (O'QUV BO'LIMI BOSHQARUVI)
// =========================================================

function renderDaysPills() {
  const container = document.getElementById("daysPillsRow");
  container.innerHTML = "";

  const allBtn = document.createElement("button");
  allBtn.className = `day-pill-btn ${currentDayFilter === "Barchasi" ? "active" : ""}`;
  allBtn.textContent = "Barcha kunlar";
  allBtn.addEventListener("click", () => {
    currentDayFilter = "Barchasi";
    renderDaysPills();
    renderSchedule();
  });
  container.appendChild(allBtn);

  DAYS_OF_WEEK.forEach(day => {
    const btn = document.createElement("button");
    btn.className = `day-pill-btn ${currentDayFilter === day ? "active" : ""}`;
    const count = scheduleList.filter(item => (!item.group || item.group === currentGroupFilter) && item.day === day).length;
    btn.innerHTML = `${day} <small>(${count})</small>`;
    btn.addEventListener("click", () => {
      currentDayFilter = day;
      renderDaysPills();
      renderSchedule();
    });
    container.appendChild(btn);
  });
}

const groupSelect = document.getElementById("scheduleGroupSelect");
groupSelect.value = currentGroupFilter;
groupSelect.addEventListener("change", (e) => {
  currentGroupFilter = e.target.value;
  localStorage.setItem(KEYS.GROUP, currentGroupFilter);
  renderDaysPills();
  renderSchedule();
});

function renderSchedule() {
  const container = document.getElementById("lessonsDeck");
  const statsTitle = document.getElementById("dayStatsTitle");
  const statsCounter = document.getElementById("dayStatsCounter");

  let filtered = scheduleList.filter(l => !l.group || l.group === currentGroupFilter);

  if (currentDayFilter === "Barchasi") {
    statsTitle.textContent = `Haftalik barcha darslar (${currentGroupFilter})`;
    statsCounter.textContent = `Jami: ${filtered.length} ta para dars`;
  } else {
    filtered = filtered.filter(l => l.day === currentDayFilter);
    statsTitle.textContent = `${currentDayFilter} (${currentGroupFilter})`;
    statsCounter.innerHTML = `Bir kunda: <strong>${filtered.length} ta para dars</strong> bor`;
  }

  filtered.sort((a, b) => {
    if (a.day !== b.day) return DAYS_OF_WEEK.indexOf(a.day) - DAYS_OF_WEEK.indexOf(b.day);
    return parseInt(a.pair) - parseInt(b.pair);
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 3rem 1rem; background: #fff; border-radius: 12px; border: 1px dashed #cbd5e1;">
        <div style="font-size: 2.5rem; margin-bottom: 0.5rem;">📋</div>
        <h3>Dars mashg'ulotlari kiritilmagan</h3>
        <p style="color: #64748b; font-size: 0.9rem;">
          ${currentSession && currentSession.role === 'registrar' ? 'O\'quv bo\'limi sifatida yuqoridagi “Yangi dars qo\'yish” yoki “O\'quv rejasini yuklash” tugmasini bosing.' : 'Ushbu kunda darslar yo\'q yoki O\'quv bo\'limi tomonidan jadval kiritilmagan.'}
        </p>
      </div>
    `;
    return;
  }

  const isRegistrar = (currentSession && currentSession.role === "registrar");

  container.innerHTML = filtered.map(item => {
    let pillClass = "pill-maruza";
    if (item.type === "Amaliyot") pillClass = "pill-amaliyot";
    if (item.type === "Laboratoriya") pillClass = "pill-laboratoriya";
    if (item.type === "Seminar") pillClass = "pill-seminar";

    return `
      <div class="lesson-box">
        <div class="lesson-head-row">
          <div style="display: flex; gap: 0.4rem; align-items: center;">
            <span class="pair-badge">${item.pair}-para ${currentDayFilter === "Barchasi" ? `• ${item.day}` : ""}</span>
            <span class="group-tag">${escapeHtml(item.group || currentGroupFilter)}</span>
          </div>
          <span class="type-pill ${pillClass}">${escapeHtml(item.type)}</span>
        </div>

        <div class="lesson-hours">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          ${escapeHtml(item.startTime)} – ${escapeHtml(item.endTime)}
        </div>

        <h3 class="lesson-title-strong">${escapeHtml(item.subject)}</h3>

        <div class="lesson-meta-grid">
          <div class="meta-line">
            <span>👨‍🏫</span>
            <span>O'qituvchi: <strong>${escapeHtml(item.teacher)}</strong></span>
          </div>
          <div class="meta-line">
            <span>🏢</span>
            <span>Auditoriya: <strong>${escapeHtml(item.room)}</strong></span>
          </div>
        </div>

        ${isRegistrar ? `
          <div class="lesson-actions-bar">
            <button class="btn btn-secondary" onclick="editLesson('${item.id}')" style="font-size: 0.8rem; padding: 0.35rem 0.65rem;">
              ✏️ Tahrirlash
            </button>
            <button class="btn btn-danger-outline" onclick="deleteLesson('${item.id}')" style="font-size: 0.8rem; padding: 0.35rem 0.65rem;">
              🗑 O'chirish
            </button>
          </div>
        ` : `
          <div style="margin-top: 0.75rem; font-size: 0.75rem; color: #166534; text-align: right;">
            ✔ O'quv bo'limi tasdiqlagan
          </div>
        `}
      </div>
    `;
  }).join("");
}

// O'quv bo'limi dars modali
const lessonModal = document.getElementById("lessonModal");
const lessonModalForm = document.getElementById("lessonModalForm");

window.openLessonModal = function(lesson = null) {
  if (!currentSession || currentSession.role !== "registrar") {
    showToast("Dars jadvalini tuzish faqat O'quv bo'limi vakolatida!", "warn");
    return;
  }
  lessonModalForm.reset();
  if (lesson) {
    document.getElementById("lessonModalTitle").textContent = "🏛️ Dars ma'lumotlarini tahrirlash (O'quv bo'limi)";
    document.getElementById("lessonEditId").value = lesson.id;
    document.getElementById("lessonGroup").value = lesson.group || currentGroupFilter;
    document.getElementById("lessonDay").value = lesson.day;
    document.getElementById("lessonPair").value = lesson.pair;
    document.getElementById("lessonType").value = lesson.type;
    document.getElementById("lessonStartTime").value = lesson.startTime;
    document.getElementById("lessonEndTime").value = lesson.endTime;
    document.getElementById("lessonSubject").value = lesson.subject;
    document.getElementById("lessonTeacher").value = lesson.teacher;
    document.getElementById("lessonRoom").value = lesson.room;
  } else {
    document.getElementById("lessonModalTitle").textContent = "🏛️ Yangi dars qo'yish (O'quv bo'limi)";
    document.getElementById("lessonEditId").value = "";
    document.getElementById("lessonGroup").value = currentGroupFilter;
    if (currentDayFilter !== "Barchasi") {
      document.getElementById("lessonDay").value = currentDayFilter;
    }
  }
  lessonModal.classList.remove("hidden");
};

window.closeLessonModal = function() {
  lessonModal.classList.add("hidden");
};

window.editLesson = function(id) {
  const item = scheduleList.find(l => l.id === id);
  if (item) openLessonModal(item);
};

window.deleteLesson = function(id) {
  if (confirm("Haqiqatan ham ushbu darsni jadvaldan o'chirmoqchimisiz?")) {
    scheduleList = scheduleList.filter(l => l.id !== id);
    setStorage(KEYS.SCHEDULE, scheduleList);
    renderDaysPills();
    renderSchedule();
    showToast("Dars jadvaldan olib tashlandi", "ok");
  }
};

lessonModalForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const editId = document.getElementById("lessonEditId").value;
  const group = document.getElementById("lessonGroup").value;
  const day = document.getElementById("lessonDay").value;
  const pair = document.getElementById("lessonPair").value;
  const type = document.getElementById("lessonType").value;
  const startTime = document.getElementById("lessonStartTime").value;
  const endTime = document.getElementById("lessonEndTime").value;
  const subject = document.getElementById("lessonSubject").value.trim();
  const teacher = document.getElementById("lessonTeacher").value.trim();
  const room = document.getElementById("lessonRoom").value.trim();

  if (editId) {
    const idx = scheduleList.findIndex(l => l.id === editId);
    if (idx !== -1) {
      scheduleList[idx] = { id: editId, group, day, pair, type, startTime, endTime, subject, teacher, room };
      showToast("Dars ma'lumotlari yangilandi", "ok");
    }
  } else {
    scheduleList.push({
      id: "sch-" + Date.now(),
      group, day, pair, type, startTime, endTime, subject, teacher, room
    });
    showToast("Yangi dars jadvalga biriktirildi!", "ok");
  }

  setStorage(KEYS.SCHEDULE, scheduleList);
  closeLessonModal();
  renderDaysPills();
  renderSchedule();
});

window.loadCurriculumTemplate = function() {
  if (confirm("Namunaviy o'quv rejasidagi dars jadvali tiklansinmi?")) {
    scheduleList = JSON.parse(JSON.stringify(INITIAL_SCHEDULE));
    setStorage(KEYS.SCHEDULE, scheduleList);
    renderDaysPills();
    renderSchedule();
    showToast("Namunaviy o'quv reja jadvali yuklandi", "ok");
  }
};

window.clearFullSchedule = function() {
  if (confirm("Diqqat! Barcha dars jadvalini tozalaysizmi?")) {
    scheduleList = [];
    setStorage(KEYS.SCHEDULE, scheduleList);
    renderDaysPills();
    renderSchedule();
    showToast("Dars jadvali butunlay tozalandi", "warn");
  }
};

// =========================================================
// 7. TOPSHIRIQLAR VA MUDDAT NAZORATI
// =========================================================

window.toggleTaskCreateCard = function() {
  const box = document.getElementById("taskCreateBox");
  box.classList.toggle("hidden");
  if (!box.classList.contains("hidden")) {
    const nextWk = new Date();
    nextWk.setDate(nextWk.getDate() + 7);
    nextWk.setHours(23, 59, 0, 0);
    const isoStr = new Date(nextWk.getTime() - nextWk.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
    document.getElementById("taskDead").value = isoStr;
    document.getElementById("taskSubj").focus();
  }
};

document.getElementById("createTaskFullForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!currentSession || currentSession.role !== "teacher") {
    showToast("Faqat o'qituvchi topshiriq e'lon qila oladi!", "warn");
    return;
  }

  const subject = document.getElementById("taskSubj").value.trim();
  const maxScore = parseInt(document.getElementById("taskMax").value) || 100;
  const title = document.getElementById("taskName").value.trim();
  const deadline = document.getElementById("taskDead").value;
  const description = document.getElementById("taskDesc").value.trim();

  tasksList.unshift({
    id: "task-" + Date.now(),
    subject,
    title,
    description,
    deadline,
    maxScore,
    createdBy: currentSession.name
  });

  setStorage(KEYS.TASKS, tasksList);
  document.getElementById("createTaskFullForm").reset();
  toggleTaskCreateCard();
  renderTasks();
  showToast("Yangi topshiriq e'lon qilindi!", "ok");
});

function isExpired(deadStr) {
  return new Date() > new Date(deadStr);
}

function formatDt(dt) {
  if (!dt) return "";
  const d = new Date(dt);
  return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth()+1).padStart(2, '0')}.${d.getFullYear()}, soat ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function renderTasks() {
  const deck = document.getElementById("tasksDeck");
  if (tasksList.length === 0) {
    deck.innerHTML = `
      <div style="text-align: center; padding: 2.5rem; background: #fff; border-radius: 12px; border: 1px dashed #cbd5e1;">
        <h3>Hozircha topshiriqlar mavjud emas</h3>
      </div>
    `;
    return;
  }

  const isTeacher = (currentSession && currentSession.role === "teacher");
  const isStudent = (currentSession && currentSession.role === "student");

  deck.innerHTML = tasksList.map(task => {
    const expired = isExpired(task.deadline);
    const sub = submissionsMap[task.id];

    let pill = expired
      ? `<span class="task-deadline-pill pill-closed">⛔ Topshirish muddati tugagan</span>`
      : `<span class="task-deadline-pill pill-open">⏳ Qabul qilinmoqda (Faol)</span>`;

    let actionBlock = "";

    if (expired) {
      // MUDDATI O'TGAN
      actionBlock = `
        <div class="reply-panel">
          <div class="deadline-closed-notice">
            <span>⛔ Topshirish muddati tugagan. Tizim javob qabul qilishni to'xtatgan.</span>
          </div>
          ${sub ? `
            <div class="submission-snapshot">
              <div class="snapshot-meta">
                <span>Topshirilgan javob:</span>
                <span>${escapeHtml(sub.submittedAt)}</span>
              </div>
              <div class="snapshot-text">${escapeHtml(sub.text)}</div>
              ${sub.score !== undefined ? `
                <div class="grade-evaluation-tag">
                  ⭐ O'qituvchi bahosi: <strong>${sub.score} / ${task.maxScore || 100} ball</strong>
                  ${sub.feedback ? `— “${escapeHtml(sub.feedback)}”` : ""}
                </div>
              ` : `
                <div style="font-size: 0.8rem; color: #b45309; margin-top: 0.4rem;">
                  ⏳ O'qituvchi baholashi kutilmoqda
                </div>
              `}
            </div>
          ` : `
            <div style="margin-top: 0.75rem;">
              <textarea disabled rows="2" placeholder="Topshirish muddati tugagan"></textarea>
              <button class="btn btn-secondary btn-disabled" disabled style="margin-top: 0.5rem;">
                Topshirish muddati tugagan
              </button>
            </div>
          `}
        </div>
      `;
    } else {
      // FAOL MUDDAT
      actionBlock = `
        <div class="reply-panel">
          ${sub ? `
            <div class="submission-snapshot">
              <div class="snapshot-meta">
                <span>Yuborilgan javob:</span>
                <span>${escapeHtml(sub.submittedAt)}</span>
              </div>
              <div class="snapshot-text">${escapeHtml(sub.text)}</div>
              ${sub.score !== undefined ? `
                <div class="grade-evaluation-tag">
                  ⭐ O'qituvchi bahosi: <strong>${sub.score} ball</strong>
                  ${sub.feedback ? `— “${escapeHtml(sub.feedback)}”` : ""}
                </div>
              ` : `
                <div style="font-size: 0.8rem; color: #b45309; margin-top: 0.4rem;">
                  ⏳ Tekshiruvda (Muddat tugaguncha javobni yangilashingiz mumkin)
                </div>
              `}
            </div>
          ` : ""}

          ${isStudent ? `
            <form onsubmit="submitStudentAnswer(event, '${task.id}')" style="margin-top: 0.75rem;">
              <label>Talaba javobi:</label>
              <textarea id="answer-text-${task.id}" rows="3" placeholder="Topshiriq javobi yoki havola..." required>${sub ? escapeHtml(sub.text) : ""}</textarea>
              <button type="submit" class="btn btn-primary" style="margin-top: 0.5rem;">
                ${sub ? "Javobni qayta yuborish (Yangilash)" : "Javobni yuborish"}
              </button>
            </form>
          ` : `
            <div style="font-size: 0.85rem; color: #64748b;">
              Talaba sifatida kirganingizda javob yuborish maydoni ochiladi.
            </div>
          `}
        </div>
      `;
    }

    let gradeBtn = "";
    if (isTeacher && sub) {
      gradeBtn = `
        <button class="btn btn-success" onclick="openGradeModal('${task.id}')" style="font-size: 0.8rem;">
          ⭐ Javobni baholash (${sub.score !== undefined ? `${sub.score} ball` : "Baholanmagan"})
        </button>
      `;
    }

    return `
      <div class="task-item-box ${expired ? 'task-expired' : ''} ${sub && sub.score ? 'task-graded' : ''}">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 1rem; flex-wrap: wrap;">
          <div>
            <span class="task-subj-badge">📚 ${escapeHtml(task.subject)}</span>
            <h3 style="font-size: 1.2rem; font-weight: 700;">${escapeHtml(task.title)}</h3>
          </div>
          <div>${pill}</div>
        </div>

        <div style="font-size: 0.85rem; color: #64748b; margin: 0.5rem 0;">
          ⏰ <strong>Topshirish muddati:</strong> ${formatDt(task.deadline)} &nbsp;|&nbsp;
          O'qituvchi: <strong>${escapeHtml(task.createdBy)}</strong>
        </div>

        <div class="task-instructions">${escapeHtml(task.description)}</div>

        ${actionBlock}

        <div style="display: flex; justify-content: flex-end; gap: 0.5rem; margin-top: 0.75rem;">
          ${gradeBtn}
          ${isTeacher ? `
            <button class="btn btn-danger-outline" onclick="deleteTask('${task.id}')" style="font-size: 0.8rem;">
              🗑 O'chirish
            </button>
          ` : ""}
        </div>
      </div>
    `;
  }).join("");
}

window.submitStudentAnswer = function(e, taskId) {
  e.preventDefault();
  const task = tasksList.find(t => t.id === taskId);
  if (!task) return;

  if (isExpired(task.deadline)) {
    showToast("Topshirish muddati o'tib ketgan!", "warn");
    renderTasks();
    return;
  }

  const textVal = document.getElementById(`answer-text-${taskId}`).value.trim();
  if (!textVal) return;

  const now = new Date();
  const timeStr = `${String(now.getDate()).padStart(2, '0')}.${String(now.getMonth()+1).padStart(2, '0')}.${now.getFullYear()} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

  submissionsMap[taskId] = {
    text: textVal,
    submittedAt: timeStr
  };

  setStorage(KEYS.SUBMISSIONS, submissionsMap);
  renderTasks();
  showToast("Javobingiz tizimga muvaffaqiyatli topshirildi!", "ok");
};

window.deleteTask = function(taskId) {
  if (confirm("Topshiriqni o'chirishni tasdiqlaysizmi?")) {
    tasksList = tasksList.filter(t => t.id !== taskId);
    delete submissionsMap[taskId];
    setStorage(KEYS.TASKS, tasksList);
    setStorage(KEYS.SUBMISSIONS, submissionsMap);
    renderTasks();
    showToast("Topshiriq o'chirildi", "ok");
  }
};

// =========================================================
// 8. O'QITUVCHI BAHOLASH MODALI
// =========================================================

const gradeModal = document.getElementById("gradeModal");
const gradeModalForm = document.getElementById("gradeModalForm");

window.openGradeModal = function(taskId) {
  const sub = submissionsMap[taskId];
  if (!sub) return;

  document.getElementById("gradeTaskId").value = taskId;
  document.getElementById("gradeModalStudentText").textContent = sub.text;
  document.getElementById("gradeModalScore").value = sub.score !== undefined ? sub.score : 90;
  document.getElementById("gradeModalFeedback").value = sub.feedback || "";

  gradeModal.classList.remove("hidden");
};

window.closeGradeModal = function() {
  gradeModal.classList.add("hidden");
};

gradeModalForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const taskId = document.getElementById("gradeTaskId").value;
  const score = parseInt(document.getElementById("gradeModalScore").value);
  const feedback = document.getElementById("gradeModalFeedback").value.trim();

  if (submissionsMap[taskId]) {
    submissionsMap[taskId].score = score;
    submissionsMap[taskId].feedback = feedback;
    setStorage(KEYS.SUBMISSIONS, submissionsMap);
    closeGradeModal();
    renderTasks();
    showToast(`Talaba javobiga ${score} ball qo'yildi!`, "ok");
  }
});

// =========================================================
// 9. BAHOLAR JURNALI (REYTING DAFTARCHASI)
// =========================================================

function renderJournal() {
  const tbody = document.getElementById("journalTableBody");
  if (!tbody) return;

  tbody.innerHTML = journalList.map((item, idx) => {
    let cls = "score-high";
    if (item.totalScore < 70) cls = "score-low";
    else if (item.totalScore < 86) cls = "score-medium";

    return `
      <tr>
        <td>${idx + 1}</td>
        <td><strong>${escapeHtml(item.subject)}</strong></td>
        <td>${escapeHtml(item.teacher)}</td>
        <td>${escapeHtml(item.type)}</td>
        <td>${item.currentScore} / 40</td>
        <td>${item.midtermScore} / 20</td>
        <td>${item.finalScore} / 40</td>
        <td><span class="score-badge ${cls}">${item.totalScore} ball</span></td>
        <td><strong>${item.grade}</strong></td>
      </tr>
    `;
  }).join("");
}

// =========================================================
// 10. DAVOMAT VA NB (QOLDIRILGAN SOATLAR) MONITORINGI
// =========================================================

function renderAttendance() {
  const tbody = document.getElementById("attendanceTableBody");
  if (!tbody) return;

  let totalAll = 0;
  let attendedAll = 0;
  let absenceAll = 0;

  tbody.innerHTML = attendanceList.map(item => {
    totalAll += item.totalHours;
    attendedAll += item.attendedHours;
    absenceAll += (item.excusedHours + item.unexcusedHours);

    let statusBadge = `<span class="badge-safe">Qoniqarli</span>`;
    if (item.unexcusedHours > 6) {
      statusBadge = `<span class="badge-warning">Ogohlantirish</span>`;
    }

    return `
      <tr>
        <td><strong>${escapeHtml(item.subject)}</strong></td>
        <td>${item.totalHours} soat</td>
        <td>${item.attendedHours} soat</td>
        <td><span style="color:#059669; font-weight:600;">${item.excusedHours} soat</span></td>
        <td><span style="color:#dc2626; font-weight:600;">${item.unexcusedHours} soat</span></td>
        <td>${statusBadge}</td>
      </tr>
    `;
  }).join("");

  document.getElementById("statTotalHours").textContent = `${totalAll} soat`;
  document.getElementById("statAttendedHours").textContent = `${attendedAll} soat`;
  document.getElementById("statAbsenceHours").textContent = `${absenceAll} soat (NB)`;

  const pct = ((attendedAll / totalAll) * 100).toFixed(1);
  document.getElementById("statPercentage").textContent = `${pct}%`;

  const warnBadge = document.getElementById("attendanceWarningBadge");
  if (absenceAll >= 74) {
    warnBadge.className = "status-safe-badge";
    warnBadge.style.backgroundColor = "#fee2e2";
    warnBadge.style.color = "#991b1b";
    warnBadge.style.borderColor = "#f87171";
    warnBadge.textContent = "⚠️ XAVF: 74 soatlik limitdan oshgan!";
  } else {
    warnBadge.className = "status-safe-badge";
    warnBadge.textContent = `✔ Davomat holati: Qoniqarli (${absenceAll}/74 soat)`;
  }
}

// =========================================================
// 11. ELEKTRON ARIZALAR VA DEKANAT TASDIQLASHI
// =========================================================

function renderApplications() {
  const tbody = document.getElementById("applicationsTableBody");
  if (!tbody) return;

  const isViceDean = (currentSession && (currentSession.role === "vice_dean" || currentSession.role === "dean"));

  tbody.innerHTML = applicationsList.map(app => {
    let actionBtn = "";
    if (isViceDean && app.status === "Kutilmoqda") {
      actionBtn = `
        <button class="btn btn-success" onclick="approveApplication('${app.id}')" style="font-size:0.75rem; padding:0.25rem 0.5rem;">
          ✔ Tasdiqlash
        </button>
      `;
    }

    let statusTag = app.status === "Tasdiqlangan" 
      ? `<span class="badge-safe">Tasdiqlangan (Sababli)</span>`
      : `<span class="badge-warning">Kutilmoqda</span>`;

    return `
      <tr>
        <td><strong>${app.id}</strong></td>
        <td>${escapeHtml(app.studentName)}</td>
        <td>${escapeHtml(app.reason)}</td>
        <td>${escapeHtml(app.dateRange)}</td>
        <td>${escapeHtml(app.submittedAt)}</td>
        <td>${statusTag}</td>
        <td>
          <div style="font-size:0.8rem; color:#475569;">${escapeHtml(app.note || "Dekanat ko'rib chiqishi kutilmoqda")}</div>
          <div style="margin-top:0.35rem;">${actionBtn}</div>
        </td>
      </tr>
    `;
  }).join("");
}

const appModal = document.getElementById("appModal");
const appModalForm = document.getElementById("appModalForm");

window.openApplicationModal = function() {
  appModalForm.reset();
  const today = new Date().toISOString().split("T")[0];
  document.getElementById("appStartDate").value = today;
  document.getElementById("appEndDate").value = today;
  appModal.classList.remove("hidden");
};

window.closeAppModal = function() {
  appModal.classList.add("hidden");
};

appModalForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const reason = document.getElementById("appReason").value;
  const start = document.getElementById("appStartDate").value;
  const end = document.getElementById("appEndDate").value;
  const details = document.getElementById("appDetails").value.trim();

  const newApp = {
    id: "app-" + (applicationsList.length + 101),
    studentName: currentSession ? currentSession.name : "Aliyev Vali",
    reason: reason,
    dateRange: `${start} dan ${end} gacha`,
    submittedAt: new Date().toLocaleDateString() + " " + new Date().toLocaleTimeString().slice(0,5),
    status: "Kutilmoqda",
    note: details
  };

  applicationsList.unshift(newApp);
  setStorage(KEYS.APPLICATIONS, applicationsList);
  closeAppModal();
  renderApplications();
  showToast("Arizangiz dekanatga muvaffaqiyatli yuborildi!", "ok");
});

window.approveApplication = function(appId) {
  const found = applicationsList.find(a => a.id === appId);
  if (found) {
    found.status = "Tasdiqlangan";
    found.note = `Dekan muovini ${currentSession.name} tomonidan sababli deb tasdiqlandi. NB soatlari sababli qatoriga o'tkazildi.`;
    setStorage(KEYS.APPLICATIONS, applicationsList);
    renderApplications();
    showToast("Ariza tasdiqlandi va darslar sababli deb hisoblandi!", "ok");
  }
};

// =========================================================
// 12. KAFEDRA MUDIRI KABINETI
// =========================================================

function renderDepartmentStaff() {
  const tbody = document.getElementById("departmentTableBody");
  if (!tbody) return;

  tbody.innerHTML = INITIAL_DEPARTMENT_STAFF.map(item => `
    <tr>
      <td><strong>${escapeHtml(item.name)}</strong></td>
      <td>${escapeHtml(item.title)}</td>
      <td>${escapeHtml(item.courses)}</td>
      <td><strong>${escapeHtml(item.load)}</strong></td>
      <td><span class="score-badge score-high">${escapeHtml(item.rating)}</span></td>
    </tr>
  `).join("");
}

// =========================================================
// 13. TOAST VA YORDAMCHI
// =========================================================

function escapeHtml(s) {
  if (s === null || s === undefined) return "";
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function showToast(msg, type = "ok") {
  const hub = document.getElementById("toastHub");
  const t = document.createElement("div");
  t.className = `toast-item ${type === "warn" ? "toast-warn" : "toast-ok"}`;
  t.innerHTML = `<span>${type === "warn" ? "⚠️" : "✅"}</span> <span>${msg}</span>`;
  hub.appendChild(t);

  setTimeout(() => {
    t.style.opacity = "0";
    t.style.transition = "all 0.25s ease";
    setTimeout(() => t.remove(), 250);
  }, 3200);
}

// =========================================================
// 14. DASTURNI BOSHLASH
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  checkSession();
});
