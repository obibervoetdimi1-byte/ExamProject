// ===== THEN AND NOW SLIDER =====

const compare = document.querySelector(".compare");

// Only run when there is a slider on this page
if (compare) {
    const range = compare.querySelector(".compare-slider");

    // Move the line and the new photo when you drag
    range.addEventListener("input", function () {
        compare.style.setProperty("--position", range.value + "%");
    });
}
