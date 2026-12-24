
// Sample festival session data


const sessions = [
    {
        id: 1,
        title: "Pottery",
        day: "Day 1",
        venue: "Hall A",
        startTime: "10:00 AM",
        endTime: "11:00 AM",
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
        capacity: 1,
        seatsLeft: 1
    }
];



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
displaySessions(sessions);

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

dayFilter.addEventListener("change", applyFilters);
venueFilter.addEventListener("change", applyFilters);

function reserveSession(sessionId) {

    const selectedSession = sessions.find(function(session) {
        return session.id === sessionId;
    });

    if (selectedSession.seatsLeft > 0) {

        selectedSession.seatsLeft--;

        alert("Reservation successful!");

        applyFilters();

    } else {

        alert("Sorry, no seats available!");

    }
}
