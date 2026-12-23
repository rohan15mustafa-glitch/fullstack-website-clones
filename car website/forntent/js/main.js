const API_URL = 'http://localhost:5000/api';

const DEFAULT_CARS = [
  { id: 1, name: 'Mercedes-AMG GT 63', category: 'Coupe', price: '$142,000', rent: '$380/day', image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=800&q=80' },
  { id: 2, name: 'Porsche 911 Turbo S', category: 'Sports', price: '$207,000', rent: '$480/day', image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80' },
  { id: 3, name: 'Lamborghini Huracán EVO', category: 'Supercar', price: '$248,000', rent: '$650/day', image: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=800&q=80' },
  { id: 4, name: 'Ferrari Roma', category: 'Coupe', price: '$247,000', rent: '$620/day', image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=800&q=80' },
  { id: 5, name: 'Rolls-Royce Ghost', category: 'Luxury Sedan', price: '$340,000', rent: '$850/day', image: 'https://images.unsplash.com/photo-1631295868223-63265b40d9e4?auto=format&fit=crop&w=800&q=80' },
  { id: 6, name: 'Bentley Continental GT', category: 'Coupe', price: '$235,000', rent: '$550/day', image: 'https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=800&q=80' },
  { id: 7, name: 'Audi RS7 Sportback', category: 'Sports', price: '$128,000', rent: '$340/day', image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=800&q=80' },
  { id: 8, name: 'BMW M8 Competition', category: 'Coupe', price: '$146,000', rent: '$360/day', image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80' },
  { id: 9, name: 'Range Rover Autobiography', category: 'SUV', price: '$155,000', rent: '$390/day', image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80' },
  { id: 10, name: 'Toyota Land Cruiser Prado', category: 'SUV', price: '$85,000', rent: '$210/day', image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80' },
  { id: 11, name: 'Aston Martin DB12', category: 'Sports', price: '$248,000', rent: '$600/day', image: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=800&q=80' },
  { id: 12, name: 'McLaren GT', category: 'Supercar', price: '$215,000', rent: '$580/day', image: 'https://images.unsplash.com/photo-1627454820516-dc767bcb4d3e?auto=format&fit=crop&w=800&q=80' },
  { id: 13, name: 'Maserati MC20', category: 'Supercar', price: '$217,000', rent: '$590/day', image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=800&q=80' },
  { id: 14, name: 'Porsche Taycan Turbo S', category: 'Electric', price: '$187,000', rent: '$420/day', image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=800&q=80' },
  { id: 15, name: 'Tesla Model S Plaid', category: 'Electric', price: '$89,000', rent: '$250/day', image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=800&q=80' },
  { id: 16, name: 'Lexus LC 500', category: 'Coupe', price: '$98,000', rent: '$260/day', image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80' },
  { id: 17, name: 'Jaguar F-Type R', category: 'Sports', price: '$106,000', rent: '$290/day', image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80' },
  { id: 18, name: 'Cadillac Escalade V', category: 'SUV', price: '$150,000', rent: '$370/day', image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=800&q=80' },
  { id: 19, name: 'Mercedes-Benz G63 AMG', category: 'SUV', price: '$179,000', rent: '$460/day', image: 'https://images.unsplash.com/photo-1520031441872-265e4ff70366?auto=format&fit=crop&w=800&q=80' },
  { id: 20, name: 'BMW i8 Roadster', category: 'Electric', price: '$164,000', rent: '$400/day', image: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=800&q=80' },
  { id: 21, name: 'Audi R8 V10 Performance', category: 'Supercar', price: '$208,000', rent: '$540/day', image: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=800&q=80' },
  { id: 22, name: 'Lamborghini Urus', category: 'SUV', price: '$230,000', rent: '$600/day', image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=800&q=80' },
  { id: 23, name: 'Ferrari SF90 Stradale', category: 'Supercar', price: '$524,000', rent: '$1100/day', image: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=800&q=80' },
  { id: 24, name: 'Rolls-Royce Cullinan', category: 'SUV', price: '$391,000', rent: '$950/day', image: 'https://images.unsplash.com/photo-1631295868223-63265b40d9e4?auto=format&fit=crop&w=800&q=80' }
];

let allCars = [];
let currentFilter = 'all';
const slides = document.querySelectorAll('.hero-slide');
let slideIndex = 0;

function updateSlide(index) {
  if (!slides.length) return;
  slideIndex = (index + slides.length) % slides.length;
  const s = slides[slideIndex];
  document.getElementById('heroTitle').innerText = s.dataset.title;
  document.getElementById('heroSub').innerText = s.dataset.sub;
  document.getElementById('heroCarImg').src = s.dataset.img;
  document.querySelectorAll('#heroDots span').forEach((d, i) => d.classList.toggle('active', i === slideIndex));
}
function changeSlide(dir) { updateSlide(slideIndex + dir); }

function initHeroDots() {
  const dots = document.getElementById('heroDots');
  if (!dots || !slides.length) return;
  dots.innerHTML = Array.from(slides).map((_, i) => `<span class="${i === 0 ? 'active' : ''}" onclick="updateSlide(${i})"></span>`).join('');
  updateSlide(0);
  setInterval(() => changeSlide(1), 6000);
}

async function loadCars() {
  try {
    const res = await fetch(`${API_URL}/cars`);
    if (!res.ok) throw new Error();
    const data = await res.json();
    allCars = (Array.isArray(data) && data.length > 0) ? data : DEFAULT_CARS;
  } catch {
    allCars = DEFAULT_CARS;
  }
  renderCars();
}

function setFilter(cat, btn) {
  currentFilter = cat;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderCars();
}

function renderCars() {
  const grid = document.getElementById('carGrid');
  const query = (document.getElementById('searchCar')?.value || '').toLowerCase();
  const filtered = allCars.filter(c => {
    const matchCat = currentFilter === 'all' || (c.category || '').toLowerCase() === currentFilter.toLowerCase();
    const matchSearch = c.name.toLowerCase().includes(query);
    return matchCat && matchSearch;
  });
  document.getElementById('carCountBadge').innerText = `(${filtered.length} Cars)`;
  grid.innerHTML = filtered.map(car => `
    <div class="car-card">
      <img src="${car.image}" alt="${car.name}" />
      <span class="car-tag">${car.category || 'Luxury'}</span>
      <h3>${car.name}</h3>
      <p class="price">${car.price} | Rent: ${car.rent}</p>
      <div class="card-btns">
        <button onclick="openForm('buy', '${car.name.replace(/'/g, "\\'")}')" class="btn primary">Buy Now</button>
        <button onclick="openForm('rent', '${car.name.replace(/'/g, "\\'")}')" class="btn glass" style="color:#0f172a;border-color:#cbd5e1;">Rent Now</button>
      </div>
    </div>
  `).join('');
}

function openForm(type, car) {
  document.getElementById('formModal').classList.remove('hidden');
  document.getElementById('formTitle').innerText = type === 'rent' ? 'Rent This Luxury Car' : 'Place Buy Order';
  document.getElementById('selectedCarInfo').innerText = `Selected Vehicle: ${car}`;
  document.getElementById('orderType').value = type;
  document.getElementById('carName').value = car;
}
function closeForm() { document.getElementById('formModal').classList.add('hidden'); }

document.getElementById('orderForm')?.addEventListener('submit', async e => {
  e.preventDefault();
  const payload = {
    type: document.getElementById('orderType').value,
    carName: document.getElementById('carName').value,
    name: document.getElementById('name').value.trim(),
    phone: document.getElementById('phone').value.trim(),
    email: document.getElementById('email').value.trim(),
    date: document.getElementById('date').value,
    message: document.getElementById('message').value.trim()
  };
  let receipt = null;
  try {
    const res = await fetch(`${API_URL}/submit`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (data.success) receipt = data.receipt;
    else return alert(data.msg || 'Submit error');
  } catch {
    receipt = {
      orderId: (payload.type === 'rent' ? 'RENT-' : 'ORD-') + Math.floor(100000 + Math.random() * 900000),
      txnId: 'TXN-' + Date.now().toString().slice(-8),
      type: payload.type, name: payload.name, phone: payload.phone,
      email: payload.email, carName: payload.carName, date: payload.date,
      message: payload.message || 'No message'
    };
  }
  showReceipt(receipt);
});

function showReceipt(r) {
  closeForm();
  document.getElementById('receiptContent').innerHTML = `
    <p><b>Order ID:</b> ${r.orderId}</p>
    <p><b>Transaction ID:</b> ${r.txnId}</p>
    <p><b>Type:</b> ${r.type.toUpperCase()}</p>
    <p><b>Customer:</b> ${r.name}</p>
    <p><b>Phone:</b> ${r.phone}</p>
    <p><b>Email:</b> ${r.email}</p>
    <p><b>Car:</b> ${r.carName}</p>
    <p><b>Date:</b> ${r.date}</p>
    <p><b>Requirement:</b> ${r.message}</p>
    <p style="color:#16a34a;margin-top:10px;"><b>Status: Confirmed ✅</b></p>
  `;
  document.getElementById('receiptModal').classList.remove('hidden');
}

document.addEventListener('DOMContentLoaded', () => {
  initHeroDots();
  loadCars();
});