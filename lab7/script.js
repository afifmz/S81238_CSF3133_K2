document.addEventListener("DOMContentLoaded", function () {

  // =========================================
  // 1. AUTOMATIC SLIDESHOW WITH INDICATORS
  // =========================================
  let slideIndex = 0;
  const slides = document.getElementsByClassName("slide");
  const dots = document.getElementsByClassName("dot");

  function showSlides() {
    if (slides.length === 0) return;

    for (let i = 0; i < slides.length; i++) {
      slides[i].style.display = "none";
      if (dots[i]) dots[i].classList.remove("active-dot");
    }

    slideIndex++;
    if (slideIndex > slides.length) {
      slideIndex = 1;
    }

    slides[slideIndex - 1].style.display = "block";
    if (dots[slideIndex - 1]) {
      dots[slideIndex - 1].classList.add("active-dot");
    }

    setTimeout(showSlides, 3500);
  }

  showSlides();


  // =========================================
  // 2. INTERACTIVE SEASON MILESTONE PROGRESS BAR
  // =========================================
  const progressBar = document.getElementById("progress-bar");
  const progressPercent = document.getElementById("progress-percent");
  const phaseLabel = document.getElementById("phase-label");
  const increaseButton = document.getElementById("increase-progress");
  const resetButton = document.getElementById("reset-progress");
  let progress = 0;

  function updatePhaseStatus(value) {
    if (value === 0) {
      phaseLabel.textContent = "Status: Pre-Season Conditioning";
    } else if (value <= 30) {
      phaseLabel.textContent = "Status: 5 Clean Sheets Achieved";
    } else if (value <= 60) {
      phaseLabel.textContent = "Status: Mid-Season Top Save Percentage";
    } else if (value < 100) {
      phaseLabel.textContent = "Status: Championship Playoff Qualification";
    } else {
      phaseLabel.textContent = "Status: Golden Glove Target Reached (100%)";
    }
  }

  increaseButton.addEventListener("click", function () {
    if (progress < 100) {
      progress += 10;
      progressBar.style.width = progress + "%";
      progressPercent.textContent = progress + "%";
      updatePhaseStatus(progress);
    } else {
      alert("Season target is 100% complete — Golden Glove milestone achieved!");
    }
  });

  resetButton.addEventListener("click", function () {
    progress = 0;
    progressBar.style.width = "0%";
    progressPercent.textContent = "0%";
    updatePhaseStatus(0);
  });


  // =========================================
  // 3. COLLAPSIBLE SCOUTING FAQ ACCORDION
  // =========================================
  const collapsibles = document.querySelectorAll(".collapsible");

  collapsibles.forEach(function (button) {
    button.addEventListener("click", function () {
      this.classList.toggle("active");
      const content = this.nextElementSibling;
      const icon = this.querySelector(".icon");

      if (content.style.display === "block") {
        content.style.display = "none";
        icon.textContent = "+";
      } else {
        content.style.display = "block";
        icon.textContent = "−";
      }
    });
  });


  // =========================================
  // 4. SCOUT & AGENT PORTAL LOGIN HANDLER
  // =========================================
  const portalForm = document.getElementById("portal-form");
  portalForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const email = document.getElementById("email").value;
    alert("Scout credentials verified for " + email + ". Loading match reels & GPS telemetry...");
    portalForm.reset();
  });

});