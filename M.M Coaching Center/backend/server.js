const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 300 }));

const dataDir = path.join(__dirname, 'data');
const admissionsDir = path.join(dataDir, 'admissions');
const inquiriesDir = path.join(dataDir, 'inquiries');
const coursesFile = path.join(dataDir, 'courses.json');
const adminFile = path.join(dataDir, 'admin.json');

[dataDir, admissionsDir, inquiriesDir].forEach(d => {
  if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
});

const JWT_SECRET = process.env.JWT_SECRET || 'mmm_coaching_soft_secret_2025';

// Default Admin
if (!fs.existsSync(adminFile)) {
  const defaultAdmin = {
    email: (process.env.ADMIN_EMAIL || 'admin@gmail.com').trim(),
    passwordHash: bcrypt.hashSync((process.env.ADMIN_PASSWORD || 'admin123').trim(), 10)
  };
  fs.writeFileSync(adminFile, JSON.stringify(defaultAdmin, null, 2));
}

const getAdmin = () => JSON.parse(fs.readFileSync(adminFile, 'utf8'));
const saveAdmin = a => fs.writeFileSync(adminFile, JSON.stringify(a, null, 2));

// 25 Programs Collection (All Levels)
const defaultCourses = [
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

if (!fs.existsSync(coursesFile)) {
  fs.writeFileSync(coursesFile, JSON.stringify(defaultCourses, null, 2));
}

const readCourses = () => JSON.parse(fs.readFileSync(coursesFile, 'utf8'));
const writeCourses = c => fs.writeFileSync(coursesFile, JSON.stringify(c, null, 2));

function auth(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ msg: 'Login required' });
  try {
    req.admin = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ msg: 'Invalid token' });
  }
}

// Admin Login
app.post('/api/admin/login', (req, res) => {
  const email = (req.body.email || '').trim();
  const password = (req.body.password || '').trim();
  const admin = getAdmin();

  if (email.toLowerCase() !== admin.email.toLowerCase()) {
    return res.status(400).json({ msg: 'Galat email' });
  }
  if (!bcrypt.compareSync(password, admin.passwordHash)) {
    return res.status(400).json({ msg: 'Galat password' });
  }
  const token = jwt.sign({ email: admin.email }, JWT_SECRET, { expiresIn: '1d' });
  res.json({ token });
});

app.post('/api/admin/update-credentials', auth, (req, res) => {
  const { email, newPassword } = req.body;
  const admin = getAdmin();
  if (email && email.trim()) admin.email = email.trim();
  if (newPassword && newPassword.trim()) {
    admin.passwordHash = bcrypt.hashSync(newPassword.trim(), 10);
  }
  saveAdmin(admin);
  res.json({ success: true, msg: 'Credentials updated' });
});

app.get('/api/courses', (req, res) => {
  let courses = readCourses();
  if (!Array.isArray(courses) || courses.length < 20) {
    writeCourses(defaultCourses);
    courses = defaultCourses;
  }
  res.json(courses);
});

app.post('/api/admin/courses', auth, (req, res) => {
  const { title, level, subject, duration, fee, desc } = req.body;
  if (!title || !level || !subject) return res.status(400).json({ msg: 'Title, Level aur Subject zaroori hain' });
  const courses = readCourses();
  const newCourse = {
    id: Date.now(),
    title, level,
    subject: subject || 'General',
    duration: duration || '3 Months',
    fee: fee || 'Rs. 3,000/month',
    desc: desc || 'Complete coaching program.'
  };
  courses.push(newCourse);
  writeCourses(courses);
  res.json(newCourse);
});

app.delete('/api/admin/courses/:id', auth, (req, res) => {
  let courses = readCourses();
  courses = courses.filter(c => c.id != req.params.id);
  writeCourses(courses);
  res.json({ msg: 'Course deleted' });
});

function saveSecure(folder, record) {
  const id = `${Date.now()}-${Math.floor(Math.random() * 9999)}`;
  fs.writeFileSync(path.join(folder, `${id}.json`), JSON.stringify(record, null, 2));
}

// Submit Admission / Inquiry (Cash Only — No Payment Gateway)
app.post('/api/submit', async (req, res) => {
  const { type, studentName, parentName, phone, email, level, program, date, message } = req.body;
  if (!type || !studentName || !parentName || !phone || !email || !level || !date) {
    return res.status(400).json({ msg: 'Saari zaroori fields bharein' });
  }
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const phoneOk = /^[0-9+\-\s]{10,15}$/.test(phone);
  if (!emailOk || !phoneOk) return res.status(400).json({ msg: 'Email ya phone sahi nahi' });

  const regId = (type === 'inquiry' ? 'INQ-' : 'MMM-') + Math.floor(100000 + Math.random() * 900000);
  const txnId = 'TXN-' + Date.now().toString().slice(-8);
  const record = {
    orderId: regId,
    txnId,
    type,
    studentName,
    parentName,
    phone,
    email,
    level,
    program: program || 'General Inquiry',
    date,
    message: message || 'No additional requirement',
    paymentMode: 'Cash at Campus Counter (No Online Payment)',
    status: 'Confirmed',
    createdAt: new Date().toISOString()
  };

  const folder = type === 'inquiry' ? inquiriesDir : admissionsDir;
  saveSecure(folder, record);
  res.json({ success: true, receipt: record });
});

app.get('/api/admin/data', auth, (req, res) => {
  const readFolder = dir => fs.readdirSync(dir).map(f => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')));
  res.json({
    orders: readFolder(admissionsDir),
    bookings: readFolder(inquiriesDir),
    courses: readCourses()
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`MMM Coaching Backend running on ${PORT}`));