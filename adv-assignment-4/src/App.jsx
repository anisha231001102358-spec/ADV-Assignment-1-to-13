import { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = "190b9270bb67477fd853601c3537792f";

  const searchWeather = async (e) => {
    e.preventDefault();

    if (!city.trim()) {
      setError("Please enter a city name");
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        throw new Error("City not found or API key is invalid");
      }

      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (timestamp, timezone) => {
    return new Date((timestamp + timezone) * 1000)
      .toUTCString()
      .slice(17, 22);
  };

  return (
    <div className="app">
      <div className="weather-container">
        <h1>Weather Dashboard</h1>
        <p className="subtitle">Check the weather of any city</p>

        <form onSubmit={searchWeather} className="search-box">
          <input
            type="text"
            placeholder="Enter city name..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>

        {loading && <p className="message">Loading weather...</p>}

        {error && <p className="error">{error}</p>}

        {weather && (
          <div className="weather-card">
            <h2>
              {weather.name}, {weather.sys.country}
            </h2>

            <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt="Weather icon"
            />

            <h1>{Math.round(weather.main.temp)}°C</h1>
            <h3>{weather.weather[0].description}</h3>

            <div className="weather-details">
              <div className="detail">
                <h3>Humidity</h3>
                <p>{weather.main.humidity}%</p>
              </div>

              <div className="detail">
                <h3>Wind Speed</h3>
                <p>{weather.wind.speed} m/s</p>
              </div>

              <div className="detail">
                <h3>Feels Like</h3>
                <p>{Math.round(weather.main.feels_like)}°C</p>
              </div>

              <div className="detail">
                <h3>Sunrise</h3>
                <p>{formatTime(weather.sys.sunrise, weather.timezone)}</p>
              </div>

              <div className="detail">
                <h3>Sunset</h3>
                <p>{formatTime(weather.sys.sunset, weather.timezone)}</p>
              </div>

              <div className="detail">
                <h3>Pressure</h3>
                <p>{weather.main.pressure} hPa</p>
              </div>
            </div>
          </div>
        )}

        {!weather && !loading && !error && (
          <p className="message">Search a city to see its weather.</p>
        )}
      </div>
    </div>
  );
}

export default App;