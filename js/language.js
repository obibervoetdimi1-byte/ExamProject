// ===== LANGUAGE SWITCH (English and Dutch) =====
// Based on the video "Build a Multilingual Site using JavaScript! | Language Switcher"

// The texts that JavaScript writes itself, in both languages
const data = {
    en: {
        happeningNow: "Happening now",
        startsIn: "Starts in ",
        hours: " h ",
        openNow: "Open now",
        closedNow: "Closed now",
        visited: "Visited",
        notYet: "Not yet",
        markAsVisited: "Mark as visited"
    },
    nl: {
        happeningNow: "Nu bezig",
        startsIn: "Begint over ",
        hours: " u ",
        openNow: "Nu open",
        closedNow: "Nu gesloten",
        visited: "Bezocht",
        notYet: "Nog niet",
        markAsVisited: "Markeer als bezocht"
    }
};

// The language we show now, English by default
let currentLanguage = "en";

// Find the EN and NL buttons
const languageButtons = document.querySelectorAll(".language-switch button");

// Find all texts on the page that have a Dutch version in data-nl
const translatedTexts = document.querySelectorAll("[data-nl]");

// Show the whole page in one language
function setLanguage(language) {
    currentLanguage = language;

    // Make only the chosen button active (red)
    languageButtons.forEach(function (button) {
        button.classList.remove("active");

        if (button.dataset.lang === language) {
            button.classList.add("active");
        }
    });

    // Change the texts on the page
    translatedTexts.forEach(function (element) {
        // Save the English text the first time
        if (!element.dataset.en) {
            element.dataset.en = element.innerHTML;
        }

        if (language === "nl") {
            element.innerHTML = element.dataset.nl;
        } else {
            element.innerHTML = element.dataset.en;
        }
    });

    // Tell the browser which language the page is in
    document.documentElement.lang = language;

    // Remember the choice for the next page
    localStorage.setItem("language", language);

    // Update the texts that the other scripts write
    // Only when that script is on this page
    if (typeof updateCountdown === "function") {
        updateCountdown();
    }
    if (typeof updateOpenLabels === "function") {
        updateOpenLabels();
    }
    if (typeof updateVisited === "function") {
        updateVisited();
    }
}

// Change the language when you click EN or NL
languageButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        setLanguage(button.dataset.lang);
    });
});


// ===== START =====

// This file is loaded last, so all the other scripts are ready
// Use the language from last time, or English
const savedLanguage = localStorage.getItem("language") || "en";
setLanguage(savedLanguage);
