// ----------------------- BASE URL -----------------------
const BASE_URL = "http://127.0.0.1:5000";

// ----------------------- BOOK ROOM -----------------------
async function bookRoom() {
    const data = {
        name: document.getElementById("rname").value,
        email: document.getElementById("remail").value,
        phone: document.getElementById("rphone").value,
        id_passport: document.getElementById("rid").value,
        check_in: document.getElementById("rcheckin").value,
        check_out: document.getElementById("rcheckout").value,
        guests: document.getElementById("rguests").value,
        room_type: document.getElementById("rtype").value,
        bed_type: document.getElementById("rbed").value,
        smoking: document.getElementById("rsmoke").value,
        special_requests: document.getElementById("rspecial").value,
        extra_services: [
            document.getElementById("rextra1").checked,
            document.getElementById("rextra2").checked,
            document.getElementById("rextra3").checked,
            document.getElementById("rextra4").checked
        ],
        loyalty_id: document.getElementById("rloyalty").value,
        payment: document.getElementById("rpayment").value,
        arrival_time: document.getElementById("rarrival").value
    };

    try {
        const res = await fetch(`${BASE_URL}/book-room`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });
        const result = await res.json();
        document.getElementById("room-msg").innerText = result.message;
    } catch (err) {
        console.error(err);
        document.getElementById("room-msg").innerText = "Error booking room.";
    }
}

// ----------------------- RESTAURANT -----------------------
async function bookRestaurant() {
    const data = {
        name: document.getElementById("rest-name").value,
        contact: document.getElementById("rest-contact").value,
        people: document.getElementById("rest-people").value,
        date: document.getElementById("rest-date").value,
        time: document.getElementById("rest-time").value,
        table_pref: document.getElementById("rest-table").value,
        diet: document.getElementById("rest-diet").value,
        occasion: document.getElementById("rest-occasion").value,
        special_requests: document.getElementById("rest-special").value,
        preorder: document.getElementById("rest-preorder").value,
        deposit: document.getElementById("rest-deposit").value
    };

    try {
        const res = await fetch(`${BASE_URL}/book-restaurant`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });
        const result = await res.json();
        document.getElementById("rest-msg").innerText = result.message;
    } catch (err) {
        console.error(err);
        document.getElementById("rest-msg").innerText = "Error reserving table.";
    }
}

// ----------------------- MY BOOKINGS -----------------------
async function getBookings() {
    const email = document.getElementById("my-email").value;
    if (!email) {
        alert("Please enter your email!");
        return;
    }

    try {
        const res = await fetch(`${BASE_URL}/my-bookings?email=${email}`);
        const data = await res.json();
        const container = document.getElementById("bookings-list");
        container.innerHTML = ""; // clear previous

        if (data.bookings.length === 0) {
            container.innerHTML = "<p>No bookings found.</p>";
            return;
        }

        data.bookings.forEach(b => {
            const div = document.createElement("div");
            div.style.border = "1px solid #ccc";
            div.style.margin = "10px 0";
            div.style.padding = "10px";
            div.innerHTML = `
                <strong>Name:</strong> ${b.name}<br>
                <strong>Email:</strong> ${b.email}<br>
                <strong>Phone:</strong> ${b.phone || "N/A"}<br>
                <strong>Check-in:</strong> ${b.check_in}<br>
                <strong>Check-out:</strong> ${b.check_out}<br>
                <strong>Room Type:</strong> ${b.room_type}<br>
                <strong>Bed Type:</strong> ${b.bed_type || "N/A"}<br>
                <strong>Guests:</strong> ${b.guests || "N/A"}<br>
                <strong>Smoking:</strong> ${b.smoking || "N/A"}<br>
                <strong>Special Requests:</strong> ${b.special_requests || "N/A"}<br>
                <strong>Extra Services:</strong> ${b.extra_services.join(", ")}<br>
                <strong>Loyalty ID:</strong> ${b.loyalty_id || "N/A"}<br>
                <strong>Payment:</strong> ${b.payment || "N/A"}<br>
                <strong>Arrival Time:</strong> ${b.arrival_time || "N/A"}
            `;
            container.appendChild(div);
        });

    } catch (err) {
        console.error(err);
        document.getElementById("bookings-list").innerText = "Error fetching bookings.";
    }
}

// ----------------------- FEEDBACK -----------------------
async function sendFeedback() {
    const data = {
        name: document.getElementById("fb-name").value,
        message: document.getElementById("fb-message").value
    };

    try {
        const res = await fetch(`${BASE_URL}/feedback`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });
        const result = await res.json();
        document.getElementById("fb-msg").innerText = result.message;
    } catch (err) {
        console.error(err);
        document.getElementById("fb-msg").innerText = "Error submitting feedback.";
    }
}

// ----------------------- HOTEL INFO -----------------------
async function getInfo() {
    try {
        const res = await fetch(`${BASE_URL}/info`);
        const info = await res.json();
        const container = document.getElementById("info-content");
        container.innerHTML = `
            <p><strong>Hotel Name:</strong> ${info.hotel_name}</p>
            <p><strong>Location:</strong> ${info.location}</p>
            <p><strong>Check-in:</strong> ${info.check_in}</p>
            <p><strong>Check-out:</strong> ${info.check_out}</p>
            <p><strong>Contact:</strong> ${info.contact}</p>
            <p><strong>Email:</strong> ${info.email}</p>
        `;
    } catch (err) {
        console.error(err);
        document.getElementById("info-content").innerText = "Error loading info.";
    }
}

// ----------------------- AI CHAT -----------------------
async function sendMessage() {
    const input = document.getElementById("chat-input");
    const message = input.value.trim();
    if (!message) return;

    const chatBox = document.getElementById("chat-box");
    chatBox.innerHTML += `<div><strong>You:</strong> ${message}</div>`;
    input.value = "";

    try {
        const res = await fetch(`${BASE_URL}/chat`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message })
        });
        const data = await res.json();
        chatBox.innerHTML += `<div><strong>Bot:</strong> ${data.reply}</div>`;
        chatBox.scrollTop = chatBox.scrollHeight;
    } catch (err) {
        console.error(err);
        chatBox.innerHTML += `<div><strong>Bot:</strong> Error responding.</div>`;
    }
}
