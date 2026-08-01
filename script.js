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

// Header scrolled state — logo translates from below-nav to inline-nav position
const header = document.getElementById('siteHeader');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 8);
}, { passive: true });

// Hero headline word rotation
const heroWordEl = document.getElementById('heroWordRotate');
if (heroWordEl) {
  const heroWords = ['Organize', 'Focus', 'Simplify', 'Prioritize', 'Plan', 'Accomplish', 'Clear', 'Complete'];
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

// Brain Dump demo — plays only while its phone mockup is on screen (pauses off-screen for perf).
const bdDemos = document.querySelectorAll('.bd-demo');
if (bdDemos.length) {
  const bdObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      entry.target.classList.toggle('bd-play', entry.isIntersecting);
    });
  }, { threshold: 0.3 });
  bdDemos.forEach(el => bdObserver.observe(el));
}

// Testimonial carousel — duplicate cards so the CSS marquee animation loops seamlessly.
const testimonialTrack = document.getElementById('testimonialTrack');
if (testimonialTrack) {
  Array.from(testimonialTrack.children).forEach(card => {
    const clone = card.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    testimonialTrack.appendChild(clone);
  });
}

// Contact form — builds a mailto link and opens the user's email client
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name    = document.getElementById('contactName').value.trim();
    const email   = document.getElementById('contactEmail').value.trim();
    const message = document.getElementById('contactMessage').value.trim();
    const subject = encodeURIComponent(`Evry Question from ${name}`);
    const body    = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:EvryToDo@gmail.com?subject=${subject}&body=${body}`;
  });
}
