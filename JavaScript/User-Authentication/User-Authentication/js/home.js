// ===============================================
// HOME PAGE - SESSION CHECK, DOM & LOGOUT
// ===============================================

// sessionStorage.getItem(): check for an active login.
const storedUser = sessionStorage.getItem("studentPortalActiveUser");

if (!storedUser) {
    // replace() prevents returning to this page using the Back button.
    window.location.replace("login.html");
} else {
    let currentUser;

    try {
        currentUser = JSON.parse(storedUser);
    } catch {
        sessionStorage.removeItem("studentPortalActiveUser");
        window.location.replace("login.html");
    }

    if (currentUser) {
        const welcomeMessage = document.querySelector("#welcomeMessage");
        const userDetails = document.querySelector("#userDetails");
        const userInitials = document.querySelector("#userInitials");
        const logoutButton = document.querySelector("#logoutButton");

        // textContent safely displays the user's name.
        welcomeMessage.textContent = `Welcome, ${currentUser.fullName}!`;

        const initials = currentUser.fullName
            .split(" ")
            .filter(Boolean)
            .slice(0, 2)
            .map(part => part.charAt(0).toUpperCase())
            .join("");

        userInitials.textContent = initials || "ST";

        // innerHTML creates only fixed, trusted structure.
        userDetails.innerHTML = `
            <div class="detail-row">
                <span class="detail-label">Full name</span>
                <span class="detail-value" id="detailName"></span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Username</span>
                <span class="detail-value" id="detailUsername"></span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Email address</span>
                <span class="detail-value" id="detailEmail"></span>
            </div>
        `;

        // Insert user-controlled values using textContent, not HTML strings.
        document.querySelector("#detailName").textContent = currentUser.fullName;
        document.querySelector("#detailUsername").textContent = currentUser.username;
        document.querySelector("#detailEmail").textContent = currentUser.email;

        // Click event: logout and remove the current session.
        logoutButton.addEventListener("click", function () {
            sessionStorage.removeItem("studentPortalActiveUser");
            window.location.replace("login.html");
        });
    }
}

// Safe demonstration only. This removes every sessionStorage key for this origin:
// sessionStorage.clear();
