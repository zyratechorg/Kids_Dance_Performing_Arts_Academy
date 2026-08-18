// Main Website Interactions
document.addEventListener('DOMContentLoaded', () => {
  // Mobile Hamburger Menu Setup
  const toggler = document.querySelector('.navbar-toggler');
  const collapseEl = document.querySelector('#navbarNav');
  
  if (toggler && collapseEl) {
    // Custom hamburger line transition
    toggler.addEventListener('click', () => {
      const isExpanded = toggler.getAttribute('aria-expanded') === 'true';
      const lines = toggler.querySelectorAll('.hamburger-line');
      if (lines.length === 3) {
        if (isExpanded) {
          lines[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
          lines[1].style.opacity = '0';
          lines[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
          lines[0].style.transform = 'none';
          lines[1].style.opacity = '1';
          lines[2].style.transform = 'none';
        }
      }
    });

    // Close mobile nav when clicking outside
    document.addEventListener('click', (e) => {
      if (collapseEl.classList.contains('show') && !collapseEl.contains(e.target) && !toggler.contains(e.target)) {
        toggler.click();
      }
    });
  }

  // Nested Mobile Dropdown fix
  const dropdownSubmenus = document.querySelectorAll('.dropdown-toggle');
  dropdownSubmenus.forEach(dd => {
    dd.addEventListener('click', function(e) {
      if (window.innerWidth < 992) {
        e.stopPropagation();
      }
    });
  });

  // Custom Accordion Toggle Logic
  const accordionHeaders = document.querySelectorAll('.accordion-custom-header');
  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const body = header.nextElementSibling;
      const icon = header.querySelector('i');
      const allBodies = header.parentElement.parentElement.querySelectorAll('.accordion-custom-body');
      const allIcons = header.parentElement.parentElement.querySelectorAll('.accordion-custom-header i');

      allBodies.forEach(b => {
        if (b !== body) b.style.display = 'none';
      });
      allIcons.forEach(i => {
        if (i !== icon) i.className = 'bi bi-chevron-down';
      });

      if (body.style.display === 'block') {
        body.style.display = 'none';
        if (icon) icon.className = 'bi bi-chevron-down';
      } else {
        body.style.display = 'block';
        if (icon) icon.className = 'bi bi-chevron-up';
      }
    });
  });

  // Gallery/Portfolio Filtering (performances.html, gallery)
  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item-wrapper, .gallery-item');
  
  if (filterButtons.length > 0 && galleryItems.length > 0) {
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        // Remove active class
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        galleryItems.forEach(item => {
          const category = item.getAttribute('data-category');
          if (filterValue === 'all' || category === filterValue) {
            item.style.display = 'block';
            setTimeout(() => {
              item.style.opacity = '1';
              item.style.transform = 'scale(1)';
            }, 50);
          } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.8)';
            setTimeout(() => {
              item.style.display = 'none';
            }, 300);
          }
        });
      });
    });
  }

  // Lightbox Modal Setup
  const lightboxTrigger = document.querySelectorAll('[data-lightbox]');
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  if (lightboxTrigger.length > 0 && lightboxModal && lightboxImg) {
    lightboxTrigger.forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        const imgSrc = trigger.getAttribute('href') || trigger.getAttribute('data-lightbox-src');
        if (imgSrc) {
          lightboxImg.setAttribute('src', imgSrc);
          lightboxModal.style.display = 'flex';
          document.body.style.overflow = 'hidden';
        }
      });
    });

    const closeLightbox = () => {
      lightboxModal.style.display = 'none';
      document.body.style.overflow = 'auto';
    };

    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightbox);
    }
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        closeLightbox();
      }
    });

    // Keyboard support (Escape key close)
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightboxModal.style.display === 'flex') {
        closeLightbox();
      }
    });
  }

  // Interactive Sibling Discount & Package Pricing UI
  const sibCountSelector = document.getElementById('siblingCount');
  const tierSelector = document.getElementById('priceTier');
  const discountTotalEl = document.getElementById('discountPriceDisplay');
  const regFeeDisplayEl = document.getElementById('regFeeDisplay');

  if (sibCountSelector && tierSelector && discountTotalEl) {
    const calculatePricing = () => {
      const basePrices = {
        'starter': 80,
        'performer': 140,
        'all-rounder': 200,
        'advanced': 260
      };

      const tier = tierSelector.value;
      const siblings = parseInt(sibCountSelector.value) || 0;
      
      const base = basePrices[tier] || 80;
      let total = base;
      let discountAmount = 0;

      if (siblings > 0) {
        // 1 sibling = 10% discount on total. 2+ siblings = 15% discount.
        const discountPercentage = siblings === 1 ? 0.10 : 0.15;
        const subtotal = base * (1 + siblings);
        discountAmount = subtotal * discountPercentage;
        total = subtotal - discountAmount;
      }

      discountTotalEl.innerHTML = `$${total.toFixed(0)} <small class="fs-6 text-muted">/ month</small>`;
      if (regFeeDisplayEl) {
        const regFee = 45 + (siblings * 25); // discount registration for siblings
        regFeeDisplayEl.innerText = `$${regFee}`;
      }
    };

    sibCountSelector.addEventListener('change', calculatePricing);
    tierSelector.addEventListener('change', calculatePricing);
    calculatePricing(); // Initialize
  }

  // Form Submission Simulations (Trial Class & Contact)
  const formsToValidate = document.querySelectorAll('.validated-form');
  formsToValidate.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Basic accessibility focus state check
      let isValid = true;
      const requiredInputs = form.querySelectorAll('[required]');
      
      requiredInputs.forEach(input => {
        if (!input.value.trim()) {
          isValid = false;
          input.classList.add('is-invalid');
        } else {
          input.classList.remove('is-invalid');
        }
      });

      if (!isValid) {
        const firstInvalid = form.querySelector('.is-invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // Success Display Override
      const cardBody = form.parentElement;
      const successWrapper = cardBody.querySelector('.form-success-wrapper');
      
      if (successWrapper) {
        form.classList.add('d-none');
        successWrapper.classList.remove('d-none');
        successWrapper.classList.add('scale-in-anim');
        
        // Populate display fields if they exist
        const childNameInput = form.querySelector('#childName');
        const successChildName = successWrapper.querySelector('.success-child-name');
        if (childNameInput && successChildName) {
          successChildName.innerText = childNameInput.value;
        }
      } else {
        alert('Thank you! Your inquiry has been submitted. Our enrollment officer will contact you within 24 hours.');
        form.reset();
      }
    });
  });

  // Newsletter subscribe form simulation
  const newsletterForms = document.querySelectorAll('.newsletter-form');
  newsletterForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = form.querySelector('input[type="email"]');
      if (emailInput && emailInput.value) {
        alert('Thank you for subscribing to our performing arts newsletter!');
        emailInput.value = '';
      }
    });
  });

  // Dynamic Back to Top Button
  const backToTopBtn = document.createElement('button');
  backToTopBtn.id = 'back-to-top';
  backToTopBtn.className = 'back-to-top-btn';
  backToTopBtn.setAttribute('aria-label', 'Back to top');
  backToTopBtn.innerHTML = '<i class="bi bi-arrow-up"></i>';
  document.body.appendChild(backToTopBtn);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // Global Password Visibility Toggle
  const toggleBtns = document.querySelectorAll('.toggle-password-btn');
  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const container = btn.closest('.password-toggle-container');
      if (container) {
        const input = container.querySelector('input');
        const icon = btn.querySelector('i');
        if (input && icon) {
          if (input.type === 'password') {
            input.type = 'text';
            icon.className = 'bi bi-eye-slash';
          } else {
            input.type = 'password';
            icon.className = 'bi bi-eye';
          }
        }
      }
    });
  });
});
