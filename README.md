# Weather & Environment Dashboard

## Project Overview

The Weather & Environment Dashboard is a responsive web application developed for the Client Programming course at RIT Kosovo. It allows users to search for cities, explore current weather conditions, and view a seven-day weather forecast through a clean and interactive interface.

The application uses the Open-Meteo API to retrieve real-time weather information and forecast data. It is built with HTML, CSS, JavaScript, Bootstrap, and Chart.js.

## Features

- **City Search:** Search for a city by entering its name or pressing Enter.
- **Current Weather:** View current temperature, feels-like temperature, humidity, wind speed, sunrise, sunset, and weather conditions.
- **7-Day Forecast:** Explore daily weather conditions, icons, and maximum and minimum temperatures.
- **Temperature Chart:** View a seven-day temperature trend with maximum and minimum temperature lines.
- **Celsius and Fahrenheit:** Switch between Celsius and Fahrenheit in the temperature chart.
- **Recent Searches:** Automatically save and revisit recently searched cities.
- **Saved Cities:** Add cities to favorites, revisit them, and remove them when needed.
- **Weather-Based Themes:** The dashboard background changes according to current weather conditions.
- **Responsive Design:** Adapted for desktop, tablet, and mobile screens.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Page structure and content |
| CSS3 | Custom styling and responsive design |
| JavaScript | Application logic and interactive features |
| Bootstrap 5 | Layout, components, and responsive design |
| Chart.js | Temperature visualization |
| Open-Meteo API | Geocoding and weather forecast data |
| Local Storage | Saving recent searches and favorite cities |

## Project Structure

```text
Weather_Dashboard/
│
├── index.html
│
├── css/
│   └── style.css
│
└── js/
    ├── main.js
    ├── weather.js
    └── chart.js
```

## API Information

This project uses the [Open-Meteo API](https://open-meteo.com/), which provides weather forecast and geocoding services.

The application uses the geocoding service to retrieve city coordinates and the forecast API to obtain current weather conditions and seven days of forecast data.

No API key is required.

## How to Run the Project

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` using the Live Server extension.
4. Enter a city name in the search field.
5. Explore the current weather, seven-day forecast, and temperature chart.

An internet connection is required to retrieve weather data and load the external libraries.

## Group Members

**Course:** Client Programming  
**Institution:** RIT Kosovo  
**Academic Year:** 2026

| Group Member | Main Responsibilities |
|---|---|
| Anese Kastrati | Project structure, layout, city search, validation, and error handling |
| Enis Popovic | Open-Meteo API integration and current weather display |
| Marigona Kastrati | Seven-day weather forecast |
| Sibora Berisha | Temperature chart and Celsius/Fahrenheit conversion |
| Lea Jakupi | Recent searches, saved cities, weather-based themes, and responsive design |

---

Developed as a group project for the Client Programming course at RIT Kosovo.
