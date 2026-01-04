//weather app
let searchInputBox = document.getElementById("search_inputbox");
let searchIconContainer = document.getElementById("search_icon_container");
let errorMessage = document.getElementById("error_message");
let weatherAPIURL;
searchIconContainer.addEventListener("click", async () => {
    let cityName = searchInputBox.value.trim();
    if (cityName === "") {
        errorMessage.textContent = "Please enter city name";
        return;
    }

    weatherAPIURL = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=b1b5cb4f0ffd0e10464f5cebd794d4d8&units=metric`;
    let weatherAPIResponse = await fetch(weatherAPIURL);
    let weatherReport = await weatherAPIResponse.json();
    if (weatherReport.cod !== 200) {
        errorMessage.textContent = "City not found. Try again.";
        return;
    }
    console.log(weatherReport);
    errorMessage.textContent = "";
    document.getElementById("city_name").textContent = weatherReport.name;
    document.getElementById("weather_status_name").textContent = weatherReport.weather[0].description;
    document.getElementById("weather_temperature_value").textContent = Math.round(weatherReport.main.temp);
    document.getElementById("humidity_status_value").textContent = `${weatherReport.main.humidity}%`;
    document.getElementById("wind_status_value").textContent = Math.round(weatherReport.wind.speed * 3.6) + " km/hr";

    let weatherID = weatherReport.weather[0].id;
    let weatherImage = document.getElementById("weather_image");
    if (weatherID >= 200 && weatherID <= 232) {
        weatherImage.src = "../../../assets/images/WeatherThunder.png";
    }
    else if (weatherID >= 300 && weatherID <= 321) {
        weatherImage.src = "../../../assets/images/WeatherDrizzle.png";
    }
    else if (weatherID >= 500 && weatherID <= 532) {
        weatherImage.src = "../../../assets/images/WeatherRainy.png";
    }
    else if (weatherID >= 600 && weatherID <= 622) {
        weatherImage.src = "../../../assets/images/WeatherSnow.png";
    }
    else if (weatherID >= 701 && weatherID <= 781) {
        weatherImage.src = "../../../assets/images/WeatherAtmosphere.png";
    }
    else if (weatherID == 800) {
        weatherImage.src = "../../../assets/images/WeatherClearSky.png";
    }
    else if (weatherID >= 801 && weatherID <= 804) {
        weatherImage.src = "../../../assets/images/WeatherCloudy.png";
    }
    searchInputBox.value = "";
    document.getElementById("degree_celcius_conatiner").style.display = "inline";
})