/* ==========================================================================
   TechZone Gadget Store — Cart Counter, Modal & Toast Interactivity
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const cart = [];
  const badgeEl = document.getElementById("cartBadge");
  const listEl = document.getElementById("cartItemsList");
  const totalEl = document.getElementById("cartTotal");
  const clearBtn = document.getElementById("clearCartBtn");
  const toastEl = document.getElementById("cartToast");
  const toastBodyEl = document.getElementById("cartToastBody");
  const contactForm = document.getElementById("tzContactForm");

  const toastInstance =
    toastEl && typeof bootstrap !== "undefined" ? new bootstrap.Toast(toastEl) : null;

  function renderCart() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    if (badgeEl) badgeEl.textContent = String(totalCount);
    if (totalEl) totalEl.textContent = `RM ${totalAmount.toFixed(2)}`;

    if (!listEl) return;
    if (cart.length === 0) {
      listEl.innerHTML = `<li class="list-group-item text-secondary small px-0">Your cart is currently empty.</li>`;
      return;
    }

    listEl.innerHTML = cart
      .map(
        (item) => `
          <li class="list-group-item d-flex justify-content-between align-items-center px-0">
            <div>
              <div class="fw-semibold">${item.name}</div>
              <small class="text-secondary">Qty: ${item.qty} &times; RM ${item.price.toFixed(2)}</small>
            </div>
            <span class="fw-semibold">RM ${(item.qty * item.price).toFixed(2)}</span>
          </li>
        `
      )
      .join("");
  }

  document.querySelectorAll(".add-to-cart-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const name = button.dataset.name;
      const price = parseFloat(button.dataset.price || "0");
      if (!name) return;

      const existingItem = cart.find((item) => item.name === name);
      if (existingItem) {
        existingItem.qty += 1;
      } else {
        cart.push({ name, price, qty: 1 });
      }

      renderCart();

      if (toastBodyEl && toastInstance) {
        toastBodyEl.textContent = `${name} (RM ${price.toFixed(2)}) added to your cart.`;
        toastInstance.show();
      }
    });
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      cart.length = 0;
      renderCart();
    });
  }

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.classList.add("was-validated");
        return;
      }
      contactForm.classList.remove("was-validated");
      contactForm.reset();
      if (toastBodyEl && toastInstance) {
        toastBodyEl.textContent = "Thank you! Your message has been sent.";
        toastInstance.show();
      }
    });
  }

  renderCart();
});