// ===============================================
// REGISTRATION PAGE - DOM, EVENTS & LOCAL STORAGE
// ===============================================

const registerForm = document.querySelector("#registerForm");
const fullNameInput = document.querySelector("#fullName");
const usernameInput = document.querySelector("#username");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const confirmPasswordInput = document.querySelector("#confirmPassword");
const formMessage = document.querySelector("#formMessage");

// DOM method: createElement() and appendChild()
const passwordHint = document.createElement("small");
passwordHint.className = "field-hint";
passwordHint.textContent = "Use at least 6 characters for this demo.";
passwordInput.parentElement.appendChild(passwordHint);

// Property event handling: onchange
usernameInput.onchange = function () {
    const valid = /^[a-zA-Z0-9_]{3,20}$/.test(usernameInput.value.trim());
    usernameInput.classList.toggle("valid", valid);
    usernameInput.classList.toggle("invalid", !valid && usernameInput.value.trim() !== "");
};

// Keyboard event: keyup
passwordInput.addEventListener("keyup", function () {
    passwordHint.textContent = passwordInput.value.length >= 6
        ? "Password length looks good."
        : "Use at least 6 characters for this demo.";
});

// Helper: display feedback using textContent and dynamic CSS classes
function showMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
}

// Form event: submit
registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const fullName = fullNameInput.value.trim();
    const username = usernameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    // Basic validation
    if (!fullName || !username || !email || !password || !confirmPassword) {
        showMessage("Please complete all fields.", "error");
        return;
    }

    if (!/^[a-zA-Z ]{2,60}$/.test(fullName)) {
        showMessage("Enter a valid full name using letters and spaces.", "error");
        fullNameInput.focus();
        return;
    }

    if (!/^[a-zA-Z0-9_]{3,20}$/.test(username)) {
        showMessage("Username must be 3–20 characters (letters, numbers or underscores).", "error");
        usernameInput.focus();
        return;
    }

    if (password.length < 6) {
        showMessage("Password must contain at least 6 characters.", "error");
        passwordInput.focus();
        return;
    }

    if (password !== confirmPassword) {
        showMessage("Password and confirm password do not match.", "error");
        confirmPasswordInput.focus();
        return;
    }

    // localStorage.getItem(): read the existing registered users.
    let users;
    try {
        users = JSON.parse(localStorage.getItem("studentPortalUsers")) || [];
        if (!Array.isArray(users)) users = [];
    } catch {
        users = [];
    }

    const duplicate = users.some(user =>
        user.username.toLowerCase() === username.toLowerCase() ||
        user.email.toLowerCase() === email.toLowerCase()
    );

    if (duplicate) {
        showMessage("That username or email is already registered.", "error");
        return;
    }

    // Learning exercise only: password is stored in Local Storage.
    // Never store plaintext passwords this way in a real application.
    users.push({ fullName, username, email, password });

    // localStorage.setItem(): save the updated users array as JSON.
    localStorage.setItem("studentPortalUsers", JSON.stringify(users));

    // Demonstrate innerHTML using fixed, trusted markup only.
    formMessage.innerHTML = "<strong>✓ Account created.</strong> Redirecting to sign in...";
    formMessage.className = "form-message success";

    // DOM method: remove() - remove the temporary password hint.
    passwordHint.remove();

    setTimeout(() => {
        window.location.href = "login.html";
    }, 1100);
});

// Safe demonstration examples. Do not run these during normal registration:
// localStorage.removeItem("studentPortalUsers"); // Removes registered users.
// localStorage.clear(); // Removes ALL Local Storage data for this origin.
