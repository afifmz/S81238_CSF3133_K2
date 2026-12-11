/*  1. GET FORM ELEMENTS */
// Get registration form
const membershipForm = document.getElementById("membershipForm");

// Get all required form fields
const formFields = [
    document.getElementById("name"),
    document.getElementById("email"),
    document.getElementById("phone"),
    document.getElementById("activity")
];

// Get progress bar elements
const progressBar = document.getElementById("progressBar");
const percentage = document.getElementById("percentage");
const progressMessage = document.getElementById("progressMessage");


/* 2. UPDATE FORM PROGRESS */

function updateProgress() {

    // Count the number of completed fields
    let completedFields = 0;

    formFields.forEach(function(field) {

        // Check whether the field is filled
        if (field.value.trim() !== "") {
            completedFields++;
        }

    });

    // Calculate progress percentage
    let progress = (completedFields / formFields.length) * 100;

    // Update progress bar width
    progressBar.style.width = progress + "%";

    // Display percentage text
    percentage.textContent = progress + "%";


    /* Check whether all fields are completed */

    if (progress === 100) {

        progressMessage.textContent = "Ready to submit!";

    } else {

        progressMessage.textContent = "";

    }

}


/* 3. FORM INPUT EVENT LISTENERS */

// Monitor changes in every form field
formFields.forEach(function(field) {

    // Update progress when user types
    field.addEventListener("input", updateProgress);

    // Update progress when select option changes
    field.addEventListener("change", updateProgress);

});


/* 4. FORM SUBMISSION */

membershipForm.addEventListener("submit", function(event) {

    // Prevent default form submission
    event.preventDefault();

    // Update progress before submission
    updateProgress();

    // Check whether all fields are completed
    if (membershipForm.checkValidity()) {

        // Display successful registration message
        alert(
            "Registration Successful!\n\n" +
            "Welcome to KampusFit Club!\n" +
            "Thank you for joining our fitness community."
        );

        // Reset form fields
        membershipForm.reset();

        // Reset progress bar
        updateProgress();

    }

});


/* 5. INITIAL PROGRESS */

// Start progress at 0%
updateProgress();
