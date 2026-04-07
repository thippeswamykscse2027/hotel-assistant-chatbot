const API = "http://127.0.0.1:5000"; // Flask backend

// ----------------- Sidebar navigation -----------------
const links = {
  "link-chat": "chat",
  "link-book-room": "book-room",
  "link-restaurant": "restaurant",
  "link-my-bookings": "my-bookings",
  "link-feedback": "feedback",
  "link-info": "info"
};

for (let linkId in links) {
  document.getElementById(linkId).addEventListener("click", () => {
    // Hide all sections
    document.querySelectorAll(".section").forEach(sec => sec.classList.remove("active"));
    // Show selected section
    const secId = links[linkId];
    document.getElementById(secId).classList.add("active");

    // Highlight active sidebar
    document.querySelectorAll(".sidebar li").forEach(li => li.classList.remove("active"));
    document.getElementById(linkId).classList.add("active");

    // Load data for section automatically
    switch(secId) {
      case "book-room":
        loadRoomDefaults();
        break;
      case "restaurant":
        loadRestaurantDefaults();
        break;
      case "my-bookings":
        getBookings();
        break;
      case "feedback":
        loadFeedbackDefaults();
        break;
      case "info":
        getInfo();
        break;
    }
  });
}

// ----------------- AI Chat -----------------
async function sendMessage() {
  const input = document.getElementById("user-input");
  const msg = input.value.trim();
  if (!msg) return;

  const chatBox = document.getElementById("chat-box");
  chatBox.innerHTML += `<div class="message user">${msg}</div>`;

  const res = await fetch(`${API}/chat`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({message: msg})
  });
  const data = await res.json();
  chatBox.innerHTML += `<div class="message bot">${data.reply}</div>`;
  chatBox.scrollTop = chatBox.scrollHeight;
  input.value = "";
}

// ----------------- Book Room -----------------
async function loadRoomDefaults() {
  document.getElementById("room-msg").textContent = "";
}

// ----------------- Restaurant -----------------
async function loadRestaurantDefaults() {
  document.getElementById("res-msg").textContent = "";
}

// ----------------- My Bookings -----------------
async function getBookings() {
  const email = document.getElementById("myemail").value || "";
  if (!email) return;

  const res = await fetch(`${API}/my-bookings?email=${email}`);
  const data = await res.json();
  const list = document.getElementById("booking-list");
  list.innerHTML = "";

  if (!data.bookings || data.bookings.length === 0) {
    list.innerHTML = "<li>No bookings found.</li>";
  } else {
    data.bookings.forEach(b => {
      if (b.type === "Room") {
        list.innerHTML += `<li>Room: ${b.room_type} (${b.check_in} to ${b.check_out})</li>`;
      } else {
        list.innerHTML += `<li>Restaurant: ${b.people} people on ${b.date} at ${b.time}</li>`;
      }
    });
  }
}

// ----------------- Feedback -----------------
async function loadFeedbackDefaults() {
  document.getElementById("fmsg").textContent = "";
}

// ----------------- Hotel Info -----------------
async function getInfo() {
  const res = await fetch(`${API}/info`);
  const info = await res.json();
  document.getElementById("hotel-info").innerHTML = `
    <p><strong>${info.hotel_name}</strong></p>
    <p>📍 ${info.location}</p>
    <p>🕑 Check-in: ${info.check_in}</p>
    <p>🕚 Check-out: ${info.check_out}</p>
    <p>📞 ${info.contact}</p>
    <p>✉️ ${info.email}</p>
  `;
}
