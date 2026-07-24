/* ==========================================================
   NOVASKY AI
   Storage Service

   Purpose:
   A centralized wrapper around Local Storage.

   Author: NovaSky AI Team
========================================================== */

"use strict";

/* ==========================================================
   STORAGE KEYS
========================================================== */

export const STORAGE_KEYS = {
    THEME: "novasky-theme",
    FAVORITES: "novasky-favorites",
    LAST_CITY: "novasky-last-city",
    WEATHER_CACHE: "novasky-weather-cache",
    SETTINGS: "novasky-settings"
};

/* ==========================================================
   SAVE DATA
========================================================== */

export function save(key, value) {

    try {

        localStorage.setItem(
            key,
            JSON.stringify(value)
        );

        return true;

    } catch (error) {

        console.error("❌ Storage Save Error:", error);

        return false;

    }

}

/* ==========================================================
   LOAD DATA
========================================================== */

export function load(key, defaultValue = null) {

    try {

        const data = localStorage.getItem(key);

        if (data === null) {

            return defaultValue;

        }

        return JSON.parse(data);

    } catch (error) {

        console.error("❌ Storage Load Error:", error);

        return defaultValue;

    }

}

/* ==========================================================
   REMOVE ONE ITEM
========================================================== */

export function remove(key) {

    try {

        localStorage.removeItem(key);

    } catch (error) {

        console.error("❌ Remove Error:", error);

    }

}

/* ==========================================================
   CLEAR NOVASKY DATA ONLY
========================================================== */

export function clearNovaSkyStorage() {

    Object.values(STORAGE_KEYS).forEach(key => {

        localStorage.removeItem(key);

    });

    console.log("🗑 NovaSky Storage Cleared");

}

/* ==========================================================
   CHECK KEY
========================================================== */

export function exists(key) {

    return localStorage.getItem(key) !== null;

}

/* ==========================================================
   SAVE SETTINGS
========================================================== */

export function saveSettings(settings) {

    save(STORAGE_KEYS.SETTINGS, settings);

}

/* ==========================================================
   LOAD SETTINGS
========================================================== */

export function loadSettings() {

    return load(STORAGE_KEYS.SETTINGS, {});

}

/* ==========================================================
   SAVE THEME
========================================================== */

export function saveTheme(theme) {

    save(STORAGE_KEYS.THEME, theme);

}

/* ==========================================================
   LOAD THEME
========================================================== */

export function loadTheme() {

    return load(STORAGE_KEYS.THEME, "dark");

}

/* ==========================================================
   SAVE LAST CITY
========================================================== */

export function saveLastCity(city) {

    save(STORAGE_KEYS.LAST_CITY, city);

}

/* ==========================================================
   LOAD LAST CITY
========================================================== */

export function loadLastCity() {

    return load(STORAGE_KEYS.LAST_CITY, "");

}

/* ==========================================================
   SAVE FAVORITES
========================================================== */

export function saveFavorites(cities) {

    save(STORAGE_KEYS.FAVORITES, cities);

}

/* ==========================================================
   LOAD FAVORITES
========================================================== */

export function loadFavorites() {

    return load(STORAGE_KEYS.FAVORITES, []);

}