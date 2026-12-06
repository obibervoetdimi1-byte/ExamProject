// --------------------------------
// LANGUAGE
// switches the whole page between English and Dutch
// used on every page this file is always loaded last
// based on the video Build a Multilingual Site using JavaScript Language Switcher
// --------------------------------


// ----- 1 Texts -----

// the txts that JavaScript writes itself in both langauges
const data = {
    en: {
        happeningNow: "Happening now",
        startsIn: "Starts in",
        openNow: "Open now",
        closedNow: "Closed now",
        visited: "Visited",
        notYet: "Not yet",
        markAsVisited: "Mark as visited",
        minWalk: " min walk",
        searching: "Looking for your location...",
        noLocation: "We could not find your location. Check if location is allowed.",
        notInYpres: "You are not in Ypres yet. Have a good trip!"
    },
    nl: {
        happeningNow: "Nu bezig",
        startsIn: "Begint over",
        openNow: "Nu open",
        closedNow: "Nu gesloten",
        visited: "Bezocht",
        notYet: "Nog niet",
        markAsVisited: "Markeer als bezocht",
        minWalk: " min wandelen",
        searching: "Je locatie zoeken...",
        noLocation: "We vonden je locatie niet. Kijk of locatie aan staat.",
        notInYpres: "Je bent nog niet in Ieper. Goede reis!"
    }
};

// the language we show now English by default
let currentLanguage = "en";


// ----- 2 Elements -----

// teh EN and NL butons
const languageButtons = document.querySelectorAll(".language-switch button");

// all texts on the page that have a Dutch version in data-nl
const translatedTexts = document.querySelectorAll("[data-nl]");


// ----- 3 Functions -----

// show the whole page in one language
function setLanguage(language) {
    currentLanguage = language;

    // make only the chosen button active red
    languageButtons.forEach(function (button) {
        button.classList.remove("active");

        if (button.dataset.lang === language) {
            button.classList.add("active");
        }
    });

    // change the texts on the page
    translatedTexts.forEach(function (element) {
        // save the English text the first time
        if (!element.dataset.en) {
            element.dataset.en = element.innerHTML;
        }

        if (language === "nl") {
            element.innerHTML = element.dataset.nl;
        } else {
            element.innerHTML = element.dataset.en;
        }
    });

    // tell the browser wich langauge teh page is in
    document.documentElement.lang = language;

    // remember the choice for the next pagge
    localStorage.setItem("language", language);

    // update the texts that the other scripts write
    // but only when that script is on this page
    if (typeof updateCountdown === "function") {
        updateCountdown();
    }
    if (typeof updateOpenLabels === "function") {
        updateOpenLabels();
    }
    if (typeof updateVisited === "function") {
        updateVisited();
    }
    if (typeof updateDistances === "function") {
        updateDistances();
    }
}


// ----- 4 Events -----

// change the language when you click EN or NL
languageButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        setLanguage(button.dataset.lang);
    });
});


// ----- 5 Start -----

// use the language from last time or English
let savedLanguage = localStorage.getItem("language");
if (!savedLanguage) {
    savedLanguage = "en";
}
setLanguage(savedLanguage);
