// ===== VISITED POPPY =====

// The poppy labels on the home cards and the poppy button on a place page
const visitedBadges = document.querySelectorAll(".visited-badge");
const visitedToggle = document.querySelector(".visited-toggle");

// Check if a place is saved as visited
function isVisited(place) {
    return localStorage.getItem("visited-" + place) === "yes";
}

// Show the right poppy colour and text everywhere
function updateVisited() {
    // Labels on the home cards
    visitedBadges.forEach(function (badge) {
        const visited = isVisited(badge.dataset.place);
        badge.classList.toggle("is-visited", visited);
        badge.querySelector(".visited-text").textContent = visited ? data[currentLanguage].visited : data[currentLanguage].notYet;
    });

    // Button on a place page
    if (visitedToggle) {
        const visited = isVisited(visitedToggle.dataset.place);
        visitedToggle.classList.toggle("is-visited", visited);
        visitedToggle.querySelector(".visited-text").textContent = visited ? data[currentLanguage].visited : data[currentLanguage].markAsVisited;
    }
}

// Save or remove the visit when you click the poppy button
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
