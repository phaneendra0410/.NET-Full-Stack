// =======================================================
// USER MANAGEMENT DASHBOARD - DUMMYJSON FETCH API
// Fetch, async/await, DOM, search, filters, sort, paging
// =======================================================

const API_URL = "https://dummyjson.com/users";
const PAGE_SIZE = 10;

const elements = {
    userGrid: document.querySelector("#userGrid"),
    loadingState: document.querySelector("#loadingState"),
    errorState: document.querySelector("#errorState"),
    errorMessage: document.querySelector("#errorMessage"),
    emptyState: document.querySelector("#emptyState"),
    searchInput: document.querySelector("#searchInput"),
    genderFilter: document.querySelector("#genderFilter"),
    ageFilter: document.querySelector("#ageFilter"),
    departmentFilter: document.querySelector("#departmentFilter"),
    sortSelect: document.querySelector("#sortSelect"),
    refreshButton: document.querySelector("#refreshButton"),
    retryButton: document.querySelector("#retryButton"),
    clearFiltersButton: document.querySelector("#clearFiltersButton"),
    previousButton: document.querySelector("#previousButton"),
    nextButton: document.querySelector("#nextButton"),
    pageInfo: document.querySelector("#pageInfo"),
    pageNumbers: document.querySelector("#pageNumbers"),
    resultCount: document.querySelector("#resultCount"),
    totalUsers: document.querySelector("#totalUsers"),
    maleUsers: document.querySelector("#maleUsers"),
    femaleUsers: document.querySelector("#femaleUsers"),
    departmentCount: document.querySelector("#departmentCount"),
    lastUpdated: document.querySelector("#lastUpdated"),
    userModal: document.querySelector("#userModal"),
    modalContent: document.querySelector("#modalContent"),
    closeModalButton: document.querySelector("#closeModalButton")
};

let allUsers = [];
let currentPage = 1;

// -------------------------------------------------------
// FETCH ALL USERS IN API BATCHES OF 10
// Uses limit and skip as required by the assignment.
// -------------------------------------------------------

async function fetchAllUsers() {
    const collectedUsers = [];
    let skip = 0;
    let total = Infinity;

    while (collectedUsers.length < total) {
        const url = `${API_URL}?limit=${PAGE_SIZE}&skip=${skip}`;

        const response = await fetch(url);

        // fetch() does not reject for HTTP 404/500 responses.
        if (!response.ok) {
            throw new Error(`API request failed: HTTP ${response.status}`);
        }

        const data = await response.json();

        if (!Array.isArray(data.users)) {
            throw new Error("The API response does not contain a valid users array.");
        }

        total = data.total;
        collectedUsers.push(...data.users);

        if (data.users.length === 0) break;
        skip += PAGE_SIZE;
    }

    return collectedUsers;
}

// -------------------------------------------------------
// LOAD DATA AND HANDLE LOADING / ERROR STATES
// -------------------------------------------------------

async function loadUsers() {
    setLoading(true);
    elements.errorState.classList.add("hidden");
    elements.emptyState.classList.add("hidden");
    elements.userGrid.replaceChildren();
    elements.refreshButton.disabled = true;
    elements.refreshButton.innerHTML = '<span class="refresh-icon">↻</span> Loading...';

    try {
        allUsers = await fetchAllUsers();

        if (allUsers.length === 0) {
            throw new Error("The API returned no user records.");
        }

        populateDepartmentFilter();
        updateStatistics();
        currentPage = 1;
        renderUsers();

        elements.lastUpdated.textContent = `Updated ${new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        })}`;
    } catch (error) {
        console.error("Unable to fetch users:", error);
        elements.errorMessage.textContent =
            error.message || "Please check your internet connection and try again.";
        elements.errorState.classList.remove("hidden");
        elements.resultCount.textContent = "Data unavailable";
    } finally {
        setLoading(false);
        elements.refreshButton.disabled = false;
        elements.refreshButton.innerHTML = '<span class="refresh-icon">↻</span> Refresh data';
    }
}

function setLoading(isLoading) {
    elements.loadingState.classList.toggle("hidden", !isLoading);
}

// -------------------------------------------------------
// STATISTICS: TOTAL, GENDER AND DEPARTMENT COUNTS
// -------------------------------------------------------

function updateStatistics() {
    const maleCount = allUsers.filter(user => user.gender?.toLowerCase() === "male").length;
    const femaleCount = allUsers.filter(user => user.gender?.toLowerCase() === "female").length;

    const departments = new Set(
        allUsers.map(user => user.company?.department).filter(Boolean)
    );

    elements.totalUsers.textContent = allUsers.length;
    elements.maleUsers.textContent = maleCount;
    elements.femaleUsers.textContent = femaleCount;
    elements.departmentCount.textContent = departments.size;
}

function populateDepartmentFilter() {
    const currentValue = elements.departmentFilter.value;
    const departments = [...new Set(
        allUsers.map(user => user.company?.department).filter(Boolean)
    )].sort((a, b) => a.localeCompare(b));

    // Clear old options while preserving the default option.
    elements.departmentFilter.replaceChildren();

    const allOption = document.createElement("option");
    allOption.value = "all";
    allOption.textContent = "All departments";
    elements.departmentFilter.appendChild(allOption);

    departments.forEach(department => {
        const option = document.createElement("option");
        option.value = department;
        option.textContent = department;
        elements.departmentFilter.appendChild(option);
    });

    elements.departmentFilter.value = departments.includes(currentValue) ? currentValue : "all";
}

// -------------------------------------------------------
// SEARCH + FILTER + SORT
// -------------------------------------------------------

function getFilteredUsers() {
    const query = elements.searchInput.value.trim().toLowerCase();
    const gender = elements.genderFilter.value;
    const age = elements.ageFilter.value;
    const department = elements.departmentFilter.value;
    const sort = elements.sortSelect.value;

    let result = allUsers.filter(user => {
        const firstName = user.firstName?.toLowerCase() || "";
        const lastName = user.lastName?.toLowerCase() || "";

        const matchesSearch = !query ||
            firstName.includes(query) ||
            lastName.includes(query) ||
            `${firstName} ${lastName}`.includes(query);

        const matchesGender = gender === "all" ||
            user.gender?.toLowerCase() === gender;

        const matchesAge = age === "all" ||
            (age === "above" && user.age > 30) ||
            (age === "below" && user.age < 30);

        const matchesDepartment = department === "all" ||
            user.company?.department === department;

        return matchesSearch && matchesGender && matchesAge && matchesDepartment;
    });

    switch (sort) {
        case "first-asc":
            result.sort((a, b) => a.firstName.localeCompare(b.firstName));
            break;
        case "first-desc":
            result.sort((a, b) => b.firstName.localeCompare(a.firstName));
            break;
        case "age-asc":
            result.sort((a, b) => a.age - b.age);
            break;
        case "age-desc":
            result.sort((a, b) => b.age - a.age);
            break;
    }

    return result;
}

// -------------------------------------------------------
// CREATE A USER CARD WITH DOM METHODS
// -------------------------------------------------------

function createUserCard(user) {
    const card = document.createElement("article");
    card.className = "user-card";

    const top = document.createElement("div");
    top.className = "card-top";

    const avatar = document.createElement("div");
    avatar.className = "avatar";

    const image = document.createElement("img");
    image.src = user.image;
    image.alt = `${user.firstName} ${user.lastName}`;
    image.loading = "lazy";
    image.onerror = function () {
        this.src = "https://dummyjson.com/icon/abc/128";
    };
    avatar.appendChild(image);

    const heading = document.createElement("div");
    heading.className = "user-heading";

    const name = document.createElement("h3");
    name.textContent = `${user.firstName} ${user.lastName}`;

    const email = document.createElement("p");
    email.textContent = user.email;

    heading.append(name, email);

    const id = document.createElement("span");
    id.className = "user-id";
    id.textContent = `#${user.id}`;

    top.append(avatar, heading, id);

    const badges = document.createElement("div");
    badges.className = "card-badges";

    const gender = document.createElement("span");
    gender.className = `pill gender-${user.gender.toLowerCase()}`;
    gender.textContent = user.gender;

    const age = document.createElement("span");
    age.className = "pill";
    age.textContent = `${user.age} years`;

    badges.append(gender, age);

    const info = document.createElement("div");
    info.className = "card-info";

    info.append(
        createInfoLine("☎", user.phone),
        createInfoLine("⌖", `${user.address.address}, ${user.address.city}`)
    );

    const bottom = document.createElement("div");
    bottom.className = "card-bottom";

    const company = document.createElement("span");
    company.className = "company-name";
    company.textContent = user.company?.name || "Company not listed";

    const detailsButton = document.createElement("button");
    detailsButton.type = "button";
    detailsButton.className = "details-button";
    detailsButton.textContent = "View details →";
    detailsButton.addEventListener("click", () => openUserModal(user));

    bottom.append(company, detailsButton);
    card.append(top, badges, info, bottom);

    return card;
}

function createInfoLine(iconText, value) {
    const line = document.createElement("div");
    line.className = "info-line";

    const icon = document.createElement("span");
    icon.className = "info-icon";
    icon.textContent = iconText;

    const text = document.createElement("span");
    text.className = "info-text";
    text.textContent = value || "Not available";

    line.append(icon, text);
    return line;
}

// -------------------------------------------------------
// RENDER CURRENT PAGE (10 USERS PER PAGE)
// -------------------------------------------------------

function renderUsers() {
    const filteredUsers = getFilteredUsers();
    const totalPages = Math.max(1, Math.ceil(filteredUsers.length / PAGE_SIZE));

    if (currentPage > totalPages) currentPage = totalPages;

    const startIndex = (currentPage - 1) * PAGE_SIZE;
    const pageUsers = filteredUsers.slice(startIndex, startIndex + PAGE_SIZE);

    elements.userGrid.replaceChildren();
    elements.emptyState.classList.toggle("hidden", filteredUsers.length !== 0);

    pageUsers.forEach(user => {
        elements.userGrid.appendChild(createUserCard(user));
    });

    elements.resultCount.textContent =
        `${filteredUsers.length} of ${allUsers.length} users`;

    elements.pageInfo.textContent =
        `Page ${currentPage} of ${totalPages}`;

    elements.previousButton.disabled = currentPage === 1;
    elements.nextButton.disabled = currentPage === totalPages || filteredUsers.length === 0;

    renderPageNumbers(totalPages);
}

function renderPageNumbers(totalPages) {
    elements.pageNumbers.replaceChildren();

    // Keep the page-number control compact for large result sets.
    const pagesToShow = new Set([1, currentPage, totalPages, currentPage - 1, currentPage + 1]);

    [...pagesToShow]
        .filter(page => page >= 1 && page <= totalPages)
        .sort((a, b) => a - b)
        .forEach(page => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = `page-number ${page === currentPage ? "active" : ""}`;
            button.textContent = page;
            button.setAttribute("aria-label", `Go to page ${page}`);
            button.addEventListener("click", () => {
                currentPage = page;
                renderUsers();
            });
            elements.pageNumbers.appendChild(button);
        });
}

// -------------------------------------------------------
// BONUS: USER DETAILS MODAL
// -------------------------------------------------------

function openUserModal(user) {
    elements.modalContent.replaceChildren();

    const profile = document.createElement("div");
    profile.className = "modal-profile";

    const image = document.createElement("img");
    image.src = user.image;
    image.alt = `${user.firstName} ${user.lastName}`;

    const titleBlock = document.createElement("div");
    const title = document.createElement("h2");
    title.id = "modalName";
    title.textContent = `${user.firstName} ${user.lastName}`;

    const subtitle = document.createElement("p");
    subtitle.textContent = `User ID #${user.id} · ${user.company?.department || "Department not listed"}`;

    titleBlock.append(title, subtitle);
    profile.append(image, titleBlock);
    elements.modalContent.appendChild(profile);

    addModalSection("Contact information", [
        ["Email", user.email],
        ["Phone", user.phone],
        ["Age", `${user.age} years`],
        ["Gender", user.gender]
    ]);

    addModalSection("Address", [
        ["Street", `${user.address.address}, ${user.address.city}`],
        ["State", `${user.address.state} (${user.address.stateCode})`],
        ["Postal code", user.address.postalCode],
        ["Country", user.address.country]
    ]);

    addModalSection("Company", [
        ["Company", user.company.name],
        ["Department", user.company.department],
        ["Title", user.company.title],
        ["Address", `${user.company.address.address}, ${user.company.address.city}`]
    ]);

    elements.userModal.classList.remove("hidden");
    elements.closeModalButton.focus();
}

function addModalSection(title, items) {
    const heading = document.createElement("h3");
    heading.className = "modal-section-title";
    heading.textContent = title;

    const grid = document.createElement("div");
    grid.className = "modal-details";

    items.forEach(([label, value]) => {
        const item = document.createElement("div");
        item.className = "modal-detail";

        const labelElement = document.createElement("span");
        labelElement.textContent = label;

        const valueElement = document.createElement("strong");
        valueElement.textContent = value || "Not available";

        item.append(labelElement, valueElement);
        grid.appendChild(item);
    });

    elements.modalContent.append(heading, grid);
}

function closeUserModal() {
    elements.userModal.classList.add("hidden");
}

// -------------------------------------------------------
// EVENT LISTENERS
// -------------------------------------------------------

[ elements.searchInput, elements.genderFilter, elements.ageFilter,
  elements.departmentFilter, elements.sortSelect ].forEach(control => {
    control.addEventListener(control === elements.searchInput ? "input" : "change", () => {
        currentPage = 1;
        renderUsers();
    });
});

elements.previousButton.addEventListener("click", () => {
    if (currentPage > 1) {
        currentPage--;
        renderUsers();
    }
});

elements.nextButton.addEventListener("click", () => {
    currentPage++;
    renderUsers();
});

elements.refreshButton.addEventListener("click", loadUsers);
elements.retryButton.addEventListener("click", loadUsers);

elements.clearFiltersButton.addEventListener("click", () => {
    elements.searchInput.value = "";
    elements.genderFilter.value = "all";
    elements.ageFilter.value = "all";
    elements.departmentFilter.value = "all";
    elements.sortSelect.value = "default";
    currentPage = 1;
    renderUsers();
});

elements.closeModalButton.addEventListener("click", closeUserModal);

elements.userModal.addEventListener("click", event => {
    if (event.target.dataset.closeModal === "true") closeUserModal();
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeUserModal();

    // Keyboard shortcut: Ctrl/Cmd + K focuses the search box.
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        elements.searchInput.focus();
    }
});

// Start the application.
loadUsers();
