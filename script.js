/* ============================================================
   script.js — Navya Chirala Portfolio
   Features: typing animation, scroll reveal, form validation,
   navbar scroll, hamburger menu, skill bars animation
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* -------- NAVBAR: scroll state + hamburger -------- */
  const nav = document.querySelector('nav');
  const hamburger = document.querySelector('.nav-hamburger');
  const navLinks = document.querySelector('.nav-links');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  });

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('mobile-open');
    });

    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('mobile-open');
      });
    });
  }

  /* -------- ACTIVE NAV LINK -------- */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  /* -------- TYPING ANIMATION -------- */
  const typingEl = document.querySelector('.typing-text');
  if (typingEl) {
    const phrases = ['Frontend Developer', 'AI Enthusiast', 'Tech Explorer', 'Problem Solver'];
    let phraseIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let pauseTimer = null;

    function typeNext() {
      const current = phrases[phraseIdx];

      if (!deleting) {
        charIdx++;
        typingEl.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          pauseTimer = setTimeout(typeNext, 2000);
          return;
        }
      } else {
        charIdx--;
        typingEl.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
        }
      }
      const speed = deleting ? 40 : 80;
      setTimeout(typeNext, speed);
    }

    setTimeout(typeNext, 1000);
  }

  /* -------- SCROLL REVEAL -------- */
  const revealEls = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => observer.observe(el));

  /* -------- SKILL BARS -------- */
  const skillBars = document.querySelectorAll('.skill-bar-fill');

  if (skillBars.length) {
    const barObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const width = bar.getAttribute('data-width');
          bar.style.setProperty('--width', width);
          setTimeout(() => bar.classList.add('animated'), 50);
          barObserver.unobserve(bar);
        }
      });
    }, { threshold: 0.3 });

    skillBars.forEach(bar => barObserver.observe(bar));
  }

  /* -------- CONTACT FORM VALIDATION -------- */
  const form = document.querySelector('.contact-form');
  if (form) {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const msgInput = document.getElementById('message');
    const successDiv = document.querySelector('.form-success');

    function showError(input, msg) {
      const err = document.getElementById(input.id + '-error');
      if (err) {
        err.textContent = msg;
        err.classList.add('visible');
      }
      input.style.borderColor = '#ff4d6d';
    }

    function clearError(input) {
      const err = document.getElementById(input.id + '-error');
      if (err) err.classList.remove('visible');
      input.style.borderColor = '';
    }

    [nameInput, emailInput, msgInput].forEach(input => {
      if (input) input.addEventListener('input', () => clearError(input));
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      if (!nameInput.value.trim()) {
        showError(nameInput, 'Name is required');
        valid = false;
      }

      if (!emailInput.value.trim()) {
        showError(emailInput, 'Email is required');
        valid = false;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
        showError(emailInput, 'Please enter a valid email');
        valid = false;
      }

      if (!msgInput.value.trim() || msgInput.value.trim().length < 10) {
        showError(msgInput, 'Message must be at least 10 characters');
        valid = false;
      }

      if (valid) {
        const btn = form.querySelector('[type="submit"]');
        btn.textContent = 'Sending...';
        btn.disabled = true;

        setTimeout(() => {
          form.style.display = 'none';
          if (successDiv) successDiv.classList.add('visible');
        }, 1500);
      }
    });
  }

  /* -------- BUTTON GLOW on click -------- */
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const ripple = document.createElement('span');
      const rect = btn.getBoundingClientRect();
      ripple.style.cssText = `
        position:absolute;left:${e.clientX-rect.left}px;top:${e.clientY-rect.top}px;
        width:0;height:0;border-radius:50%;
        background:rgba(0,255,136,0.3);transform:translate(-50%,-50%);
        animation:ripple 0.5s ease-out forwards;pointer-events:none;
      `;
      const style = document.createElement('style');
      style.textContent = `@keyframes ripple{to{width:200px;height:200px;opacity:0}}`;
      document.head.appendChild(style);
      btn.style.position = 'relative';
      btn.style.overflow = 'hidden';
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 500);
    });
  });

});
