
document.addEventListener("DOMContentLoaded", function () {

    // Mobile Navigation
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    menuToggle.addEventListener("click", function () {
        const isOpen = navMenu.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    // Close mobile menu after clicking a link
    navMenu.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navMenu.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";
        });
    });

    // Favourite Buttons
    const favouriteButtons = document.querySelectorAll(".favourite");

    favouriteButtons.forEach(function (button) {
        button.addEventListener("click", function () {

            const isFavourite = button.classList.toggle("active");

            button.textContent = isFavourite ? "♥" : "♡";
            button.setAttribute("aria-pressed", isFavourite);

            button.setAttribute(
                "aria-label",
                isFavourite
                    ? "Remove from favourites"
                    : "Add to favourites"
            );

        });
    });

    // Destination Search
    const searchInput = document.getElementById("searchInput");
    const searchButton = document.getElementById("searchButton");
    const destinationCards = document.querySelectorAll(".destination-card");
    const noResults = document.getElementById("noResults");

    function searchDestinations() {

        const searchText = searchInput.value
            .trim()
            .toLowerCase();

        let visibleCards = 0;

        destinationCards.forEach(function (card) {

            const destination = card.dataset.destination.toLowerCase();

            const matches = destination.includes(searchText);

            card.style.display = matches ? "" : "none";

            if (matches) {
                visibleCards++;
            }

        });

        noResults.hidden = visibleCards > 0;

    }

    searchButton.addEventListener("click", searchDestinations);

    // Search while typing
    searchInput.addEventListener("input", searchDestinations);

    // Search when Enter is pressed
    searchInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            searchDestinations();
        }
    });

    // Automatic Copyright Year
    document.getElementById("year").textContent =
        new Date().getFullYear();

});
