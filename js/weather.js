
/* BEGIN Enis Popovic. */
async function getCoordinatesByCity(city) {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Unable to connect to the location service. Please try again.");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error("City not found. Please check the spelling and try again.");
    }

    const location = data.results[0];

    return {
        name: location.name,
        country: location.country,
        latitude: location.latitude,
        longitude: location.longitude
    };
}

async function getWeatherData(latitude, longitude) {
    
const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m&daily=sunrise,sunset,temperature_2m_max,temperature_2m_min,weather_code&forecast_days=7&timezone=auto`;


    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Unable to retrieve weather data. Please try again.");
    }

    const data = await response.json();

    if (
    !data.current ||
    !data.daily ||
    !data.daily.sunrise ||
    !data.daily.sunset ||
    !data.daily.sunrise[0] ||
    !data.daily.sunset[0]
) {
    throw new Error("Weather information is currently unavailable.");
}

    return {
        temperature: data.current.temperature_2m,
        feelsLike: data.current.apparent_temperature,
        humidity: data.current.relative_humidity_2m,
        windSpeed: data.current.wind_speed_10m,
        weatherCode: data.current.weather_code,
        isDay: data.current.is_day,
        sunrise: data.daily.sunrise[0],
        sunset: data.daily.sunset[0],
        forecastDates: data.daily.time,
forecastMaxTemperatures: data.daily.temperature_2m_max,
forecastMinTemperatures: data.daily.temperature_2m_min,
forecastWeatherCodes: data.daily.weather_code,
        timezone: data.timezone
        
    };
}


async function getWeatherByCity(city) {
    const location = await getCoordinatesByCity(city);

    const weather = await getWeatherData(
        location.latitude,
        location.longitude
    );

    const weatherInfo = {
        ...location,
        ...weather
    };

   displayCurrentWeather(weatherInfo);
displayForecast(weatherInfo);

window.latestWeatherInfo = weatherInfo;

if (typeof displayTemperatureChart === "function") {
    displayTemperatureChart(weatherInfo);
}
if (typeof updateWeatherTheme === "function") {
    updateWeatherTheme(weatherInfo.weatherCode);
}

return weatherInfo;
}


function displayCurrentWeather(weatherInfo) {
    const weatherContainer = document.getElementById("current-weather-content");

    const condition = getWeatherDescription(
        weatherInfo.weatherCode,
        weatherInfo.isDay
    );

    weatherContainer.innerHTML = `
        <div class="card shadow-sm border-0 rounded-4">
            <div class="card-body p-4 p-md-5">

                <h3 class="fw-bold mb-4">
                    ${weatherInfo.name}, ${weatherInfo.country}
                </h3>
                <button
    type="button"
    class="btn btn-outline-primary mb-4"
    id="add-favorite-button">
    ♡ Add to Favorites
</button>

                <div class="row align-items-center g-4">

                    <div class="col-md-5 text-center">
                        <div class="display-1 mb-2">
                            ${condition.icon}
                        </div>

                        <h4 class="text-muted mb-3">
                            ${condition.description}
                        </h4>

                        <h1 class="display-2 fw-bold mb-2" style="color: #1a2f50;">
                            ${weatherInfo.temperature}°C
                        </h1>

                        <p class="text-muted mb-0">
                            Feels like ${weatherInfo.feelsLike}°C
                        </p>
                    </div>

                    <div class="col-md-7">
                        <div class="row g-3">

                            <div class="col-sm-6">
                                <div class="bg-light rounded-3 p-3 h-100">
                                    <p class="text-muted mb-1">💧 Humidity</p>
                                    <h5 class="fw-bold mb-0">
                                        ${weatherInfo.humidity}%
                                    </h5>
                                </div>
                            </div>

                            <div class="col-sm-6">
                                <div class="bg-light rounded-3 p-3 h-100">
                                    <p class="text-muted mb-1">💨 Wind Speed</p>
                                    <h5 class="fw-bold mb-0">
                                        ${weatherInfo.windSpeed} km/h
                                    </h5>
                                </div>
                            </div>

                            <div class="col-sm-6">
                                <div class="bg-light rounded-3 p-3 h-100">
                                    <p class="text-muted mb-1">🌅 Sunrise</p>
                                    <h5 class="fw-bold mb-0">
                                        ${weatherInfo.sunrise.split("T")[1]}
                                    </h5>
                                </div>
                            </div>

                            <div class="col-sm-6">
                                <div class="bg-light rounded-3 p-3 h-100">
                                    <p class="text-muted mb-1">🌇 Sunset</p>
                                    <h5 class="fw-bold mb-0">
                                        ${weatherInfo.sunset.split("T")[1]}
                                    </h5>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    `;
}


function getWeatherDescription(weatherCode, isDay) {
    const weatherConditions = {
        0: { description: "Clear sky", icon: isDay ? "☀️" : "🌙" },
        1: { description: "Mainly clear", icon: isDay ? "🌤️" : "🌙" },
        2: { description: "Partly cloudy", icon: "⛅" },
        3: { description: "Overcast", icon: "☁️" },
        45: { description: "Foggy", icon: "🌫️" },
        48: { description: "Rime fog", icon: "🌫️" },
        51: { description: "Light drizzle", icon: "🌦️" },
        53: { description: "Moderate drizzle", icon: "🌦️" },
        55: { description: "Dense drizzle", icon: "🌧️" },
        61: { description: "Slight rain", icon: "🌧️" },
        63: { description: "Moderate rain", icon: "🌧️" },
        65: { description: "Heavy rain", icon: "🌧️" },
        71: { description: "Slight snowfall", icon: "🌨️" },
        73: { description: "Moderate snowfall", icon: "❄️" },
        75: { description: "Heavy snowfall", icon: "❄️" },
        80: { description: "Rain showers", icon: "🌦️" },
        81: { description: "Moderate rain showers", icon: "🌧️" },
        82: { description: "Violent rain showers", icon: "⛈️" },
        95: { description: "Thunderstorm", icon: "⛈️" },
        96: { description: "Thunderstorm with hail", icon: "⛈️" },
        99: { description: "Thunderstorm with heavy hail", icon: "⛈️" }
    };

    return weatherConditions[weatherCode] || {
        description: "Weather conditions unavailable",
        icon: "🌡️"
    };
}

/* END Enis Popovic. */

/* BEGIN Marigona Kastrati. */
function displayForecast(weatherInfo) {
    const forecastContainer = document.getElementById("forecast-content");

    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

    forecastContainer.innerHTML = weatherInfo.forecastDates.map((date, index) => {
        const forecastDate = new Date(date + "T12:00:00");
        const dayName = days[forecastDate.getDay()];
        
        const condition = getWeatherDescription(
            weatherInfo.forecastWeatherCodes[index],
            1
        );

        return `
            <div class="col-6 col-md-4 col-lg-3">
                <div class="card h-100 shadow-sm border-0 rounded-4 text-center">
                    <div class="card-body p-3">
                        <h5 class="fw-bold mb-3">${dayName}</h5>
                        <p class="text-muted small mb-2">${date}</p>

                        <div class="display-5 mb-2">
                            ${condition.icon}
                        </div>

                        <p class="text-muted mb-3">
                            ${condition.description}
                        </p>

                        <div class="d-flex justify-content-center gap-3">
    <span class="fw-bold">
        ↑ ${weatherInfo.forecastMaxTemperatures[index]}°
    </span>
    <span class="text-muted">
        ↓ ${weatherInfo.forecastMinTemperatures[index]}°
    </span>
</div>
                    </div>
                </div>
            </div>
        `;
    }).join("");
}

/* END Marigona Kastrati. */
