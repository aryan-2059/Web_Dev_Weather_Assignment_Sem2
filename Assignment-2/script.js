const APIKey = "ba99ebf1abc0c6fae933197d1a196b9c";
let searchBtn = document.querySelector(".searchBtn");
let searchCity = document.querySelector(".searchCity");
let weatherResult = document.querySelector("#weatherResult");
let history = document.querySelector("#history");

console.log("Execution starts now");

async function getWeather(city) {
    console.log("Func getWeather called");
    try{
        console.log("Before fetch");
        let response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${APIKey}`);
        console.log("After fetch");

        let data = await response.json();
        displayWeather(data);
    } catch (error) {
        console.error("Error fetching weather data:", error);
        weatherResult.innerHTML = "<p>City not found. Please try again.</p>";
    }
    console.log("Func getWeather finished");
}

function displayWeather(data) {
    weatherResult.innerHTML = `
        <h2>${data.name}</h2>
        <p>Temperature: ${Math.round(data.main.temp - 273.15)} °C</p>
        <p>Humidity: ${data.main.humidity}%</p>
        <p>Weather: ${data.weather[0].description}</p>
    `;
}

searchCity.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        let city = searchCity.value.trim().toLowerCase();
        if (city) {
            getWeather(city);
            addToHistory(city);
        }
    }
    // else{
    //     alert("Please enter a city name.");
    // }
});

searchBtn.addEventListener("click", () => {
    let city = searchCity.value.trim();
    if (city) {
        getWeather(city);
        addToHistory(city);
    }
    else{
        alert("Please enter a city name.");
    }
});

function addToHistory(city) {
    let cities = JSON.parse(localStorage.getItem("cities")) || [];
    if (!cities.includes(city)) {
        cities.push(city);
        localStorage.setItem("cities", JSON.stringify(cities));
    }
    displayHistory();
}

function displayHistory() {
    history.innerHTML = "";
    let cities = JSON.parse(localStorage.getItem("cities")) || [];
    cities.forEach(city => {
        const li = document.createElement("li");
        li.textContent = city;
        li.addEventListener("click", () => getWeather(city));
        history.appendChild(li);
    });
}
displayHistory();