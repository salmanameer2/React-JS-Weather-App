import React, { useState } from 'react'
import './App.css'
import axios from 'axios'
import {Oval} from 'react-loader-spinner'

function App() {
  const [input, setInput] = useState("")
  const [weather, setWeather] = useState({
    loading: false,
    data: {},
    error: false,
  })

  const toDate = () => {
    const months = [
      "January", "February", "March", 
      "April", "May", "June", "July",
      "August", "September", "October",
      "November", "December",
    ];
    const currentDate = new Date();
    const date = `${currentDate.getDate()} ${months[currentDate.getMonth()]}`;
    return date;
  }

  const search = (event) => {
    if (event.key === "Enter") {
      if (!input.trim()) return;
      
      setWeather({...weather, loading: true, error: false})
      axios.get('https://api.openweathermap.org/data/2.5/weather', {
        params: {
          q: input,
          units: "metric",
          appid: "2a051f3c18eadfc225b0d538459f5bd0"
        }
      })
      .then(res => {
        console.log(res.data)
        setWeather({data: res.data, loading: false, error: false})
      })
      .catch(err => {
        console.error(err)
        setWeather({...weather, data: {}, error: true, loading: false})
      })
    }
  }

  return (
    <div className='App'>
      <div className="weather-app">
        {/* Weather App Heading */}
        <div className="app-header">
          <h1 className="app-title">
            <span className="title-weather">Weather</span>
            <span className="title-app">App</span>
          </h1>
          <p className="app-subtitle">Get real-time weather information</p>
        </div>

        <div className="city-search">
          <input 
            type="text" 
            className='city-input' 
            placeholder='Enter City Name....'
            value={input} 
            onChange={(e) => setInput(e.target.value)} 
            onKeyDown={search} 
          />
        </div>

        {weather.loading && (
          <div className="loader-container">
            <Oval
              height={80}
              width={80}
              color="#4fa94d"
              visible={true}
              ariaLabel='oval-loading'
              secondaryColor="#4fa94d"
              strokeWidth={2}
              strokeWidthSecondary={2}
            />
          </div>
        )}

        {weather.error && !weather.loading && (
          <div className="error-message">
            <span>City Not Found</span>
          </div>
        )}

        {!weather.loading && !weather.error && weather.data.main && (
          <div className="weather-data">
            <div className='city-name'>
              <h2>{weather.data.name}, 
                <span className="country">{weather.data.sys.country}</span>
              </h2>
            </div>
            <div className='date'>
              <span>{toDate()}</span>
            </div>
            <div className='icon-temp'>
              <img 
                src={`https://openweathermap.org/img/wn/${weather.data.weather[0].icon}@2x.png`} 
                alt={weather.data.weather[0].description} 
                className="weather-icon"
              />
              <span className="temperature">
                {Math.round(weather.data.main.temp)}
                <sup className='deg'>°C</sup>
              </span>
            </div>
            <div className='des-wind'>
              <p className="description">{weather.data.weather[0].description.toUpperCase()}</p>
              <p className="wind-speed">Wind Speed: {weather.data.wind.speed} m/s</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App