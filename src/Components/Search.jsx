import React, { useState } from 'react';
import './Search.css';

export default function Search() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_KEY = 'a53371b8fe989f65c53cb70d0fee553f';
  const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

  const handleSearch = async () => {
    if (!city.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `${API_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=ru`
      );

      if (!response.ok) {
        throw new Error('Город не найден');
      }

      const data = await response.json();
      
      setWeather({
        city: data.name,
        country: data.sys.country,
        temperature: Math.round(data.main.temp),
        description: data.weather[0].description,
        humidity: data.main.humidity,
        wind: Math.round(data.wind.speed * 3.6),
        icon: getWeatherIcon(data.weather[0].icon),
        feelsLike: Math.round(data.main.feels_like)
      });
      
    } catch (err) {
      setError(err.message || 'Ошибка при загрузке данных');
    } finally {
      setLoading(false);
    }
  };

  const getWeatherIcon = (iconCode) => {
    const iconMap = {
      '01d': '☀️', '01n': '🌙',
      '02d': '⛅', '02n': '⛅',
      '03d': '☁️', '03n': '☁️',
      '04d': '☁️', '04n': '☁️',
      '09d': '🌧️', '09n': '🌧️',
      '10d': '🌦️', '10n': '🌦️',
      '11d': '⛈️', '11n': '⛈️',
      '13d': '❄️', '13n': '❄️',
      '50d': '🌫️', '50n': '🌫️'
    };
    return iconMap[iconCode] || '🌤️';
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className='weather-app'>
      <div className='weather-container'>
        <h1 className='weather-title'>🌤️ Weather App</h1>
        
        <div className='search-container'>
          <input
            type="search"
            placeholder="Введите название города..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyPress={handleKeyPress}
            className='search-input'
          />
          <button onClick={handleSearch} disabled={loading} className='search-button'>
            {loading ? '⏳' : '🔍'}
          </button>
        </div>

        {error && <div className='error-message'>❌ {error}</div>}

        {loading && (
          <div className='loading'>
            <div className='spinner'></div>
            <p>Загрузка данных...</p>
          </div>
        )}

        {weather && !loading && (
          <div className='weather-card'>
            <div className='weather-header'>
              <h2 className='city-name'>{weather.city}, {weather.country}</h2>
              <div className='weather-icon'>{weather.icon}</div>
            </div>
            
            <div className='weather-temp'>{weather.temperature}°C</div>
            <div className='weather-desc'>{weather.description}</div>
            <div className='feels-like'>Ощущается как: {weather.feelsLike}°C</div>
            
            <div className='weather-details'>
              <div className='detail-item'>
                <span className='detail-label'>💧 Влажность</span>
                <span className='detail-value'>{weather.humidity}%</span>
              </div>
              <div className='detail-item'>
                <span className='detail-label'>💨 Ветер</span>
                <span className='detail-value'>{weather.wind} км/ч</span>
              </div>
            </div>
          </div>
        )}

        {!weather && !loading && !error && (
          <div className='welcome-message'>
            <div className='welcome-text'>
              <p>Введите название города, чтобы узнать погоду</p>
              <div className='weather-symbol'>⛅</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}