/* ============================================
   AMAL ALI HASSAN — PORTFOLIO INTERACTIONS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initSmoothScroll();
  initTypingEffect();
  initScrollAnimations();
  initNavigationHighlight();
  initHoverEffects();
  initProjectCards();
  initStatCounters();
});

/* ─── SMOOTH SCROLL ─── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const offset = 80;
        const position = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({
          top: position,
          behavior: 'smooth'
        });
      }
    });
  });
}

/* ─── TYPING EFFECT FOR HERO ─── */
function initTypingEffect() {
  const roles = [
    'Junior Software Engineer',
    'Backend Developer',
    'Python & TypeScript Enthusiast',
    'Quality-Focused Engineer'
  ];

  const typingElement = document.querySelector('.hero-label');
  if (!typingElement) return;

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 80;
  let pauseDuration = 2000;

  function type() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typingElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 40;
    } else {
      typingElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 80;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      typingSpeed = pauseDuration;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 400;
    }

    setTimeout(type, typingSpeed);
  }

  // Start typing after a short delay
  setTimeout(type, 1500);
}

/* ─── SCROLL REVEAL ANIMATIONS ─── */
function initScrollAnimations() {
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -80px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Elements to animate
  const animateElements = [
    '.skill-group',
    '.exp-item',
    '.project-card',
    '.edu-block',
    '.contact-link',
    '.contact-quote'
  ];

  animateElements.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, index) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${index * 80}ms`;
      observer.observe(el);
    });
  });

  // Add CSS for reveal animations
  addRevealStyles();
}

function addRevealStyles() {
  const style = document.createElement('style');
  style.textContent = `
    .reveal {
      opacity: 0;
      transform: translateY(30px);
      transition: opacity 0.7s cubic-bezier(0.4, 0, 0.2, 1),
                  transform 0.7s cubic-bezier(0.4, 0, 0.2, 1);
    }
    .reveal.revealed {
      opacity: 1;
      transform: translateY(0);
    }
    .reveal:hover {
      transform: translateY(-4px);
      transition: transform 0.3s ease;
    }
  `;
  document.head.appendChild(style);
}

/* ─── NAVIGATION HIGHLIGHT ON SCROLL ─── */
function initNavigationHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const observerOptions = {
    root: null,
    rootMargin: '-50% 0px -50% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));

  // Add active styles
  const style = document.createElement('style');
  style.textContent = `
    .nav-links a.active {
      color: var(--accent) !important;
    }
    .nav-links a {
      position: relative;
    }
    .nav-links a::after {
      content: '';
      position: absolute;
      bottom: -4px;
      left: 0;
      width: 0;
      height: 1px;
      background: var(--accent);
      transition: width 0.3s ease;
    }
    .nav-links a:hover::after,
    .nav-links a.active::after {
      width: 100%;
    }
  `;
  document.head.appendChild(style);
}

/* ─── ENHANCED HOVER EFFECTS ─── */
function initHoverEffects() {
  // Add magnetic effect to buttons
  document.querySelectorAll('.btn-primary, .btn-outline').forEach(btn => {
    btn.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-2px)';
    });
    btn.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
    });
  });

  // Project cards tilt effect
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', function(e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;

      this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', function() {
      this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
  });

  // Skill tags pop effect
  document.querySelectorAll('.tag, .tech-tag').forEach(tag => {
    tag.addEventListener('mouseenter', function() {
      this.style.transform = 'scale(1.05)';
      this.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
    });
    tag.addEventListener('mouseleave', function() {
      this.style.transform = 'scale(1)';
      this.style.boxShadow = 'none';
    });
  });

  // Contact links highlight
  document.querySelectorAll('.contact-link').forEach(link => {
    link.addEventListener('mouseenter', function() {
      this.style.paddingLeft = '12px';
      this.style.background = 'rgba(184, 92, 44, 0.05)';
    });
    link.addEventListener('mouseleave', function() {
      this.style.paddingLeft = '0';
      this.style.background = 'transparent';
    });
  });
}

/* ─── PROJECT CARDS ENHANCEMENTS ─── */
function initProjectCards() {
  document.querySelectorAll('.project-card').forEach(card => {
    // Add hover border animation
    card.addEventListener('mouseenter', function() {
      this.style.borderColor = 'var(--accent)';
    });
    card.addEventListener('mouseleave', function() {
      this.style.borderColor = 'var(--line)';
    });

    // Add click ripple effect
    card.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  // Add ripple styles
  const style = document.createElement('style');
  style.textContent = `
    .ripple {
      position: absolute;
      border-radius: 50%;
      background: rgba(184, 92, 44, 0.2);
      transform: scale(0);
      animation: ripple-animation 0.6s ease-out;
      pointer-events: none;
    }
    @keyframes ripple-animation {
      to {
        transform: scale(4);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);
}

/* ─── STAT COUNTER ANIMATION ─── */
function initStatCounters() {
  const statNumbers = document.querySelectorAll('.stat-num');

  statNumbers.forEach(stat => {
    const text = stat.textContent;
    const hasNumber = /\d/.test(text);

    if (hasNumber) {
      const match = text.match(/[\d.]+/);
      if (match) {
        const number = parseFloat(match[0]);
        const suffix = text.replace(match[0], '');
        let current = 0;
        const increment = number / 40;
        const duration = 1500;
        const stepTime = duration / 40;

        const counter = setInterval(() => {
          current += increment;
          if (current >= number) {
            current = number;
            clearInterval(counter);
          }
          stat.textContent = (Number.isInteger(number) ? Math.floor(current) : current.toFixed(1)) + suffix;
        }, stepTime);
      }
    }
  });
}

/* ─── CURSOR TRAIL (Desktop only) ─── */
function initCursorTrail() {
  if (window.innerWidth < 768) return;

  const cursor = document.createElement('div');
  cursor.classList.add('cursor-trail');
  document.body.appendChild(cursor);

  let mouseX = 0, mouseY = 0;
  let trailX = 0, trailY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animate() {
    trailX += (mouseX - trailX) * 0.15;
    trailY += (mouseY - trailY) * 0.15;
    cursor.style.left = trailX + 'px';
    cursor.style.top = trailY + 'px';
    requestAnimationFrame(animate);
  }
  animate();

  const style = document.createElement('style');
  style.textContent = `
    .cursor-trail {
      width: 8px;
      height: 8px;
      background: var(--accent);
      border-radius: 50%;
      position: fixed;
      pointer-events: none;
      z-index: 9999;
      opacity: 0.5;
      mix-blend-mode: difference;
      transition: transform 0.1s ease;
    }
  `;
  document.head.appendChild(style);
}

/* ─── SCROLL PROGRESS INDICATOR ─── */
function initScrollProgress() {
  const progress = document.createElement('div');
  progress.classList.add('scroll-progress');
  document.body.appendChild(progress);

  window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progressWidth = (scrollTop / scrollHeight) * 100;
    progress.style.width = `${progressWidth}%`;
  });

  const style = document.createElement('style');
  style.textContent = `
    .scroll-progress {
      position: fixed;
      top: 0;
      left: 0;
      height: 2px;
      background: linear-gradient(90deg, var(--accent), #D4845A);
      width: 0%;
      z-index: 101;
      transition: width 0.1s ease-out;
    }
  `;
  document.head.appendChild(style);
}

// Initialize scroll progress on load
initScrollProgress();

/* ─── PAGE LOAD ANIMATION ─── */
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
  const style = document.createElement('style');
  style.textContent = `
    body {
      opacity: 0;
      transition: opacity 0.5s ease;
    }
    body.loaded {
      opacity: 1;
    }
  `;
  document.head.appendChild(style);
});

/* ─── KEYBOARD NAVIGATION ─── */
document.addEventListener('keydown', (e) => {
  // ESC to scroll to top
  if (e.key === 'Escape') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
});

/* ─── PARALLAX EFFECT FOR HERO ─── */
function initParallax() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * 0.3;
    if (scrolled < window.innerHeight) {
      hero.style.transform = `translateY(${rate}px)`;
      hero.style.opacity = 1 - (scrolled / (window.innerHeight * 1.2));
    }
  });
}

initParallax();

/* ─── COPY EMAIL ON CLICK (Contact) ─── */
document.querySelectorAll('.contact-link').forEach(link => {
  const text = link.querySelector('span:last-child');
  if (text && text.textContent.includes('@')) {
    link.style.cursor = 'pointer';
    link.addEventListener('click', () => {
      navigator.clipboard.writeText(text.textContent).then(() => {
        const original = text.textContent;
        text.textContent = 'Copied!';
        text.style.color = 'var(--accent)';
        setTimeout(() => {
          text.textContent = original;
          text.style.color = '';
        }, 1500);
      });
    });
  }
});