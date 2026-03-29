/* ================================================
   THEWCONVERTS — Main JavaScript
   Scroll animations, nav, FAQ, mobile menu, forms
   ================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initScrollReveal();
  initFAQ();
  initMobileMenu();
  initEmailForm();
  initContactForm();
  initDisclaimers();
  initFilters();
});

/* ---- Sticky Nav ---- */
function initNav() {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;

    if (currentScroll > 60) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }

    lastScroll = currentScroll;
  }, { passive: true });
}

/* ---- Scroll Reveal ---- */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal--visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
    }
  );

  reveals.forEach((el) => observer.observe(el));
}

/* ---- FAQ Accordion ---- */
function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');
  if (!faqItems.length) return;

  faqItems.forEach((item) => {
    const question = item.querySelector('.faq-item__question');

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('faq-item--open');

      // Close all
      faqItems.forEach((i) => i.classList.remove('faq-item--open'));

      // Toggle current
      if (!isOpen) {
        item.classList.add('faq-item--open');
      }
    });
  });
}

/* ---- Mobile Menu ---- */
function initMobileMenu() {
  const toggle = document.querySelector('.nav__toggle');
  const mobile = document.querySelector('.nav__mobile');
  if (!toggle || !mobile) return;

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('nav__toggle--active');
    mobile.classList.toggle('nav__mobile--open');
    document.body.style.overflow = mobile.classList.contains('nav__mobile--open') ? 'hidden' : '';
  });

  // Close on link click
  mobile.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      toggle.classList.remove('nav__toggle--active');
      mobile.classList.remove('nav__mobile--open');
      document.body.style.overflow = '';
    });
  });
}

/* ---- Email Form ---- */
function initEmailForm() {
  const form = document.querySelector('.email-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('.email-form__input');
    const success = form.parentElement.querySelector('.email-form__success');
    
    if (input.value.trim() && input.value.includes('@')) {
      input.value = '';
      if (success) {
        success.classList.add('show');
        setTimeout(() => success.classList.remove('show'), 4000);
      }
    }
  });
}

/* ---- Contact Form ---- */
function initContactForm() {
  const form = document.querySelector('#contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const success = document.querySelector('.form-success');
    
    if (success) {
      form.style.display = 'none';
      success.classList.add('show');
      
      setTimeout(() => {
        form.style.display = '';
        success.classList.remove('show');
        form.reset();
      }, 5000);
    }
  });
}

/* ---- Footer Disclaimers ---- */
function initDisclaimers() {
  const toggle = document.querySelector('.footer__disclaimers-toggle');
  const content = document.querySelector('.footer__disclaimers-content');
  if (!toggle || !content) return;

  toggle.addEventListener('click', () => {
    content.classList.toggle('open');
    const arrow = toggle.querySelector('.arrow');
    if (arrow) {
      arrow.textContent = content.classList.contains('open') ? '−' : '+';
    }
  });
}

/* ---- Shop Filters ---- */
function initFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');
  if (!filterBtns.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      // Update active state
      filterBtns.forEach((b) => b.classList.remove('filter-btn--active'));
      btn.classList.add('filter-btn--active');

      const filter = btn.dataset.filter;

      productCards.forEach((card) => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.style.display = '';
          card.style.animation = 'fadeInUp 0.4s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}
