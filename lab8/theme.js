document.addEventListener("DOMContentLoaded", () => {
  setCurrentYear();
  setupMobileNavAutoClose();
  setupActiveSectionHighlight();
  setupRoomBookingPreselect();
  setupOfferModalLink();
  setupBookingFormValidation();
});

function setCurrentYear() {
  const yearEl = document.getElementById("footerYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

function setupMobileNavAutoClose() {
  const collapseEl = document.getElementById("resortNav");
  if (!collapseEl || typeof bootstrap === "undefined") return;

  collapseEl.querySelectorAll("a.nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth < 992) {
        const instance = bootstrap.Collapse.getInstance(collapseEl);
        if (instance) instance.hide();
      }
    });
  });
}

function setupActiveSectionHighlight() {
  const navLinks = Array.from(document.querySelectorAll("#resortNav .nav-link[href^='#']"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (!sections.length) return;

  const updateActive = () => {
    const scrollPos = window.scrollY + 140;
    let currentId = sections[0].id;

    sections.forEach((sec) => {
      if (sec.offsetTop <= scrollPos) {
        currentId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      const targetId = link.getAttribute("href").slice(1);
      link.classList.toggle("active", targetId === currentId);
    });
  };

  window.addEventListener("scroll", updateActive, { passive: true });
  updateActive();
}

function setupRoomBookingPreselect() {
  const roomSelect = document.getElementById("roomType");
  if (!roomSelect) return;

  document.querySelectorAll(".book-room-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const roomName = btn.dataset.room;
      if (roomName) {
        roomSelect.value = roomName;
      }
    });
  });
}

function setupOfferModalLink() {
  const claimBtn = document.getElementById("claimOfferBtn");
  const modalEl = document.getElementById("offerModal");
  if (!claimBtn || !modalEl || typeof bootstrap === "undefined") return;

  claimBtn.addEventListener("click", () => {
    const instance = bootstrap.Modal.getInstance(modalEl);
    if (instance) instance.hide();
  });
}

function setupBookingFormValidation() {
  const form = document.getElementById("bookingForm");
  const alertBox = document.getElementById("enquiryAlert");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      if (alertBox) alertBox.classList.add("d-none");
      return;
    }

    form.classList.add("was-validated");
    if (alertBox) {
      alertBox.classList.remove("d-none");
      alertBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    form.reset();
    form.classList.remove("was-validated");
  });
}