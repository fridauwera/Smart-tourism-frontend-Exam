/* ===== VISIT RWANDA PRO — MAIN SCRIPT =====
   Features: hamburger, dark mode, slider, form validation,
   modals, FAQ accordion, testimonials, back-to-top,
   scroll animations, destination filter, dynamic greeting
*/

document.addEventListener('DOMContentLoaded', () => {

  /* ===================================

     2. DYNAMIC GREETING (time-based)
  =================================== */
  const greetingEl = document.getElementById('dynamic-greeting');
  if (greetingEl) {
    const hour = new Date().getHours();
    let greeting, emoji;
    if (hour < 12)      { greeting = 'Good Morning'; emoji = '<i class="fa fa-sun"></i>'; }
    else if (hour < 17) { greeting = 'Good Afternoon'; emoji = '<i class="fa fa-tree"></i>'; }
    else if (hour < 20) { greeting = 'Good Evening'; emoji = '<i class="fa fa-moon"></i>'; }
    else                { greeting = 'Good Night'; emoji = '<i class="fa fa-star"></i>'; }
    greetingEl.innerHTML = `${emoji} <strong>${greeting}!</strong> Welcome to Visit Rwanda Pro — Africa's Hidden Gem awaits you.`;
  }

  /* ===================================
     3. DARK / LIGHT MODE TOGGLE
  =================================== */
  const themeToggle = document.querySelectorAll('.theme-toggle');
  const savedTheme = localStorage.getItem('rwandaTheme') || 'light';
  document.documentElement.dataset.theme = savedTheme;
  updateThemeIcons(savedTheme);

  themeToggle.forEach(btn => {
    btn.addEventListener('click', () => {
      const current = document.documentElement.dataset.theme;
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      localStorage.setItem('rwandaTheme', next);
      updateThemeIcons(next);
    });
  });

  /* ===================================
     4. NAVIGATION TIME DISPLAY
  =================================== */
  const nav = document.querySelector('nav');
  if (nav) {
    const navActions = nav.querySelector('.nav-actions');
    const timeDisplay = document.createElement('div');
    timeDisplay.id = 'nav-time';
    timeDisplay.style.cssText = 'font-size: 0.9rem; color: var(--gold); font-weight: 600; margin-right: 15px;';
    if (navActions) {
      nav.insertBefore(timeDisplay, navActions);
    } else {
      nav.appendChild(timeDisplay);
    }

    function updateNavTime() {
      const now = new Date();
      const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      timeDisplay.textContent = timeString;
    }

    updateNavTime();
    setInterval(updateNavTime, 1000);
  }

  function updateThemeIcons(theme) {
    themeToggle.forEach(btn => { btn.innerHTML = theme === 'dark' ? '<i class="fa fa-sun"></i>' : '<i class="fa fa-moon"></i>'; });
  }

  /* ===================================
     4. HAMBURGER MENU
  =================================== */
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const open = hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', open);
    });
    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
      });
    });
  }

  /* ===================================
     5. HIGHLIGHT ACTIVE NAV LINK
  =================================== */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ===================================
     6. HERO SLIDER
  =================================== */
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  let currentSlide = 0, sliderTimer;

  function goToSlide(n) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide]?.classList.remove('active');
    currentSlide = (n + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide]?.classList.add('active');
  }

  function startSlider() {
    sliderTimer = setInterval(() => goToSlide(currentSlide + 1), 5000);
  }

  if (slides.length) {
    slides[0].classList.add('active');
    dots[0]?.classList.add('active');
    startSlider();

    document.querySelector('.slide-prev')?.addEventListener('click', () => {
      clearInterval(sliderTimer); goToSlide(currentSlide - 1); startSlider();
    });
    document.querySelector('.slide-next')?.addEventListener('click', () => {
      clearInterval(sliderTimer); goToSlide(currentSlide + 1); startSlider();
    });
    dots.forEach((dot, i) => dot.addEventListener('click', () => {
      clearInterval(sliderTimer); goToSlide(i); startSlider();
    }));
  }

  /* ===================================
     7. TESTIMONIALS SLIDER
  =================================== */
  const testTrack = document.querySelector('.testimonials-track');
  const testimonials = document.querySelectorAll('.testimonial');
  let testIndex = 0;

  if (testTrack && testimonials.length) {
    function nextTestimonial() {
      testIndex = (testIndex + 1) % testimonials.length;
      testTrack.style.transform = `translateX(-${testIndex * 100}%)`;
    }
    setInterval(nextTestimonial, 4500);
    document.querySelector('.test-prev')?.addEventListener('click', () => {
      testIndex = (testIndex - 1 + testimonials.length) % testimonials.length;
      testTrack.style.transform = `translateX(-${testIndex * 100}%)`;
    });
    document.querySelector('.test-next')?.addEventListener('click', () => {
      nextTestimonial();
    });
  }

  /* ===================================
     8. FAQ ACCORDION
  =================================== */
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ===================================
     9. DESTINATION FILTER
  =================================== */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const destCards = document.querySelectorAll('.dest-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      destCards.forEach(card => {
        const regions = card.dataset.region || '';
        const activities = card.dataset.activity || '';
        const match = filter === 'all' ||
          regions.includes(filter) || activities.includes(filter);
        card.style.display = match ? '' : 'none';
        if (match) { card.style.opacity = '0'; setTimeout(() => { card.style.opacity = '1'; card.style.transition = 'opacity 0.3s ease'; }, 10); }
      });
    });
  });

  /* ===================================
     10. MODALS
  =================================== */
  const modalOverlay = document.getElementById('dest-modal');
  const modalClose = document.querySelector('.modal-close');

  document.querySelectorAll('[data-modal]').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const data = trigger.dataset;
      if (modalOverlay) {
        modalOverlay.querySelector('.modal-img img').src = data.img || '';
        modalOverlay.querySelector('.modal-body h2').textContent = data.title || '';
        modalOverlay.querySelector('.modal-desc').textContent = data.desc || '';
        const tagsEl = modalOverlay.querySelector('.modal-tags');
        tagsEl.innerHTML = (data.tags || '').split(',').map(t =>
          `<span class="modal-tag">${t.trim()}</span>`).join('');
        modalOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  function closeModal() {
    modalOverlay?.classList.remove('open');
    document.body.style.overflow = '';
  }

  modalClose?.addEventListener('click', closeModal);
  modalOverlay?.addEventListener('click', e => { if (e.target === modalOverlay) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  /* ===================================
     11. GALLERY LIGHTBOX
  =================================== */
  const lightbox = document.getElementById('lightbox');
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (lightbox && img) {
        lightbox.querySelector('img').src = img.src;
        lightbox.querySelector('.lb-caption').textContent = img.alt || '';
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
    });
  });
  document.querySelector('.lb-close')?.addEventListener('click', () => {
    lightbox?.classList.remove('open');
    document.body.style.overflow = '';
  });
  lightbox?.addEventListener('click', e => {
    if (e.target === lightbox) { lightbox.classList.remove('open'); document.body.style.overflow = ''; }
  });

  /* ===================================
     12. CONTACT FORM VALIDATION
  =================================== */
  const contactForm = document.getElementById('booking-form');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      let isValid = true;

      contactForm.querySelectorAll('[required]').forEach(field => {
        const group = field.closest('.form-group');
        const errorEl = group?.querySelector('.error');
        let valid = field.value.trim() !== '';

        if (field.type === 'email' && valid) {
          valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value);
          if (errorEl && !valid) errorEl.textContent = 'Please enter a valid email address.';
        }
        if (field.name === 'phone' && valid) {
          valid = /^[\d\s+\-()]{7,15}$/.test(field.value);
          if (errorEl && !valid) errorEl.textContent = 'Please enter a valid phone number.';
        }

        if (group) {
          group.classList.toggle('invalid', !valid);
          group.classList.toggle('valid', valid);
        }
        if (!valid) isValid = false;
      });

      if (isValid) {
        showNotification('🎉 Booking request sent! We\'ll contact you soon.');
        contactForm.reset();
        contactForm.querySelectorAll('.form-group').forEach(g => g.classList.remove('valid', 'invalid'));
      }
    });

    // Live validation feedback
    contactForm.querySelectorAll('input, select, textarea').forEach(field => {
      field.addEventListener('blur', () => {
        const group = field.closest('.form-group');
        if (field.required) {
          const valid = field.value.trim() !== '';
          group?.classList.toggle('invalid', !valid);
          group?.classList.toggle('valid', valid);
        }
      });
    });
  }

  /* ===================================
     13. BACK TO TOP
  =================================== */
  const backToTop = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    backToTop?.classList.toggle('visible', window.scrollY > 400);
  });
  backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ===================================
     14. SCROLL FADE-IN ANIMATIONS
  =================================== */
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right').forEach(el => observer.observe(el));

  /* ===================================
     15. NOTIFICATION HELPER
  =================================== */
  function showNotification(msg) {
    const notif = document.getElementById('notification');
    if (!notif) return;
    notif.textContent = msg;
    notif.classList.add('show');
    setTimeout(() => notif.classList.remove('show'), 4000);
  }

  window.showNotification = showNotification; // expose globally

});
