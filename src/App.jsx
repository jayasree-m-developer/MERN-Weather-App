import React, { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const searchWeather = async () => {
    if (!city.trim()) {
      setError("Please enter a city name!");
      return;
    }

    const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
    console.log("API Key Loaded:", Boolean(API_KEY));

    if (!API_KEY) {
      setError("API key is missing. Check your .env file.");
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city.trim())}&appid=${API_KEY}&units=metric`;

      const response = await fetch(url);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message === "city not found"
            ? "City not found! Please enter a valid city."
            : data.message || "Unable to fetch weather data."
        );
      }

      setWeather(data);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">

      <header>
        <h1>🌤 Weather Forecast</h1>
        <p>Check the weather in your city</p>
      </header>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") searchWeather();
          }}
        />

        <button onClick={searchWeather} disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      {error && (
        <p className="error">{error}</p>
      )}

      {loading && (
        <p className="loading">Loading weather information...</p>
      )}

      {weather && (
        <div className="weather-card">

          <h2>
            {weather.name}, {weather.sys.country}
          </h2>

          <div className="weather-icon">
            {weather.weather[0].main === "Clear"
              ? "☀️"
              : weather.weather[0].main === "Rain"
              ? "🌧️"
              : weather.weather[0].main === "Clouds"
              ? "☁️"
              : "🌤️"}
          </div>

          <h1>
            {Math.round(weather.main.temp)}°C
          </h1>

          <h3>
            {weather.weather[0].description}
          </h3>

          <div className="details">

            <div>
              <h2>💧</h2>
              <p>Humidity</p>
              <h3>{weather.main.humidity}%</h3>
            </div>

            <div>
              <h2>💨</h2>
              <p>Wind Speed</p>
              <h3>{weather.wind.speed} m/s</h3>
            </div>

          </div>
        </div>
      )}

      {!weather && !loading && !error && (
        <div className="welcome">
          <h2>Welcome to Weather Forecast!</h2>
          <p>Enter your city name to check the current weather.</p>
        </div>
      )}

      <footer>
        Weather Forecast App | Built with React
      </footer>

    </div>
  );
}

export default App;
