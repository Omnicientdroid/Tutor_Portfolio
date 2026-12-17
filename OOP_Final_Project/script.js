
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. THEME SWITCH
    // =====================================

    const themeToggle = document.getElementById("themeToggle");
    const themeFromUrl = new URLSearchParams(window.location.search).get("theme");
    const awakened = themeFromUrl === "awakened" ||
        (themeFromUrl !== "denia" && localStorage.getItem("portfolio-theme") === "awakened");

    function updateInternalThemeLinks(isAwakened) {
        const pageFiles = ["index.html", "home.html", "contact.html"];
        const currentDirectory = window.location.pathname.slice(
            0,
            window.location.pathname.lastIndexOf("/") + 1
        );

        document.querySelectorAll(".brand, .nav-links a, .hero-actions a").forEach(function (link) {
            const url = new URL(link.href);
            const targetFile = url.pathname.split("/").pop().toLowerCase();
            const targetDirectory = url.pathname.slice(0, url.pathname.lastIndexOf("/") + 1);

            if (
                url.origin !== window.location.origin ||
                targetDirectory !== currentDirectory ||
                !pageFiles.includes(targetFile)
            ) {
                return;
            }

            url.searchParams.set("theme", isAwakened ? "awakened" : "denia");

            link.href = url.href;
        });
    }

    function setTheme(isAwakened) {
        document.body.classList.add("denia-theme");
        document.body.classList.toggle("awakened-theme", isAwakened);

        const currentUrl = new URL(window.location.href);
        currentUrl.searchParams.set("theme", isAwakened ? "awakened" : "denia");
        window.history.replaceState(null, "", currentUrl.href);

        updateInternalThemeLinks(isAwakened);

        if (themeToggle) {
            const modeState = themeToggle.querySelector(".mode-state");

            if (modeState) {
                modeState.textContent = isAwakened ? "BREAKDOWN" : "NORMAL";
            }

            themeToggle.setAttribute("aria-checked", String(isAwakened));
        }

        const themeColor = document.querySelector('meta[name="theme-color"]');

        if (themeColor) {
            themeColor.setAttribute("content", isAwakened ? "#090D1A" : "#171923");
        }
    }

    setTheme(awakened);

    if (themeToggle) {
        themeToggle.addEventListener("click", function () {
            const isAwakened = !document.body.classList.contains("awakened-theme");
            localStorage.setItem("portfolio-theme", isAwakened ? "awakened" : "denia");
            setTheme(isAwakened);
        });
    }

    // =====================================
    // 2. MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("open");

            menuToggle.classList.toggle("active", isOpen);
            menuToggle.setAttribute("aria-expanded", isOpen);

        });

        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("open");
                menuToggle.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");

            });

        });

        document.addEventListener("click", function (event) {

            if (
                !menuToggle.contains(event.target) &&
                !navLinks.contains(event.target)
            ) {

                navLinks.classList.remove("open");
                menuToggle.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");

            }

        });

    }


    // =====================================
    // 3. ACTIVE NAVIGATION LINK
    // =====================================

    const currentPage = window.location.pathname
        .split("/")
        .pop()
        .toLowerCase();

    document.querySelectorAll(".nav-links a").forEach(function (link) {

        const href = link.getAttribute("href");

        if (!href) return;

        const linkPage = href.split("/").pop().toLowerCase();

        if (linkPage === currentPage) {

            link.classList.add("active");
            link.setAttribute("aria-current", "page");

        }

    });


    // =====================================
    // 4. SCROLL REVEAL ANIMATION
    // =====================================

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.12
        });

        revealElements.forEach(function (element) {

            observer.observe(element);

        });

    } else {

        revealElements.forEach(function (element) {

            element.classList.add("visible");

        });

    }


    // =====================================
    // 5. AUTOMATIC FOOTER YEAR
    // =====================================

    document.querySelectorAll(".current-year").forEach(function (element) {

        element.textContent = new Date().getFullYear();

    });


    // =====================================
    // 6. LEAFLET MAP INITIALIZATION
    // =====================================

    const mapContainer = document.getElementById("mymap");

    // Run the map code only on the contact page

    if (!mapContainer) {
        return;
    }

    // Check whether Leaflet is loaded

    if (typeof L === "undefined") {

        console.error("Leaflet library is not loaded.");
        return;

    }



    // =====================================
    // 7. INITIALIZE THE MAP
    // =====================================

    const map = L.map("mymap", {
        zoomControl: true
    });

    // OpenStreetMap tiles
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);


    // =====================================
    // 8. PINNED LOCATIONS
    // =====================================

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
            description: "The municipal hall of Manolo Fortich",
            lat: 8.371743092787833,
            lng: 124.85643984885469,
            zoom: 18,
            type: "municipal"
        },

        {
            id: "9",
            name: "My House",
            description: "Our family's home",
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


    // =====================================
    // 8. CUSTOM MARKER ICONS
    // =====================================

    function createMarker(className) {
        return L.divIcon({
            className: "",
            html: `<div class="${className}"></div>`,
            iconSize: [25, 25],
            iconAnchor: [12, 12],
            popupAnchor: [0, -12]
        });
    }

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


    // =====================================
    // 9. CREATE MAP MARKERS
    // =====================================

    const markers = [];

    const locationDropdown =
        document.getElementById("locationDropdown");

    const searchInput =
        document.getElementById("locationSearch");

    const searchResults =
        document.getElementById("searchResults");

    const clearSearch =
        document.getElementById("clearSearch");

    const zoomOutBtn =
        document.getElementById("zoomOutBtn");

    const showAllBtn =
        document.getElementById("showAllBtn");


    // Check required map controls

    if (
        !locationDropdown ||
        !searchInput ||
        !searchResults ||
        !clearSearch ||
        !zoomOutBtn ||
        !showAllBtn
    ) {

        console.error("One or more map controls are missing from contact.html.");
        return;

    }


    locations.forEach(function (location) {

        const selectedIcon =
            markerIcons[location.type] || markerIcons.school;

        const marker = L.marker(
            [location.lat, location.lng],
            {
                icon: selectedIcon
            }
        ).addTo(map);


        const popupContent = `

            <div>

                <div class="popup-title">
                    ${location.name}
                </div>

                <p>${location.description}</p>

                <small>
                    Latitude: ${location.lat}<br>
                    Longitude: ${location.lng}
                </small>

            </div>

        `;

        marker.bindPopup(popupContent);

        markers.push({
            marker: marker,
            location: location
        });


        const option = document.createElement("option");

        option.value = location.id;
        option.textContent = location.name;

        locationDropdown.appendChild(option);

    });


    // =====================================
    // 10. DISPLAY ALL LOCATIONS
    // =====================================

    const locationBounds = L.latLngBounds(

        locations.map(function (location) {

            return [location.lat, location.lng];

        })

    );

    map.fitBounds(locationBounds, {

        padding: [60, 60],
        maxZoom: 15

    });


    // =====================================
    // 11. FIND A LOCATION
    // =====================================

    function findLocation(locationId) {

        const selected = markers.find(function (item) {

            return item.location.id === locationId;

        });

        if (!selected) return;

        const lat = selected.location.lat;
        const lng = selected.location.lng;
        const zoom = selected.location.zoom;

        map.flyTo(

            [lat, lng],
            zoom,
            {
                animate: true,
                duration: 1.5
            }

        );

        selected.marker.openPopup();

    }


    // =====================================
    // 12. LOCATION DROPDOWN
    // =====================================

    locationDropdown.addEventListener("change", function () {

        const locationId = this.value;

        if (locationId !== "") {

            findLocation(locationId);

        }

    });


    // =====================================
    // 13. SEARCH PINNED LOCATIONS
    // =====================================

    searchInput.addEventListener("input", function () {

        const searchText = this.value.toLowerCase().trim();

        searchResults.innerHTML = "";

        if (searchText === "") {

            searchResults.style.display = "none";
            return;

        }


        const filteredLocations = markers.filter(function (item) {

            const name =
                item.location.name.toLowerCase();

            const description =
                item.location.description.toLowerCase();

            return (
                name.includes(searchText) ||
                description.includes(searchText)
            );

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


    // =====================================
    // 14. CLEAR SEARCH
    // =====================================

    clearSearch.addEventListener("click", function () {

        searchInput.value = "";

        searchResults.style.display = "none";

        searchResults.innerHTML = "";

        searchInput.focus();

    });


    // =====================================
    // 15. HIDE SEARCH RESULTS
    // =====================================

    document.addEventListener("click", function (event) {

        if (!event.target.closest(".search-container")) {

            searchResults.style.display = "none";

        }

    });


    // =====================================
    // 16. ZOOM OUT BUTTON
    // =====================================

    zoomOutBtn.addEventListener("click", function () {

        map.zoomOut();

    });


    // =====================================
    // 17. SHOW ALL LOCATIONS BUTTON
    // =====================================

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


    // =====================================
    // 18. MAP CLICK COORDINATES
    // =====================================

    map.on("click", function (event) {

        L.popup()

            .setLatLng(event.latlng)

            .setContent(`
                lat: ${event.latlng.lat}<br>
                lng: ${event.latlng.lng}
            `)

            .openOn(map);

    });


    // =====================================
    // 19. RESPONSIVE MAP
    // =====================================

    window.addEventListener("load", function () {

        map.invalidateSize();

    });

    window.addEventListener("resize", function () {

        map.invalidateSize();

    });

});
