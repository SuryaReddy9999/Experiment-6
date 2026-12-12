
// Change to true to test the error handling
const SIMULATE_ERROR = false;

// Fake API
function fakeApi(url) {
    return new Promise((resolve, reject) => {
        setTimeout(async () => {
            if (SIMULATE_ERROR) {
                reject(new Error("Server not responding (fake API error)"));
                return;
            }

            try {
                resolve(await fetch(url));
            } catch (err) {
                reject(err);
            }
        }, 1000);
    });
}

// Show restaurant cards on the page
function displayRestaurants(restaurants) {
    const section = document.getElementById("restaurantSection");
    section.innerHTML = "";

    restaurants.forEach((r) => {
        const card = document.createElement("div");
        card.className = "card";

        const name = document.createElement("h3");
        name.textContent = r.name;

        const category = document.createElement("p");
        category.textContent = "Category: " + r.category;

        const location = document.createElement("p");
        location.textContent = "Location: " + r.location;

        card.append(name, category, location);
        section.appendChild(card);
    });
}

// Get restaurant details using async/await
async function loadRestaurants() {
    const section = document.getElementById("restaurantSection");
    const button = document.getElementById("loadBtn");

    button.disabled = true;
    section.textContent = "Loading restaurants...";

    try {
        const response = await fakeApi("restaurants.json");

        if (!response.ok) {
            throw new Error("Failed to load data. Status: " + response.status);
        }

        const restaurants = await response.json();
        displayRestaurants(restaurants);

    } catch (error) {
        section.innerHTML = "";

        const msg = document.createElement("p");
        msg.className = "error";
        msg.textContent = "Error: " + error.message;

        section.appendChild(msg);

    } finally {
        button.disabled = false;
    }
}

document.getElementById("loadBtn").addEventListener("click", loadRestaurants);