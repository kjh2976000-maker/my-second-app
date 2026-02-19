/* ===================================================
   바른몸 정형외과 — 메인 인터랙션 스크립트
   =================================================== */

(function () {
  'use strict';

  /* ---- 1. Header Scroll Effect ---- */
  const header = document.getElementById('site-header');
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---- 2. Mobile Hamburger Menu ---- */
  const hamburger = document.getElementById('hamburger');
  const mainNav = document.getElementById('main-nav');
  if (hamburger && mainNav) {
    hamburger.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', isOpen);
      hamburger.classList.toggle('active', isOpen);
      // Animate hamburger lines
      const spans = hamburger.querySelectorAll('span');
      if (isOpen) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      }
    });
    // Close nav on outside click
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !mainNav.contains(e.target)) {
        mainNav.classList.remove('open');
        hamburger.classList.remove('active');
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      }
    });
  }

  /* ---- 3. Smooth Scroll for Anchor Links ---- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const headerH = header ? header.offsetHeight : 72;
        const top = target.getBoundingClientRect().top + window.scrollY - headerH - 16;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ---- 4. Intersection Observer – Fade-in Animations ---- */
  const style = document.createElement('style');
  style.textContent = `
    .fade-in { opacity: 0; transform: translateY(24px); transition: opacity 0.55s ease, transform 0.55s ease; }
    .fade-in.visible { opacity: 1; transform: translateY(0); }
    .fade-in-delay-1 { transition-delay: 0.1s; }
    .fade-in-delay-2 { transition-delay: 0.2s; }
    .fade-in-delay-3 { transition-delay: 0.3s; }
    .fade-in-delay-4 { transition-delay: 0.4s; }
    .fade-in-delay-5 { transition-delay: 0.5s; }
  `;
  document.head.appendChild(style);

  // Attach fade-in class to target elements
  const fadeSelectors = [
    '.pain-card', '.step-card', '.trust-card',
    '.case-card', '.review-card', '.case-main-card',
    '.review-full-card', '.method-card', '.therapy-photo-card',
    '.philosophy-card', '.promise-item', '.facility-card',
    '.who-card', '.contact-method-card', '.quick-cta-card'
  ];
  fadeSelectors.forEach(sel => {
    document.querySelectorAll(sel).forEach((el, i) => {
      el.classList.add('fade-in');
      if (i % 5 === 1) el.classList.add('fade-in-delay-1');
      else if (i % 5 === 2) el.classList.add('fade-in-delay-2');
      else if (i % 5 === 3) el.classList.add('fade-in-delay-3');
      else if (i % 5 === 4) el.classList.add('fade-in-delay-4');
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  /* ---- 5. Counter Animation (Stats) ---- */
  const animateCounter = (el, target, suffix = '', duration = 1600) => {
    const start = performance.now();
    const isFloat = target % 1 !== 0;
    const update = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = eased * target;
      el.textContent = isFloat ? value.toFixed(1) + suffix : Math.floor(value) + suffix;
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = (isFloat ? target.toFixed(1) : target) + suffix;
    };
    requestAnimationFrame(update);
  };

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.stat-num').forEach(el => {
          const text = el.textContent;
          const num = parseFloat(text.replace(/[^0-9.]/g, ''));
          const suffix = text.replace(/[0-9.]/g, '');
          animateCounter(el, num, suffix);
        });
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  const statsEl = document.querySelector('.hero-stats');
  if (statsEl) statsObserver.observe(statsEl);

  /* ---- 6. Program Page: Filter Buttons ---- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  if (filterBtns.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', function () {
        filterBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        // In a real implementation, filter cards here
      });
    });
  }

  /* ---- 7. Program Page: Nav Active on Scroll ---- */
  const programNavLinks = document.querySelectorAll('.program-nav-link');
  if (programNavLinks.length) {
    const sections = ['#back', '#neck', '#knee', '#sports', '#manual', '#rehab']
      .map(id => document.querySelector(id))
      .filter(Boolean);

    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          programNavLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
          });
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });

    sections.forEach(s => navObserver.observe(s));
  }

  /* ---- 8. Hero Background Image Load Reveal ---- */
  const heroBgImg = document.querySelector('.hero-bg-img');
  if (heroBgImg) {
    heroBgImg.addEventListener('load', () => {
      heroBgImg.style.display = 'block';
      heroBgImg.style.opacity = '0';
      setTimeout(() => {
        heroBgImg.style.transition = 'opacity 1s ease';
        heroBgImg.style.opacity = '0.2';
      }, 50);
    });
  }

  /* ---- 9. Form Phone Number Formatting ---- */
  const phoneInput = document.getElementById('phone');
  if (phoneInput) {
    phoneInput.addEventListener('input', function () {
      let val = this.value.replace(/\D/g, '');
      if (val.length <= 3) {
        this.value = val;
      } else if (val.length <= 7) {
        this.value = val.slice(0, 3) + '-' + val.slice(3);
      } else {
        this.value = val.slice(0, 3) + '-' + val.slice(3, 7) + '-' + val.slice(7, 11);
      }
    });
  }

  /* ---- 10. Floating CTA visibility ---- */
  const floatingCta = document.querySelector('.floating-cta');
  if (floatingCta) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        floatingCta.style.opacity = '1';
        floatingCta.style.pointerEvents = 'all';
      } else {
        floatingCta.style.opacity = '0';
        floatingCta.style.pointerEvents = 'none';
      }
    }, { passive: true });
    floatingCta.style.opacity = '0';
    floatingCta.style.transition = 'opacity 0.3s ease';
    floatingCta.style.pointerEvents = 'none';
  }

})();
