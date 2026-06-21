const searchBtn = document.getElementById('search-btn');
const cityInput = document.getElementById('city-input');
const weatherInfo = document.getElementById('weather-info');
const errorMsg = document.getElementById('error-msg');

// Pehle city ke naam se coordinates (latitude/longitude) nikalenge
async function checkWeather(city) {
    try {
        const geocodeUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`;
        const geoResponse = await fetch(geocodeUrl);
        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            showError();
            return;
        }

        const { latitude, longitude, name } = geoData.results[0];
        
        // Ab un coordinates se weather data nikalenge
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&models=best_match`;
        const weatherResponse = await fetch(weatherUrl);
        const weatherData = await weatherResponse.json();

        updateDOM(name, weatherData.current);

    } catch (error) {
        console.error("Data fetch karne me mistake hui:", error);
        showError();
    }
}

function updateDOM(cityName, current) {
    document.getElementById('city-name').innerText = cityName;
    document.getElementById('temperature').innerText = Math.round(current.temperature_2m) + "°C";
    document.getElementById('humidity').innerText = current.relative_humidity_2m + "%";
    document.getElementById('wind-speed').innerText = Math.round(current.wind_speed_10m) + " km/h";
    
    // Weather code ke mutabiq description aur icon text badlein
    const code = current.weather_code;
    let desc = "Clear Sky";
    let icon = "01d"; // Default sunny icon

    if (code > 0 && code <= 3) { desc = "Partly Cloudy"; icon = "03d"; }
    else if (code >= 45 && code <= 48) { desc = "Foggy"; icon = "50d"; }
    else if (code >= 51 && code <= 67) { desc = "Rainy"; icon = "10d"; }
    else if (code >= 71 && code <= 77) { desc = "Snowy"; icon = "13d"; }
    else if (code >= 80 && code <= 82) { desc = "Heavy Rain"; icon = "09d"; }
    else if (code >= 95) { desc = "Thunderstorm"; icon = "11d"; }

    document.getElementById('description').innerText = desc;
    document.getElementById('weather-icon').src = `https://openweathermap.org/img/wn/${icon}@2x.png`;

    // Date update karein
    const options = { weekday: 'long', day: 'numeric', month: 'long' };
    document.getElementById('date').innerText = new Date().toLocaleDateString('en-US', options);

    errorMsg.style.display = "none";
    weatherInfo.style.display = "block";
}

function showError() {
    errorMsg.style.display = "block";
    weatherInfo.style.display = "none";
}

// Events
searchBtn.addEventListener('click', () => {
    if (cityInput.value.trim() !== "") checkWeather(cityInput.value);
});

cityInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && cityInput.value.trim() !== "") checkWeather(cityInput.value);
});

// Default city jab app khule
checkWeather('Karachi');































const input = document.querySelector("#city-input");
const tempResult = document.querySelector("#temp-result");
const msg = document.querySelector("#msg");

const apiKey = "60e0a3d2f152486e950213038260606";

async function getWeather(event) {
  try {
    event.preventDefault(); // page refresh na ho

    msg.innerHTML = "loading...";
    tempResult.innerHTML = "";

    const response = await axios(
      `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${input.value}`,
    );

    msg.innerHTML = "";
    tempResult.innerHTML = response.data.current.temp_c;
  } catch (error) {
    msg.innerHTML =
      error.response.data.error.message || "Unknown error, please try again!";
  }
}

// try {
//   difjdifdjf;
// } catch (error) {
// } finally {
//   console.log("hello");
// }