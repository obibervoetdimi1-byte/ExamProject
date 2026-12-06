// --------------------------------
// VISITED
// remembers which places you visited with a red poppy
// used on home and the 3 place pages
// --------------------------------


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
