let search_button = document.querySelector('.search_bar_button');
let form = document.querySelector('#my-form');
let temprature = document.querySelector('.cur-temprature');
let city = document.querySelector('.city-name');
let humidity = document.querySelector('.humidity-info');
let windSpeed = document.querySelector('.windspeed-info');
let weatherConditionImg = document.getElementById("weather-condition");
const weather_info = document.querySelector('.weather-info11');
const aqi = document.querySelector('.current_aqi');

const landing = document.getElementById("landing");
const weather = document.getElementById("weather");
const input = document.getElementById('search_bar');


const API_KEY = "70804068b3b342b88c152912262201";
const BASE_URL = "http://api.weatherapi.com/v1/current.json";

form.addEventListener("submit",(e)=>{
  e.preventDefault()
  console.log("submit")
   const cityName = input.value.trim();

  if (cityName === "") {
    alert("Please enter city name");
    return;
  }

  fetch(`${BASE_URL}?key=${API_KEY}&q=${cityName}&aqi=yes`)
    .then(response => {
      if (!response.ok) {
        throw new Error("City not found");
      }
      return response.json();
    })
    .then(data => {
      
      temprature.textContent = data.current.temp_c + "°C";
      city.textContent = data.location.name;
      humidity.textContent = data.current.humidity + "%";
      windSpeed.textContent = data.current.wind_kph + " km/h";
      weather_info.textContent = data.current.condition.text;
      aqi.textContent = data.current.air_quality.o3 + " o";

      const condition = data.current.condition.text.toLowerCase();

      if (
    condition.includes("rain") ||
    condition.includes("drizzle") ||
    condition.includes("shower")
    ) {
    weatherConditionImg.src = "./images/rain-22171_256.gif";
   }
   else if (condition.includes("cloud") || condition.includes("overcast")) {
   weatherConditionImg.src = "./images/cloud-22012_256.gif";
   }
  else if (
  condition.includes("sun") ||
  condition.includes("clear")
  ) {
  weatherConditionImg.src = "./images/sun-6235_256.gif";
  }
    else if (
  condition.includes("thunder") ||
  condition.includes("storm")
  ) {
  weatherConditionImg.src = "./images/cloud-737_256.gif";
  }

    else if (
  condition.includes("mist") ||
  condition.includes("fog") ||
  condition.includes("haze")
  ) {
  weatherConditionImg.src = "./images/fog-20814_256.gif";
  }

    else if (
  condition.includes("snow") ||
  condition.includes("sleet") ||
  condition.includes("ice") || 
  condition.includes("moderate snow")
  ) {
  weatherConditionImg.src = "./images/snow-fall-2441_256.gif";
  }

   else if (
  condition.includes("wind") ||
  condition.includes("breeze")
  ) {
  weatherConditionImg.src = "./images/pinwheel-8829_256.gif";
  }

       

      
      landing.classList.add("hidden");
      weather.classList.remove("hidden");
    })
    .catch(error => {
      alert("City not found!");
      landing.classList.remove("hidden");
      weather.classList.add("hidden");
    });
})
