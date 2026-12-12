
async function loadRestaurants() {

    try {
        // Fetch data from JSON file
        const response = await fetch("restaurants.json");

        if (!response.ok) {
            throw new Error("Failed to load restaurant data");
        }

        // Convert JSON data into JavaScript objects
        const restaurants = await response.json();

        // Get HTML element
        const restaurantList =
            document.getElementById("restaurantList");

        // Clear previous data
        restaurantList.innerHTML = "";

        // Display restaurant details
        restaurants.forEach(function(restaurant) {

            const div = document.createElement("div");

            div.innerHTML = `
                <h3>${restaurant.name}</h3>
                <p>Category: ${restaurant.category}</p>
                <p>Location: ${restaurant.location}</p>
                <hr>
            `;

            restaurantList.appendChild(div);
        });

    } catch (error) {

        document.getElementById("restaurantList").innerHTML =
            "Error loading restaurant details!";

        console.error(error);
    }
}
