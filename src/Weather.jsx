
import InfoBox from "./InfoBox";
import "./Weather.css";
import { FaSearch } from "react-icons/fa";
import { WiDaySunny, WiCloudy, WiRain, WiSnow, WiHumidity,WiStrongWind} from "react-icons/wi";
import { useState } from "react";

export default function Weather() {
  const [error, setError] = useState(false);
  const[weatherData, setWeatherData] = useState({
          temp : 25,
          city : "Nagpur",
          humidity : 80,
          wind : 15,
          weather : "clear",
      });
      let weatherIcon;
    const weather = weatherData.weather?.toLowerCase();

if (weather === "clear") {
  weatherIcon = <WiDaySunny size={150} color="#F5B027" />;
} else if (weather === "clouds") {
  weatherIcon = <WiCloudy size={150} color="white" />;
} else if (weather === "rain" || weather === "drizzle") {
  weatherIcon = <WiRain size={150} color="#4FC3F7" />;
} else if (weather === "snow") {
  weatherIcon = <WiSnow size={150} color="#E0F7FA" />;
} else {
  weatherIcon = <WiCloudy size={150} color="white" />;
}
      console.log(weatherData.weather);
    return(
      <>
      {error && <p className="error-msg">City not found!</p>} 
    <div className="Weather">
        
        <InfoBox 
          setWeatherData={setWeatherData}
          setError={setError}
        />

        <div>
          <div className="weather-icon">
          {weatherIcon}
          </div>  
          <p className='temp'>{weatherData.temp}°C</p>
          <p className='location'>{weatherData.city}</p>
        </div>

    <div className="details">
        <div className="weather-details">
         <WiHumidity size={35} color="#29B6F6" className="humidity-icon" />
           <div className="humidity-value">
            <p>{weatherData.humidity}%</p>
            <span>Humidity</span>
           </div>
        </div>
        
        <div className="weather-details">
        <WiStrongWind size={35} color="#888" className="humidity-icon" />
           <div className="wind-value">
           <p>{weatherData.wind} km/h</p>
           <span>Wind Speed</span>
           </div> 
        </div>
    </div>  
        
    </div>
      </>
      
  );
}
    