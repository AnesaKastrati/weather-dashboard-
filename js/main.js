
/* BEGIN Anese Kastrati. */

const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const searchError = document.getElementById("search-error");
const searchStatus = document.getElementById("search-status");
const searchButton = document.getElementById("search-button");

function showError(message) {
    searchError.textContent = message;
    searchError.classList.remove("d-none");
    searchStatus.textContent = "";
}

function clearMessages() {
    searchError.textContent = "";
    searchError.classList.add("d-none");
    searchStatus.textContent = "";
}

function validateCity(city) {
    if (city === "") {
        return "Please enter a city name.";
    }

    if (city.length < 2) {
        return "Please enter a valid city name.";
    }

    if (!/^[\p{L}\p{M}\s.'-]+$/u.test(city)) {
        return "Please enter a city name using letters only.";
    }

    return "";
}

async function handleSearch(event) {
    event.preventDefault();

    clearMessages();

    const city = cityInput.value.trim();

    const validationError = validateCity(city);

    if (validationError) {
        showError(validationError);
        cityInput.focus();
        return;
    }

    searchButton.disabled = true;
    searchStatus.textContent = "Searching for " + city + "...";

    try {
        if (typeof getWeatherByCity !== "function") {
            throw new Error("Weather service is not connected yet.");
        }

        await getWeatherByCity(city);
saveRecentSearch(city);
clearMessages();

    } catch (error) {
        showError(error.message || "Unable to retrieve weather data. Please try again.");
    } finally {
        searchButton.disabled = false;
    }
}

searchForm.addEventListener("submit", handleSearch);

/* END Anese Kastrati. */
/* BEGIN Lea Jakupi. */

const recentSearchesContainer = document.getElementById("recent-searches-content");
const MAX_RECENT_SEARCHES = 5;

function saveRecentSearch(city) {
    let recentSearches = JSON.parse(localStorage.getItem("recentSearches")) || [];

    recentSearches = recentSearches.filter(
        savedCity => savedCity.toLowerCase() !== city.toLowerCase()
    );

    recentSearches.unshift(city);

    recentSearches = recentSearches.slice(0, MAX_RECENT_SEARCHES);

    localStorage.setItem("recentSearches", JSON.stringify(recentSearches));

    displayRecentSearches();
}

function displayRecentSearches() {
    const recentSearches = JSON.parse(localStorage.getItem("recentSearches")) || [];

    recentSearchesContainer.innerHTML = recentSearches.map(city => `
        <button type="button" class="btn btn-outline-secondary btn-sm recent-city-button">
            ${city}
        </button>
    `).join("");

    recentSearchesContainer.querySelectorAll(".recent-city-button").forEach(button => {
        button.addEventListener("click", () => {
            cityInput.value = button.textContent.trim();
            searchForm.requestSubmit();
        });
    });
}

displayRecentSearches();

/* END Lea Jakupi. */

/* BEGIN Lea Jakupi. */

const favoritesContainer = document.getElementById("favorites-content");

function getFavoriteCities() {
    return JSON.parse(localStorage.getItem("favoriteCities")) || [];
}

function saveFavoriteCity(city) {
    const favorites = getFavoriteCities();

    const alreadySaved = favorites.some(
        savedCity => savedCity.toLowerCase() === city.toLowerCase()
    );

    if (!alreadySaved) {
        favorites.push(city);
        localStorage.setItem("favoriteCities", JSON.stringify(favorites));
    }

    displayFavoriteCities();
}

function removeFavoriteCity(city) {
    const updatedFavorites = getFavoriteCities().filter(
        savedCity => savedCity.toLowerCase() !== city.toLowerCase()
    );

    localStorage.setItem("favoriteCities", JSON.stringify(updatedFavorites));

    displayFavoriteCities();
}

function displayFavoriteCities() {
    const favorites = getFavoriteCities();

    favoritesContainer.innerHTML = favorites.map(city => `
        <div class="d-inline-flex align-items-center gap-2 me-2 mb-2">
            <button type="button" class="btn btn-outline-primary favorite-city-button">
                ${city}
            </button>

            <button type="button"
                class="btn btn-outline-danger btn-sm remove-favorite-button"
                aria-label="Remove ${city} from favorites">
                ×
            </button>
        </div>
    `).join("");

    favoritesContainer.querySelectorAll(".favorite-city-button").forEach(button => {
        button.addEventListener("click", () => {
            cityInput.value = button.textContent.trim();
            searchForm.requestSubmit();
        });
    });

    favoritesContainer.querySelectorAll(".remove-favorite-button").forEach(button => {
        button.addEventListener("click", () => {
            const city = button.getAttribute("aria-label")
                .replace("Remove ", "")
                .replace(" from favorites", "");

            removeFavoriteCity(city);
        });
    });
}

displayFavoriteCities();
document.addEventListener("click", function (event) {
    if (event.target.closest("#add-favorite-button")) {
        const city = document.querySelector("#current-weather-content h3");

        if (city) {
            saveFavoriteCity(city.textContent.split(",")[0].trim());
        }
    }
});

function updateWeatherTheme(weatherCode) {
    const body = document.body;

    body.classList.remove(
        "sunny-theme",
        "cloudy-theme",
        "rainy-theme",
        "snowy-theme",
        "stormy-theme"
    );

    if (weatherCode === 0 || weatherCode === 1) {
        body.classList.add("sunny-theme");
    } else if (weatherCode === 2 || weatherCode === 3 || weatherCode === 45 || weatherCode === 48) {
        body.classList.add("cloudy-theme");
    } else if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(weatherCode)) {
        body.classList.add("rainy-theme");
    } else if ([71, 73, 75].includes(weatherCode)) {
        body.classList.add("snowy-theme");
    } else if ([95, 96, 99].includes(weatherCode)) {
        body.classList.add("stormy-theme");
    }
}


/* END Lea Jakupi. */
