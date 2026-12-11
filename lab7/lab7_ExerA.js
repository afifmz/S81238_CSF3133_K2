
/* ==========================================
   1. AUTOMATIC IMAGE SLIDESHOW
========================================== */

let slideIndex = 0;

function showSlides() {

    // Get all slideshow elements
    let slides = document.getElementsByClassName("slide");

    // Hide all slides
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    // Move to next slide
    slideIndex++;

    // Return to first slide when reaching the end
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    // Display current slide
    slides[slideIndex - 1].style.display = "block";

    // Repeat slideshow every 3 seconds
    setTimeout(showSlides, 3000);
}

// Start slideshow
showSlides();


/* ==========================================
   2. VOLUNTEER REGISTRATION PROGRESS BAR
========================================== */

// Initial progress value
let progress = 0;

// Get HTML elements
const joinButton = document.getElementById("join");
const resetButton = document.getElementById("reset");
const progressBar = document.getElementById("bar");
const percentageText = document.getElementById("percentage");
const message = document.getElementById("message");

// Function to update progress bar
function updateProgress() {

    // Update progress bar width
    progressBar.style.width = progress + "%";

    // Display percentage
    percentageText.textContent = progress + "%";

    // Check whether registration is full
    if (progress >= 100) {

        progress = 100;

        progressBar.style.width = "100%";
        percentageText.textContent = "100%";

        message.textContent = "Registration full!";

        // Disable Join button
        joinButton.disabled = true;

    } else {

        message.textContent = "";
        joinButton.disabled = false;
    }
}

// Join button event
joinButton.addEventListener("click", function () {

    // Increase progress by 10%
    if (progress < 100) {
        progress += 10;
    }

    updateProgress();
});

// Reset button event
resetButton.addEventListener("click", function () {

    // Reset progress to zero
    progress = 0;

    // Update progress bar and message
    updateProgress();

    // Enable Join button
    joinButton.disabled = false;
});


/* ==========================================
   3. INDEPENDENT FAQ COLLAPSIBLE SECTIONS
========================================== */

// Select all collapsible buttons
const collapsibles = document.querySelectorAll(".collapsible");

// Add click event to each FAQ button
collapsibles.forEach(function (button) {

    button.addEventListener("click", function () {

        // Get the answer belonging to this button
        const panel = this.nextElementSibling;

        // Check current display status
        if (panel.style.display === "block") {

            // Close the answer
            panel.style.display = "none";

            this.setAttribute("aria-expanded", "false");

        } else {

            // Open the answer
            panel.style.display = "block";

            this.setAttribute("aria-expanded", "true");
        }

    });

});
