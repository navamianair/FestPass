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

        // Redirect based on account role
        if (data.is_staff) {
            window.location.href = "staff.html";
        } else {
            window.location.href = "index.html";
        }

    } catch (error) {

        loginMessage.textContent = error.message;

    }

});