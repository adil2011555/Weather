import React, { useState } from 'react'
import styles from "../styles/Wather.module.css"
import { WiDegrees } from "react-icons/wi";

const Wather = () => {
    const [cityName, setCityName] = useState('')
    const [weather, setWeather] = useState('')
    const api = "5f24b65c3be823f41c65f8c785f5b498";

    const handleChange = (e) => {
        setCityName(e.target.value)
    }

     async function getWather() {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${api}&units=metric&lang=ru`)
        const data = await response.json();
        console.log(data); 
        setWeather(data)
    }
  
    

  return (
    <div className={styles.box}>
      <input className={styles.input} onChange={handleChange} placeholder='Шаарды жаз...' type="text"/>
      <button onClick={getWather}>Издоо</button>
      <h1>{weather.name}</h1>
      <h1>{weather.main?.temp}<WiDegrees /></h1>
    </div>
  )
}

export default Wather
