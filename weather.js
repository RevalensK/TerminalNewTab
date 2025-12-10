    const apiKey = "4b09e062f191245e5ea4963b15921bc1"; 
    const city = "Melun";

    async function getWeather() {
      try {
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&lang=en&units=metric`
        );
        const data = await response.json();

        const weather = data.weather[0].main.toLowerCase();
        const temp = Math.round(data.main.temp); // °C arrondi

        let weatherText = "";

        switch (weather) {
          case "clear":
            weatherText = "sunny";
            break;
          case "clouds":
            weatherText = "cloudy";
            break;
          case "rain":
          case "drizzle":
            weatherText = "rainy";
            break;
          case "thunderstorm":
            weatherText = "stormy";
            break;
          case "snow":
            weatherText = "snowy";
            break;
          case "mist":
          case "fog":
            weatherText = "foggy";
            break;
          default:
            weatherText = weather;
        }

        document.getElementById("weatherText").textContent =
          `It's ${weatherText} outside and it's ${temp} degres celcius.`;

      } catch (error) {
        document.getElementById("weatherText").textContent = "Unable to load weather.";
        console.error(error);
      }
    }

    getWeather();