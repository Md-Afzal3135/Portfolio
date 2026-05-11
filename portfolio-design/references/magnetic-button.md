# Magnetic Button + Text Scramble

## Magnetic Button

A button that pulls toward the cursor within a radius — feels premium and interactive.

```css
.magnetic-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 1rem 2.5rem;
  border: 1.5px solid currentColor;
  border-radius: 999px;
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  cursor: pointer;
  overflow: hidden;
  transition: color 0.3s, background 0.3s;
  /* NO transform transition — JS handles it with spring */
}

/* Liquid fill on hover */
.magnetic-btn::before {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--color-accent);
  border-radius: inherit;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  z-index: 0;
}
.magnetic-btn:hover::before { transform: scaleX(1); }
.magnetic-btn span { position: relative; z-index: 1; }
```

```javascript
document.querySelectorAll('.magnetic-btn').forEach(btn => {
  const strength = 0.35; // pull strength 0–1
  let vx = 0, vy = 0;
  let isHovered = false;

  btn.addEventListener('mouseenter', () => { isHovered = true; });
  btn.addEventListener('mouseleave', () => {
    isHovered = false;
    // Spring back to center
    function returnToCenter() {
      vx *= 0.8; vy *= 0.8;
      btn.style.transform = `translate(${vx}px, ${vy}px)`;
      if (Math.abs(vx) > 0.1 || Math.abs(vy) > 0.1) requestAnimationFrame(returnToCenter);
      else btn.style.transform = '';
    }
    returnToCenter();
  });

  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    vx = (e.clientX - cx) * strength;
    vy = (e.clientY - cy) * strength;
    btn.style.transform = `translate(${vx}px, ${vy}px)`;
  });
});
```

---

## Text Scramble Effect

Characters scramble through random glyphs before settling on the real text.
Use on hero headline or section titles for "hacking" aesthetic.

```javascript
const CHARS = '!<>-_\\/[]{}—=+*^?#abcdefghijklmnopqrstuvwxyz0123456789';

class TextScramble {
  constructor(el) {
    this.el = el;
    this.resolve = null;
    this.queue = [];
    this.frame = 0;
    this.frameRequest = null;
    this.update = this.update.bind(this);
  }

  setText(newText) {
    const oldText = this.el.textContent;
    const length = Math.max(oldText.length, newText.length);
    return new Promise(resolve => {
      this.resolve = resolve;
      this.queue = [];
      for (let i = 0; i < length; i++) {
        const from = oldText[i] || '';
        const to = newText[i] || '';
        const start = Math.floor(Math.random() * 20);
        const end = start + Math.floor(Math.random() * 20);
        this.queue.push({ from, to, start, end });
      }
      cancelAnimationFrame(this.frameRequest);
      this.frame = 0;
      this.update();
    });
  }

  update() {
    let output = '';
    let complete = 0;
    for (let i = 0, n = this.queue.length; i < n; i++) {
      const { from, to, start, end } = this.queue[i];
      if (this.frame >= end) {
        complete++;
        output += to;
      } else if (this.frame >= start) {
        output += `<span class="scramble-char">${CHARS[Math.floor(Math.random() * CHARS.length)]}</span>`;
      } else {
        output += from;
      }
    }
    this.el.innerHTML = output;
    if (complete === this.queue.length) {
      this.resolve();
    } else {
      this.frameRequest = requestAnimationFrame(this.update);
      this.frame++;
    }
  }
}

// Usage: single scramble on load
const el = document.querySelector('.hero-title');
const fx = new TextScramble(el);
fx.setText('Full Stack Developer');

// Usage: cycle through phrases
const phrases = ['Developer.', 'Creator.', 'Problem Solver.'];
let phraseIdx = 0;
async function nextPhrase() {
  await fx.setText(phrases[phraseIdx]);
  await new Promise(r => setTimeout(r, 2500));
  phraseIdx = (phraseIdx + 1) % phrases.length;
  nextPhrase();
}
nextPhrase();
```

```css
.scramble-char {
  color: var(--color-accent);
  opacity: 0.7;
}
```

---

## Noise Grain Overlay

Adds analog texture that makes the design feel less "digital."

```html
<!-- Add as last child of body -->
<div class="grain-overlay" aria-hidden="true"></div>
```

```css
.grain-overlay {
  position: fixed;
  inset: -50%;
  width: 200%;
  height: 200%;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E");
  opacity: 0.04;          /* subtle — increase to 0.08 for stronger grain */
  pointer-events: none;
  z-index: 999;
  animation: grain 0.5s steps(2) infinite;
}

@keyframes grain {
  0%  { transform: translate(0, 0); }
  25% { transform: translate(-2%, -1%); }
  50% { transform: translate(1%, 2%); }
  75% { transform: translate(-1%, 1%); }
  100%{ transform: translate(2%, -2%); }
}
```
