/* BEGIN Sibora Berisha. */

let temperatureChart = null;
let selectedTemperatureUnit = "C";

function convertTemperature(celsius) {
    if (selectedTemperatureUnit === "F") {
        return (celsius * 9 / 5) + 32;
    }

    return celsius;
}

function displayTemperatureChart(weatherInfo) {
    const canvas = document.getElementById("temperature-chart-canvas");

    if (!canvas || typeof Chart === "undefined") {
        console.error("Chart.js or chart canvas is unavailable.");
        return;
    }

    const dates = weatherInfo.forecastDates.map(date => {
        const parsedDate = new Date(date + "T12:00:00");

        return parsedDate.toLocaleDateString("en-US", {
            weekday: "short"
        });
    });

    const maxTemperatures = weatherInfo.forecastMaxTemperatures.map(convertTemperature);
    const minTemperatures = weatherInfo.forecastMinTemperatures.map(convertTemperature);

    if (temperatureChart) {
        temperatureChart.destroy();
    }

    temperatureChart = new Chart(canvas, {
        type: "line",

        data: {
            labels: dates,

            datasets: [
                {
                    label: `Maximum Temperature (°${selectedTemperatureUnit})`,
                    data: maxTemperatures,
                    borderColor: "#e76f51",
                    backgroundColor: "rgba(231, 111, 81, 0.15)",
                    tension: 0.3,
                    fill: false
                },
                {
                    label: `Minimum Temperature (°${selectedTemperatureUnit})`,
                    data: minTemperatures,
                    borderColor: "#457b9d",
                    backgroundColor: "rgba(69, 123, 157, 0.15)",
                    tension: 0.3,
                    fill: false
                }
            ]
        },

        options: {
            responsive: true,
            maintainAspectRatio: true,

            plugins: {
                legend: {
                    position: "top"
                }
            },

            scales: {
                y: {
                    title: {
                        display: true,
                        text: `Temperature (°${selectedTemperatureUnit})`
                    }
                },

                x: {
                    title: {
                        display: true,
                        text: "Day"
                    }
                }
            }
        }
    });
}

function updateTemperatureButtons() {
    const celsiusButton = document.getElementById("celsius-button");
    const fahrenheitButton = document.getElementById("fahrenheit-button");

    celsiusButton.classList.toggle("btn-primary", selectedTemperatureUnit === "C");
    celsiusButton.classList.toggle("btn-outline-primary", selectedTemperatureUnit !== "C");
    celsiusButton.classList.toggle("active", selectedTemperatureUnit === "C");
    celsiusButton.setAttribute("aria-pressed", selectedTemperatureUnit === "C");

    fahrenheitButton.classList.toggle("btn-primary", selectedTemperatureUnit === "F");
    fahrenheitButton.classList.toggle("btn-outline-primary", selectedTemperatureUnit !== "F");
    fahrenheitButton.classList.toggle("active", selectedTemperatureUnit === "F");
    fahrenheitButton.setAttribute("aria-pressed", selectedTemperatureUnit === "F");
}

document.getElementById("celsius-button").addEventListener("click", () => {
    selectedTemperatureUnit = "C";
    updateTemperatureButtons();

    if (window.latestWeatherInfo) {
        displayTemperatureChart(window.latestWeatherInfo);
    }
});

document.getElementById("fahrenheit-button").addEventListener("click", () => {
    selectedTemperatureUnit = "F";
    updateTemperatureButtons();

    if (window.latestWeatherInfo) {
        displayTemperatureChart(window.latestWeatherInfo);
    }
});

updateTemperatureButtons();

/* END Sibora Berisha. */
