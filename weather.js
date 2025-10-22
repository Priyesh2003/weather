
    const API_KEY = "95d7a1bbf8msh89ede83341dd3b2p1f3c58jsn847f013c85a7"; 

    // 🌗 Theme Toggle
    function toggleTheme() {
      document.body.classList.toggle("dark");
      const themeButton = document.getElementById("themeToggle");
      themeButton.textContent = document.body.classList.contains("dark") ? "☀️ Light" : "🌙 Dark";
    }

    // 🌍 Get Weather by City
    async function getWeather(cityInput) {
      const city = cityInput || document.getElementById("city").value.trim();
      if (!city) {
        alert("Please enter a city name!");
        return;
      }

      const url = `https://weather-by-api-ninjas.p.rapidapi.com/v1/weather?city=${city}`;
      const options = {
        method: "GET",
        headers: {
          "X-RapidAPI-Key": API_KEY,
          "X-RapidAPI-Host": "weather-by-api-ninjas.p.rapidapi.com"
        }
      };

      try {
        const response = await fetch(url, options);
        const data = await response.json();
        if (data.error) {
          alert("City not found!");
          return;
        }

        displayWeather(city, data);
      } catch (error) {
        console.error(error);
        alert("API error or city not found.");
      }
    }

    // 📍 Get Weather by GPS (Auto Location)
    function getMyLocation() {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(async (pos) => {
          const lat = pos.coords.latitude;
          const lon = pos.coords.longitude;
          const url = `https://weather-by-api-ninjas.p.rapidapi.com/v1/weather?lat=${lat}&lon=${lon}`;
          const options = {
            method: "GET",
            headers: {
              "X-RapidAPI-Key": API_KEY,
              "X-RapidAPI-Host": "weather-by-api-ninjas.p.rapidapi.com"
            }
          };
          const response = await fetch(url, options);
          const data = await response.json();
          displayWeather("My Location", data);
        });
      } else {
        alert("Geolocation not supported.");
      }
    }

    // 🌦️ Display Weather Data
    function displayWeather(city, data) {
      document.getElementById("city-name").innerText = city.toUpperCase();
      document.getElementById("temp").innerText = `🌡️ Temperature: ${data.temp}°C`;
      document.getElementById("condition").innerText = `☁️ Condition: ${data.cloud_pct > 50 ? "Cloudy" : "Clear"}`;
      document.getElementById("humidity").innerText = `💧 Humidity: ${data.humidity}%`;
      document.getElementById("wind").innerText = `🌬️ Wind Speed: ${data.wind_speed} km/h`;
      document.getElementById("weather-card").style.display = "block";
    }
