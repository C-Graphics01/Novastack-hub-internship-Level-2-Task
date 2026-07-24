/* ==========================================================
   NOVASKY AI
   Utility Functions

   Author: NovaSky AI Team
   Version: 1.0.0
========================================================== */

"use strict";

import {
    WEATHER_EMOJI,
    WIND_DIRECTIONS
} from "./constants.js";

/* ==========================================================
   TEMPERATURE
========================================================== */

export function formatTemperature(temp) {

    return `${Math.round(temp)}°C`;

}

/* ==========================================================
   WIND SPEED
========================================================== */

export function formatWind(speed) {

    return `${speed.toFixed(1)} km/h`;

}

/* ==========================================================
   HUMIDITY
========================================================== */

export function formatHumidity(value) {

    return `${value}%`;

}

/* ==========================================================
   PRESSURE
========================================================== */

export function formatPressure(value) {

    return `${value} hPa`;

}

/* ==========================================================
   VISIBILITY
========================================================== */

export function formatVisibility(value) {

    return `${(value / 1000).toFixed(1)} km`;

}

/* ==========================================================
   DATE
========================================================== */

export function formatDate(date = new Date()) {

    return date.toLocaleDateString("en-US", {

        weekday: "long",

        day: "numeric",

        month: "long"

    });

}

/* ==========================================================
   TIME
========================================================== */

export function formatTime(timestamp) {

    return new Date(timestamp * 1000)
        .toLocaleTimeString([], {

            hour: "2-digit",

            minute: "2-digit"

        });

}

/* ==========================================================
   WEATHER EMOJI
========================================================== */

export function getWeatherEmoji(weather) {

    return WEATHER_EMOJI[weather] || "🌍";

}

/* ==========================================================
   WIND DIRECTION
========================================================== */

export function getWindDirection(degrees) {

    const index = Math.round(degrees / 45) % 8;

    return WIND_DIRECTIONS[index];

}

/* ==========================================================
   CAPITALIZE
========================================================== */

export function capitalize(text) {

    return text
        .split(" ")
        .map(word =>
            word.charAt(0).toUpperCase() +
            word.slice(1)
        )
        .join(" ");

}

/* ==========================================================
   LOADER
========================================================== */

export function showLoading(element, message = "Loading...") {

    if (!element) return;

    element.innerHTML = `

        <div class="loading">

            <i class="fa-solid fa-spinner fa-spin"></i>

            <p>${message}</p>

        </div>

    `;

}

/* ==========================================================
   ERROR
========================================================== */

export function showError(element, message) {

    if (!element) return;

    element.innerHTML = `

        <div class="error-state">

            <i class="fa-solid fa-circle-exclamation"></i>

            <p>${message}</p>

        </div>

    `;

}

/* ==========================================================
   SUCCESS MESSAGE
========================================================== */

export function showSuccess(message) {

    console.log(`✅ ${message}`);

}

/* ==========================================================
   RANDOM AI INSIGHT
========================================================== */

const insights = [

    "Great weather for outdoor activities.",

    "Carry an umbrella today.",

    "UV Index may be high this afternoon.",

    "Air quality is suitable for exercise.",

    "Strong winds expected in the evening.",

    "Hydrate well during hot weather.",

    "Cloud cover will increase later today."

];

export function randomInsight() {

    return insights[
        Math.floor(Math.random() * insights.length)
    ];

}

/* ==========================================================
   DEBOUNCE
========================================================== */

export function debounce(callback, delay = 400) {

    let timer;

    return (...args) => {

        clearTimeout(timer);

        timer = setTimeout(() => {

            callback(...args);

        }, delay);

    };

}

/* ==========================================================
   CLAMP
========================================================== */

export function clamp(value, min, max) {

    return Math.min(Math.max(value, min), max);

}
