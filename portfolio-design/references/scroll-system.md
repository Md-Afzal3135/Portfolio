# Scroll Reveal System

Complete IntersectionObserver-based scroll animation system. Drop this in every portfolio.

## Core CSS

```css
/* Preset animation states */
[data-reveal] {
  opacity: 0;
  transition-property: opacity, transform, filter;
  transition-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
  transition-duration: 0.9s;
}
[data-reveal].revealed { opacity: 1; transform: none !important; filter: none !important; }

/* Variants */
[data-reveal="up"]      { transform: translateY(50px); }
[data-reveal="down"]    { transform: translateY(-50px); }
[data-reveal="left"]    { transform: translateX(60px); }
[data-reveal="right"]   { transform: translateX(-60px); }
[data-reveal="scale"]   { transform: scale(0.88); }
[data-reveal="rotate"]  { transform: rotate(-5deg) translateY(40px); }
[data-reveal="blur"]    { transform: translateY(30px); filter: blur(12px); }
[data-reveal="clip"]    { clip-path: inset(0 100% 0 0); transition-property: clip-path; }
[data-reveal="clip"].revealed { clip-path: inset(0 0% 0 0); }

/* Delay utilities */
[data-delay="1"] { transition-delay: 80ms; }
[data-delay="2"] { transition-delay: 160ms; }
[data-delay="3"] { transition-delay: 240ms; }
[data-delay="4"] { transition-delay: 320ms; }
[data-delay="5"] { transition-delay: 400ms; }
[data-delay="6"] { transition-delay: 480ms; }
```

## Core JS

```javascript
// Single observer for all scroll reveals
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      // Optionally unobserve after first reveal for performance:
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,         // trigger when 12% visible
  rootMargin: '0px 0px -60px 0px'  // offset from bottom
});

// Observe all elements with data-reveal
document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));

// Accessibility: disable if user prefers reduced motion
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('[data-reveal]').forEach(el => {
    el.classList.add('revealed');
    observer.unobserve(el);
  });
}
```

## Usage in HTML

```html
<!-- Basic reveal -->
<h2 data-reveal="up">Section Title</h2>

<!-- Staggered children -->
<div class="project-grid">
  <div data-reveal="up" data-delay="1">Project 1</div>
  <div data-reveal="up" data-delay="2">Project 2</div>
  <div data-reveal="up" data-delay="3">Project 3</div>
</div>

<!-- Clip reveal for dramatic text -->
<p data-reveal="clip">A sentence that wipes in from the left.</p>

<!-- Blur entry for atmospheric sections -->
<section data-reveal="blur">...</section>
```

## Counter Animation on Scroll

```javascript
function animateCounter(el) {
  const target = parseInt(el.dataset.count);
  const duration = 1800;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Eased progress
    const eased = 1 - Math.pow(1 - progress, 4);
    el.textContent = Math.floor(eased * target).toLocaleString();
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

// Trigger on intersection
const counterObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-count]').forEach(el => counterObs.observe(el));
```

```html
<!-- Usage: -->
<span data-count="47">0</span>+ Projects
<span data-count="5">0</span> Years
<span data-count="12000">0</span> Lines Written
```

## Parallax Scroll

```javascript
// Subtle parallax — use sparingly (1–2 elements max)
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  document.querySelectorAll('[data-parallax]').forEach(el => {
    const speed = parseFloat(el.dataset.parallax) || 0.3;
    el.style.transform = `translateY(${scrollY * speed}px)`;
  });
}, { passive: true });
```
