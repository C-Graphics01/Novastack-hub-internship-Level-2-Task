/* ==========================================================
   NOVASKY AI
   Main Application Controller

   Author: NovaSky AI Team
   Version: 3.0.0
========================================================== */

"use strict";

/* ==========================================================
   IMPORT MODULES
========================================================== */
import { initializeSearch } from "./search.js";
import { initializeTheme } from "./theme.js";

import { initializeLocation } from "./location.js";
import { initializeVoice } from "./voice.js";
import { initializeNotifications } from "./notifications.js";

/* ==========================================================
   TAB NAVIGATION
========================================================== */

function initializeTabs() {

    const tabs = Array.from(document.querySelectorAll(".sidebar nav li[data-tab]"));
    const sections = Array.from(document.querySelectorAll(".main-content > section"));

    const tabSections = {
        dashboard: [
            ".hero",
            ".weather-card",
            ".ai-card",
            ".highlights",
            ".hourly",
            ".forecast",
            ".analytics",
            ".map",
            ".favorites",
            ".news",
            ".settings"
        ],
        explore: [
            ".weather-card",
            ".map",
            ".forecast",
            ".hourly"
        ],
        favorites: [
            ".favorites"
        ],
        analytics: [
            ".analytics"
        ],
        "weather-maps": [
            ".map"
        ],
        settings: [
            ".settings"
        ]
    };

    function selectTab(tabName) {
        tabs.forEach(tab => {
            tab.classList.toggle("active", tab.dataset.tab === tabName);
        });

        sections.forEach(section => {
            const selector = [...section.classList].map(name => `.${name}`).join("");
            const visible = tabSections[tabName]?.some(target => section.matches(target));
            section.classList.toggle("hidden", !visible);
        });
    }

    tabs.forEach(tab => {
        tab.addEventListener("click", () => selectTab(tab.dataset.tab));
    });

    selectTab("dashboard");
}

/* ==========================================================
   START APPLICATION
========================================================== */

document.addEventListener("DOMContentLoaded", initializeApp);

/* ==========================================================
   INITIALIZE APPLICATION
========================================================== */

function initializeApp() {

    console.clear();

    console.log("=================================");
    console.log("🚀 NovaSky AI");
    console.log("=================================");

    initializeTheme();

    initializeTabs();

    initializeLocation();

    initializeVoice();

    initializeNotifications();

    initializeSearch();

    console.log("✅ NovaSky AI Ready");

}