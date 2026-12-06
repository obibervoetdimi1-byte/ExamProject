// --------------------------------
// COUNTDOWN
// counts down to the Last Post at 20 00 evry second
// used on home and route page
// --------------------------------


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
