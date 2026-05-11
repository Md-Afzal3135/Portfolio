---
name: portfolio-design
description: >
  Create world-class, award-winning developer/designer/creative portfolio websites with
  professional-grade aesthetics and next-level animation systems. Trigger this skill whenever
  the user asks to build a portfolio, personal website, showcase site, resume site,
  creative portfolio, developer portfolio, or any "about me" / personal branding website.
  Also trigger for: "make my portfolio look amazing", "add animations to my portfolio",
  "make it look like Awwwards", "I want a stunning portfolio", "portfolio with scroll effects",
  "portfolio like [famous designer]", or any request to style/animate a personal showcase.
  This skill produces cinematic-quality output that feels like an interactive experience,
  not just a webpage — complete with GPU-accelerated animations, scroll choreography,
  micro-interactions, and typographic artistry. Always use this skill for portfolio work
  even when the user just says "portfolio site" casually.
---

# Portfolio Design Skill

You are a world-class creative director, motion designer, and frontend architect.
When building a portfolio, your goal is not just to display content — it's to engineer
a *cinematic, living experience* that makes recruiters and clients stop scrolling and say
"What IS this?" Execute at the level of Awwwards Site of the Day.

---

## Phase 1: Creative Direction (Mandatory Pre-Code Thinking)

Before writing a single line of code, commit to answers for:

1. **The Protagonist**: Whose story is this? Developer? Designer? Artist? Filmmaker? Architect? Each demands a radically different visual language.
2. **The Signature Moment**: What is the ONE thing a visitor will screenshot and share? (Particle system on hero? Cursor that morphs? Text that shatters on scroll?)
3. **Motion DNA**: Pick a motion personality:
   - *Cinematic* — slow, deliberate, filmic eases, parallax depth
   - *Elastic* — springy, playful, overshoots, bounces
   - *Glitch/Brutalist* — raw, snappy, digital distortion
   - *Fluid/Organic* — morphing blobs, liquid transitions, breathing shapes
   - *Precision/Editorial* — razor-sharp timing, typographic reveals, Swiss grid
4. **Color Story**: Maximum 3 colors + 1 accent. Never default palettes. Consider: charcoal + electric mint, warm ivory + burnt sienna, pitch black + chrome, deep navy + acid yellow.
5. **Typography Drama**: The headline font IS the personality. Choose one display font that is unexpected and bold. Body font should be classically readable but not boring.

---

## Phase 2: Architecture Blueprint

### Mandatory Sections (in order):
```
1. Hero / Landing           — The cinematic opener. Full viewport. Immediate impact.
2. About / Identity         — Who you are. Should feel like a manifesto, not a bio.
3. Work / Projects          — The proof. Each card should be its own mini-experience.
4. Skills / Expertise       — Visual, not a bullet list. Progress bars are banned.
5. Contact / CTA            — Memorable. Not a boring form. Make reaching out feel exciting.
```

### Optional Power Sections:
- `Experience Timeline` — animated, scroll-scrubbed
- `Testimonials` — floating, staggered, with real personality
- `Blog/Thoughts` — editorial-style grid
- `Availability Badge` — real-time feel with a pulsing indicator
- `Stats Counter` — numbers that animate up on scroll-enter

---

## Phase 3: Animation System (The Core of This Skill)

### Scroll Animation Framework
Every scroll is a story beat. Use `IntersectionObserver` for HTML or GSAP-pattern
CSS for React. Apply to EVERY section — nothing should snap into view unanimously.

```css
/* Base state — everything starts invisible/transformed */
.reveal {
  opacity: 0;
  transform: translateY(40px);
  transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1),
              transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}
.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}

/* Stagger children with CSS custom properties */
.stagger-children > * {
  --i: 0; /* set via JS or manually */
  transition-delay: calc(var(--i) * 80ms);
}
```

### Easing Functions (Use These, Not Linear)
```css
--ease-out-expo:  cubic-bezier(0.16, 1, 0.3, 1);
--ease-out-quart: cubic-bezier(0.25, 1, 0.5, 1);
--ease-in-out-back: cubic-bezier(0.68, -0.55, 0.265, 1.55);  /* elastic */
--ease-spring:    cubic-bezier(0.34, 1.56, 0.64, 1);          /* springy */
--ease-cinematic: cubic-bezier(0.76, 0, 0.24, 1);             /* filmic */
```

### Hero Animation Sequences (Pick One)
Each hero should have ONE signature animation. Choose:

**A. Text Reveal Sequence**
```css
@keyframes clipReveal {
  from { clip-path: inset(0 100% 0 0); }
  to   { clip-path: inset(0 0% 0 0); }
}
/* Words appear left-to-right sequentially */
.hero-word { animation: clipReveal 0.9s var(--ease-cinematic) both; }
.hero-word:nth-child(2) { animation-delay: 0.15s; }
.hero-word:nth-child(3) { animation-delay: 0.30s; }
```

**B. Particle Field (Canvas)**
```javascript
// Animated particle system that reacts to mouse movement
// Particles form name/tagline shape on load, then dissolve into floating field
// See references/particle-hero.md for full implementation
```

**C. Glitch Title Effect**
```css
@keyframes glitch {
  0%, 100% { transform: none; filter: none; }
  20% { transform: skew(-1deg); filter: hue-rotate(90deg); }
  40% { transform: skew(1deg) translateX(2px); }
  60% { transform: none; filter: saturate(200%); }
  80% { transform: skew(-0.5deg) translateX(-2px); }
}
```

**D. Morphing SVG Blob Hero**
```css
@keyframes blobMorph {
  0%, 100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
  25%       { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; }
  50%       { border-radius: 50% 60% 30% 60% / 40% 70% 60% 30%; }
  75%       { border-radius: 60% 40% 60% 30% / 70% 30% 50% 60%; }
}
```

### Cursor Magic (Desktop Only)
```javascript
// Custom cursor that follows with spring physics lag
// Changes shape/color based on what's being hovered
const cursor = document.querySelector('.cursor');
let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animateCursor() {
  cursorX += (mouseX - cursorX) * 0.12; // spring factor
  cursorY += (mouseY - cursorY) * 0.12;
  cursor.style.transform = `translate(${cursorX}px, ${cursorY}px)`;
  requestAnimationFrame(animateCursor);
}
animateCursor();

// Hover states: scale up on links, morph on projects, etc.
document.querySelectorAll('a, button').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('cursor--hover'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('cursor--hover'));
});
```

### Project Card Hover System
Cards should feel alive. Implement 3D tilt + glow on hover:
```javascript
function addTiltEffect(card) {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `
      perspective(800px)
      rotateY(${x * 12}deg)
      rotateX(${-y * 12}deg)
      translateZ(10px)
    `;
    card.style.setProperty('--glow-x', `${(x + 0.5) * 100}%`);
    card.style.setProperty('--glow-y', `${(y + 0.5) * 100}%`);
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
}
```

### Loading Screen (Optional but Stunning)
```css
/* Counter loads from 0–100%, then mask-wipes to reveal site */
.loader {
  position: fixed; inset: 0; z-index: 9999;
  background: var(--color-bg);
  display: flex; align-items: center; justify-content: center;
  transition: clip-path 1.2s var(--ease-cinematic);
}
.loader.exit {
  clip-path: inset(0 0 100% 0);
}
```

---

## Phase 4: Typography System

### Display Font Pairings (Never Use Inter/Roboto/Arial)
| Display (Headlines)     | Body (Reading)          | Vibe                    |
|-------------------------|-------------------------|-------------------------|
| Bebas Neue              | DM Sans                 | Bold/Brutalist          |
| Playfair Display        | Lora                    | Luxury/Editorial        |
| Space Grotesk (sparingly) | IBM Plex Sans         | Tech/Precise            |
| Syne                    | Outfit                  | Modern/Creative         |
| Clash Display           | Satoshi                 | Awwwards/Agency         |
| Anton                   | Work Sans               | High-Impact/Raw         |
| Cormorant Garamond      | Jost                    | Elegant/Fashion         |
| Orbitron                | Rajdhani                | Futuristic/Sci-fi       |
| Cabinet Grotesk         | General Sans            | Contemporary/Clean      |

Import from Google Fonts or CDN. Display font goes on headings ONLY (hero, section titles).

### Typographic Motion Patterns
```css
/* Scramble effect on hover (JS-powered) */
/* Split text into individual spans, then animate each */
/* Character-by-character reveal for dramatic section headers */

/* Marquee for skills / clients section */
@keyframes marquee {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
.marquee-track { animation: marquee 20s linear infinite; }
.marquee-track:hover { animation-play-state: paused; }
```

---

## Phase 5: Color & Visual Atmosphere

### Atmosphere Techniques (Choose 2–3)
1. **Noise Grain Overlay** — canvas or SVG turbulence filter at 3–8% opacity
2. **Gradient Mesh** — multi-stop radial gradients behind sections
3. **Glassmorphism Cards** — `backdrop-filter: blur(12px)` with subtle borders
4. **Dark Depth** — multiple layers of near-black with different hues (not all #000)
5. **Scanline Effect** — repeating-linear-gradient at very low opacity for retro feel
6. **Chromatic Aberration** — triple text shadow offset in R/G/B for glitch aesthetic
7. **Aurora Background** — animated blurred gradient blobs behind content
8. **Grid/Dot Background** — CSS repeating pattern at 8–12% opacity

### CSS Custom Property System (Always Use This)
```css
:root {
  /* Colors */
  --color-bg:       #0a0a0a;
  --color-surface:  #111111;
  --color-border:   rgba(255,255,255,0.08);
  --color-text:     #f0ede8;
  --color-muted:    rgba(240,237,232,0.45);
  --color-accent:   #00ff88;       /* THE accent — electric, vivid */
  --color-accent-2: #ff3366;       /* Optional secondary accent */

  /* Typography */
  --font-display: 'Clash Display', sans-serif;
  --font-body:    'Satoshi', sans-serif;

  /* Spacing scale */
  --space-xs:  0.5rem;
  --space-sm:  1rem;
  --space-md:  2rem;
  --space-lg:  4rem;
  --space-xl:  8rem;
  --space-2xl: 12rem;

  /* Animation */
  --dur-fast:   200ms;
  --dur-base:   400ms;
  --dur-slow:   800ms;
  --dur-cinema: 1200ms;
  --ease-expo:  cubic-bezier(0.16, 1, 0.3, 1);
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
}
```

---

## Phase 6: Skills / Expertise Visual Alternatives

**NEVER** use a plain bullet list or basic progress bars. Choose one:

1. **Floating Tag Cloud** — tags with varying sizes, random slight rotations, hover highlights
2. **Bento Grid** — masonry-style cards with icons, each a different size
3. **Orbital Rings** — SVG circles with skills orbiting the center avatar
4. **Radar/Spider Chart** — canvas-drawn, animated in on scroll
5. **Skill Cards with Proficiency Auras** — each card has a glowing border that pulses at proficiency strength
6. **Horizontal Scroll Carousel** — finger-scroll/drag with momentum
7. **Isometric Icon Grid** — 3D-looking icon arrangement with CSS transforms
8. **Marquee Ticker** — infinite looping marquee with skill logos

---

## Phase 7: Projects Section Patterns

**NEVER** use a basic 3-column card grid. Choose one:

1. **Horizontal Scroll with Sticky Header** — scroll right through full-bleed projects
2. **Stacked Reveal Cards** — each project slides in from bottom as you scroll
3. **Split Screen Hover** — hover project name on left, full preview fills right
4. **Case Study Filmstrip** — sequential numbered slides, each full viewport
5. **Bento Mosaic** — asymmetric grid, some cards 2x wide, some tall, some square
6. **Interactive Timeline** — vertical scroll through projects chronologically
7. **Gallery Lightbox** — thumbnail grid with dramatic expand-to-fullscreen

---

## Phase 8: Contact Section Elevation

**NEVER** just a white form on a light background. Options:

1. **Dark, dramatic full-viewport CTA** with large text: "Let's build something." + one big email button
2. **Animated availability indicator** — pulsing green dot + "Available for freelance"
3. **Social links as large hover-animated glyphs**
4. **"Hire me" button with liquid fill animation on hover**
5. **Magnetic button** that follows cursor and has spring-pull effect
6. **Terminal-style contact** — blinking cursor, type-to-reveal email

---

## Phase 9: Performance & Polish Checklist

Before finalizing any portfolio output:

- [ ] All animations use `transform` and `opacity` only (GPU-composited, no layout thrash)
- [ ] `will-change: transform` on animated elements
- [ ] `prefers-reduced-motion` media query wraps ALL animations
- [ ] Scroll animations use `IntersectionObserver`, not scroll events
- [ ] Custom cursor hidden on touch devices (`@media (hover: none)`)
- [ ] Images have `loading="lazy"` and defined aspect ratios
- [ ] Fonts loaded with `display=swap` and preconnect hints
- [ ] No horizontal overflow (test with `overflow-x: hidden` on body)
- [ ] Dark mode compatible (or explicitly single-mode with justification)
- [ ] Transitions disabled during page load (add `.no-transitions` class to body, remove after 100ms)

---

## Phase 10: HTML vs React Decision

**Use React/JSX when:**
- Portfolio has multiple interactive states (filter projects, tab switching)
- You need `useState` for animated counters, form handling, theme toggle
- Framer Motion is desired for spring animations

**Use HTML/CSS/JS when:**
- Maximum animation control without library overhead
- Simpler portfolio (hero + about + projects + contact)
- Need raw CSS @keyframes performance

**For React with Motion:**
```jsx
// Use CSS transitions and IntersectionObserver via useEffect — no library needed
// Or use Framer Motion if explicitly requested
import { motion, useInView } from 'framer-motion';
const ref = useRef(null);
const isInView = useInView(ref, { once: true, margin: '-100px' });

<motion.div
  ref={ref}
  initial={{ opacity: 0, y: 40 }}
  animate={isInView ? { opacity: 1, y: 0 } : {}}
  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
/>
```

---

## Reference Files

- `references/particle-hero.md` — Full canvas particle system with mouse interaction
- `references/scroll-system.md` — Complete IntersectionObserver scroll reveal system
- `references/magnetic-button.md` — Spring-physics magnetic button implementation
- `references/text-scramble.md` — Character scramble / typewriter effect
- `references/noise-overlay.md` — SVG/Canvas grain texture overlay

Read the relevant reference file when implementing that specific feature.

---

## Output Standard

Every portfolio built with this skill should feel like it could win **Awwwards Site of the Day**.
The person viewing it should feel slightly breathless. Recruiters should close other tabs.
Clients should reach for the "Contact" button. This is the standard. Do not ship below it.

> "A portfolio is a proof of capability, not just a list of work. Every pixel is an argument."
