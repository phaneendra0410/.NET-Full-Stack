// ===============================================
// LOGIN PAGE - DOM, EVENTS & SESSION STORAGE
// ===============================================

const loginForm = document.querySelector("#loginForm");
const usernameInput = document.querySelector("#username");
const passwordInput = document.querySelector("#password");
const loginButton = document.querySelector("#loginButton");
const formMessage = document.querySelector("#formMessage");

function showMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
}

// Mouse events: addEventListener()
loginButton.addEventListener("mouseenter", () => {
    loginButton.style.transform = "translateY(-1px)";
});
loginButton.addEventListener("mouseleave", () => {
    loginButton.style.transform = "translateY(0)";
});

// Keyboard event: keydown
passwordInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        // The form submit event below handles authentication.
        console.log("Enter key pressed in password field.");
    }
});

// Form event: submit
loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const username = usernameInput.value.trim();
    const password = passwordInput.value;

    if (!username || !password) {
        showMessage("Please enter both username and password.", "error");
        return;
    }

    // localStorage.getItem(): retrieve registered users.
    let users;
    try {
        users = JSON.parse(localStorage.getItem("studentPortalUsers")) || [];
        if (!Array.isArray(users)) users = [];
    } catch {
        users = [];
    }

    const matchedUser = users.find(user =>
        user.username.toLowerCase() === username.toLowerCase() &&
        user.password === password
    );

    if (!matchedUser) {
        showMessage("Incorrect username or password. Please try again.", "error");
        passwordInput.value = "";
        passwordInput.focus();
        return;
    }

    // sessionStorage.setItem(): store only the current login profile.
    // The password is deliberately not copied into the session.
    const activeUser = {
        fullName: matchedUser.fullName,
        username: matchedUser.username,
        email: matchedUser.email
    };

    sessionStorage.setItem("studentPortalActiveUser", JSON.stringify(activeUser));

    showMessage("Login successful. Opening your dashboard...", "success");
    loginButton.disabled = true;
    loginButton.textContent = "Signing in...";

    setTimeout(() => {
        window.location.href = "home.html";
    }, 800);
});

// Safe demonstration examples. Do not run these during normal login:
// sessionStorage.removeItem("studentPortalActiveUser"); // Ends this login session.
// sessionStorage.clear(); // Removes ALL session storage data for this origin.
