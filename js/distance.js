// --------------------------------
// HOW FAR AM I
// uses the location of your phon to show how far each place is
// used on the route page
// --------------------------------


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
