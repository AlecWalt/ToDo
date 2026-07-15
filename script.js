// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

function closeMobileMenu() {
  hamburger.classList.remove('open');
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', () => {
  const opening = !mobileMenu.classList.contains('open');
  hamburger.classList.toggle('open', opening);
  mobileMenu.classList.toggle('open', opening);
  document.body.style.overflow = opening ? 'hidden' : '';
});

mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', closeMobileMenu);
});

document.addEventListener('click', (e) => {
  if (mobileMenu.classList.contains('open') &&
      !mobileMenu.contains(e.target) &&
      !hamburger.contains(e.target)) {
    closeMobileMenu();
  }
});

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => revealObserver.observe(el));

// Mobile feature tabs — only relevant ≤720px, but harmless to wire up always
const featureTabs = document.querySelectorAll('.feature-tab');
const featureCards = document.querySelectorAll('.feature-card');
featureTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const index = tab.dataset.index;
    featureTabs.forEach(t => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    featureCards.forEach(c => c.classList.remove('active'));
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    document.querySelector(`.feature-card[data-index="${index}"]`).classList.add('active');
  });
});

// FAQ accordion
document.querySelectorAll('.faq-item').forEach(item => {
  const question = item.querySelector('.faq-question');
  question.addEventListener('click', () => {
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

// Header shadow on scroll
const header = document.getElementById('siteHeader');
window.addEventListener('scroll', () => {
  header.style.boxShadow = window.scrollY > 8 ? '0 4px 20px -8px rgba(62,62,62,.15)' : 'none';
});

// Hero headline word rotation
const heroWordEl = document.getElementById('heroWordRotate');
if (heroWordEl) {
  const heroWords = ['Organize', 'Simplify', 'Streamline', 'Automate', 'Declutter', 'Complete'];
  let heroWordIndex = 0;
  setInterval(() => {
    heroWordEl.style.opacity = '0';
    setTimeout(() => {
      heroWordIndex = (heroWordIndex + 1) % heroWords.length;
      heroWordEl.textContent = heroWords[heroWordIndex];
      heroWordEl.style.opacity = '1';
    }, 350);
  }, 2400);
}

// Testimonial ticker — auto-scrolls continuously, pauses on hover/hold,
// speeds up on a flick, and loops seamlessly via a duplicated card set.
const testimonialScroll = document.getElementById('testimonialScroll');
const testimonialTrack = document.getElementById('testimonialTrack');
if (testimonialScroll && testimonialTrack) {
  // Duplicate the cards once so the track can wrap seamlessly.
  const originalCards = Array.from(testimonialTrack.children);
  originalCards.forEach(card => {
    const clone = card.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    testimonialTrack.appendChild(clone);
  });

  const BASE_SPEED = 0.6; // px per frame
  const MAX_SPEED = 18;
  let halfWidth = 0;
  let speed = BASE_SPEED;
  let hoverPaused = false;
  let dragging = false;
  let dragStartX = 0;
  let dragStartScroll = 0;
  let lastX = 0;
  let lastT = 0;
  let velocity = 0; // px per ms, from most recent pointer move

  function measure() {
    halfWidth = testimonialTrack.scrollWidth / 2;
  }
  measure();
  window.addEventListener('resize', measure);
  if (testimonialScroll.scrollLeft < 1) testimonialScroll.scrollLeft = 1;

  function tick() {
    if (!dragging && !hoverPaused && halfWidth > 0) {
      testimonialScroll.scrollLeft += speed;
      // Ease any fling speed back down to the steady auto-scroll pace.
      speed += (BASE_SPEED - speed) * 0.02;
      if (testimonialScroll.scrollLeft >= halfWidth) {
        testimonialScroll.scrollLeft -= halfWidth;
      } else if (testimonialScroll.scrollLeft <= 0) {
        testimonialScroll.scrollLeft += halfWidth;
      }
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  // Desktop hover pause.
  testimonialScroll.addEventListener('mouseenter', () => { hoverPaused = true; });
  testimonialScroll.addEventListener('mouseleave', () => { hoverPaused = false; });

  // Tap/click-and-hold to pause, drag to scroll, flick to speed it up.
  testimonialScroll.addEventListener('pointerdown', (e) => {
    dragging = true;
    testimonialScroll.setPointerCapture(e.pointerId);
    dragStartX = e.clientX;
    dragStartScroll = testimonialScroll.scrollLeft;
    lastX = e.clientX;
    lastT = performance.now();
    velocity = 0;
  });

  testimonialScroll.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - dragStartX;
    testimonialScroll.scrollLeft = dragStartScroll - dx;
    const now = performance.now();
    const dt = now - lastT;
    if (dt > 0) velocity = (e.clientX - lastX) / dt;
    lastX = e.clientX;
    lastT = now;
  });

  function endDrag() {
    if (!dragging) return;
    dragging = false;
    // An explicit release should always resume/show its momentum, even if
    // the mouse happens to still be resting over the row afterward — hover
    // pause is for passively sitting still, not for the moment right after
    // an intentional flick.
    hoverPaused = false;
    // Convert the last pointer velocity (px/ms) into a fling speed
    // (px/frame, ~16.7ms), in scroll terms (opposite the finger's direction).
    const fling = -velocity * 16.7;
    speed = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, fling));
    if (Math.abs(speed) < BASE_SPEED) speed = BASE_SPEED;
  }
  testimonialScroll.addEventListener('pointerup', endDrag);
  testimonialScroll.addEventListener('pointercancel', endDrag);
}

// CTA form (demo only — no backend)
const ctaForm = document.getElementById('ctaForm');
ctaForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const input = ctaForm.querySelector('input');
  const btn = ctaForm.querySelector('button');
  const originalText = btn.textContent;
  btn.textContent = 'You\'re on the list! 🎉';
  input.value = '';
  setTimeout(() => { btn.textContent = originalText; }, 2500);
});
