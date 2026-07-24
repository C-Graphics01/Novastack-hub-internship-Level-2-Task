/* ==========================================================
   NOVASKY AI
   Search Module
   Version: 1.0.0

   Purpose:
   Handle city search interactions and trigger weather requests.
========================================================== */

console.log("✅ search.js loaded");

"use strict";

import { fetchCurrentWeather } from "./api.js";
import { renderCurrentWeather } from "./ui.js";
import { showNotification } from "./notifications.js";

/* ==========================================================
   INITIALIZE SEARCH
========================================================== */

export function initializeSearch() {

    const cityInput = document.getElementById("cityInput");

    if (!cityInput) {
        console.error("❌ Search input not found.");
        return;
    }

    cityInput.addEventListener("keydown", handleSearch);

    console.log("✅ Search module initialized.");

}

/* ==========================================================
   HANDLE SEARCH
========================================================== */

async function handleSearch(event) {

    if (event.key !== "Enter") return;

    const city = event.target.value.trim();

    if (!city) {
        console.warn("⚠ Please enter a city.");
        return;
    }

    console.log(`🔍 Searching weather for: ${city}`);

    try {

        const weatherData = await fetchCurrentWeather(city);

        renderCurrentWeather(weatherData);
        showNotification(`Weather loaded for ${city}`);

    } catch (error) {

        console.error("❌ Search Error:", error.message);
        showNotification(`Search failed: ${error.message}`);

    }

}