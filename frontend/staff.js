
// Get logged-in user information
const token = localStorage.getItem("festpass_token");
const username = localStorage.getItem("festpass_username");
const isStaff = localStorage.getItem("festpass_is_staff");

// Get dashboard container
const staffContent = document.getElementById("staff-content");

// Check access permissions
if (!token) {
    window.location.href = "login.html";

} else if (isStaff !== "true") {
    window.location.href = "index.html";

} else {
    // Handle session creation
    const createSessionForm =
        document.getElementById("create-session-form");

    if (createSessionForm) {
        createSessionForm.addEventListener("submit", async function(event) {

            event.preventDefault();

            const sessionData = {
                title: document.getElementById("title").value,
                venue: document.getElementById("venue").value,
                starts_at: document.getElementById("starts-at").value,
                ends_at: document.getElementById("ends-at").value,
                capacity: Number(document.getElementById("capacity").value)
            };

            try {
    await createSession(sessionData);

    alert("Session created successfully!");

    createSessionForm.reset();

    await loadStaffSessions();

} catch (error) {
                alert("Failed to create session: " + error.message);
            }
        });
    }

}

// Load existing sessions for staff
async function loadStaffSessions() {

    const sessionList = document.getElementById("staff-session-list");

    if (!sessionList) return;

    try {

        const sessions = await getSessions();

        sessionList.innerHTML = "";

        sessions.forEach(function(session) {

            const card = document.createElement("div");
            card.className = "session-card";

            card.innerHTML = `
            <h4>${session.title}</h4>
            <p>Venue: ${session.venue}</p>
            <p>Start: ${session.starts_at}</p>
            <p>End: ${session.ends_at}</p>
            <p>Capacity: ${session.capacity}</p>
            <p>Seats Available: ${session.seats_left}</p>

            <button onclick="editSession(${session.id})">
            Edit Session
            </button>`;

            sessionList.appendChild(card);

        });

    } catch (error) {

        sessionList.innerHTML =
            `<p>Unable to load sessions: ${error.message}</p>`;

    }
}

// Load sessions only for staff
if (token && isStaff === "true") {
    loadStaffSessions();
}
// Store the ID of the session being edited
let editingSessionId = null;

// Open the edit form
async function editSession(sessionId) {

    try {
        const sessions = await getSessions();

        const session = sessions.find(function(item) {
            return item.id === sessionId;
        });

        if (!session) {
            alert("Session not found.");
            return;
        }

        editingSessionId = sessionId;

        // Convert backend dates into datetime-local format
        const startDate = new Date(session.starts_at);
        const endDate = new Date(session.ends_at);

    function formatDateTime(date)
    {
    return date.toISOString().slice(0, 16);
}
        // Fill the form with existing session details
        document.getElementById("edit-title").value = session.title;
        document.getElementById("edit-venue").value = session.venue;
        document.getElementById("edit-starts-at").value =
            formatDateTime(startDate);
        document.getElementById("edit-ends-at").value =
            formatDateTime(endDate);
        document.getElementById("edit-capacity").value = session.capacity;

        // Display the edit form
        document.getElementById("edit-session-section").hidden = false;

    } catch (error) {
        alert(error.message);
    }
}
// Handle edit form submission
const editSessionForm = document.getElementById("edit-session-form");

if (editSessionForm) {
    editSessionForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const sessionData = {
            title: document.getElementById("edit-title").value,
            venue: document.getElementById("edit-venue").value,
            starts_at: new Date(
                document.getElementById("edit-starts-at").value
            ).toISOString(),
            ends_at: new Date(
                document.getElementById("edit-ends-at").value
            ).toISOString(),
            capacity: Number(
                document.getElementById("edit-capacity").value
            )
        };

        try {
            await updateSession(editingSessionId, sessionData);

            alert("Session updated successfully!");

            document.getElementById("edit-session-section").hidden = true;
            editingSessionId = null;
            editSessionForm.reset();

            loadStaffSessions();

        } catch (error) {
            alert(error.message);
        }
    });
}

// Handle cancel button
const cancelEditButton = document.getElementById("cancel-edit");

if (cancelEditButton) {
    cancelEditButton.addEventListener("click", function() {

        document.getElementById("edit-session-section").hidden = true;
        editingSessionId = null;
        editSessionForm.reset();

    });
}
// Display staff username
const staffWelcome = document.getElementById("staff-welcome");

if (staffWelcome && username) {
    staffWelcome.textContent = `Welcome, ${username}!`;
}

// Handle staff logout
const staffLogoutButton = document.getElementById("staff-logout-button");

if (staffLogoutButton) {
    staffLogoutButton.addEventListener("click", function() {

        localStorage.removeItem("festpass_token");
        localStorage.removeItem("festpass_username");
        localStorage.removeItem("festpass_is_staff");

        window.location.href = "login.html";

    });
}