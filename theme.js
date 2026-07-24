/* ==========================================================
   NOVASKY AI
   Theme Module

   Responsibilities:
   -----------------------------
   • Load saved theme
   • Toggle themes
   • Save theme
   • Update theme icon

   Author: NovaSky AI Team
========================================================== */

"use strict";

/* ==========================================================
   IMPORTS
========================================================== */

import {
    saveTheme,
    loadTheme
} from "./storage.js";

/* ==========================================================
   AVAILABLE THEMES
========================================================== */

const THEMES = [
    "dark",
    "light",
    "glass",
    "aurora",
    "midnight"
];

/* ==========================================================
   INITIALIZE
========================================================== */

export function initializeTheme() {

    applySavedTheme();

    const themeButton =
        document.getElementById("themeBtn");

    if (!themeButton) {

        console.error("❌ Theme button not found.");

        return;

    }

    themeButton.addEventListener(
        "click",
        toggleTheme
    );

    console.log("🎨 Theme Module Initialized");

}

/* ==========================================================
   APPLY SAVED THEME
========================================================== */

function applySavedTheme() {

    const savedTheme =
        loadTheme();

    document.documentElement.setAttribute(
        "data-theme",
        savedTheme
    );

    updateThemeIcon(savedTheme);

}

/* ==========================================================
   TOGGLE THEME
========================================================== */

function toggleTheme() {

    const currentTheme =
        document.documentElement.getAttribute("data-theme") || "dark";

    const currentIndex =
        THEMES.indexOf(currentTheme);

    const nextIndex =
        (currentIndex + 1) % THEMES.length;

    const nextTheme =
        THEMES[nextIndex];

    document.documentElement.setAttribute(
        "data-theme",
        nextTheme
    );

    saveTheme(nextTheme);

    updateThemeIcon(nextTheme);

    console.log(`🎨 Theme Changed → ${nextTheme}`);

}

/* ==========================================================
   UPDATE ICON
========================================================== */

function updateThemeIcon(theme) {

    const icon =
        document.querySelector("#themeBtn i");

    if (!icon) return;

    switch (theme) {

        case "dark":

            icon.className =
                "fa-solid fa-moon";

            break;

        case "light":

            icon.className =
                "fa-solid fa-sun";

            break;

        case "glass":

            icon.className =
                "fa-solid fa-gem";

            break;

        case "aurora":

            icon.className =
                "fa-solid fa-rainbow";

            break;

        case "midnight":

            icon.className =
                "fa-solid fa-star";

            break;

    }

}