// ===== MENU ON PHONE =====

// Find the menu button and the menu in the HTML
const menuButton = document.querySelector(".menu-button");
const mainNav = document.querySelector(".main-nav");

// Open or close the menu when you click the button
menuButton.addEventListener("click", function () {
    // Add the class "open" if it is not there, remove it if it is
    mainNav.classList.toggle("open");
});

// Close the menu when you click on a link in it
const menuLinks = document.querySelectorAll(".main-nav a");

menuLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        mainNav.classList.remove("open");
    });
});
