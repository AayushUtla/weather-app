// ========================================
// ELEMENTS
// ========================================

const input =
document.getElementById("cityInput");

const iconElement =
document.getElementById("icon");

const cityName =
document.getElementById("cityName");

const temp =
document.getElementById("temp");

const temp2 =
document.getElementById("temp2");

const wind =
document.getElementById("wind");

const desc =
document.getElementById("desc");

const forecastContainer =
document.getElementById("forecast");

const locationTag =
document.querySelector(".location-tag");

const updateText =
document.querySelector(".update");

const refreshBtn =
document.querySelector(".refresh-btn");


// ========================================
// ENTER KEY SUPPORT
// ========================================

input.addEventListener("keydown", (e) => {

  if(e.key === "Enter"){
    getWeather();
  }

});


// ========================================
// DARK MODE
// ========================================

function toggleTheme(){

  document.body.classList.toggle("dark-mode");

}


// ========================================
// REFRESH BUTTON
// ========================================

refreshBtn.addEventListener("click", () => {

  getWeather();

});


// ========================================
// MAIN WEATHER FUNCTION
// ========================================

async function getWeather(){

  const city = input.value.trim();

  if(!city){
    alert("Please enter a city name");
    return;
  }

  try{

    // ========================================
    // GEO API
    // ========================================

    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
    );

    const geoData = await geoRes.json();

    if(!geoData.results){
      alert("City not found");
      return;
    }

    const {
      latitude,
      longitude,
      name,
      country
    } = geoData.results[0];


    // ========================================
    // WEATHER API
    // ========================================

    const weatherRes = await fetch(

      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=temperature_2m_max,temperature_2m_min&timezone=auto`

    );

    const data = await weatherRes.json();

    const weather =
    data.current_weather;


    // ========================================
    // WEATHER ICON + DESCRIPTION
    // ========================================

    let icon = "";
    let weatherDesc = "";

    switch(weather.weathercode){

      // CLEAR SKY
      case 0:
        icon = "☀️";
        weatherDesc = "Clear Sky";
        break;

      // PARTLY CLOUDY
      case 1:
      case 2:
      case 3:
        icon = "⛅";
        weatherDesc = "Partly Cloudy";
        break;

      // FOG
      case 45:
      case 48:
        icon = "🌫️";
        weatherDesc = "Foggy";
        break;

      // DRIZZLE
      case 51:
      case 53:
      case 55:
        icon = "🌦️";
        weatherDesc = "Light Drizzle";
        break;

      // RAIN
      case 61:
      case 63:
      case 65:
        icon = "🌧️";
        weatherDesc = "Rainy";
        break;

      // SNOW
      case 71:
      case 73:
      case 75:
      case 77:
        icon = "❄️";
        weatherDesc = "Snowfall";
        break;

      // THUNDERSTORM
      case 95:
      case 96:
      case 99:
        icon = "⛈️";
        weatherDesc = "Thunderstorm";
        break;

      // DEFAULT
      default:
        icon = "🌤️";
        weatherDesc = "Normal Weather";

    }


    // ========================================
    // UPDATE UI
    // ========================================

    cityName.innerText = name;

    temp.innerText =
    `${weather.temperature}°C`;

    temp2.innerText =
    `${weather.temperature}°C`;

    wind.innerText =
    `${weather.windspeed} km/h`;

    desc.innerText =
    weatherDesc;

    iconElement.innerText =
    icon;

    locationTag.innerText =
    `📍 ${name}, ${country}`;

    updateText.innerText =
    `⟳ Last updated: ${new Date().toLocaleTimeString()}`;


    // ========================================
    // FORECAST
    // ========================================

    forecastContainer.innerHTML = "";

    const dates =
    data.daily.time;

    const maxTemps =
    data.daily.temperature_2m_max;

    const minTemps =
    data.daily.temperature_2m_min;

    for(let i = 0; i < 5; i++){

      forecastContainer.innerHTML += `

      <div class="forecast-card">

        <div class="day-info">

          <h3>
            ${new Date(dates[i]).toLocaleDateString(
              "en-US",
              { weekday: "short" }
            )}
          </h3>

          <p>${dates[i]}</p>

        </div>

        <div style="font-size:40px;">

          ${icon}

        </div>

        <div class="forecast-temp">

          <span class="max">
            ${maxTemps[i]}°C
          </span>

          <span class="min">
            ${minTemps[i]}°C
          </span>

        </div>

      </div>

      `;
    }

  }

  catch(error){

    console.log(error);

    alert("Something went wrong");

  }

}


// ========================================
// DEFAULT CITY ON LOAD
// ========================================

window.onload = () => {

  input.value = "Hyderabad";

  getWeather();

};