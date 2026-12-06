// --------------------------------
// THEN AND NOW SLIDER
// drag to compare the old foto with the photo of today
// used on the 3 place pages
// --------------------------------


// ----- 1 Elements -----

const compare = document.querySelector(".compare");


// ----- 2 Events -----

// only run when there is a slider on this page
if (compare) {
    const slider = compare.querySelector(".compare-slider");

    // move teh line and the new photo when you drag
    slider.addEventListener("input", function () {
        compare.style.setProperty("--position", slider.value + "%");
    });
}
