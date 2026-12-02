const body = document.body;
const toggle = document.querySelector('.motion-toggle');
const toggleLabel = toggle?.querySelector('span:last-child');
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReduced) {
  body.classList.add('motion-off');
  toggle?.setAttribute('aria-pressed', 'false');
  if (toggleLabel) toggleLabel.textContent = 'Motion off';
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

toggle?.addEventListener('click', () => {
  const on = toggle.getAttribute('aria-pressed') === 'true';
  toggle.setAttribute('aria-pressed', String(!on));
  body.classList.toggle('motion-off', on);
  if (toggleLabel) toggleLabel.textContent = on ? 'Motion off' : 'Motion on';
});

const cursor = document.querySelector('.cursor');
if (cursor && window.matchMedia('(pointer: fine)').matches) {
  window.addEventListener('pointermove', (event) => {
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
  });
  document.querySelectorAll('a, button, .project-image').forEach((el) => {
    el.addEventListener('mouseenter', () => cursor.classList.add('active'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('active'));
  });
}

const parallaxImages = document.querySelectorAll('.hero-image-secondary, .hero-image-main');
if (!prefersReduced) {
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    parallaxImages.forEach((image, index) => {
      const shift = Math.min(y * (index ? 0.04 : -0.018), 32);
      image.style.transform = `translate3d(0, ${shift}px, 0)`;
    });
  }, { passive: true });
}
