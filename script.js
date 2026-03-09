/* ============================================================
   SEO EXPERT WEBSITE - JAVASCRIPT
   ============================================================ */

'use strict';

// ============================================================
// PRELOADER
// ============================================================
function hidePreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader || preloader.classList.contains('hidden')) return;
  preloader.classList.add('hidden');
  document.body.style.overflow = '';
  setTimeout(() => { if (typeof triggerAOS === 'function') triggerAOS(); }, 100);
}

// Primary: fire on window.load
window.addEventListener('load', () => { setTimeout(hidePreloader, 1600); });

// Fallback 1: DOMContentLoaded + longer delay
document.addEventListener('DOMContentLoaded', () => { setTimeout(hidePreloader, 3000); });

// Fallback 2: Hard max
setTimeout(hidePreloader, 5000);

// Prevent scroll during preload
document.body.style.overflow = 'hidden';

// ============================================================
// NAVBAR — STICKY + ACTIVE LINKS
// ============================================================
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

function updateNavbar() {
  const scrollY = window.scrollY;

  // Sticky style
  if (scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Active link based on scroll position
  let currentSection = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.offsetHeight;
    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      currentSection = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateNavbar, { passive: true });
updateNavbar();

// ============================================================
// HAMBURGER MENU
// ============================================================
const hamburger = document.getElementById('hamburger');
const navLinksContainer = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinksContainer.classList.toggle('open');
});

// Close menu on link click
navLinksContainer.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinksContainer.classList.remove('open');
  });
});

// Close menu on outside click
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    hamburger.classList.remove('active');
    navLinksContainer.classList.remove('open');
  }
});

// ============================================================
// SMOOTH SCROLL
// ============================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (!target) return;
    e.preventDefault();
    const navHeight = navbar.offsetHeight;
    const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight - 20;
    window.scrollTo({ top: targetPos, behavior: 'smooth' });
  });
});

// ============================================================
// BACK TO TOP BUTTON
// ============================================================
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
}, { passive: true });

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============================================================
// AOS — ANIMATE ON SCROLL
// ============================================================
function triggerAOS() {
  const aosElements = document.querySelectorAll('[data-aos]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay || 0);
        setTimeout(() => {
          entry.target.classList.add('aos-animate');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  aosElements.forEach(el => observer.observe(el));
}

// Also run AOS on DOMContentLoaded for elements visible without scroll
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(triggerAOS, 200);
});

// ============================================================
// COUNTER ANIMATION
// ============================================================
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const suffix = el.dataset.suffix || '';
  const duration = 2000;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);
    el.textContent = current.toLocaleString('ar-SA') + suffix;
    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      el.textContent = target.toLocaleString('ar-SA') + suffix;
    }
  }

  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number').forEach(counter => {
  counterObserver.observe(counter);
});

// ============================================================
// SKILL BARS ANIMATION
// ============================================================
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-fill').forEach(bar => {
        const width = bar.dataset.width;
        setTimeout(() => {
          bar.style.width = width + '%';
        }, 200);
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const aboutSection = document.querySelector('.about-skills');
if (aboutSection) skillObserver.observe(aboutSection);

// ============================================================
// TESTIMONIALS SLIDER
// ============================================================
const sliderTrack = document.getElementById('sliderTrack');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const dotsContainer = document.getElementById('sliderDots');

if (sliderTrack) {
  const cards = sliderTrack.querySelectorAll('.testimonial-card');
  let currentIndex = 0;
  let slidesPerView = getSlidesPerView();
  let totalSlides = Math.ceil(cards.length / slidesPerView);
  let autoplayTimer;

  function getSlidesPerView() {
    if (window.innerWidth <= 640) return 1;
    if (window.innerWidth <= 900) return 2;
    return 3;
  }

  function createDots() {
    dotsContainer.innerHTML = '';
    for (let i = 0; i < totalSlides; i++) {
      const dot = document.createElement('button');
      dot.className = `slider-dot${i === 0 ? ' active' : ''}`;
      dot.setAttribute('aria-label', `الشريحة ${i + 1}`);
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
    }
  }

  function updateDots() {
    dotsContainer.querySelectorAll('.slider-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === currentIndex);
    });
  }

  function goToSlide(index) {
    currentIndex = Math.max(0, Math.min(index, totalSlides - 1));
    const cardWidth = cards[0].offsetWidth + 28; // gap
    sliderTrack.style.transform = `translateX(${currentIndex * slidesPerView * cardWidth}px)`;
    updateDots();
  }

  function nextSlide() {
    if (currentIndex >= totalSlides - 1) {
      goToSlide(0);
    } else {
      goToSlide(currentIndex + 1);
    }
  }

  function prevSlide() {
    if (currentIndex <= 0) {
      goToSlide(totalSlides - 1);
    } else {
      goToSlide(currentIndex - 1);
    }
  }

  function startAutoplay() {
    autoplayTimer = setInterval(nextSlide, 4500);
  }

  function stopAutoplay() {
    clearInterval(autoplayTimer);
  }

  prevBtn.addEventListener('click', () => { prevSlide(); stopAutoplay(); startAutoplay(); });
  nextBtn.addEventListener('click', () => { nextSlide(); stopAutoplay(); startAutoplay(); });

  // Touch/swipe support
  let touchStartX = 0;
  let touchEndX = 0;

  sliderTrack.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  sliderTrack.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
  }, { passive: true });

  // Pause on hover
  sliderTrack.addEventListener('mouseenter', stopAutoplay);
  sliderTrack.addEventListener('mouseleave', startAutoplay);

  // Resize handler
  window.addEventListener('resize', () => {
    const newSlidesPerView = getSlidesPerView();
    if (newSlidesPerView !== slidesPerView) {
      slidesPerView = newSlidesPerView;
      totalSlides = Math.ceil(cards.length / slidesPerView);
      currentIndex = 0;
      createDots();
      goToSlide(0);
    }
  });

  // Init
  createDots();
  startAutoplay();
}

// ============================================================
// MODAL
// ============================================================
const modal = document.getElementById('modal');

function openModal() {
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
  // Focus first input
  setTimeout(() => {
    const firstInput = modal.querySelector('input');
    if (firstInput) firstInput.focus();
  }, 300);
}

function closeModal() {
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

// Close on overlay click
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

// Close on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('active')) {
    closeModal();
  }
});

// Make functions global
window.openModal = openModal;
window.closeModal = closeModal;

// ============================================================
// FORM VALIDATION & WHATSAPP SUBMISSION
// ============================================================
const WHATSAPP_NUMBER = '966570904651';

function validateField(input, errorId, message) {
  const errorEl = document.getElementById(errorId);
  if (!input.value.trim()) {
    input.classList.add('error');
    if (errorEl) errorEl.textContent = message;
    return false;
  }
  input.classList.remove('error');
  if (errorEl) errorEl.textContent = '';
  return true;
}

function validatePhone(input, errorId) {
  const errorEl = document.getElementById(errorId);
  const phoneRegex = /^(05|5|\+9665|009665)[0-9]{8}$/;
  if (!input.value.trim()) {
    input.classList.add('error');
    if (errorEl) errorEl.textContent = 'رقم الهاتف مطلوب';
    return false;
  }
  if (!phoneRegex.test(input.value.replace(/\s/g, ''))) {
    input.classList.add('error');
    if (errorEl) errorEl.textContent = 'أدخل رقم هاتف صحيح (مثال: 0512345678)';
    return false;
  }
  input.classList.remove('error');
  if (errorEl) errorEl.textContent = '';
  return true;
}

function buildWhatsAppMessage(data) {
  const lines = [
    'مرحباً،',
    'أرغب في تحسين موقعي وأطلب عرض سعر.',
    '',
    `الاسم: ${data.name}`,
    data.company ? `الشركة: ${data.company}` : '',
    data.business ? `نوع النشاط: ${data.business}` : '',
    data.website ? `رابط الموقع: ${data.website}` : '',
    `رقم التواصل: ${data.phone}`,
    data.message ? `\nالتفاصيل:\n${data.message}` : '',
  ];
  return lines.filter(Boolean).join('\n');
}

function sendToWhatsApp(message) {
  const encoded = encodeURIComponent(message);
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
  window.open(url, '_blank');
}

// Main Contact Form
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  // Live validation
  contactForm.querySelectorAll('input, select, textarea').forEach(field => {
    field.addEventListener('blur', () => {
      field.classList.remove('error');
      const errorEl = document.getElementById(field.id + 'Error');
      if (errorEl) errorEl.textContent = '';
    });
  });

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name     = document.getElementById('name');
    const company  = document.getElementById('company');
    const business = document.getElementById('business');
    const phone    = document.getElementById('phone');
    const website  = document.getElementById('website');
    const message  = document.getElementById('message');

    let valid = true;
    if (!validateField(name, 'nameError', 'الاسم مطلوب')) valid = false;
    if (!validateField(company, 'companyError', 'اسم الشركة مطلوب')) valid = false;
    if (!validateField(business, 'businessError', 'نوع النشاط مطلوب')) valid = false;
    if (!validatePhone(phone, 'phoneError')) valid = false;
    if (!validateField(message, 'messageError', 'وصف المشكلة مطلوب')) valid = false;

    if (!valid) {
      // Scroll to first error
      const firstError = contactForm.querySelector('.error');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstError.focus();
      }
      return;
    }

    const data = {
      name: name.value.trim(),
      company: company.value.trim(),
      business: business.value,
      phone: phone.value.trim(),
      website: website.value.trim(),
      message: message.value.trim(),
    };

    const waMessage = buildWhatsAppMessage(data);
    sendToWhatsApp(waMessage);

    // Show success feedback
    showSuccessToast('تم إرسال طلبك بنجاح! سيتم تحويلك إلى واتساب.');
    contactForm.reset();
  });
}

// Modal Form
const modalForm = document.getElementById('modalForm');
if (modalForm) {
  modalForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const mName    = document.getElementById('m-name');
    const mPhone   = document.getElementById('m-phone');
    const mWebsite = document.getElementById('m-website');

    let valid = true;
    if (!mName.value.trim()) {
      mName.classList.add('error');
      valid = false;
    } else {
      mName.classList.remove('error');
    }

    if (!mPhone.value.trim()) {
      mPhone.classList.add('error');
      valid = false;
    } else {
      mPhone.classList.remove('error');
    }

    if (!valid) return;

    const data = {
      name: mName.value.trim(),
      phone: mPhone.value.trim(),
      website: mWebsite.value.trim(),
      message: 'طلب تحليل مجاني للموقع',
    };

    const waMessage = buildWhatsAppMessage(data);
    sendToWhatsApp(waMessage);
    closeModal();
    showSuccessToast('تم إرسال طلبك! سيتم تحويلك إلى واتساب.');
    modalForm.reset();
  });
}

// ============================================================
// SUCCESS TOAST NOTIFICATION
// ============================================================
function showSuccessToast(message) {
  // Remove existing toast
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <div class="toast-inner">
      <div class="toast-icon"><i class="fas fa-check-circle"></i></div>
      <span>${message}</span>
    </div>
  `;

  // Inject toast styles if not already present
  if (!document.getElementById('toast-styles')) {
    const style = document.createElement('style');
    style.id = 'toast-styles';
    style.textContent = `
      .toast {
        position: fixed;
        top: 100px;
        left: 50%;
        transform: translateX(-50%) translateY(-20px);
        z-index: 3000;
        opacity: 0;
        transition: all 0.4s cubic-bezier(0.4,0,0.2,1);
        pointer-events: none;
      }
      .toast.show {
        opacity: 1;
        transform: translateX(-50%) translateY(0);
      }
      .toast-inner {
        background: #1a2744;
        color: #fff;
        padding: 16px 24px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        gap: 12px;
        font-family: 'Cairo', sans-serif;
        font-size: 0.95rem;
        font-weight: 600;
        box-shadow: 0 20px 60px rgba(0,0,0,0.3);
        border: 1px solid rgba(250,204,21,0.3);
        white-space: nowrap;
      }
      .toast-icon { color: #22C55E; font-size: 1.2rem; }
    `;
    document.head.appendChild(style);
  }

  document.body.appendChild(toast);
  requestAnimationFrame(() => {
    requestAnimationFrame(() => toast.classList.add('show'));
  });

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 4000);
}

// ============================================================
// TYPING EFFECT — HERO TITLE
// ============================================================
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
  // Add blinking cursor effect to last line
  const lines = heroTitle.innerHTML;
  // Already set in HTML, just add animation class
  heroTitle.style.opacity = '0';
  heroTitle.style.transform = 'translateY(20px)';
  heroTitle.style.transition = 'opacity 0.8s ease 0.5s, transform 0.8s ease 0.5s';
  setTimeout(() => {
    heroTitle.style.opacity = '1';
    heroTitle.style.transform = 'translateY(0)';
  }, 1700);
}

// ============================================================
// FLOATING BADGES PARALLAX
// ============================================================
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const badges = document.querySelectorAll('.float-badge');
  badges.forEach((badge, i) => {
    const speed = 0.05 + i * 0.02;
    badge.style.transform = `translateY(${scrollY * speed}px)`;
  });
}, { passive: true });

// ============================================================
// SERVICE CARDS — HOVER RIPPLE EFFECT
// ============================================================
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty('--mouse-x', `${x}%`);
    card.style.setProperty('--mouse-y', `${y}%`);
  });
});

// ============================================================
// GOOGLE SEARCH MOCKUP — TYPING ANIMATION
// ============================================================
const searchBarText = document.querySelector('.google-search-bar span');
if (searchBarText) {
  const queries = [
    'خبير SEO في السعودية',
    'تحسين محركات البحث',
    'تصدر نتائج Google',
    'شركة SEO الرياض',
  ];
  let queryIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingTimer;

  function typeEffect() {
    const currentQuery = queries[queryIndex];

    if (!isDeleting) {
      searchBarText.textContent = currentQuery.substring(0, charIndex + 1);
      charIndex++;
      if (charIndex === currentQuery.length) {
        isDeleting = true;
        typingTimer = setTimeout(typeEffect, 2000);
        return;
      }
    } else {
      searchBarText.textContent = currentQuery.substring(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        isDeleting = false;
        queryIndex = (queryIndex + 1) % queries.length;
      }
    }

    const speed = isDeleting ? 60 : 100;
    typingTimer = setTimeout(typeEffect, speed);
  }

  setTimeout(typeEffect, 2500);
}

// ============================================================
// RESULT TOP — PULSE ANIMATION
// ============================================================
const resultTop = document.querySelector('.result-top');
if (resultTop) {
  setInterval(() => {
    resultTop.style.boxShadow = '0 0 0 3px rgba(30,64,175,0.3)';
    setTimeout(() => {
      resultTop.style.boxShadow = '';
    }, 600);
  }, 3000);
}

// ============================================================
// LAZY LOADING IMAGES (Performance)
// ============================================================
if ('loading' in HTMLImageElement.prototype) {
  document.querySelectorAll('img[loading="lazy"]').forEach(img => {
    img.src = img.dataset.src || img.src;
  });
} else {
  // Fallback for browsers that don't support lazy loading
  const lazyImages = document.querySelectorAll('img[data-src]');
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.src = entry.target.dataset.src;
        imageObserver.unobserve(entry.target);
      }
    });
  });
  lazyImages.forEach(img => imageObserver.observe(img));
}

// ============================================================
// ACTIVE NAV HIGHLIGHT ON CLICK
// ============================================================
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  });
});

// ============================================================
// STATS SECTION — PROGRESS RING ANIMATION (Visual Enhancement)
// ============================================================
function addStatCardGlow() {
  const statCards = document.querySelectorAll('.stat-card');
  statCards.forEach((card, i) => {
    card.addEventListener('mouseenter', () => {
      card.style.borderColor = 'rgba(250,204,21,0.4)';
      card.style.boxShadow = '0 0 30px rgba(250,204,21,0.15)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.borderColor = '';
      card.style.boxShadow = '';
    });
  });
}
addStatCardGlow();

// ============================================================
// BLOG CARDS — READ MORE INTERACTION
// ============================================================
document.querySelectorAll('.blog-link').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    showSuccessToast('المقال قيد الإعداد — ترقبوا المحتوى قريباً!');
  });
});

// ============================================================
// KEYBOARD ACCESSIBILITY
// ============================================================
document.querySelectorAll('.service-card, .case-card, .stat-card').forEach(card => {
  card.setAttribute('tabindex', '0');
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const link = card.querySelector('a');
      if (link) link.click();
    }
  });
});

// ============================================================
// PERFORMANCE: DEBOUNCE SCROLL EVENTS
// ============================================================
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}


// ============================================================
// LANGUAGE TOGGLE — ARABIC / ENGLISH
// ============================================================
let currentLang = 'ar';

function applyLang(lang) {
  const isEN = lang === 'en';

  // HTML direction and font
  document.documentElement.lang = isEN ? 'en' : 'ar';
  document.documentElement.dir  = isEN ? 'ltr' : 'rtl';
  document.body.classList.toggle('lang-en', isEN);

  // Page title
  document.title = isEN
    ? 'SEO Expert | We Rank Your Website on Google Page 1'
    : 'خبير SEO | نرفع موقعك للصفحة الأولى في Google';

  // Update lang button label
  const lbl = document.getElementById('langLabel');
  if (lbl) lbl.textContent = isEN ? 'عربي' : 'EN';

  // Translate all elements with data-ar / data-en
  document.querySelectorAll('[data-ar]').forEach(el => {
    const val = isEN ? el.dataset.en : el.dataset.ar;
    if (val !== undefined) el.textContent = val;
  });

  // Translate nav links (they use textContent)
  document.querySelectorAll('.nav-link[data-ar]').forEach(el => {
    el.textContent = isEN ? el.dataset.en : el.dataset.ar;
  });

  // Translate input placeholders
  document.querySelectorAll('[data-ar-ph]').forEach(el => {
    el.placeholder = isEN ? el.dataset.enPh : el.dataset.arPh;
  });

  // Logo text — keep SEO in English always
  document.querySelectorAll('.logo-text').forEach(el => {
    el.innerHTML = isEN
      ? 'SEO <span class="gold">Expert</span>'
      : 'خبير <span class="gold">SEO</span>';
  });

  // Typing animation queries
  if (window._typingQueries) {
    window._typingQueries.ar = [
      'خبير SEO في السعودية',
      'تحسين محركات البحث',
      'تصدر نتائج Google',
      'شركة SEO الرياض',
    ];
    window._typingQueries.en = [
      'SEO Expert in Saudi Arabia',
      'Search Engine Optimization',
      'Rank #1 on Google',
      'Best SEO Company Riyadh',
    ];
  }
}

function toggleLang() {
  currentLang = currentLang === 'ar' ? 'en' : 'ar';
  applyLang(currentLang);
  try { localStorage.setItem('seoLang', currentLang); } catch(e) {}
}
window.toggleLang = toggleLang;

// Restore saved language
document.addEventListener('DOMContentLoaded', () => {
  try {
    const saved = localStorage.getItem('seoLang');
    if (saved === 'en') { currentLang = 'en'; applyLang('en'); }
  } catch(e) {}
});
