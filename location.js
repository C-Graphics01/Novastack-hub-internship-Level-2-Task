"use strict";

import { fetchWeatherByCoordinates } from "./api.js";
import { renderCurrentWeather } from "./ui.js";
import { showNotification } from "./notifications.js";

export function initializeLocation(){

    const btn=document.getElementById("locationBtn");

    if(!btn) return;

    btn.onclick=()=>{

        if(!navigator.geolocation){

            showNotification("Geolocation is not supported by your browser.");

            return;

        }

        navigator.geolocation.getCurrentPosition(async(position)=>{

            try{

                const weather=await fetchWeatherByCoordinates(

                    position.coords.latitude,

                    position.coords.longitude

                );

                renderCurrentWeather(weather);
                showNotification("Location weather loaded successfully.");

            }

            catch(error){

                console.error(error);
                showNotification(`Unable to fetch location weather: ${error.message}`);

            }

        }, (error) => {

            console.error("Geolocation Error:", error.message);
            showNotification("Unable to get your location. Please allow location access.");

        });

    };

}