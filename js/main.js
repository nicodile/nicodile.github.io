/* ========================================
   MARAMA — Main JavaScript
   ======================================== */

// ========================================
// Mobile Navigation
// ========================================

(function() {
  const navToggle = document.querySelector('.nav__toggle');
  const navList = document.querySelector('.nav__list');
  const navLinks = document.querySelectorAll('.nav__link');
  const body = document.body;
  
  if (!navToggle || !navList) return;
  
  function openMenu() {
    navToggle.setAttribute('aria-expanded', 'true');
    navList.classList.add('nav__list--open');
    body.classList.add('nav-open');
  }
  
  function closeMenu() {
    navToggle.setAttribute('aria-expanded', 'false');
    navList.classList.remove('nav__list--open');
    body.classList.remove('nav-open');
  }
  
  function toggleMenu() {
    const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
    isExpanded ? closeMenu() : openMenu();
  }
  
  navToggle.addEventListener('click', toggleMenu);
  
  // Close menu when clicking a link
  navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });
  
  // Close menu on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      navToggle.focus();
    }
  });
  
  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (navToggle.getAttribute('aria-expanded') === 'true' && 
        !navToggle.contains(e.target) && 
        !navList.contains(e.target)) {
      closeMenu();
    }
  });
})();

// ========================================
// Smooth Scroll for Anchor Links
// ========================================

(function() {
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  
  anchorLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#') return;
      
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
        
        // Update URL without scrolling
        history.pushState(null, '', href);
        
        // Focus target for accessibility
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
    });
  });
})();

// ========================================
// Lightbox Gallery
// ========================================

(function() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = lightbox.querySelector('.lightbox__image');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = lightbox.querySelector('.lightbox__close');
  const lightboxPrev = lightbox.querySelector('.lightbox__nav--prev');
  const lightboxNext = lightbox.querySelector('.lightbox__nav--next');
  
  const portfolioImages = document.querySelectorAll('.portfolio__image');
  let currentIndex = 0;
  let imageData = [];
  
  // Build image data array
  portfolioImages.forEach((img, index) => {
    const item = img.closest('.portfolio__item');
    const category = item?.querySelector('.portfolio__category')?.textContent || '';
    const title = item?.querySelector('.portfolio__title')?.textContent || '';
    
    imageData.push({
      src: img.src,
      alt: img.alt,
      caption: category && title ? `${category} — ${title}` : (title || category || '')
    });
  });
  
  function openLightbox(index) {
    if (imageData.length === 0) return;
    
    currentIndex = index;
    updateLightbox();
    lightbox.hidden = false;
    // Force reflow for animation
    lightbox.offsetHeight;
    lightbox.classList.add('lightbox--open');
    body.classList.add('nav-open'); // Reuse nav-open for body lock
    lightboxClose.focus();
    
    // Trap focus
    document.addEventListener('keydown', handleKeydown);
  }
  
  function closeLightbox() {
    lightbox.classList.remove('lightbox--open');
    body.classList.remove('nav-open');
    document.removeEventListener('keydown', handleKeydown);
    
    // Wait for transition
    setTimeout(() => {
      lightbox.hidden = true;
    }, 250);
  }
  
  function updateLightbox() {
    const data = imageData[currentIndex];
    lightboxImage.src = data.src;
    lightboxImage.alt = data.alt;
    lightboxCaption.textContent = data.caption;
  }
  
  function showPrev() {
    currentIndex = (currentIndex - 1 + imageData.length) % imageData.length;
    updateLightbox();
  }
  
  function showNext() {
    currentIndex = (currentIndex + 1) % imageData.length;
    updateLightbox();
  }
  
  function handleKeydown(e) {
    switch (e.key) {
      case 'Escape':
        closeLightbox();
        break;
      case 'ArrowLeft':
        showPrev();
        break;
      case 'ArrowRight':
        showNext();
        break;
      case 'Tab':
        // Trap focus within lightbox
        const focusableElements = lightbox.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        
        if (e.shiftKey && document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
        break;
    }
  }
  
  // Attach click handlers to portfolio images
  portfolioImages.forEach((img, index) => {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', () => openLightbox(index));
    img.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(index);
      }
    });
    // Make keyboard accessible
    img.setAttribute('tabindex', '0');
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', `Ver imagen en grande: ${img.alt || 'trabajo realizado'}`);
  });
  
  // Lightbox controls
  lightboxClose.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', showPrev);
  lightboxNext.addEventListener('click', showNext);
  
  // Click outside image to close
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });
  
  // Swipe support for mobile
  let touchStartX = 0;
  
  lightbox.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  
  lightbox.addEventListener('touchend', (e) => {
    const touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > 50) {
      diff > 0 ? showNext() : showPrev();
    }
  }, { passive: true });
})();

// ========================================
// Header Scroll Effect
// ========================================

(function() {
  const header = document.querySelector('.header');
  let lastScrollY = window.scrollY;
  
  function handleScroll() {
    const currentScrollY = window.scrollY;
    
    if (currentScrollY > 100) {
      header.style.backgroundColor = 'rgba(23, 25, 27, 0.98)';
      header.style.boxShadow = 'var(--shadow-md)';
    } else {
      header.style.backgroundColor = 'rgba(23, 25, 27, 0.95)';
      header.style.boxShadow = 'none';
    }
    
    lastScrollY = currentScrollY;
  }
  
  window.addEventListener('scroll', handleScroll, { passive: true });
})();

// ========================================
// Intersection Observer for Animations
// ========================================

(function() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;
  
  const animatedElements = document.querySelectorAll(
    '.service-card, .portfolio__item, .about__text, .about__image, .process__step, .contact__info, .contact__cta'
  );
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
})();

// ========================================
// Active Navigation Link on Scroll
// ========================================

(function() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, {
    rootMargin: '-50% 0px -50% 0px',
    threshold: 0
  });
  
  sections.forEach(section => observer.observe(section));
})();

// ========================================
// Lazy Loading Fallback (for older browsers)
// ========================================

(function() {
  if ('loading' in HTMLImageElement.prototype) return;
  
  const lazyImages = document.querySelectorAll('img[loading="lazy"]');
  
  const lazyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src || img.src;
        img.removeAttribute('loading');
        lazyObserver.unobserve(img);
      }
    });
  });
  
  lazyImages.forEach(img => lazyObserver.observe(img));
})();

console.log('MARAMA website loaded successfully');