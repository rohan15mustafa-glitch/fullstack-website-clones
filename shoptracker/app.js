let customers = JSON.parse(localStorage.getItem("shop_customers")) || [];
let currentCustomerId = null;
let currentTab = "estimates";
const tabLabels = {
  estimates: "Estimate",
  deposits: "Deposit Paid",
  invoices: "Paid Invoice",
  parts: "Ordered Part",
  repairs: "Repair History",
};
const listScreen = document.getElementById("listScreen");
const profileScreen = document.getElementById("profileScreen");
const backBtn = document.getElementById("backBtn");
const searchInput = document.getElementById("searchInput");
const toggleAddBtn = document.getElementById("toggleAddBtn");
const addCustomerForm = document.getElementById("addCustomerForm");
const customerList = document.getElementById("customerList");
const profName = document.getElementById("profName");
const profDetails = document.getElementById("profDetails");
const deleteCustBtn = document.getElementById("deleteCustBtn");
const tabBtns = document.querySelectorAll(".tab-btn");
const tabTitle = document.getElementById("tabTitle");
const addRecordForm = document.getElementById("addRecordForm");
const recordsContainer = document.getElementById("recordsContainer");
document.getElementById("recDate").valueAsDate = new Date();
function saveData() {
  localStorage.setItem("shop_customers", JSON.stringify(customers));
}
function renderCustomers(filter = "") {
  customerList.innerHTML = "";
  const filtered = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(filter.toLowerCase()) ||
      c.car.toLowerCase().includes(filter.toLowerCase()),
  );
  if (filtered.length === 0) {
    customerList.innerHTML = `<p class="muted" style="text-align:center; padding:20px;">No customers found. Click "+ Add Customer" to start.</p>`;
    return;
  }
  filtered.forEach((cust) => {
    const div = document.createElement("div");
    div.className = "card cust-card";
    div.innerHTML = `
      <div>
        <strong>${cust.name}</strong>
        <p class="muted">${cust.car} • ${cust.phone}</p>
      </div>
      <span>→</span>
    `;
    div.onclick = () => openProfile(cust.id);
    customerList.appendChild(div);
  });
}
function openProfile(id) {
  currentCustomerId = id;
  const cust = customers.find((c) => c.id === id);
  if (!cust) return;
  profName.textContent = cust.name;
  profDetails.textContent = `${cust.car} • ${cust.phone}`;
  listScreen.classList.add("hidden");
  profileScreen.classList.remove("hidden");
  backBtn.classList.remove("hidden");
  renderRecords();
}
function renderRecords() {
  const cust = customers.find((c) => c.id === currentCustomerId);
  if (!cust) return;
  tabTitle.textContent = `Add ${tabLabels[currentTab]}`;
  const items = cust.records[currentTab] || [];
  recordsContainer.innerHTML = "";
  if (items.length === 0) {
    recordsContainer.innerHTML = `<p class="muted" style="text-align:center; padding:16px;">No ${tabLabels[currentTab].toLowerCase()} records yet.</p>`;
    return;
  }
  items.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "card record-item";
    div.innerHTML = `
      <div>
        <strong>${item.desc}</strong>
        <p class="muted">${item.date}</p>
      </div>
      <div>
        <span class="record-amount">$${parseFloat(item.amount).toFixed(2)}</span>
        <button class="btn-danger" onclick="deleteRecord(${index})">✕</button>
      </div>
    `;
    recordsContainer.appendChild(div);
  });
}
window.deleteRecord = function (index) {
  const cust = customers.find((c) => c.id === currentCustomerId);
  cust.records[currentTab].splice(index, 1);
  saveData();
  renderRecords();
};
toggleAddBtn.onclick = () => {
  addCustomerForm.classList.toggle("hidden");
};
addCustomerForm.onsubmit = (e) => {
  e.preventDefault();
  const newCust = {
    id: Date.now().toString(),
    name: document.getElementById("custName").value.trim(),
    phone: document.getElementById("custPhone").value.trim(),
    car: document.getElementById("custCar").value.trim(),
    records: {
      estimates: [],
      deposits: [],
      invoices: [],
      parts: [],
      repairs: [],
    },
  };
  customers.unshift(newCust);
  saveData();
  addCustomerForm.reset();
  addCustomerForm.classList.add("hidden");
  renderCustomers(searchInput.value);
};
addRecordForm.onsubmit = (e) => {
  e.preventDefault();
  const cust = customers.find((c) => c.id === currentCustomerId);
  if (!cust) return;
  const entry = {
    desc: document.getElementById("recDesc").value.trim(),
    amount: document.getElementById("recAmount").value,
    date: document.getElementById("recDate").value,
  };
  cust.records[currentTab].unshift(entry);
  saveData();
  addRecordForm.reset();
  document.getElementById("recDate").valueAsDate = new Date();
  renderRecords();
};
tabBtns.forEach((btn) => {
  btn.onclick = () => {
    tabBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentTab = btn.dataset.tab;
    renderRecords();
  };
});
backBtn.onclick = () => {
  profileScreen.classList.add("hidden");
  backBtn.classList.add("hidden");
  listScreen.classList.remove("hidden");
  renderCustomers(searchInput.value);
};
deleteCustBtn.onclick = () => {
  if (confirm("Delete this customer and all records?")) {
    customers = customers.filter((c) => c.id !== currentCustomerId);
    saveData();
    backBtn.click();
  }
};
searchInput.oninput = (e) => {
  renderCustomers(e.target.value);
};
renderCustomers();
