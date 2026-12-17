const loadButton = document.getElementById("loadBtn");
const userList = document.getElementById("userList");

loadButton.addEventListener("click", loadUsers);

async function loadUsers() {
    loadButton.disabled = true;
    userList.replaceChildren();
    userList.setAttribute("aria-busy", "true");
    showMessage("Loading users...");

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!response.ok) {
            throw new Error("Failed to retrieve users (HTTP " + response.status + ").");
        }

        const users = await response.json();

        if (!Array.isArray(users)) {
            throw new Error("The API returned an unexpected response.");
        }

        userList.replaceChildren();
        users.forEach(function (user) {
            const card = document.createElement("article");
            card.className = "user-card";

            const name = document.createElement("h3");
            name.textContent = user.name;

            const email = document.createElement("p");
            email.className = "user-email";
            email.textContent = user.email;

            const city = document.createElement("p");
            city.textContent = user.address && user.address.city
                ? user.address.city
                : "City not provided";

            card.append(name, email, city);
            userList.appendChild(card);
        });
    } catch (error) {
        userList.replaceChildren();
        showMessage("Error loading users: " + error.message);
        console.error("Unable to load API users:", error);
    } finally {
        loadButton.disabled = false;
        userList.setAttribute("aria-busy", "false");
    }
}

function showMessage(message) {
    const status = document.createElement("p");
    status.className = "status-message";
    status.textContent = message;
    userList.appendChild(status);
}
