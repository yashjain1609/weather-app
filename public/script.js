const temp = document.querySelector('.temp p');
const locationName = document.querySelector('.location_time p:first-child');
const time = document.querySelector('.location_time p:last-child');
const condition = document.querySelector('.condition p:last-child');
const searchInput = document.querySelector('.search_input');
const searchBtn = document.querySelector('.search_btn');



async function fetchWeather(city) {
    try {
        const response = await fetch(`/weather?city=${city}`)

     
        if (!response.ok) {
            throw new Error("City not found or API error");
        }

        const data = await response.json();
        console.log(data);
        
       
        const city_name = data.name;
        const country = data.sys.country;
        const temperature = Math.round(data.main.temp);
        const weatherCondition = data.weather[0].description;

        locationName.textContent = `${city_name}, ${country}`;
        temp.textContent = `${temperature}°C`;
        condition.textContent = weatherCondition
        time.textContent = new Date().toLocaleString();
      

    } catch (error) {
        console.error("Error fetching weather data:", error);
        alert("Unable to fetch weather data. Please check the city name or try again later.");
    }
}



    searchBtn.addEventListener('click', function() {
  const city = searchInput.value.trim();
  if (city !== "") {
    fetchWeather(city);
  } else {
    alert("Please enter a city name!");
  }
});