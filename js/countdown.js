// ===== COUNTDOWN TO THE LAST POST =====

const countdown = document.querySelector("#countdown");

// Work out how long until the next Last Post at 8pm and show it
function updateCountdown() {
    // Stop when the countdown is not on this page
    if (!countdown) {
        return;
    }

    const now = new Date();

    // Today at 20:00
    const start = new Date();
    start.setHours(20, 0, 0, 0);

    // The ceremony takes about 15 minutes
    const end = new Date(start.getTime() + 15 * 60 * 1000);

    // It is happening right now
    if (now >= start && now < end) {
        countdown.textContent = data[currentLanguage].happeningNow;
        return;
    }

    // Already finished today, so count to tomorrow
    if (now >= end) {
        start.setDate(start.getDate() + 1);
    }

    // Minutes left until the start
    const minutesLeft = Math.ceil((start - now) / 60000);
    const hours = Math.floor(minutesLeft / 60);
    const minutes = minutesLeft % 60;

    // Show hours only when there is at least 1 hour left
    if (hours > 0) {
        countdown.textContent = data[currentLanguage].startsIn + hours + data[currentLanguage].hours + minutes + " min";
    } else {
        countdown.textContent = data[currentLanguage].startsIn + minutes + " min";
    }
}

// Update the countdown every 30 seconds
setInterval(updateCountdown, 30000);
