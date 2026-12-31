
// Get registration form elements
const registerForm = document.getElementById("register-form");
const registerMessage = document.getElementById("register-message");

// Handle registration
registerForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const passwordConfirm = document.getElementById("password-confirm").value;

    registerMessage.textContent = "";

    if (password !== passwordConfirm) {
        registerMessage.textContent = "Passwords do not match.";
        return;
    }

    try {

        await registerUser(username, password, passwordConfirm);

        registerMessage.textContent =
            "Account created successfully! Redirecting to login...";

        setTimeout(function() {
            window.location.href = "login.html";
        }, 1500);

    } catch (error) {

        registerMessage.textContent = error.message;

    }

});
