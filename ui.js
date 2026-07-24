/* ==========================================================
   NOVASKY AI
   UI MODULE
========================================================== */

"use strict";

export function renderCurrentWeather(data) {

    const container = document.getElementById("currentWeather");

    if (!container) return;

    container.innerHTML = `

        <div class="weather-main">

            <h2>${data.name}, ${data.sys.country}</h2>

            <h1>${Math.round(data.main.temp)}°C</h1>

            <h3>${data.weather[0].main}</h3>

            <p>${data.weather[0].description}</p>

            <br>

            <p>💧 Humidity : ${data.main.humidity}%</p>

            <p>💨 Wind : ${data.wind.speed} m/s</p>

            <p>🌡 Feels Like : ${Math.round(data.main.feels_like)}°C</p>

            <p>📈 Pressure : ${data.main.pressure} hPa</p>

        </div>

    `;

}

export function renderForecast(data){

    const container=document.getElementById("forecastContainer");

    if(!container) return;

    container.innerHTML="";

    data.list.slice(0,5).forEach(item=>{

        container.innerHTML+=`

        <div class="forecast-item">

            <h4>${item.dt_txt.split(" ")[0]}</h4>

            <p>${Math.round(item.main.temp)}°C</p>

            <small>${item.weather[0].main}</small>

        </div>

        `;

    });

}