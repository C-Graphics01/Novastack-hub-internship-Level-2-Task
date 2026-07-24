"use strict";

import { fetchCurrentWeather } from "./api.js";
import { renderCurrentWeather } from "./ui.js";
import { showNotification } from "./notifications.js";

export function initializeVoice(){

    const btn=document.getElementById("voiceBtn");

    if(!btn) return;

    const SpeechRecognition=

        window.SpeechRecognition||

        window.webkitSpeechRecognition;

    if(!SpeechRecognition){

        btn.disabled=true;
        showNotification("Voice search is not supported in this browser.");

        return;

    }

    const recognition=new SpeechRecognition();

    recognition.lang="en-US";
    recognition.interimResults=false;
    recognition.maxAlternatives=1;

    recognition.onresult=async(event)=>{

        const city=event.results[0][0].transcript.trim();

        const input=document.getElementById("cityInput");
        if(input){
            input.value=city;
        }

        try {
            const weatherData=await fetchCurrentWeather(city);
            renderCurrentWeather(weatherData);
            showNotification(`Voice search loaded weather for ${city}`);
        } catch (error) {
            console.error("Voice Search Error:", error.message);
            showNotification(`Voice search failed: ${error.message}`);
        }

    };

    recognition.onerror=(event)=>{
        console.error("Speech Recognition Error:", event.error);
        showNotification("Voice recognition error. Please try again.");
    };

    btn.onclick=()=>{
        recognition.start();
        showNotification("Listening for a city name...");
    };

}