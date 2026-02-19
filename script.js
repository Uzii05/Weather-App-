document.getElementById("cityInput")
    .addEventListener("keypress", function(e) {
        if (e.key === "Enter") {
            getWeather();
        }
    });

async function getWeather() {
    const city = document.getElementById("cityInput").value.trim();
    const apiKey = "025271a4a29d7653a095668025223775";

    const loader = document.getElementById("loader");
    const result = document.getElementById("weatherResult");
    const errorMessage = document.getElementById("errorMessage");

    loader.classList.remove("hidden");
    result.classList.add("hidden");
    result.classList.remove("show");
    errorMessage.classList.add("hidden");

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        loader.classList.add("hidden");

        if (data.cod === "404") {
            errorMessage.innerText = "City not found!";
            errorMessage.classList.remove("hidden");
            return;
        }

        if (data.cod === 401) {
            errorMessage.innerText = "Invalid API Key.";
            errorMessage.classList.remove("hidden");
            return;
        }

        // Capitalize condition
        const condition =
            data.weather[0].description.charAt(0).toUpperCase() +
            data.weather[0].description.slice(1);

        // Update UI
        document.getElementById("cityName").innerText = data.name;
        document.getElementById("temperature").innerText =
            "Temperature: " + Math.round(data.main.temp) + "°C";
        document.getElementById("description").innerText =
            "Condition: " + condition;
        document.getElementById("humidity").innerText =
            "Humidity: " + data.main.humidity + "%";

        const iconCode = data.weather[0].icon;
        document.getElementById("weatherIcon").src =
            `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

        // Dynamic background
        const weatherMain = data.weather[0].main;

        if (weatherMain === "Clear") {
            document.body.style.background =
                "linear-gradient(135deg, #fbc2eb, #a6c1ee)";
        }
        else if (weatherMain === "Rain") {
            document.body.style.background =
                "linear-gradient(135deg, #4e73df, #1cc88a)";
        }
        else if (weatherMain === "Clouds") {
            document.body.style.background =
                "linear-gradient(135deg, #bdc3c7, #2c3e50)";
        }
        else {
            document.body.style.background =
                "linear-gradient(135deg, #4facfe, #00f2fe)";
        }

        result.classList.remove("hidden");
        result.classList.add("show");

    } catch (error) {
        loader.classList.add("hidden");
        errorMessage.innerText = "Error fetching data.";
        errorMessage.classList.remove("hidden");
    }
}
