// --------------------------------
// PAGE
// things that are on every page
// part 1 the menu on a phone
// part 2 the scroll animation and the color fotos
// --------------------------------


// ================================
// PART 1 MENU
// opens and closes the menu on a phone
// ================================

// ----- 1 Elements -----

const menuButton = document.querySelector(".menu-button");
const mainNav = document.querySelector(".main-nav");
const menuLinks = document.querySelectorAll(".main-nav a");


// ----- 2 Events -----

// open or close the menu when you click teh button
menuButton.addEventListener("click", function () {
    mainNav.classList.toggle("open");
});

// close the menu when you click on a link in it
menuLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        mainNav.classList.remove("open");
    });
});


// ================================
// PART 2 SCROLL ANIMATION
// blocks fade in when you scroll to them
// and fotos get there colour back for a moment
// based on Learn Intersection Observer In 15 Minutes by Web Dev Simplified
// ================================

// ----- 1 Elements -----

// the blocks that fade in
const fadeItems = document.querySelectorAll(".card, .info-block, .route-list, .last-post, .poppy-line");

// the black and white fotos
const photos = document.querySelectorAll(".black-and-white");


// ----- 2 Functions -----

// this runs when something comes in to the screen
function showOnScreen(items) {
    items.forEach(function (item) {
        if (item.isIntersecting) {
            item.target.classList.add("show");

            // only do it one time
            scrollWatcher.unobserve(item.target);
        }
    });
}

// the watcher starts when 20 procent of the block is on the screen
const scrollWatcher = new IntersectionObserver(showOnScreen, {
    threshold: 0.2
});


// ----- 3 Start -----

// hide the blocks first and then watch them
// if javascript does not work evrything just stays visable
fadeItems.forEach(function (item) {
    item.classList.add("fade-in");
    scrollWatcher.observe(item);
});

// watch the fotos too
photos.forEach(function (photo) {
    scrollWatcher.observe(photo);
});
