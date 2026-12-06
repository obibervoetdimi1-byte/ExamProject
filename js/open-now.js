// --------------------------------
// OPEN NOW
// shows Open now or Closed now next to the opening hours
// used on belfry and ramparts page
// --------------------------------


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
