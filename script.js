async function getWeather() {
    let city = document.getElementById("city").value;

    if (city === "") {
        alert("Enter city name!");
        return;
    }

    let apiKey = "YOUR_API_KEY"; // replace with your key
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        let response = await fetch(url);
        let data = await response.json();

        document.getElementById("cityName").innerText = data.name;
        document.getElementById("temp").innerText = "🌡 Temp: " + data.main.temp + "°C";
        document.getElementById("condition").innerText = "☁ Condition: " + data.weather[0].main;

    } catch (error) {
        alert("City not found!");
    }
}