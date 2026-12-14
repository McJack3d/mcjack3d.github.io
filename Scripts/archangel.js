/* The archangel becomes a winged sword. Every pose is a function of scroll
   distance, so a gesture, a keyboard jump and a reverse scroll all agree. */
(() => {
  'use strict';
  const hero = document.querySelector('.hero');
  const inner = hero.querySelector('.hero-inner');
  const art = hero.querySelector('.hero-art');
  const image = art.querySelector('img');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = matchMedia('(max-width: 760px)');
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx || location.protocol === 'file:' || !CSS.supports('overflow', 'clip') || !CSS.supports('height', '1svh')) return;

  // Logical drawing area is 600 x 600 plus a 60-unit margin on each side.
  const TAU = Math.PI * 2;
  const mix = (a, b, t) => a + (b - a) * t;
  function ease(a, b, value) {
    const t = Math.max(0, Math.min(1, (value - a) / (b - a)));
    return t * t * (3 - 2 * t);
  }
  let ink, gold, ground, atlas, plates, previous, frame, start, end;
  const marks = ' .:-=+*xX0H&#%@MW';
  const cell = 32;

  // Cache a small set of transparent letter stamps. The animation never
  // needs to lay out individual text runs while the viewer is scrolling.
  function setColors() {
    const theme = getComputedStyle(hero);
    ink = theme.getPropertyValue('--text').trim();
    gold = theme.getPropertyValue('--accent-2').trim();
    ground = theme.getPropertyValue('--bg').trim();
    atlas = document.createElement('canvas');
    atlas.width = marks.length * cell;
    atlas.height = cell * 2;
    const pen = atlas.getContext('2d');
    pen.font = 'bold 29px monospace';
    pen.textAlign = 'center';
    [gold, ink].forEach((color, layer) => {
      pen.fillStyle = color;
      for (let i = 1; i < marks.length; i++) pen.fillText(marks[i], (i + .5) * cell, layer * cell + 26);
    });
  }

  function stamp(index, tone, x, y, size, alpha) {
    ctx.globalAlpha = alpha;
    ctx.drawImage(atlas, index * cell, tone * cell, cell, cell, x - size / 2, y - size / 2, size, size);
  }

  // Read the two ASCII prints, including the denser face grid, only once.
  function sample(svg, selector) {
    const box = svg.viewBox.baseVal;
    const points = [];
    let seed = 41;
    const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    svg.querySelectorAll(selector + ' g[transform]').forEach(grid => {
      const m = grid.transform.baseVal.consolidate().matrix;
      grid.querySelectorAll('text').forEach(line => {
        const row = line.textContent;
        const step = Number(line.getAttribute('textLength')) / row.length;
        const y = 600 * (m.f + Number(line.getAttribute('y')) * m.d) / box.height;
        for (let i = 0; i < row.length; i++) {
          const index = marks.indexOf(row[i]);
          if (index < 1 || random() > .19 * m.a) continue;
          const x = 600 * (m.e + (i + .5) * step * m.a) / box.width;
          points.push({ x, y, index, tone: index > 10 ? 1 : 0,
            phase: random() * TAU, radius: 90 + random() * 192,
            delay: random() * .1 + (600 - x + y) / 11000 });
        }
      });
    });
    return points;
  }

  function star(x, y, r, strength) {
    if (strength <= 0) return;
    ctx.save();
    ctx.translate(x, y);
    const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
    glow.addColorStop(0, ink);
    glow.addColorStop(.15, gold);
    glow.addColorStop(1, gold + '00');
    ctx.fillStyle = glow;
    ctx.globalAlpha = strength * .48;
    ctx.fillRect(-r, -r, 2 * r, 2 * r);
    ctx.globalAlpha = strength;
    ctx.fillStyle = ink;
    for (let i = 0; i < 8; i++) {
      ctx.rotate(TAU / 8);
      ctx.beginPath();
      ctx.moveTo(-r * .045, 0);
      ctx.lineTo(0, (i % 2 ? 1 : .38) * r);
      ctx.lineTo(r * .045, 0);
      ctx.fill();
    }
    ctx.restore();
  }

  function orbit(x, y, radius, turn, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(turn);
    ctx.strokeStyle = gold;
    ctx.lineWidth = .85;
    for (const scale of [.79, .84, 1, 1.025]) {
      ctx.globalAlpha = alpha * (scale === 1 ? .9 : .45);
      ctx.beginPath();
      ctx.arc(0, 0, radius * scale, 0, TAU);
      ctx.stroke();
    }
    for (let i = 0; i < 120; i++) {
      ctx.rotate(TAU / 120);
      const major = i % 10 === 0;
      const length = major ? 1.28 : i % 5 === 0 ? 1.14 : 1 + .07 * Math.cos(i * 1.4);
      ctx.globalAlpha = alpha * (major ? .95 : .42);
      ctx.beginPath();
      ctx.moveTo(0, radius * .86);
      ctx.lineTo(0, radius * length);
      ctx.stroke();
      if (major) star(0, radius * 1.05, 7, alpha);
    }
    ctx.restore();
  }

  // The blade first follows the sword in the original print. Its reflection
  // travels to the tip, then the whole sword rises into the centre.
  function sword(t) {
    const reveal = ease(0, .13, t);
    const rise = ease(.2, .61, t);
    const x = mix(125, 300, rise);
    const y = mix(283, 248, rise);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-.29 * Math.sin(Math.PI * rise));
    ctx.scale(1 + rise * .28, 1 + rise * .07);
    ctx.globalAlpha = reveal;
    ctx.strokeStyle = gold;
    ctx.lineWidth = 1;
    function shape(d, color) {
      const path = new Path2D(d);
      ctx.fillStyle = color;
      ctx.fill(path);
      ctx.stroke(path);
    }
    const steel = ctx.createLinearGradient(-11, 0, 11, 0);
    steel.addColorStop(0, gold);
    steel.addColorStop(.48, ink);
    steel.addColorStop(.5, ground);
    steel.addColorStop(1, gold);
    shape('M-10 8 L-6 254 L0 311 L6 254 L10 8Z', steel);
    ctx.globalAlpha = rise;
    shape('M-5 -114 L-6 -22 L6 -22 L5 -114Z', ground);
    for (let i = 0; i < 12; i++) {
      ctx.beginPath();
      ctx.moveTo(-5, -108 + 7 * i);
      ctx.lineTo(5, -103 + 7 * i);
      ctx.stroke();
    }
    shape('M0 -164 L6 -138 L15 -125 L0 -104 L-15 -125 L-6 -138Z', steel);
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.scale(side, 1);
      shape('M0 -12 Q35 -5 68 -19 L84 -31 L76 -9 Q51 8 0 10Z', ground);
      shape('M8 -1 L69 -14 L50 -5Z', gold);
      shape('M8 3 Q33 10 38 32 Q26 20 9 18Z', steel);
      ctx.restore();
    }
    shape('M0 -38 L23 0 L0 54 L-23 0Z', ground);
    shape('M0 -20 L13 0 L0 30 L-13 0Z', steel);
    star(0, 0, 42 + 26 * Math.sin(rise * Math.PI), reveal);
    star(0, 306 * ease(.01, .22, t), 55, reveal * (1 - rise));
    star(0, -125, 25, rise);
    star(0, 309 * ease(.63, .93, t), 48, ease(.61, .68, t) * (1 - ease(.92, 1, t)));
    ctx.restore();
  }

  // Three overlapping ranks of feathers. Each quill has its own hinge,
  // taper and delay. The two sides open symmetrically around the hilt.
  function featherPoints() {
    const points = [];
    for (let rank = 0; rank < 3; rank++) {
      const scale = [1, .72, .46][rank];
      for (let i = 0; i < 17; i++) {
        const f = i / 16;
        const ax = 28 + (1 - f) * 90 * scale;
        const ay = (-50 + 86 * f) * scale;
        const bx = (292 + 70 * f - 292 * f * f - 8 * (i % 2)) * scale;
        const by = (-218 + 520 * f - 92 * f * f) * scale;
        const count = Math.floor(35 * scale);
        for (let j = 0; j < count; j++) {
          const u = j / count;
          const arch = Math.sin(Math.PI * u);
          const cx = mix(ax, bx, u) + 32 * f * scale * arch;
          const cy = mix(ay, by, u) + (50 - 72 * f) * scale * arch;
          const tangent = Math.atan2(by - ay + (50 - 72 * f) * scale * Math.PI * Math.cos(Math.PI * u),
            bx - ax + 32 * f * scale * Math.PI * Math.cos(Math.PI * u));
          const width = 17 * scale * Math.pow(arch, .68);
          for (let k = -2; k <= 2; k++) {
            if (Math.abs(k) * 3 > width) continue;
            const offset = k * width * .44;
            points.push({
              x: cx - offset * Math.sin(tangent), y: cy + offset * Math.cos(tangent),
              index: k === 0 ? 13 : k === -1 ? 10 : k === 1 ? 7 : 5,
              tone: k === 0 || k === -1 ? 1 : 0,
              scale, f, u
            });
          }
        }
      }
    }
    return points;
  }

  let feathers;
  function wings(t) {
    if (t <= .36) return;
    let hinge, span, cos, sin, opacity;
    for (const point of feathers) {
      if (hinge !== point.f) {
        hinge = point.f;
        const open = ease(.36 + .14 * hinge, .82 + .13 * hinge, t);
        const angle = (1 - open) * (1.04 - .38 * hinge) - .12 * Math.sin(Math.PI * open);
        span = ease(0, .8, open);
        cos = Math.cos(angle);
        sin = Math.sin(angle);
        opacity = ease(.01, .5, open);
      }
      if (!opacity) continue;
      // The primaries emerge edge-on and swing forward in depth.
      const distance = 720 / (720 + (1 - span) * point.u * 270);
      const x = (point.x * cos - point.y * sin) * (.34 + .66 * span) * distance;
      const y = (point.x * sin + point.y * cos) * distance;
      const shine = Math.max(0, 1 - 8 * Math.abs(point.u - (t - .69) * 4));
      const size = (6 + point.scale * 2.2 + shine * 3) * distance;
      const alpha = opacity * (.46 + .53 * point.u);
      const tone = shine > .25 ? 1 : point.tone;
      stamp(point.index, tone, 300 + x, 248 + y, size, alpha);
      stamp(point.index, tone, 300 - x, 248 + y, size, alpha);
    }
    ctx.globalAlpha = 1;
  }

  // Project the print's letters onto three inclined orbits. Depth changes
  // both the apparent size and the speed as the letters pass the viewer.
  function flight(t, points) {
    if (t <= .04 || t >= .94) return;
    points.forEach((g, i) => {
      const p = ease(.04 + g.delay, .68 + g.delay, t);
      if (!p || p === 1) return;
      const a = g.phase + p * TAU * 1.15;
      const tilt = (i % 3 - 1) * .79 - .22 + p;
      const z = g.radius * Math.sin(a);
      const depth = 670 / (670 - z);
      const rx = g.radius * Math.cos(a) * depth;
      const ry = z * .33 * depth;
      const orbitX = 300 + rx * Math.cos(tilt) - ry * Math.sin(tilt);
      const orbitY = 280 + rx * Math.sin(tilt) + ry * Math.cos(tilt);
      const spread = ease(0, .43, p);
      const gather = ease(.54, 1, p);
      const target = feathers[i % feathers.length];
      const x = mix(mix(g.x, orbitX, spread), 300 + (i % 2 ? 1 : -1) * target.x, gather);
      const y = mix(mix(g.y, orbitY, spread), 248 + target.y, gather);
      const alpha = ease(0, .1, p) * (1 - ease(.77, 1, p));
      stamp(g.index, g.tone, x, y, (6 + 4 * spread) * depth, alpha * Math.min(.95, depth * .78));
    });
    ctx.globalAlpha = 1;
  }

  function paint() {
    frame = 0;
    if (!plates || motion.matches) return;
    const t = Math.max(0, Math.min(1, (window.scrollY - start) / (end - start)));
    if (previous === t) return;
    previous = t;
    ctx.clearRect(-60, -60, 720, 720);
    art.style.setProperty('--ink-opacity', 1 - ease(.1, .42, t));
    art.style.setProperty('--turn', t * 90 + 'deg');
    if (!t) return;
    const rise = ease(.15, .55, t);
    orbit(mix(212, 300, rise), mix(127, 248, rise), mix(89, 190, rise), t * 1.55, ease(0, .14, t));
    orbit(300, 248, 103, -t * 2.6, rise);
    wings(t);
    flight(t, plates[document.documentElement.dataset.theme]);
    sword(t);
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(paint);
  }

  function layout() {
    if (!plates || motion.matches) return;
    const travel = parseFloat(getComputedStyle(inner, '::after').height);
    const pin = parseFloat(getComputedStyle(art).top);
    const intro = hero.querySelector('.hero-copy').getBoundingClientRect();
    const entry = intro.bottom + scrollY;
    start = mobile.matches ? Math.max(0, entry - innerHeight * .42) : 0;
    end = mobile.matches ? entry - pin + travel : travel;
    const size = Math.round(art.offsetWidth * 1.2 * Math.min(devicePixelRatio, 2));
    if (canvas.width !== size) canvas.width = canvas.height = size;
    const scale = size / 720;
    ctx.setTransform(scale, 0, 0, scale, size / 12, size / 12);
    previous = null;
    schedule();
  }

  function activate() {
    if (!plates) return;
    hero.classList.toggle('has-scene', !motion.matches);
    if (motion.matches) {
      window.removeEventListener('scroll', schedule);
      ctx.clearRect(-60, -60, 720, 720);
      return;
    }
    window.addEventListener('scroll', schedule, { passive: true });
    setColors();
    layout();
  }

  async function prepare() {
    if (plates || motion.matches) return;
    try {
      const res = await fetch(image.currentSrc || image.src, { cache: 'force-cache' });
      if (!res.ok) return;
      const svg = new DOMParser().parseFromString(await res.text(), 'image/svg+xml').documentElement;
      const dark = sample(svg, '.night');
      const light = sample(svg, '.paper');
      if (!dark.length || !light.length || plates) return;
      feathers = featherPoints();
      plates = { dark, light };
      canvas.setAttribute('aria-hidden', 'true');
      image.after(canvas);
      activate();
    } catch {
      // Keep the original print if the SVG is unavailable or malformed.
      plates = null;
    } finally {
      if (!plates) hero.classList.remove('has-scene');
    }
  }

  new MutationObserver(() => {
    if (!plates || motion.matches) return;
    setColors();
    previous = null;
    schedule();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  if ('ResizeObserver' in window) new ResizeObserver(layout).observe(inner);
  window.addEventListener('resize', layout);
  motion.addEventListener('change', () => plates ? activate() : prepare());
  // Reserve the travel before initial fragment navigation, even for a slow SVG.
  if (!motion.matches) hero.classList.add('has-scene');
  if (image.complete) prepare();
  else {
    image.addEventListener('load', prepare, { once: true });
    image.addEventListener('error', () => hero.classList.remove('has-scene'), { once: true });
  }
})();
