// --------------------------------
// PLACES
// things about the 3 hidden places
// part 1 open now or closed now
// part 2 the visited poppys
// --------------------------------


// ================================
// PART 1 OPEN NOW
// shows Open now or Closed now next to the opening hours
// only on belfry and ramparts page
// ================================

// ----- 1 Elements -----

const openLabels = document.querySelectorAll(".open-label");


// ----- 2 Functions -----

// turn 10 00 into minutes after midnight for example 600
function toMinutes(time) {
    const parts = time.split(":");
    return Number(parts[0]) * 60 + Number(parts[1]);
}

// check every label and show open or closed
function updateOpenLabels() {
    const now = new Date();
    const minutesNow = now.getHours() * 60 + now.getMinutes();

    openLabels.forEach(function (label) {
        let isOpen;

        if (label.hasAttribute("data-always-open")) {
            // this place never closes
            isOpen = true;
        } else {
            // compare the time now with the opening hours
            const open = toMinutes(label.dataset.open);
            const close = toMinutes(label.dataset.close);
            isOpen = minutesNow >= open && minutesNow < close;
        }

        // show the right text and colour
        if (isOpen) {
            label.textContent = data[currentLanguage].openNow;
            label.classList.add("is-open");
            label.classList.remove("is-closed");
        } else {
            label.textContent = data[currentLanguage].closedNow;
            label.classList.add("is-closed");
            label.classList.remove("is-open");
        }
    });
}


// ----- 3 Start -----

// check again every minute
setInterval(updateOpenLabels, 60000);


// ================================
// PART 2 VISITED
// remembers which places you visited with a red poppy
// on home and the 3 place pages
// ================================

// ----- 1 Elements -----

// poppy labels on the home cards
const visitedBadges = document.querySelectorAll(".visited-badge");

// poppy buton on a place page
const visitedToggle = document.querySelector(".visited-toggle");


// ----- 2 Functions -----

// check if a place is saved as visited
function isVisited(place) {
    return localStorage.getItem("visited-" + place) === "yes";
}

// show the right poppy colour and text everywhere
function updateVisited() {
    // labels on the home cards
    visitedBadges.forEach(function (badge) {
        const visited = isVisited(badge.dataset.place);
        const text = badge.querySelector(".visited-text");

        if (visited) {
            badge.classList.add("is-visited");
            text.textContent = data[currentLanguage].visited;
        } else {
            badge.classList.remove("is-visited");
            text.textContent = data[currentLanguage].notYet;
        }
    });

    // button on a place page
    if (visitedToggle) {
        const visited = isVisited(visitedToggle.dataset.place);
        const text = visitedToggle.querySelector(".visited-text");

        if (visited) {
            visitedToggle.classList.add("is-visited");
            text.textContent = data[currentLanguage].visited;
        } else {
            visitedToggle.classList.remove("is-visited");
            text.textContent = data[currentLanguage].markAsVisited;
        }
    }
}


// ----- 3 Events -----

// save or remove the visit when you click the poppy button
if (visitedToggle) {
    visitedToggle.addEventListener("click", function () {
        const place = visitedToggle.dataset.place;

        if (isVisited(place)) {
            localStorage.removeItem("visited-" + place);
        } else {
            localStorage.setItem("visited-" + place, "yes");
        }

        updateVisited();
    });
}
