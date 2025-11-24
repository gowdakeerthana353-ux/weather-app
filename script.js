const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherBox = document.getElementById("weatherInfo");
const errorMsg = document.getElementById("errorMsg");

const cityName = document.getElementById("cityName");
const temp = document.getElementById("temp");
const feels = document.getElementById("feels");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const description = document.getElementById("description");
const weatherIcon = document.getElementById("weatherIcon");

const API_KEY = "43964e1e49089be3ddac4bd85a5b78b8"

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();

  if(city === ""){
    showError("Plesae enter a city name");
    return;
  }

  getWeather(city);
});

function getWeather(city){
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`

  fetch(url)
  .then(response => response.json())
  .then(data => {
    if(data.cod === "404") {
      showError("city not found");
      return;
    }

    cityName.textContent = data.name;
    temp.textContent = Math.round(data.main.temp);
    feels.textContent = Math.round(data.main.feels_like);
    humidity.textContent = data.main.humidity;
    wind.textContent = data.wind.speed;
    description.textContent = data.weather[0].description;

    const iconCode = data.weather[0].icon;
    weatherIcon.src =  `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    
    weatherBox.classList.remove("hidden");
    errorMsg.classList.add("hidden");
  })
  .catch(() => {
    showError("Network error, try again");
  });
}
function showError(message){
  errorMsg.textContent = message;
  errorMsg.classList.remove("hidden");
  weatherBox.classList.add("hidden");
}