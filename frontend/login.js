// Check whether the user is already logged in
const token = localStorage.getItem("festpass_token");
const isStaff = localStorage.getItem("festpass_is_staff");

if (token) {

    if (isStaff === "true") {
        window.location.href = "staff.html";
    } else {
        window.location.href = "index.html";
    }

} else {

    // Get login form elements
    const loginForm = document.getElementById("login-form");
    const loginMessage = document.getElementById("login-message");

    // Handle login
    loginForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const username = document.getElementById("username").value;
        const password = document.getElementById("password").value;

        try {

            const data = await login(username, password);

            loginMessage.textContent = "Login successful! Redirecting...";

            if (data.is_staff) {
                window.location.href = "staff.html";
            } else {
                window.location.href = "index.html";
            }

        } catch (error) {

            loginMessage.textContent = error.message;

        }

    });
}