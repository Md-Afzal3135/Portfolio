# Particle Hero System

Full canvas particle system with mouse repulsion and text-formation effect.

## Implementation

```html
<canvas id="heroCanvas"></canvas>
<style>
  #heroCanvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none; /* allow clicks through to hero content */
  }
</style>

<script>
class ParticleHero {
  constructor(canvas, text = 'YOUR NAME') {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.text = text;
    this.particles = [];
    this.mouse = { x: -9999, y: -9999, radius: 120 };
    this.animated = false;

    this.resize();
    window.addEventListener('resize', () => this.resize());
    window.addEventListener('mousemove', e => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });

    this.sampleText();
    this.animate();
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  sampleText() {
    const { ctx, canvas, text } = this;
    // Render text to canvas to sample pixel positions
    const fontSize = Math.min(canvas.width / text.length * 1.4, 140);
    ctx.font = `900 ${fontSize}px 'Bebas Neue', sans-serif`;
    ctx.fillStyle = '#fff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, canvas.width / 2, canvas.height / 2);

    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const gap = 6; // pixel sampling gap — lower = more particles (heavier)
    this.particles = [];

    for (let y = 0; y < canvas.height; y += gap) {
      for (let x = 0; x < canvas.width; x += gap) {
        const idx = (y * canvas.width + x) * 4;
        if (data[idx + 3] > 128) {
          this.particles.push({
            x: Math.random() * canvas.width,   // start random
            y: Math.random() * canvas.height,
            targetX: x,
            targetY: y,
            vx: 0, vy: 0,
            size: Math.random() * 2 + 1,
            color: `hsl(${Math.random() * 60 + 140}, 80%, 65%)`, // accent hue
          });
        }
      }
    }
  }

  animate() {
    const { ctx, canvas, particles, mouse } = this;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const p of particles) {
      // Spring toward target
      const dx = p.targetX - p.x;
      const dy = p.targetY - p.y;
      p.vx += dx * 0.06;
      p.vy += dy * 0.06;

      // Mouse repulsion
      const mdx = p.x - mouse.x;
      const mdy = p.y - mouse.y;
      const dist = Math.sqrt(mdx * mdx + mdy * mdy);
      if (dist < mouse.radius) {
        const force = (mouse.radius - dist) / mouse.radius;
        p.vx += (mdx / dist) * force * 8;
        p.vy += (mdy / dist) * force * 8;
      }

      // Dampen
      p.vx *= 0.88;
      p.vy *= 0.88;
      p.x += p.vx;
      p.y += p.vy;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
    }

    requestAnimationFrame(() => this.animate());
  }
}

// Initialize
const canvas = document.getElementById('heroCanvas');
const hero = new ParticleHero(canvas, 'TUSHAR'); // replace with portfolio owner name
</script>
```

## Variations

- **Scatter on click**: On click, scatter all particles outward then regroup
- **Color shift**: Change particle hue based on mouse position
- **Connection lines**: Draw thin lines between nearby particles for constellation effect
- **Multiple words**: Sequence through words — name fades, then tagline forms
