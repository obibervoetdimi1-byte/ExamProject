// --------------------------------
// ROUTE
// things for the walk
// part 1 countdown to the Last Post on home and route page
// part 2 how far am i on the route page
// --------------------------------


// ================================
// PART 1 COUNTDOWN
// counts down to the Last Post at 20 00 evry second
// used on home and route page
// ================================

// ----- 1 Elements -----

const countdownLabel = document.querySelector("#countdown-label");
const countdownClock = document.querySelector("#countdown");


// ----- 2 Functions -----

// put a 0 in front of numers below 10 so 5 becomes 05
function twoDigits(number) {
    if (number < 10) {
        return "0" + number;
    }
    return String(number);
}

// show how long it is until the next Last Post
function updateCountdown() {
    // stop when there is no countdown on this page
    if (!countdownClock) {
        return;
    }

    const now = new Date();

    // today at 20 00
    const start = new Date();
    start.setHours(20, 0, 0, 0);

    // the ceremony takes about 15 minutes
    const end = new Date(start.getTime() + 15 * 60 * 1000);

    // it is happening right now
    if (now >= start && now < end) {
        countdownLabel.textContent = data[currentLanguage].happeningNow;
        countdownClock.textContent = "";
        return;
    }

    // already finished today so count to tomorrow
    if (now >= end) {
        start.setDate(start.getDate() + 1);
    }

    // seconds left split into hours minutes and seconds
    const secondsLeft = Math.floor((start - now) / 1000);
    const hours = Math.floor(secondsLeft / 3600);
    const minutes = Math.floor((secondsLeft % 3600) / 60);
    const seconds = secondsLeft % 60;

    countdownLabel.textContent = data[currentLanguage].startsIn;
    countdownClock.textContent = twoDigits(hours) + ":" + twoDigits(minutes) + ":" + twoDigits(seconds);
}


// ----- 3 Start -----

// update the countdown every second 1000 milliseconds
setInterval(updateCountdown, 1000);


// ================================
// PART 2 HOW FAR AM I
// uses the location of your phon to show how far each place is
// used on the route page
// ================================

// ----- 1 Elements -----

const distanceButton = document.querySelector(".distance-button");
const distanceMessage = document.querySelector(".distance-message");
const stopDistances = document.querySelectorAll(".stop-distance");

// your location empty until you click the button
let myPosition = null;


// ----- 2 Functions -----

// distance in meters betwen 2 points on the map
function metersBetween(lat1, lng1, lat2, lng2) {
    // in Ypres 1 degree up or down is about 111000 meters
    // and 1 degree left or right is about 70000 meters
    const up = (lat2 - lat1) * 111000;
    const side = (lng2 - lng1) * 70000;

    // Pythagoras
    return Math.sqrt(up * up + side * side);
}

// show the distance and walking time next to every stop
function updateDistances() {
    // stop when we do not know where you are yet
    if (!myPosition) {
        return;
    }

    let closest = 999999;

    stopDistances.forEach(function (stop) {
        const lat = Number(stop.dataset.lat);
        const lng = Number(stop.dataset.lng);

        // streets are not straight so add a quarter on top
        const meters = metersBetween(myPosition.lat, myPosition.lng, lat, lng) * 1.25;

        // people walk about 80 meters in 1 minute
        let minutes = Math.round(meters / 80);
        if (minutes < 1) {
            minutes = 1;
        }

        // show meters below 1 km otherwise kilometers
        let distanceText;
        if (meters < 1000) {
            distanceText = Math.round(meters / 10) * 10 + " m";
        } else {
            distanceText = (meters / 1000).toFixed(1) + " km";
        }

        stop.textContent = distanceText + ", " + minutes + data[currentLanguage].minWalk;

        // remember the closest stop
        if (meters < closest) {
            closest = meters;
        }
    });

    // extra message when you are not in Ypres yet
    if (closest > 20000) {
        distanceMessage.textContent = data[currentLanguage].notInYpres;
    } else {
        distanceMessage.textContent = "";
    }
}

// teh phone gave us the location
function locationFound(position) {
    myPosition = {
        lat: position.coords.latitude,
        lng: position.coords.longitude
    };
    updateDistances();
}

// the location is not allowed or not found
function locationError() {
    distanceMessage.textContent = data[currentLanguage].noLocation;
}


// ----- 3 Events -----

// ask for the location when you click the button
if (distanceButton) {
    distanceButton.addEventListener("click", function () {
        if (!navigator.geolocation) {
            locationError();
            return;
        }

        distanceMessage.textContent = data[currentLanguage].searching;
        navigator.geolocation.getCurrentPosition(locationFound, locationError);
    });
}
