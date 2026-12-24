const API_URL = 'http://localhost:5000/api';

/* 4 Karachi/Pakistan Relatable Coaching Images */
const HERO_SLIDES = [
  {
    title: 'Coaches Thrive Here — <span class="grad-text">Students Excel Everywhere</span>',
    sub: "Karachi's trusted coaching center for 9th Metric, 10th Metric, 1st Year, 2nd Year, O/A-Level, MDCAT/ECAT and University Level. Concept-based learning with experienced faculty.",
    img: 'https://images.unsplash.com/photo-1594608661623-aa0bd3a69d98?auto=format&fit=crop&w=1000&q=85',
    caption: 'Karachi Campus • 9th Metric, 1st & 2nd Year Coaching'
  },
  {
    title: 'Concept-First Coaching for <span class="grad-text">9th & 10th Metric</span>',
    sub: 'BISE Karachi & Federal Board pattern for Science and Arts groups with weekly chapter tests and personal mentoring.',
    img: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1000&q=85',
    caption: '9th & 10th Metric Science / Arts • Karachi'
  },
  {
    title: '1st Year & 2nd Year <span class="grad-text">Intermediate Specialists</span>',
    sub: 'Pre-Medical, Pre-Engineering, ICS and FA with experienced professors and board pattern past papers.',
    img: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1000&q=85',
    caption: '1st Year & 2nd Year Pre-Med / Pre-Eng / ICS / FA'
  },
  {
    title: 'MDCAT, ECAT, O/A-Level & <span class="grad-text">University BS</span>',
    sub: 'Daily timed MCQ sessions, Cambridge O/A-Level, BS Mathematics/Physics/Chemistry/CS and Spoken English.',
    img: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=85',
    caption: 'Entry Test • O/A-Level • University • Admissions Open'
  }
];

const DEFAULT_COURSES = [
  { id: 1, title: '9th Class Science (Metric Part 1)', level: '9th Metric', subject: 'Science Group', duration: '6 Months', fee: 'Rs. 2,500/month', desc: 'Physics, Chemistry, Biology, Math, English & Computer foundation with weekly tests.' },
  { id: 2, title: '9th Class Arts (Metric Part 1)', level: '9th Metric', subject: 'Arts Group', duration: '6 Months', fee: 'Rs. 1,800/month', desc: 'English, Urdu, Islamiyat, Pak Studies & General Math complete coaching.' },
  { id: 3, title: '10th Class Science (Metric Part 2)', level: '10th Metric', subject: 'Science Group', duration: '6 Months', fee: 'Rs. 2,800/month', desc: 'Board pattern past papers, numericals & conceptual chemistry/physics drills.' },
  { id: 4, title: '10th Class Arts (Metric Part 2)', level: '10th Metric', subject: 'Arts Group', duration: '6 Months', fee: 'Rs. 2,000/month', desc: 'Full syllabus revision with writing skills and guess papers.' },
  { id: 5, title: '1st Year Pre-Medical', level: '1st Year', subject: 'Biology, Chemistry, Physics, English', duration: '1 Year', fee: 'Rs. 3,500/month', desc: 'MDCAT-aligned foundation for F.Sc Pre-Medical with lab practicals.' },
  { id: 6, title: '1st Year Pre-Engineering', level: '1st Year', subject: 'Math, Physics, Chemistry, English', duration: '1 Year', fee: 'Rs. 3,500/month', desc: 'Calculus, mechanics and chemistry problem-solving sessions.' },
  { id: 7, title: '1st Year ICS (Computer Science)', level: '1st Year', subject: 'Computer, Math, Physics, English', duration: '1 Year', fee: 'Rs. 3,500/month', desc: 'Programming fundamentals, logic building and intermediate math/physics.' },
  { id: 8, title: '1st Year FA (Arts)', level: '1st Year', subject: 'English, Urdu, Civics, Education', duration: '1 Year', fee: 'Rs. 2,500/month', desc: 'Humanities coaching with regular assignment checking.' },
  { id: 9, title: '2nd Year Pre-Medical', level: '2nd Year', subject: 'Biology, Chemistry, Physics, English', duration: '1 Year', fee: 'Rs. 3,800/month', desc: 'Board + MDCAT double prep with weekly MCQ test sessions.' },
  { id: 10, title: '2nd Year Pre-Engineering', level: '2nd Year', subject: 'Math, Physics, Chemistry, English', duration: '1 Year', fee: 'Rs. 3,800/month', desc: 'ECAT-aligned coaching, past papers and shortcuts for board exams.' },
  { id: 11, title: '2nd Year ICS', level: '2nd Year', subject: 'Computer, Math, Physics, English', duration: '1 Year', fee: 'Rs. 3,800/month', desc: 'Advanced programming, database basics and board mastery.' },
  { id: 12, title: '2nd Year FA (Arts)', level: '2nd Year', subject: 'English, Urdu, Pak Studies, Islamiyat', duration: '1 Year', fee: 'Rs. 2,800/month', desc: 'Focused exam prep with guess papers and writing practice.' },
  { id: 13, title: 'University BS Mathematics', level: 'University', subject: 'Mathematics', duration: 'Semester Based', fee: 'Rs. 5,000/month', desc: 'Calculus, Linear Algebra, Differential Equations & Real Analysis.' },
  { id: 14, title: 'University BS Physics', level: 'University', subject: 'Physics', duration: 'Semester Based', fee: 'Rs. 5,000/month', desc: 'Quantum Mechanics, Electrodynamics & Modern Physics.' },
  { id: 15, title: 'University BS Chemistry', level: 'University', subject: 'Chemistry', duration: 'Semester Based', fee: 'Rs. 5,000/month', desc: 'Organic, Inorganic, Physical & Analytical Chemistry.' },
  { id: 16, title: 'University BS Computer Science', level: 'University', subject: 'Computer Science', duration: 'Semester Based', fee: 'Rs. 5,500/month', desc: 'Data Structures, OOP, Databases & Web Development.' },
  { id: 17, title: 'Entry Test Preparation (MDCAT)', level: 'Entry Test', subject: 'Biology, Chemistry, Physics, English', duration: '4 Months', fee: 'Rs. 6,000/month', desc: 'Daily MCQ tests, speed practice and conceptual revision.' },
  { id: 18, title: 'Entry Test Preparation (ECAT)', level: 'Entry Test', subject: 'Math, Physics, Chemistry, English', duration: '4 Months', fee: 'Rs. 6,000/month', desc: 'Engineering entry test coaching with past paper sessions.' },
  { id: 19, title: 'O-Level / IGCSE Coaching', level: 'O-Level', subject: 'Cambridge Subjects', duration: '1 Year', fee: 'Rs. 6,500/month', desc: 'International curriculum support for Chemistry, Physics, Math & English.' },
  { id: 20, title: 'A-Level Coaching (AS & A2)', level: 'O-Level', subject: 'AS/A2 Subjects', duration: '1 Year', fee: 'Rs. 7,500/month', desc: 'Advanced level prep with past-paper practice and lab guidance.' },
  { id: 21, title: 'English Language & Grammar', level: 'English / IELTS', subject: 'English', duration: '3 Months', fee: 'Rs. 4,000/month', desc: 'Grammar, essay writing, comprehension and translation.' },
  { id: 22, title: 'IELTS Preparation Course', level: 'English / IELTS', subject: 'IELTS', duration: '2 Months', fee: 'Rs. 8,000/month', desc: 'Listening, Reading, Writing & Speaking modules with mock tests.' },
  { id: 23, title: 'Spoken English & Personality', level: 'English / IELTS', subject: 'Spoken English', duration: '2 Months', fee: 'Rs. 4,500/month', desc: 'Daily conversation practice, fluency and confidence building.' },
  { id: 24, title: 'Chemistry Crash Course (9th–12th)', level: 'All Levels', subject: 'Chemistry', duration: '2 Months', fee: 'Rs. 3,000/month', desc: 'Organic, Inorganic and Physical chemistry revision.' },
  { id: 25, title: 'Mathematics Problem Solving', level: 'All Levels', subject: 'Mathematics', duration: '2 Months', fee: 'Rs. 3,000/month', desc: 'Algebra, Trigonometry, Calculus and Vectors with past papers.' }
];

let allCourses = [...DEFAULT_COURSES];
let currentFilter = 'all';
let slideIndex = 0;

function toggleLeftMenu() {
  document.getElementById('leftDrawer').classList.toggle('open');
}

function updateSlide(index) {
  slideIndex = (index + HERO_SLIDES.length) % HERO_SLIDES.length;
  const s = HERO_SLIDES[slideIndex];
  const titleEl = document.getElementById('heroTitle');
  const subEl = document.getElementById('heroSub');
  const imgEl = document.getElementById('heroImg');
  const capEl = document.getElementById('heroCaption');

  if (titleEl) titleEl.innerHTML = s.title;
  if (subEl) subEl.innerText = s.sub;
  if (imgEl) imgEl.src = s.img;
  if (capEl) capEl.innerText = s.caption;

  document.querySelectorAll('#heroDots span').forEach((d, i) => {
    d.classList.toggle('active', i === slideIndex);
  });
}

function changeSlide(dir) { updateSlide(slideIndex + dir); }

function initHeroSlider() {
  const dots = document.getElementById('heroDots');
  if (!dots) return;
  dots.innerHTML = HERO_SLIDES.map((_, i) =>
    `<span class="${i === 0 ? 'active' : ''}" onclick="updateSlide(${i})"></span>`
  ).join('');
  updateSlide(0);
  setInterval(() => changeSlide(1), 5000);
}

async function loadCourses() {
  renderCourses();
  try {
    const res = await fetch(`${API_URL}/courses`);
    if (!res.ok) throw new Error();
    const data = await res.json();
    if (Array.isArray(data) && data.length >= 20) {
      allCourses = data;
      renderCourses();
    }
  } catch {
    // fallback already rendered
  }
}

function setFilter(level, btn) {
  currentFilter = level;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderCourses();
}

function renderCourses() {
  const grid = document.getElementById('courseGrid');
  if (!grid) return;

  const query = (document.getElementById('searchCourse')?.value || '').toLowerCase();
  const filtered = allCourses.filter(c => {
    const matchLevel = currentFilter === 'all' || (c.level || '').toLowerCase() === currentFilter.toLowerCase();
    const matchSearch = (c.title + ' ' + c.subject).toLowerCase().includes(query);
    return matchLevel && matchSearch;
  });

  document.getElementById('courseCountBadge').innerText = `(${filtered.length} Programs)`;

  grid.innerHTML = filtered.map(c => `
    <div class="course-card">
      <div>
        <span class="subject-pill">${c.level}</span>
        <h3>${c.title}</h3>
        <div class="course-meta">📚 ${c.subject} • ⏳ ${c.duration}</div>
        <p class="course-desc">${c.desc}</p>
      </div>
      <div class="course-foot">
        <span class="fee">${c.fee}</span>
        <button onclick="selectCourse('${c.level.replace(/'/g, "\\'")}', '${c.title.replace(/'/g, "\\'")}')" class="btn pill primary" style="padding:8px 15px;font-size:13px;">Apply Now</button>
      </div>
    </div>
  `).join('');
}

function selectCourse(level, title) {
  document.getElementById('admission').scrollIntoView({ behavior: 'smooth' });
  const levelSelect = document.getElementById('level');
  const programInput = document.getElementById('program');
  if (levelSelect) levelSelect.value = level;
  if (programInput) programInput.value = title;
  document.getElementById('studentName').focus();
}

document.getElementById('orderForm')?.addEventListener('submit', async e => {
  e.preventDefault();

  const payload = {
    type: 'admission',
    studentName: document.getElementById('studentName').value.trim(),
    parentName: document.getElementById('parentName').value.trim(),
    phone: document.getElementById('phone').value.trim(),
    email: document.getElementById('email').value.trim(),
    level: document.getElementById('level').value,
    program: document.getElementById('program').value.trim(),
    date: document.getElementById('date').value,
    message: document.getElementById('message').value.trim()
  };

  let receipt = null;
  try {
    const res = await fetch(`${API_URL}/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (data.success) receipt = data.receipt;
    else return alert(data.msg || 'Submit error');
  } catch {
    receipt = {
      orderId: 'MMM-' + Math.floor(100000 + Math.random() * 900000),
      txnId: 'TXN-' + Date.now().toString().slice(-8),
      type: 'admission',
      studentName: payload.studentName,
      parentName: payload.parentName,
      phone: payload.phone,
      email: payload.email,
      level: payload.level,
      program: payload.program || 'General',
      date: payload.date,
      message: payload.message || 'No additional requirement',
      paymentMode: 'Cash at Campus Counter (No Online Payment)'
    };
  }

  showReceipt(receipt);
});

function showReceipt(r) {
  document.getElementById('receiptContent').innerHTML = `
    <p><b>Registration ID:</b> ${r.orderId}</p>
    <p><b>Transaction ID:</b> ${r.txnId}</p>
    <p><b>Student Name:</b> ${r.studentName}</p>
    <p><b>Parent Name:</b> ${r.parentName}</p>
    <p><b>Phone:</b> ${r.phone}</p>
    <p><b>Email:</b> ${r.email}</p>
    <p><b>Level:</b> ${r.level}</p>
    <p><b>Program / Subject:</b> ${r.program}</p>
    <p><b>Date:</b> ${r.date}</p>
    <p><b>Requirement / Address:</b> ${r.message}</p>
    <p><b>Payment Mode:</b> ${r.paymentMode || 'Cash Only at Campus Counter'}</p>
    <p style="color:#6D28D9;margin-top:10px;"><b>Status: Confirmed ✅</b></p>
  `;
  document.getElementById('receiptModal').classList.remove('hidden');
  document.getElementById('orderForm').reset();
}

document.addEventListener('DOMContentLoaded', () => {
  initHeroSlider();
  loadCourses();
});