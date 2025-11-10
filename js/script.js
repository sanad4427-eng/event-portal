// ======= بيانات الفعاليات =======
const events = [
  { id: 1, title: "Web Development Workshop ", date: "2025-11-10", location: "قاعة 1", img: 'https://tse2.mm.bing.net/th/id/OIP.H7c0z8R5UiDUNb_uV2TVPwHaE8?pid=Api&P=0&h=220' },
  { id: 2, title: "Information Technology Conference", date: "2025-11-20", location: "قاعة 2", img: "https://tse3.mm.bing.net/th/id/OIP.kZLnJLmXrO2gWdBPOPhdlAHaE7?pid=Api&P=0&h=220" },
  { id: 3, title: "Programming Hackathon", date: "2025-12-01", location: "قاعة 3", img: "https://tse4.mm.bing.net/th/id/OIP.F0x9WDA0yGvk4SnICoZTrwHaE8?pid=Api&P=0&h=220" },
];

// ======= عرض الفعاليات =======
function displayEvents() {
  const container = document.getElementById("events-list");
  if (!container) return;
  container.innerHTML = "";
  events.forEach(event => {
    const div = document.createElement("div");
    div.className = "event-card";
    div.innerHTML = `
      <img src="${event.img}" alt="${event.title}">
      <div class="content">
        <h3>${event.title}</h3>
        <p>Date: ${event.date}</p>
        <p>Location: ${event.location}</p>
        <button onclick="registerEvent(${event.id}, '${event.title}', '${event.date}')">Register</button>
      </div>
    `;
    container.appendChild(div);
  });
}

// ======= دالة التسجيل =======
function registerEvent(eventId, title, date) {
  const user = JSON.parse(localStorage.getItem('currentUser'));
  if(!user) {
    alert("❌ Please login first!");
    window.location.href = "user/login.html"; // يوجّه المستخدم لصفحة تسجيل الدخول
    return;
  }

  let allRegs = JSON.parse(localStorage.getItem('allRegistrations')) || [];

  const already = allRegs.find(r => r.email === user.email && r.id === eventId);
  if(already) return alert("⚠️ Already registered for this event!");

  const newReg = {
    id: eventId,
    name: user.name || user.email,
    email: user.email,
    eventTitle: title,
    date: date,
    status: "Pending"
  };

  allRegs.push(newReg);
  localStorage.setItem('allRegistrations', JSON.stringify(allRegs));
  alert("✅ Registered successfully!");
}

// ======= عرض جدول التسجيلات للإدارة =======
function initAdminTable() {
  const tableBody = document.getElementById("registrations-table-body");
  if(!tableBody) return;

  function renderTable() {
    const allRegs = JSON.parse(localStorage.getItem('allRegistrations')) || [];
    tableBody.innerHTML = "";
    allRegs.forEach((reg, index) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${reg.name}</td>
        <td>${reg.email}</td>
        <td>${reg.eventTitle}</td>
        <td>${reg.date}</td>
        <td>${reg.status}</td>
        <td>
          <button onclick="changeStatus(${index}, 'Accepted')" class="btn btn-success btn-sm">Accept</button>
          <button onclick="changeStatus(${index}, 'Rejected')" class="btn btn-warning btn-sm">Reject</button>
          <button onclick="deleteReg(${index})" class="btn btn-danger btn-sm">Delete</button>
        </td>
      `;
      tableBody.appendChild(tr);
    });
  }

  window.changeStatus = function(index, status){
    const allRegs = JSON.parse(localStorage.getItem('allRegistrations'));
    allRegs[index].status = status;
    localStorage.setItem('allRegistrations', JSON.stringify(allRegs));
    renderTable();
  };

  window.deleteReg = function(index){
    let allRegs = JSON.parse(localStorage.getItem('allRegistrations'));
    allRegs.splice(index,1);
    localStorage.setItem('allRegistrations', JSON.stringify(allRegs));
    renderTable();
  };

  renderTable();
}

// ======= Navbar تغيير عند Scroll =======
window.addEventListener("scroll", function() {
  const navbar = document.querySelector(".navbar");
  if(window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});


// ======= نفذ عرض الفعاليات عند تحميل الصفحة =======
window.onload = function(){
  displayEvents();
  initAdminTable(); // لو فيه جدول تسجيلات
};


// js/loadSidebar.js
document.addEventListener("DOMContentLoaded", function() {
  fetch("sidebar.html") // مسار الملف نسبة لصفحة الـ admin
    .then(response => {
      if (!response.ok) throw new Error("Failed to load sidebar");
      return response.text();
    })
    .then(data => {
      document.getElementById("sidebar-placeholder").innerHTML = data;
    })
    .catch(error => console.error(error));
});

function loadDashboard() {
  const events = JSON.parse(localStorage.getItem("events")) || [];
  const users = JSON.parse(localStorage.getItem("users")) || [];

  const pending = events.filter(e => e.status === "pending");

  document.getElementById("totalEvents").textContent = events.length;
  document.getElementById("pendingEvents").textContent = pending.length;
  document.getElementById("totalUsers").textContent = users.length;

  const table = document.querySelector("#latestPendingTable tbody");
  table.innerHTML = "";

  pending.slice(0, 5).forEach(ev => {
    const tr = `
      <tr>
        <td>${ev.name}</td>
        <td>${ev.category}</td>
        <td>${ev.date}</td>
        <td>Pending</td>
      </tr>`;
    table.innerHTML += tr;
  });
}

document.addEventListener("DOMContentLoaded", loadDashboard);


// جلب البيانات من localStorage
let pendingEvents = JSON.parse(localStorage.getItem("pendingEvents")) || [];
let allUsers = JSON.parse(localStorage.getItem("allUsers")) || [];
let allEvents = JSON.parse(localStorage.getItem("allEvents")) || [];

// تحديث الأرقام في الكاردات
document.getElementById("totalEvents").innerText = allEvents.length;
document.getElementById("pendingEvents").innerText = pendingEvents.filter(e => e.status === "Pending").length;
document.getElementById("totalUsers").innerText = allUsers.length;

// عرض أحدث الأحداث المعلقة في الجدول
const tbody = document.querySelector("#latestPendingTable tbody");
tbody.innerHTML = "";

pendingEvents.slice(-5).reverse().forEach(event => {
  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td>${event.eventName}</td>
    <td>${event.category || "-"}</td>
    <td>${event.date || "-"}</td>
    <td>${event.status}</td>
  `;
  tbody.appendChild(tr);
});

document.querySelector("form").addEventListener("submit", function(e){
  e.preventDefault();

  const eventName = document.getElementById("eventName").value;
  const participantName = document.getElementById("participantName").value;
  const participantEmail = document.getElementById("participantEmail").value;

  const pendingEvents = JSON.parse(localStorage.getItem("pendingEvents")) || [];
  pendingEvents.push({
    eventName,
    participantName,
    participantEmail,
    status: "Pending",
    date: new Date().toLocaleDateString()
  });

  localStorage.setItem("pendingEvents", JSON.stringify(pendingEvents));

  alert("تم تسجيلك، في انتظار موافقة الادمن!");
  this.reset();
});

// admin.js أو داخل script.js
document.addEventListener("DOMContentLoaded", () => {
  updateDashboardCards();
  loadLatestPending();

  // كل 2 ثانية تحدث الكاردس تلقائياً
  setInterval(() => {
    updateDashboardCards();
    loadLatestPending();
  }, 2000);
});

function updateDashboardCards() {
  // جلب بيانات التسجيلات
  const pendingEvents = JSON.parse(localStorage.getItem("pendingEvents")) || [];
  const users = JSON.parse(localStorage.getItem("users")) || [];

  // حساب عدد التسجيلات المعلقة وعدد المستخدمين
  const pendingCount = pendingEvents.filter(e => e.status === "Pending").length;
  const totalUsers = users.length;

  // تحديث الكاردس
  document.getElementById("pendingEvents").textContent = pendingCount;
  document.getElementById("totalUsers").textContent = totalUsers;
}

function loadLatestPending() {
  const pendingEvents = JSON.parse(localStorage.getItem("pendingEvents")) || [];
  const tbody = document.querySelector("#latestPendingTable tbody");
  tbody.innerHTML = "";

  pendingEvents
    .filter(e => e.status === "Pending")
    .slice(-5) // آخر 5 تسجيلات
    .forEach(event => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${event.eventName}</td>
        <td>${event.category || "General"}</td>
        <td>${event.date || "N/A"}</td>
        <td>${event.status}</td>
      `;
      tbody.appendChild(tr);
    });
}
