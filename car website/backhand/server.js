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
const ordersDir = path.join(dataDir, 'orders');
const bookingsDir = path.join(dataDir, 'bookings');
const carsFile = path.join(dataDir, 'cars.json');
const adminFile = path.join(dataDir, 'admin.json');

[dataDir, ordersDir, bookingsDir].forEach(d => {
  if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
});

const JWT_SECRET = process.env.JWT_SECRET || 'luxury_crest_secret_2025';

// Admin default setup
if (!fs.existsSync(adminFile)) {
  const defaultAdmin = {
    email: 'admin@gmail.com',
    passwordHash: bcrypt.hashSync('admin123', 10)
  };
  fs.writeFileSync(adminFile, JSON.stringify(defaultAdmin, null, 2));
}

const getAdmin = () => JSON.parse(fs.readFileSync(adminFile, 'utf8'));
const saveAdmin = a => fs.writeFileSync(adminFile, JSON.stringify(a, null, 2));

// 30 Luxury Cars (All filters covered)
const defaultCars = [
  // SUV (8)
  { id: 1, name: 'Range Rover Autobiography', category: 'SUV', price: '$155,000', rent: '$390/day', image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80' },
  { id: 2, name: 'Toyota Land Cruiser Prado', category: 'SUV', price: '$85,000', rent: '$210/day', image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80' },
  { id: 3, name: 'Cadillac Escalade V', category: 'SUV', price: '$150,000', rent: '$370/day', image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=800&q=80' },
  { id: 4, name: 'Mercedes-Benz G63 AMG', category: 'SUV', price: '$179,000', rent: '$460/day', image: 'https://images.unsplash.com/photo-1520031441872-265e4ff70366?auto=format&fit=crop&w=800&q=80' },
  { id: 5, name: 'Lamborghini Urus', category: 'SUV', price: '$230,000', rent: '$600/day', image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=800&q=80' },
  { id: 6, name: 'Rolls-Royce Cullinan', category: 'SUV', price: '$391,000', rent: '$950/day', image: 'https://images.unsplash.com/photo-1631295868223-63265b40d9e4?auto=format&fit=crop&w=800&q=80' },
  { id: 7, name: 'BMW XM Label Red', category: 'SUV', price: '$186,000', rent: '$440/day', image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80' },
  { id: 8, name: 'Audi RS Q8', category: 'SUV', price: '$135,000', rent: '$350/day', image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=800&q=80' },

  // Sports (6)
  { id: 9, name: 'Porsche 911 Turbo S', category: 'Sports', price: '$207,000', rent: '$480/day', image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80' },
  { id: 10, name: 'Audi RS7 Sportback', category: 'Sports', price: '$128,000', rent: '$340/day', image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=800&q=80' },
  { id: 11, name: 'Aston Martin DB12', category: 'Sports', price: '$248,000', rent: '$600/day', image: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=800&q=80' },
  { id: 12, name: 'Jaguar F-Type R', category: 'Sports', price: '$106,000', rent: '$290/day', image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80' },
  { id: 13, name: 'BMW M4 Competition', category: 'Sports', price: '$98,000', rent: '$270/day', image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80' },
  { id: 14, name: 'Chevrolet Corvette Z06', category: 'Sports', price: '$115,000', rent: '$310/day', image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80' },

  // Supercar (6)
  { id: 15, name: 'Lamborghini Huracán EVO', category: 'Supercar', price: '$248,000', rent: '$650/day', image: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=800&q=80' },
  { id: 16, name: 'McLaren GT', category: 'Supercar', price: '$215,000', rent: '$580/day', image: 'https://images.unsplash.com/photo-1627454820516-dc767bcb4d3e?auto=format&fit=crop&w=800&q=80' },
  { id: 17, name: 'Maserati MC20', category: 'Supercar', price: '$217,000', rent: '$590/day', image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=800&q=80' },
  { id: 18, name: 'Audi R8 V10 Performance', category: 'Supercar', price: '$208,000', rent: '$540/day', image: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=800&q=80' },
  { id: 19, name: 'Ferrari SF90 Stradale', category: 'Supercar', price: '$524,000', rent: '$1100/day', image: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=800&q=80' },
  { id: 20, name: 'Ford GT Heritage', category: 'Supercar', price: '$500,000', rent: '$1050/day', image: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=800&q=80' },

  // Electric (5)
  { id: 21, name: 'Porsche Taycan Turbo S', category: 'Electric', price: '$187,000', rent: '$420/day', image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=800&q=80' },
  { id: 22, name: 'Tesla Model S Plaid', category: 'Electric', price: '$89,000', rent: '$250/day', image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=800&q=80' },
  { id: 23, name: 'BMW i8 Roadster', category: 'Electric', price: '$164,000', rent: '$400/day', image: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=800&q=80' },
  { id: 24, name: 'Audi e-tron GT', category: 'Electric', price: '$106,000', rent: '$280/day', image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=800&q=80' },
  { id: 25, name: 'Lucid Air Dream Edition', category: 'Electric', price: '$169,000', rent: '$390/day', image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=800&q=80' },

  // Coupe (5)
  { id: 26, name: 'Mercedes-AMG GT 63', category: 'Coupe', price: '$142,000', rent: '$380/day', image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=800&q=80' },
  { id: 27, name: 'Ferrari Roma', category: 'Coupe', price: '$247,000', rent: '$620/day', image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=800&q=80' },
  { id: 28, name: 'Bentley Continental GT', category: 'Coupe', price: '$235,000', rent: '$550/day', image: 'https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=800&q=80' },
  { id: 29, name: 'BMW M8 Competition', category: 'Coupe', price: '$146,000', rent: '$360/day', image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80' },
  { id: 30, name: 'Lexus LC 500', category: 'Coupe', price: '$98,000', rent: '$260/day', image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80' }
];

// Agar cars.json nahi hai ya 20 se kam cars hain to auto-seed karo
let needSeed = !fs.existsSync(carsFile);
if (!needSeed) {
  try {
    const existing = JSON.parse(fs.readFileSync(carsFile, 'utf8'));
    if (!Array.isArray(existing) || existing.length < 20) needSeed = true;
  } catch { needSeed = true; }
}
if (needSeed) {
  fs.writeFileSync(carsFile, JSON.stringify(defaultCars, null, 2));
}

const readCars = () => JSON.parse(fs.readFileSync(carsFile));
const writeCars = c => fs.writeFileSync(carsFile, JSON.stringify(c, null, 2));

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

// Admin Credentials Update
app.post('/api/admin/update-credentials', auth, (req, res) => {
  const { email, newPassword } = req.body;
  const admin = getAdmin();
  if (email && email.trim()) admin.email = email.trim();
  if (newPassword && newPassword.trim()) {
    admin.passwordHash = bcrypt.hashSync(newPassword.trim(), 10);
  }
  saveAdmin(admin);
  res.json({ success: true, msg: 'Credentials update ho gaye' });
});

app.get('/api/cars', (req, res) => {
  let cars = readCars();
  if (!Array.isArray(cars) || cars.length < 20) {
    writeCars(defaultCars);
    cars = defaultCars;
  }
  res.json(cars);
});

app.post('/api/admin/cars', auth, (req, res) => {
  const { name, category, price, rent, image } = req.body;
  if (!name || !price || !rent || !image) return res.status(400).json({ msg: 'Saari fields bharein' });
  const cars = readCars();
  const newCar = { id: Date.now(), name, category: category || 'Coupe', price, rent, image };
  cars.push(newCar);
  writeCars(cars);
  res.json(newCar);
});

app.delete('/api/admin/cars/:id', auth, (req, res) => {
  let cars = readCars();
  cars = cars.filter(c => c.id != req.params.id);
  writeCars(cars);
  res.json({ msg: 'Car deleted' });
});

function saveSecure(folder, record) {
  const id = `${Date.now()}-${Math.floor(Math.random() * 9999)}`;
  fs.writeFileSync(path.join(folder, `${id}.json`), JSON.stringify(record, null, 2));
}

async function sendReceiptEmail(to, receipt) {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) return;
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
  });
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to,
    subject: `Order Confirmed - ${receipt.orderId}`,
    html: `<h2>LUXEDRIVE Receipt</h2>
      <p><b>Order ID:</b> ${receipt.orderId}</p>
      <p><b>Transaction ID:</b> ${receipt.txnId}</p>
      <p><b>Car:</b> ${receipt.carName}</p>
      <p><b>Type:</b> ${receipt.type.toUpperCase()}</p>
      <p><b>Name:</b> ${receipt.name}</p>
      <p><b>Phone:</b> ${receipt.phone}</p>
      <p><b>Date:</b> ${receipt.date}</p>
      <p><b>Message:</b> ${receipt.message}</p>`
  }).catch(() => {});
}

app.post('/api/submit', async (req, res) => {
  const { type, name, phone, email, carName, date, message } = req.body;
  if (!type || !name || !phone || !email || !carName || !date) {
    return res.status(400).json({ msg: 'Saari zaroori fields bharein' });
  }
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const phoneOk = /^[0-9+\-\s]{10,15}$/.test(phone);
  if (!emailOk || !phoneOk) return res.status(400).json({ msg: 'Email ya phone sahi nahi' });

  const orderId = (type === 'rent' ? 'RENT-' : 'ORD-') + Math.floor(100000 + Math.random() * 900000);
  const txnId = 'TXN-' + Date.now().toString().slice(-8);
  const record = {
    orderId, txnId, type, name, phone, email, carName, date,
    message: message || 'No message',
    status: 'Confirmed',
    createdAt: new Date().toISOString()
  };

  const folder = type === 'rent' ? bookingsDir : ordersDir;
  saveSecure(folder, record);
  await sendReceiptEmail(email, record);
  res.json({ success: true, receipt: record });
});

app.get('/api/admin/data', auth, (req, res) => {
  const readFolder = dir => fs.readdirSync(dir).map(f => JSON.parse(fs.readFileSync(path.join(dir, f))));
  res.json({ orders: readFolder(ordersDir), bookings: readFolder(bookingsDir), cars: readCars() });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));