const API_BASE_URL = "https://festpass-production-30c6fbf9.up.railway.app/api";// Login
async function login(username, password) {
    const response = await fetch(`${API_BASE_URL}/login/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username: username,
            password: password
        })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error("Login failed. Check your username and password.");
    }

    localStorage.setItem("festpass_token", data.token);
    localStorage.setItem("festpass_username", data.username);
    localStorage.setItem("festpass_is_staff", data.is_staff);

    return data;
}

// Authentication headers
function getAuthHeaders() {
    const token = localStorage.getItem("festpass_token");

    if (!token) {
        throw new Error("Please log in first.");
    }

    return {
        "Content-Type": "application/json",
        "Authorization": `Token ${token}`
    };
}

// Get all sessions
async function getSessions() {
    const response = await fetch(`${API_BASE_URL}/sessions/`);

    if (!response.ok) {
        throw new Error("Failed to fetch sessions");
    }

    return await response.json();
}

// Create booking
async function createBooking(sessionId) {
    const response = await fetch(`${API_BASE_URL}/bookings/`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({
            session: sessionId
        })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.session?.[0] || "Booking failed"
        );
    }

    return data;
}

// Get my bookings
async function getMyBookings() {
    const response = await fetch(`${API_BASE_URL}/my-bookings/`, {
        headers: getAuthHeaders()
    });

    if (!response.ok) {
        throw new Error("Failed to fetch your bookings");
    }

    return await response.json();
}

// Cancel booking
async function cancelBooking(bookingId) {
    const response = await fetch(
        `${API_BASE_URL}/bookings/${bookingId}/cancel/`,
        {
            method: "DELETE",
            headers: getAuthHeaders()
        }
    );

    if (!response.ok) {
        throw new Error("Failed to cancel booking");
    }

    return true;

}
// Create a new festival session
async function createSession(sessionData) {

    const response = await fetch(`${API_BASE_URL}/sessions/create/`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify(sessionData)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(JSON.stringify(data));
    }

    return data;
}
// Update an existing festival session
async function updateSession(sessionId, sessionData) {

    const response = await fetch(
        `${API_BASE_URL}/sessions/${sessionId}/`,
        {
            method: "PATCH",
            headers: getAuthHeaders(),
            body: JSON.stringify(sessionData)
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(JSON.stringify(data));
    }

    return data;
}

// Register a new student account
async function registerUser(username, password, passwordConfirm) {

    const response = await fetch(`${API_BASE_URL}/register/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username: username,
            password: password,
            password_confirm: passwordConfirm
        })
    });

    const data = await response.json();

    if (!response.ok) {

        if (data.username) {
            throw new Error(data.username[0]);
        }

        if (data.password) {
            throw new Error(data.password[0]);
        }

        if (data.non_field_errors) {
            throw new Error(data.non_field_errors[0]);
        }

        throw new Error("Registration failed. Please try again.");
    }

    return data;
}
