import React, { useState, useEffect } from 'react';
import WeatherCard from './components/WeatherCard';
import './index.css';
const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;

const apiURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

export default function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [history, setHistory] = useState(() =>
    JSON.parse(localStorage.getItem("weatherHistory")) || []
  );

  const fetchWeather = async () => {
    if (!city) return;
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await res.json();
      if (data.cod === 200) {
        setWeather(data);
        const newHistory = [data.name, ...history.filter(c => c !== data.name)].slice(0, 5);
        setHistory(newHistory);
        localStorage.setItem("weatherHistory", JSON.stringify(newHistory));
      } else {
        alert("City not found!");
      }
    } catch (err) {
      console.error(err);
    }
    setCity('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') fetchWeather();
  };

  return (
    <div className="app">
      <h1>🌤️ Weather Journal</h1>
      <div className="search-box">
        <input
          value={city}
          onChange={e => setCity(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Enter city name"
        />
        <button onClick={fetchWeather}>Search</button>
      </div>

      {weather && <WeatherCard data={weather} />}

      <div className="history">
        <h3>Recent Searches:</h3>
        <ul>
          {history.map((c, i) => (
            <li key={i}>{c}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
