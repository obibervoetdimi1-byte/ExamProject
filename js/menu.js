// --------------------------------
// MENU
// opens and closes the menu on a phone
// used on every page
// --------------------------------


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
