document.addEventListener("DOMContentLoaded", function () {
    const mapContainer = document.getElementById("mymap");

    if (!mapContainer) return;

    if (typeof L === "undefined") {
        console.error("Leaflet library is not loaded.");
        return;
    }

    const map = L.map("mymap", {
        zoomControl: true
    });

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    const locations = [
        {
            id: "1",
            name: "Northern Bukidnon State College",
            description: "Educational institution in Manolo Fortich, Bukidnon.",
            lat: 8.3601644,
            lng: 124.8683384,
            zoom: 18,
            type: "school"
        },
        {
            id: "2",
            name: "Alae 7/11",
            description: "Convenience store in Alae.",
            lat: 8.423732015953531,
            lng: 124.81376271738372,
            zoom: 18,
            type: "restaurant"
        },
        {
            id: "3",
            name: "Alae Parish",
            description: "Roman Catholic parish church in Alae.",
            lat: 8.424399923744158,
            lng: 124.81402824254998,
            zoom: 18,
            type: "church"
        },
        {
            id: "4",
            name: "Ruffus House",
            description: "Ruffus's house with several dogs.",
            lat: 8.423905563257819,
            lng: 124.81157769621531,
            zoom: 18,
            type: "friend"
        },
        {
            id: "5",
            name: "Alae National High School",
            description: "National high school in Alae.",
            lat: 8.421510651476108,
            lng: 124.8109709101734,
            zoom: 18,
            type: "highSchool"
        },
        {
            id: "6",
            name: "Oroyan House",
            description: "House of the guitar bro.",
            lat: 8.422805555555556,
            lng: 124.81455555555556,
            zoom: 18,
            type: "friend4"
        },
        {
            id: "7",
            name: "Raineir House",
            description: "Raineir's house with several chickens.",
            lat: 8.419909334339609,
            lng: 124.81297120133922,
            zoom: 18,
            type: "friend2"
        },
        {
            id: "8",
            name: "Municipal Hall",
            description: "The municipal hall of Manolo Fortich.",
            lat: 8.371743092787833,
            lng: 124.85643984885469,
            zoom: 18,
            type: "municipal"
        },
        {
            id: "9",
            name: "My House",
            description: "My family's home.",
            lat: 8.420647738123371,
            lng: 124.81183400965716,
            zoom: 18,
            type: "house"
        },
        {
            id: "10",
            name: "Garban House",
            description: "House with a 40k smartphone.",
            lat: 8.422169363925045,
            lng: 124.81188821518535,
            zoom: 18,
            type: "friend3"
        }
    ];

    const markerIcons = {
        school: createMarker("nbsc-marker"),
        restaurant: createMarker("jollibee-marker"),
        church: createMarker("church-marker"),
        house: createMarker("house-marker"),
        highSchool: createMarker("highSchool-marker"),
        friend2: createMarker("friend2-marker"),
        municipal: createMarker("municipal-marker"),
        friend: createMarker("friend-marker"),
        friend3: createMarker("friend3-marker"),
        friend4: createMarker("friend4-marker")
    };

    function createMarker(className) {
        return L.divIcon({
            className: "",
            html: `<div class="${className}"></div>`,
            iconSize: [25, 25],
            iconAnchor: [12, 12],
            popupAnchor: [0, -12]
        });
    }

    const markers = [];
    const locationDropdown = document.getElementById("locationDropdown");
    const searchInput = document.getElementById("locationSearch");
    const searchResults = document.getElementById("searchResults");
    const clearSearch = document.getElementById("clearSearch");
    const zoomOutBtn = document.getElementById("zoomOutBtn");
    const showAllBtn = document.getElementById("showAllBtn");

    if (
        !locationDropdown ||
        !searchInput ||
        !searchResults ||
        !clearSearch ||
        !zoomOutBtn ||
        !showAllBtn
    ) {
        console.error("One or more map controls are missing.");
        return;
    }

    locations.forEach(function (location) {
        const marker = L.marker([location.lat, location.lng], {
            icon: markerIcons[location.type]
        }).addTo(map);

        marker.bindPopup(`
            <div>
                <div class="popup-title">${location.name}</div>
                <p>${location.description}</p>
                <small>
                    Latitude: ${location.lat}<br>
                    Longitude: ${location.lng}
                </small>
            </div>
        `);

        markers.push({
            marker: marker,
            location: location
        });

        const option = document.createElement("option");
        option.value = location.id;
        option.textContent = location.name;
        locationDropdown.appendChild(option);
    });

    const locationBounds = L.latLngBounds(
        locations.map(function (location) {
            return [location.lat, location.lng];
        })
    );

    map.fitBounds(locationBounds, {
        padding: [60, 60],
        maxZoom: 15
    });

    function findLocation(locationId) {
        const selected = markers.find(function (item) {
            return item.location.id === locationId;
        });

        if (!selected) return;

        map.flyTo(
            [selected.location.lat, selected.location.lng],
            selected.location.zoom,
            {
                animate: true,
                duration: 1.5
            }
        );

        selected.marker.openPopup();
    }

    locationDropdown.addEventListener("change", function () {
        if (this.value !== "") {
            findLocation(this.value);
        }
    });

    searchInput.addEventListener("input", function () {
        const searchText = this.value.toLowerCase().trim();
        searchResults.innerHTML = "";

        if (searchText === "") {
            searchResults.style.display = "none";
            return;
        }

        const filteredLocations = markers.filter(function (item) {
            const name = item.location.name.toLowerCase();
            const description = item.location.description.toLowerCase();
            return name.includes(searchText) || description.includes(searchText);
        });

        if (filteredLocations.length === 0) {
            const noResult = document.createElement("div");
            noResult.className = "no-results";
            noResult.textContent = "No pinned location found.";
            searchResults.appendChild(noResult);
            searchResults.style.display = "block";
            return;
        }

        filteredLocations.forEach(function (item) {
            const result = document.createElement("div");
            result.className = "search-result-item";
            result.textContent = item.location.name;

            result.addEventListener("click", function () {
                findLocation(item.location.id);
                locationDropdown.value = item.location.id;
                searchInput.value = item.location.name;
                searchResults.style.display = "none";
            });

            searchResults.appendChild(result);
        });

        searchResults.style.display = "block";
    });

    clearSearch.addEventListener("click", function () {
        searchInput.value = "";
        searchResults.innerHTML = "";
        searchResults.style.display = "none";
        searchInput.focus();
    });

    document.addEventListener("click", function (event) {
        if (!event.target.closest(".search-container")) {
            searchResults.style.display = "none";
        }
    });

    zoomOutBtn.addEventListener("click", function () {
        map.zoomOut();
    });

    showAllBtn.addEventListener("click", function () {
        map.fitBounds(locationBounds, {
            padding: [60, 60],
            maxZoom: 15
        });

        locationDropdown.value = "";
        searchInput.value = "";
        searchResults.innerHTML = "";
        searchResults.style.display = "none";
    });
});
