
// Sample festival session data


const sessions = [
    {
        id: 1,
        title: "Pottery",
        day: "Day 1",
        venue: "Hall A",
        startTime: "10:00 AM",
        endTime: "11:00 AM",
        startMinutes: 600,
        endMinutes: 660,
        capacity: 2,
        seatsLeft: 2
        
    },
    {
        id: 2,
        title: "Improv",
        day: "Day 1",
        venue: "Hall B",
        startTime: "10:30 AM",
        endTime: "11:30 AM",
        startMinutes: 630,
        endMinutes: 690,
        capacity: 3,
        seatsLeft: 3
        
    },
    {
        id: 3,
        title: "Guitar",
        day: "Day 2",
        venue: "Hall C",
        startTime: "11:00 AM",
        endTime: "12:00 PM",
        startMinutes: 660,
        endMinutes: 720,
        capacity: 1,
        seatsLeft: 1
        
    }
];
// Stores the sessions reserved by the student
let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

sessions.forEach(function(session) {

    const bookedCount = bookings.filter(function(booking) {
        return booking.sessionId === session.id;
    }).length;

    session.seatsLeft = session.capacity - bookedCount;

});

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

// Display all sessions initially
if (sessionList) {
    displaySessions(sessions);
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


   
function reserveSession(sessionId) {

    const selectedSession = sessions.find(function(session) {
        return session.id === sessionId;
    });

    if (selectedSession.seatsLeft <= 0) {
        alert("Sorry, no seats available!");
        return;
    }

    if (hasTimeConflict(selectedSession)) {
        alert("Booking failed! You already have a session at this time.");
        return;
    }

    selectedSession.seatsLeft--;

    bookings.push({
        sessionId: selectedSession.id
    });
    localStorage.setItem("bookings", JSON.stringify(bookings));

    alert("Reservation successful!");

    applyFilters();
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

function cancelBooking(sessionId) {

    // Find the booking to cancel
    const bookingIndex = bookings.findIndex(function(booking) {
        return booking.sessionId === sessionId;
    });

    // Check whether the booking exists
    if (bookingIndex === -1) {
        alert("Booking not found!");
        return;
    }

    // Remove the booking
    bookings.splice(bookingIndex, 1);
    localStorage.setItem("bookings", JSON.stringify(bookings));
    displayBookings();
    // Find the corresponding session
    const selectedSession = sessions.find(function(session) {
        return session.id === sessionId;
    });

    // Restore one available seat
    selectedSession.seatsLeft++;

    alert("Booking cancelled successfully!");

    // Refresh the timetable
    applyFilters();
}

function displayBookings() {

    const bookingList = document.getElementById("booking-list");

    if (!bookingList) return;

    bookingList.innerHTML = "";

    if (bookings.length === 0) {
        bookingList.innerHTML = "<p>You have no bookings yet.</p>";
        return;
    }

    bookings.forEach(function(booking) {

        const session = sessions.find(function(item) {
            return item.id === booking.sessionId;
        });

        if (!session) return;

        const card = document.createElement("div");

        card.className = "booking-card";

        card.innerHTML = `
            <h3>${session.title}</h3>
            <p>Day: ${session.day}</p>
            <p>Venue: ${session.venue}</p>
            <p>Time: ${session.startTime} - ${session.endTime}</p>
            <button onclick="cancelBooking(${session.id})">
                Cancel Booking
            </button>
        `;

        bookingList.appendChild(card);

    });
}
displayBookings();
