const tripForm = document.getElementById("tripForm");
const tripList = document.getElementById("tripList");
const randomBtn = document.getElementById("randomBtn");
const randomDestination =
    document.getElementById("randomDestination");

/* ========================= */
/* DESTINATIONS DATA */
/* ========================= */

const famousDestinations = [

    {
        id: 1,
        city: "Paris",
        country: "France",
        currency: "Euro",
        language: "French",
        image:
            "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
        description:
            "Paris is famous for the Eiffel Tower, art museums, fashion, and romantic atmosphere."
    },

    {
        id: 2,
        city: "Tokyo",
        country: "Japan",
        currency: "Japanese Yen",
        language: "Japanese",
        image:
            "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf",
        description:
            "Tokyo is known for technology, anime culture, delicious food, and modern city life."
    },

    {
        id: 3,
        city: "Dubai",
        country: "United Arab Emirates",
        currency: "UAE Dirham",
        language: "Arabic",
        image:
            "https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
        description:
            "Dubai is famous for luxury shopping, skyscrapers, deserts, and futuristic architecture."
    },

    {
        id: 4,
        city: "New York",
        country: "United States",
        currency: "US Dollar",
        language: "English",
        image:
            "https://images.unsplash.com/photo-1499092346589-b9b6be3e94b2",
        description:
            "New York is known for Times Square, Statue of Liberty, and vibrant city life."
    },

    {
        id: 5,
        city: "Rome",
        country: "Italy",
        currency: "Euro",
        language: "Italian",
        image:
            "https://images.unsplash.com/photo-1552832230-c0197dd311b5",
        description:
            "Rome is famous for ancient history, the Colosseum, and delicious Italian cuisine."
    },

    {
        id: 6,
        city: "Bali",
        country: "Indonesia",
        currency: "Indonesian Rupiah",
        language: "Indonesian",
        image:
            "https://images.unsplash.com/photo-1537996194471-e657df975ab4",
        description:
            "Bali is popular for beaches, temples, waterfalls, and peaceful nature."
    },

    {
        id: 7,
        city: "Singapore",
        country: "Singapore",
        currency: "Singapore Dollar",
        language: "English",
        image:
            "https://images.unsplash.com/photo-1525625293386-3f8f99389edd",
        description:
            "Singapore is known for clean streets, Marina Bay Sands, and modern attractions."
    },

    {
        id: 8,
        city: "Sydney",
        country: "Australia",
        currency: "Australian Dollar",
        language: "English",
        image:
            "https://images.unsplash.com/photo-1506973035872-a4ec16b8d1df",
        description:
            "Sydney is famous for the Opera House, beaches, and beautiful harbor."
    },

    {
        id: 9,
        city: "Barcelona",
        country: "Spain",
        currency: "Euro",
        language: "Spanish",
        image:
            "https://images.unsplash.com/photo-1539037116277-4db20889f2d4",
        description:
            "Barcelona is known for unique architecture, beaches, and football culture."
    },

    {
        id: 10,
        city: "Maldives",
        country: "Maldives",
        currency: "Maldivian Rufiyaa",
        language: "Dhivehi",
        image:
            "https://images.unsplash.com/photo-1514282401047-d79a71a590e8",
        description:
            "Maldives is famous for luxury resorts, clear blue water, and island vacations."
    }

];

/* ========================= */
/* LOCAL STORAGE */
/* ========================= */

let trips =
    JSON.parse(localStorage.getItem("trips")) || [];

/* ========================= */
/* RANDOM DESTINATION */
/* ========================= */

function fetchRandomDestination() {

    const randomPlace =
        famousDestinations[
            Math.floor(
                Math.random() * famousDestinations.length
            )
        ];

    displayRandomDestination(randomPlace);
}

/* ========================= */
/* DISPLAY RANDOM DESTINATION */
/* ========================= */

function displayRandomDestination(destination) {

    randomDestination.innerHTML = `
    
        <img src="${destination.image}" 
            alt="${destination.city}" />

        <div class="destination-content">

            <h3>
                <i class="fa-solid fa-location-dot"></i>
                ${destination.city}
            </h3>

            <p>
                <strong>Country:</strong>
                ${destination.country}
            </p>

            <p>
                <strong>Description:</strong>
                ${destination.description}
            </p>

            <p>
                <strong>Currency:</strong>
                ${destination.currency}
            </p>

            <p>
                <strong>Language:</strong>
                ${destination.language}
            </p>

        </div>
    `;
}

/* ========================= */
/* ADD TRIP */
/* ========================= */

tripForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const destination =
        document.getElementById("destination")
        .value
        .trim();

    const days =
        document.getElementById("days").value;

    const budget =
        document.getElementById("budget").value;

    const startDate =
        document.getElementById("startDate").value;

    const endDate =
        document.getElementById("endDate").value;

    /* Validation */

    if (
        destination === "" ||
        days === "" ||
        budget === "" ||
        startDate === "" ||
        endDate === ""
    ) {

        alert("Please fill all fields");

        return;
    }

    if (days <= 0 || budget <= 0) {

        alert(
            "Days and Budget must be greater than 0"
        );

        return;
    }

    if (startDate > endDate) {

        alert(
            "End date must be after start date"
        );

        return;
    }

    /* Trip Object */

    const trip = {
        id: Date.now(),
        destination,
        days,
        budget,
        startDate,
        endDate
    };

    /* Store Trip */

    trips.push(trip);

    /* Save Local Storage */

    localStorage.setItem(
        "trips",
        JSON.stringify(trips)
    );

    /* Display Trips */

    displayTrips();

    /* Reset Form */

    tripForm.reset();
});

/* ========================= */
/* DISPLAY TRIPS */
/* ========================= */

function displayTrips() {

    tripList.innerHTML = "";

    if (trips.length === 0) {

        tripList.innerHTML = `
        
            <div class="empty-state">

                <i class="fa-solid fa-suitcase"></i>

                <p>No trips added yet</p>

            </div>
        `;

        return;
    }

    trips.forEach((trip) => {

        const card = document.createElement("div");

        card.classList.add("trip-card");

        card.innerHTML = `
        
            <h3>
                <i class="fa-solid fa-location-dot"></i>
                ${trip.destination}
            </h3>

            <p>
                <strong>Trip Duration:</strong>
                ${trip.days} days
            </p>

            <p>
                <strong>Budget:</strong>
                $${trip.budget}
            </p>

            <p>
                <strong>Start Date:</strong>
                ${trip.startDate}
            </p>

            <p>
                <strong>End Date:</strong>
                ${trip.endDate}
            </p>

            <button class="delete-btn"
                onclick="deleteTrip(${trip.id})">

                <i class="fa-solid fa-trash"></i>
                Delete Trip

            </button>
        `;

        tripList.appendChild(card);
    });
}

/* ========================= */
/* DELETE TRIP */
/* ========================= */

function deleteTrip(id) {

    trips = trips.filter(
        (trip) => trip.id !== id
    );

    /* Update Local Storage */

    localStorage.setItem(
        "trips",
        JSON.stringify(trips)
    );

    displayTrips();
}

/* ========================= */
/* EVENTS */
/* ========================= */

randomBtn.addEventListener(
    "click",
    fetchRandomDestination
);

/* ========================= */
/* INITIAL LOAD */
/* ========================= */

displayTrips();