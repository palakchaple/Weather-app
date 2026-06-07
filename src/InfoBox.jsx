import {useState} from "react";
import { FaSearch } from "react-icons/fa";

export default function InfoBox({setWeatherData , setError}) {
  let[err , setErr] = useState(false);
    let [city , setCity] = useState("");
    const API_URL = "https://api.openweathermap.org/data/2.5/weather"; 
    const API_KEY = import.meta.env.VITE_API_KEY;
    let getWeather = async () =>{
        try {
            let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
            let jsonResponse = await response.json();
             console.log(jsonResponse);
            if (Number(jsonResponse.cod) !== 200) {
            setError(true);
             throw new Error("City not found");
          }
          setError(false);
        let result ={
            city : city,
            temp : jsonResponse.main.temp,
            humidity : jsonResponse.main.humidity,
            wind : jsonResponse.wind.speed,
            weather: jsonResponse.weather[0].main,
        };
        console.log(result);
        setWeatherData(result);
        return result;
        }catch (err){
            setError(true);
            throw err;
        }
     }
    

    function handleChange(evt) {
    setCity(evt.target.value);
  }
    
  function handleChange(evt) {
  setCity(evt.target.value);
  setError(false);
  }
    return(
      <>
    <div className="search-container">
      <input
      type="text"
      placeholder="Enter city name"
      value={city}
      onChange={handleChange}
      className="search-box"
     />

    <FaSearch
      className="search-icon"
      onClick={getWeather}
    />
  </div>
 </>
    )
};