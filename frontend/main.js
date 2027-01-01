
// Sessions will be loaded from the Django backend
let sessions = [];

// Stores student bookings temporarily
let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

// Convert backend session data into frontend format
function formatSession(session) {

    const start = new Date(session.starts_at);
    const end = new Date(session.ends_at);

    const festivalStart = new Date("2027-01-05T00:00:00Z");

    const dayNumber = Math.floor(
        (Date.UTC(start.getUTCFullYear(), start.getUTCMonth(), start.getUTCDate()) -
        Date.UTC(festivalStart.getUTCFullYear(), festivalStart.getUTCMonth(), festivalStart.getUTCDate()))
        / (1000 * 60 * 60 * 24)
    ) + 1;

    return {
        id: session.id,
        title: session.title,
        day: `Day ${dayNumber}`,
        venue: session.venue,
        startTime: start.toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
            timeZone: "UTC"
        }),
        endTime: end.toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
            timeZone: "UTC"
        }),
        startMinutes: start.getUTCHours() * 60 + start.getUTCMinutes(),
        endMinutes: end.getUTCHours() * 60 + end.getUTCMinutes(),
       capacity: session.capacity,
       seatsLeft: session.seats_left
    };
}

// Get the session container from HTML
const sessionList = document.getElementById("session-list");

// Display sessions on the webpage
function displaySessions(sessionData) {

    // Clear previous session cards
    sessionList.innerHTML = "";

    sessionData.forEach(function(session) {

        // Create a card for each session
        const card = document.createElement("div");

        card.className = "session-card";

        // Add session information
        
card.innerHTML = `
    <h3>${session.title}</h3>
    <p>Day: ${session.day}</p>
    <p>Venue: ${session.venue}</p>
    <p>Time: ${session.startTime} - ${session.endTime}</p>
    <p>Seats Available: ${session.seatsLeft}</p>
    <button 
        onclick="reserveSession(${session.id})"
        ${session.seatsLeft === 0 ? "disabled" : ""}
    >
        ${session.seatsLeft === 0 ? "Full" : "Reserve"}
    </button>
`;

        // Add the card to the webpage
        sessionList.appendChild(card);
    });
}

// Load sessions from Django backend
async function loadSessions() {

    try {
        const data = await getSessions();

        sessions = data.map(formatSession);

        displaySessions(sessions);

    } catch (error) {
        console.error("Error loading sessions:", error);

        if (sessionList) {
            sessionList.innerHTML =
                "<p>Unable to load sessions. Please try again.</p>";
        }
    }
}

// Display sessions initially
if (sessionList) {
    loadSessions();
}
const dayFilter = document.getElementById("day-filter");
const venueFilter = document.getElementById("venue-filter");

function applyFilters() {

    const selectedDay = dayFilter.value;
    const selectedVenue = venueFilter.value;

    const filteredSessions = sessions.filter(function(session) {

        const matchesDay =
            selectedDay === "all" || session.day === selectedDay;

        const matchesVenue =
            selectedVenue === "all" || session.venue === selectedVenue;

        return matchesDay && matchesVenue;
    });

    displaySessions(filteredSessions);
}

if (dayFilter && venueFilter) {
    dayFilter.addEventListener("change", applyFilters);
    venueFilter.addEventListener("change", applyFilters);
}


   
async function reserveSession(sessionId) {

    try {
        await createBooking(sessionId);

        alert("Reservation successful!");

        await loadSessions();

    } catch (error) {

        alert(error.message);

    }
}
 
function hasTimeConflict(newSession) {

    return bookings.some(function(booking) {

        const existingSession = sessions.find(function(session) {
            return session.id === booking.sessionId;
        });

        // Different days cannot have a time conflict
        if (newSession.day !== existingSession.day) {
            return false;
        }

        return (
            newSession.startMinutes < existingSession.endMinutes &&
            newSession.endMinutes > existingSession.startMinutes
        );

    });
}

async function cancelBookingFromPage(bookingId) {

    const confirmCancel = confirm(
        "Are you sure you want to cancel this booking?"
    );

    if (!confirmCancel) return;

    try {

        // Send cancellation request to Django
        await cancelBooking(bookingId);

        alert("Booking cancelled successfully!");

        // Refresh the bookings page
        await displayBookings();

        // Refresh the available seats on the timetable
        await loadSessions();

    } catch (error) {

        alert(error.message);

    }
}

async function displayBookings() {

    const bookingList = document.getElementById("booking-list");

    if (!bookingList) return;

    bookingList.innerHTML = "<p>Loading your bookings...</p>";

    try {

        const bookingData = await getMyBookings();
        const sessionData = await getSessions();

        const now = new Date();

        // Update student profile
        const profileUsername = document.getElementById("profile-username");
        const totalBookings = document.getElementById("total-bookings");
        const upcomingSessions = document.getElementById("upcoming-sessions");

        if (profileUsername) {
            profileUsername.textContent =
                localStorage.getItem("festpass_username") || "Student";
        }

        const activeBookings = bookingData.filter(function(booking) {
            return booking.status !== "cancelled";
        });

        if (totalBookings) {
            totalBookings.textContent = activeBookings.length;
        }

        if (upcomingSessions) {

            const upcomingCount = activeBookings.filter(function(booking) {

                const session = sessionData.find(function(item) {
                    return item.id === booking.session;
                });

                return session && new Date(session.starts_at) > now;

            }).length;

            upcomingSessions.textContent = upcomingCount;
        }

        bookingList.innerHTML = "";

        if (bookingData.length === 0) {
            bookingList.innerHTML = "<p>You have no bookings yet.</p>";
            return;
        }

        bookingData.forEach(function(booking) {

            const session = sessionData.find(function(item) {
                return item.id === booking.session;
            });

            if (!session) return;

            const formattedSession = formatSession(session);

            const start = new Date(session.starts_at);
            const end = new Date(session.ends_at);

            let status;

            if (booking.status === "cancelled") {
                status = "Cancelled";
            } else if (now < start) {
                status = "Upcoming";
            } else if (now >= start && now < end) {
                status = "Ongoing";
            } else {
                status = "Completed";
            }

            const card = document.createElement("div");

            card.className = "booking-card";

            card.innerHTML = `
                <h3>${formattedSession.title}</h3>
                <p>Day: ${formattedSession.day}</p>
                <p>Venue: ${formattedSession.venue}</p>
                <p>Time: ${formattedSession.startTime} - ${formattedSession.endTime}</p>
                <p><strong>Status:</strong> ${status}</p>

                ${booking.status === "booked" && status !== "Completed" ? `
                    <button onclick="cancelBookingFromPage(${booking.id})">
                        Cancel Booking
                    </button>
                ` : ""}
            `;

            bookingList.appendChild(card);

        });

    } catch (error) {

        console.error("Error loading bookings:", error);

        bookingList.innerHTML = `<p>${error.message}</p>`;

    }
}
displayBookings();
// Display logged-in student information

const userWelcome = document.getElementById("user-welcome");
const logoutButton = document.getElementById("logout-button");

function displayLoggedInUser() {
    const token = localStorage.getItem("festpass_token");
    const username = localStorage.getItem("festpass_username");

    if (!token) {
        window.location.href = "login.html";
        return;
    }

    if (userWelcome && username) {
        userWelcome.textContent = `Welcome, ${username}!`;
    }
}

// Handle logout
if (logoutButton) {
    logoutButton.addEventListener("click", function () {
        localStorage.removeItem("festpass_token");
        localStorage.removeItem("festpass_username");
        localStorage.removeItem("festpass_is_staff");

        window.location.href = "login.html";
    });
}

displayLoggedInUser();