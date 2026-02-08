const header = document.querySelector('.site-header');

const revealElements = document.querySelectorAll('.reveal');
const counters = document.querySelectorAll('.stat-number');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion) {
  document.body.classList.add('reduce-motion');
}

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((el) => revealObserver.observe(el));

const animateCount = (el) => {
  const target = Number.parseFloat(el.dataset.count || '0');
  const hasDecimal = String(el.dataset.count || '').includes('.');
  const duration = 1200;
  const start = performance.now();

  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const value = target * progress;
    if (hasDecimal) {
      el.textContent = value.toFixed(1);
    } else {
      el.textContent = Math.floor(value).toLocaleString();
    }
    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      el.textContent = hasDecimal ? target.toFixed(1) : target.toLocaleString();
    }
  };

  requestAnimationFrame(tick);
};

const countObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.6 }
);

counters.forEach((el) => countObserver.observe(el));

window.addEventListener('scroll', () => {
  if (!header) return;
  header.classList.toggle('scrolled', window.scrollY > 20);
});

if (!prefersReducedMotion) {
  document.addEventListener('mousemove', (event) => {
    const x = (event.clientX - window.innerWidth / 2) / window.innerWidth;
    const y = (event.clientY - window.innerHeight / 2) / window.innerHeight;
    document.documentElement.style.setProperty('--mx', `${x * 20}px`);
    document.documentElement.style.setProperty('--my', `${y * 20}px`);
  });
}
