// Load saved events and users
let events = JSON.parse(localStorage.getItem("events")) || [];
let users = JSON.parse(localStorage.getItem("users")) || [];


// Save Events
function saveEvents() {
    localStorage.setItem("events", JSON.stringify(events));
}


// Save Users
function saveUsers() {
    localStorage.setItem("users", JSON.stringify(users));
}


// Registration
let registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(e) {
        e.preventDefault();

        let name = document.getElementById("registerName").value;
        let email = document.getElementById("registerEmail").value;
        let password = document.getElementById("registerPassword").value;
        let role = document.getElementById("registerRole").value;

        let existingUser = users.find(function(user) {
            return user.email === email;
        });

        if (existingUser) {
            alert("Email already registered!");
            return;
        }

        let user = {
            name: name,
            email: email,
            password: password,
            role: role
        };

        users.push(user);

        saveUsers();

        alert("Registration Successful!");

        registerForm.reset();
    });

}


// Login
let loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(e) {
        e.preventDefault();

        let email = document.getElementById("loginEmail").value;
        let password = document.getElementById("loginPassword").value;

        let user = users.find(function(u) {
            return u.email === email && u.password === password;
        });

        if (user) {
            alert("Login Successful! Welcome " + user.name);
        } else {
            alert("Invalid Email or Password!");
        }

        loginForm.reset();
    });

}


// Add Event
let eventForm = document.getElementById("eventForm");

if (eventForm) {

    eventForm.addEventListener("submit", function(e) {
        e.preventDefault();

        let event = {
            name: document.getElementById("eventName").value,
            category: document.getElementById("eventCategory").value,
            date: document.getElementById("eventDate").value,
            time: document.getElementById("eventTime").value,
            location: document.getElementById("eventLocation").value,
            description: document.getElementById("eventDescription").value,
            status: document.getElementById("eventStatus").value
        };

        events.push(event);

        saveEvents();

        displayEvents();
        updateDashboard();

        alert("Event Added Successfully!");

        eventForm.reset();
    });

}


// Display Events
function displayEvents() {

    let eventList = document.getElementById("eventList");

    if (!eventList) return;

    eventList.innerHTML = "";

    events.forEach(function(event, i) {

        eventList.innerHTML += `
            <tr>
                <td>${event.name}</td>
                <td>${event.category}</td>
                <td>${event.date}</td>
                <td>${event.time}</td>
                <td>${event.location}</td>
                <td>${event.status}</td>
                <td>
                    <button onclick="editEvent(${i})">Edit</button>
                    <button onclick="deleteEvent(${i})">Delete</button>
                </td>
            </tr>
        `;

    });

}


// Edit Event
function editEvent(index) {

    let event = events[index];

    let name = prompt("Enter event name:", event.name);
    if (name === null || name.trim() === "") return;

    let category = prompt("Enter category:", event.category);
    if (category === null || category.trim() === "") return;

    let date = prompt("Enter date:", event.date);
    if (date === null || date.trim() === "") return;

    let time = prompt("Enter time:", event.time);
    if (time === null || time.trim() === "") return;

    let location = prompt("Enter location:", event.location);
    if (location === null || location.trim() === "") return;

    let description = prompt("Enter description:", event.description);
    if (description === null) return;

    let status = prompt(
        "Enter status: Upcoming, Completed or Cancelled",
        event.status
    );

    if (status === null) return;

    status = status.trim().toLowerCase();

    if (!["upcoming", "completed", "cancelled"].includes(status)) {
        alert("Invalid status!");
        return;
    }

    event.name = name.trim();
    event.category = category.trim();
    event.date = date;
    event.time = time;
    event.location = location.trim();
    event.description = description;
    event.status = status;

    saveEvents();

    displayEvents();
    updateDashboard();

    alert("Event Updated Successfully!");

}


// Delete Event
function deleteEvent(index) {

    if (confirm("Are you sure you want to delete this event?")) {

        events.splice(index, 1);

        saveEvents();

        displayEvents();
        updateDashboard();

        alert("Event Deleted Successfully!");

    }

}


// Search and Filter
let searchForm = document.getElementById("searchForm");

if (searchForm) {

    searchForm.addEventListener("submit", function(e) {
        e.preventDefault();

        let search = document.getElementById("searchEvent").value.toLowerCase();

        let category = document.getElementById("filterCategory").value;

        let eventList = document.getElementById("eventList");

        eventList.innerHTML = "";

        events.forEach(function(event, i) {

            if (
                event.name.toLowerCase().includes(search) &&
                (category === "" || event.category === category)
            ) {

                eventList.innerHTML += `
                    <tr>
                        <td>${event.name}</td>
                        <td>${event.category}</td>
                        <td>${event.date}</td>
                        <td>${event.time}</td>
                        <td>${event.location}</td>
                        <td>${event.status}</td>
                        <td>
                            <button onclick="editEvent(${i})">Edit</button>
                            <button onclick="deleteEvent(${i})">Delete</button>
                        </td>
                    </tr>
                `;

            }

        });

    });

}


// Dashboard
function updateDashboard() {

    let totalElement = document.getElementById("totalEvents");

    if (!totalElement) return;

    let upcoming = events.filter(function(event) {
        return event.status.toLowerCase() === "upcoming";
    }).length;

    let completed = events.filter(function(event) {
        return event.status.toLowerCase() === "completed";
    }).length;

    let cancelled = events.filter(function(event) {
        return event.status.toLowerCase() === "cancelled";
    }).length;

    totalElement.innerText = events.length;

    document.getElementById("upcomingEvents").innerText = upcoming;

    document.getElementById("completedEvents").innerText = completed;

    document.getElementById("cancelledEvents").innerText = cancelled;

    let progress = events.length === 0
        ? 0
        : (completed / events.length) * 100;

    document.getElementById("reportProgress").style.width = progress + "%";

}


// Admin: Display Registered Users
function displayUsers() {

    let userList = document.getElementById("userList");

    if (!userList) return;

    userList.innerHTML = "";

    users.forEach(function(user) {

        userList.innerHTML += `
            <tr>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.role}</td>
            </tr>
        `;

    });

}


// Run page functions
displayEvents();
updateDashboard();
displayUsers();