// ==========================================================================
// FutureTech Solutions — Interactive UI & Form Logic
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  initNavbarScroll();
  initMobileNavCollapse();
  initStatCounters();
  initServiceFilters();
  initServiceModal();
  initContactForm();
  initFooterYear();
});

/**
 * Adds a subtle shadow and deeper background to the navbar on scroll.
 */
function initNavbarScroll() {
  const navbar = document.getElementById('mainNavbar');
  if (!navbar) return;

  const toggleScrolledState = () => {
    navbar.classList.toggle('navbar-scrolled', window.scrollY > 24);
  };

  window.addEventListener('scroll', toggleScrolledState, { passive: true });
  toggleScrolledState();
}

/**
 * Closes the mobile Bootstrap collapse menu when a navigation link is clicked.
 */
function initMobileNavCollapse() {
  const navCollapseEl = document.getElementById('navbarContent');
  if (!navCollapseEl) return;

  const navLinks = navCollapseEl.querySelectorAll('a.nav-link, a.btn');
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const collapseInstance = bootstrap.Collapse.getInstance(navCollapseEl);
      if (collapseInstance && window.innerWidth < 992) {
        collapseInstance.hide();
      }
    });
  });
}

/**
 * Animates hero highlight counters once when they enter the viewport.
 */
function initStatCounters() {
  const counters = document.querySelectorAll('[data-target]');
  if (!counters.length) return;

  const animateCounter = (el) => {
    const target = parseFloat(el.dataset.target);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1200;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const currentValue = (target * eased).toFixed(decimals);
      el.textContent = `${currentValue}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = `${target.toFixed(decimals)}${suffix}`;
      }
    };

    requestAnimationFrame(step);
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );

    counters.forEach((counter) => observer.observe(counter));
  }
}

/**
 * Filters service cards by category when filter buttons are clicked.
 */
function initServiceFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const serviceItems = document.querySelectorAll('.service-item');
  if (!filterButtons.length || !serviceItems.length) return;

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selectedFilter = btn.dataset.filter;

      filterButtons.forEach((b) => {
        b.classList.remove('active', 'btn-primary');
        b.classList.add('btn-outline-primary');
      });
      btn.classList.add('active', 'btn-primary');
      btn.classList.remove('btn-outline-primary');

      serviceItems.forEach((item) => {
        const matches = selectedFilter === 'all' || item.dataset.category === selectedFilter;
        item.classList.toggle('is-hidden', !matches);
      });
    });
  });
}

/**
 * Populates and opens the service deliverables modal, and pre-selects
 * the chosen service in the contact form when requested.
 */
function initServiceModal() {
  const modalEl = document.getElementById('serviceModal');
  if (!modalEl || typeof bootstrap === 'undefined') return;

  const modal = new bootstrap.Modal(modalEl);
  const titleEl = document.getElementById('serviceModalLabel');
  const summaryEl = document.getElementById('serviceModalSummary');
  const listEl = document.getElementById('serviceModalList');
  const inquiryBtn = document.getElementById('modalInquiryBtn');
  const serviceSelect = document.getElementById('serviceTopic');

  let activeServiceName = '';

  document.querySelectorAll('.view-details-btn').forEach((button) => {
    button.addEventListener('click', () => {
      activeServiceName = button.dataset.service || 'IT Consulting';
      const summary = button.dataset.summary || '';
      const deliverables = (button.dataset.deliverables || '')
        .split(',')
        .map((d) => d.trim())
        .filter(Boolean);

      titleEl.textContent = activeServiceName;
      summaryEl.textContent = summary;
      listEl.innerHTML = '';

      deliverables.forEach((item) => {
        const li = document.createElement('li');
        li.className = 'list-group-item px-0 py-2 d-flex align-items-center gap-2 bg-transparent';
        li.innerHTML = `<i class="bi bi-check2-circle text-primary"></i><span>${item}</span>`;
        listEl.appendChild(li);
      });

      modal.show();
    });
  });

  if (inquiryBtn && serviceSelect) {
    inquiryBtn.addEventListener('click', () => {
      const optionExists = Array.from(serviceSelect.options).some(
        (opt) => opt.value === activeServiceName
      );
      if (optionExists) {
        serviceSelect.value = activeServiceName;
        serviceSelect.dispatchEvent(new Event('change'));
      }
      modal.hide();
    });
  }
}

/**
 * Handles Bootstrap 5 client-side validation and displays a confirmation alert.
 */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const successAlert = document.getElementById('formSuccessAlert');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      if (successAlert) successAlert.classList.add('d-none');
      return;
    }

    form.classList.add('was-validated');
    if (successAlert) {
      successAlert.classList.remove('d-none');
      successAlert.classList.add('d-flex');
      successAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    form.reset();
    form.classList.remove('was-validated');
  });
}

/**
 * Keeps the footer copyright year up to date.
 */
function initFooterYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}