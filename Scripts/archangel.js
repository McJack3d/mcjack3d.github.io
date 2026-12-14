/* The archangel, the eye and the seraph. Every pose is a function of scroll
   distance, so a gesture, a keyboard jump and a reverse scroll all agree. */
(() => {
  'use strict';
  const hero = document.querySelector('.hero');
  const inner = hero.querySelector('.hero-inner');
  const art = hero.querySelector('.hero-art');
  const image = art.querySelector('img');
  const engraving = art.querySelector('.engraving');
  const copy = hero.querySelector('.hero-copy');
  const opening = document.querySelector('#projects .project-opening');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = matchMedia('(max-width: 760px)');
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const field = document.createElement('canvas');
  const sky = field.getContext('2d');
  if (!ctx || !sky || location.protocol === 'file:' || !CSS.supports('overflow', 'clip') || !CSS.supports('height', '1svh')) return;

  // Logical drawing area is 600 x 600 plus a 180-unit margin on each side.
  const TAU = Math.PI * 2;
  const mix = (a, b, t) => a + (b - a) * t;
  function ease(a, b, value) {
    const t = Math.max(0, Math.min(1, (value - a) / (b - a)));
    return t * t * (3 - 2 * t);
  }
  let ink, gold, ground, enamel, gleam, atlas, plates, iris, wheel, feather, engravingPrint, portrait;
  let previous, frame, start, end, magnification, camera;
  const marks = ' .:-=+*xX0H&#%@MW/|<>~^';
  const cell = 32;

  // Cache a small set of transparent letter stamps. The animation never
  // needs to lay out individual text runs while the viewer is scrolling.
  function setColors() {
    const theme = getComputedStyle(hero);
    ink = theme.getPropertyValue('--text').trim();
    gold = theme.getPropertyValue('--accent-2').trim();
    ground = theme.getPropertyValue('--bg').trim();
    const night = document.documentElement.dataset.theme === 'dark';
    enamel = night ? '#369ba7' : '#1c6273';
    gleam = night ? '#affbde' : '#193950';
    atlas = document.createElement('canvas');
    atlas.width = marks.length * cell;
    atlas.height = cell * 4;
    const pen = atlas.getContext('2d');
    pen.font = 'bold 29px monospace';
    pen.textAlign = 'center';
    [gold, ink, enamel, gleam].forEach((color, layer) => {
      pen.fillStyle = color;
      for (let i = 1; i < marks.length; i++) pen.fillText(marks[i], (i + .5) * cell, layer * cell + 26);
    });
    // Rasterise the SVG at two resolutions once, not on every zoom step.
    engravingPrint = texture(1664, 600, pen => pen.drawImage(image, -300, -300, 600, 600));
    portrait = texture(1440, 120, pen => pen.drawImage(image, -300 - eye.x, -300 - eye.y, 600, 600));
    iris = makeIris();
    wheel = makeWheel();
    feather = makeFeather();
  }

  function stamp(index, tone, x, y, size, alpha, pen = ctx) {
    pen.globalAlpha = alpha;
    pen.drawImage(atlas, index * cell, tone * cell, cell, cell, x - size / 2, y - size / 2, size, size);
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
          if (index < 1 || random() > .1 * m.a) continue;
          const x = 600 * (m.e + (i + .5) * step * m.a) / box.width;
          points.push({ index, tone: index > 10 ? 1 : 0,
            phase: random() * TAU, radius: random(),
            delay: random() * .1 + (600 - x + y) / 11000 });
        }
      });
    });
    return points;
  }

  function star(x, y, r, strength, pen = ctx) {
    if (strength <= 0) return;
    pen.save();
    pen.translate(x, y);
    const glow = pen.createRadialGradient(0, 0, 0, 0, 0, r);
    glow.addColorStop(0, ink);
    glow.addColorStop(.15, gold);
    glow.addColorStop(1, gold + '00');
    pen.fillStyle = glow;
    pen.globalAlpha = strength * .48;
    pen.fillRect(-r, -r, 2 * r, 2 * r);
    pen.globalAlpha = strength;
    pen.fillStyle = ink;
    for (let i = 0; i < 8; i++) {
      pen.rotate(TAU / 8);
      pen.beginPath();
      pen.moveTo(-r * .045, 0);
      pen.lineTo(0, (i % 2 ? 1 : .38) * r);
      pen.lineTo(r * .045, 0);
      pen.fill();
    }
    pen.restore();
  }

  // Etch the fine details once per palette. Only the transformations,
  // eyelids and flying letters change on each scroll frame.
  function texture(pixels, span, draw) {
    const sheet = document.createElement('canvas');
    sheet.width = sheet.height = pixels;
    const pen = sheet.getContext('2d');
    pen.translate(pixels / 2, pixels / 2);
    pen.scale(pixels / span, pixels / span);
    draw(pen);
    return sheet;
  }

  function ring(pen, radius, color, width, opacity) {
    pen.globalAlpha = opacity;
    pen.lineWidth = width;
    pen.strokeStyle = color;
    pen.beginPath();
    pen.arc(0, 0, radius, 0, TAU);
    pen.stroke();
  }

  function glow(x, y, radius, color, opacity, pen = ctx) {
    if (opacity <= 0) return;
    const light = pen.createRadialGradient(x, y, 0, x, y, radius);
    light.addColorStop(0, color);
    light.addColorStop(.4, color + '64');
    light.addColorStop(1, color + '00');
    pen.globalAlpha = opacity;
    pen.fillStyle = light;
    pen.fillRect(x - radius, y - radius, 2 * radius, 2 * radius);
  }

  function makeIris() {
    return texture(1152, 256, pen => {
      // Broken radial fibres. Vary their lengths and group the colours in
      // sectors so the iris retains its relief as the camera moves through.
      const depths = pen.createRadialGradient(0, 0, 29, 0, 0, 124);
      depths.addColorStop(0, ground);
      depths.addColorStop(.28, gold + '66');
      depths.addColorStop(.53, enamel + 'a0');
      depths.addColorStop(1, ground);
      pen.fillStyle = depths;
      pen.beginPath();
      pen.arc(0, 0, 124, 0, TAU);
      pen.fill();
      for (let i = 0; i < 192; i++) {
        pen.rotate(TAU / 192);
        const strand = .5 + .5 * Math.sin(i * 83.3 + Math.sin(i * .83));
        const rim = 60 + 15 * strand + 6 * Math.cos(i * .47);
        for (let j = 0; j < 19; j++) {
          const r = 30 + 4.85 * j + 1.7 * Math.sin(4 * i + j);
          const light = Math.cos(i * 5 + j * 7.9);
          const tone = r < rim ? (light > .54 ? 1 : 0) : (strand > .75 ? 3 : 2);
          const index = [18, 12, 8, 3, 10, 15, 5][(i * 13 + j * 31) % 7];
          stamp(index, tone, 1.4 * Math.sin(r * .13 + i * .3), r,
            4 + .026 * r, .38 + .4 * strand + .2 * light, pen);
        }
      }
      for (const r of [112, 115, 121, 124]) ring(pen, r, gold, r === 121 ? 2 : .8, .9);
      for (let i = 0; i < 96; i++) {
        pen.rotate(TAU / 96);
        stamp(i % 4 ? 4 : 7, i % 4 ? 0 : 1, 0, 118, i % 4 ? 5 : 10, .95, pen);
      }
    });
  }

  // A pierced aureole of gold rays, pearl chains and concentric rosettes.
  function makeWheel() {
    return texture(1280, 800, pen => {
      for (const r of [154, 158, 197, 200, 202, 228, 230, 268, 272, 298]) {
        ring(pen, r, gold, r === 228 ? 1.6 : .8, r > 270 ? .45 : .8);
      }
      for (let i = 0; i < 240; i++) {
        pen.rotate(TAU / 240);
        const major = i % 20 === 0;
        const length = major ? 364 : 262 + 29 * Math.sin(i * 23) + 35 * Math.cos(i * TAU / 20);
        pen.globalAlpha = major ? .95 : .35 + .2 * Math.cos(i * 3);
        pen.strokeStyle = gold;
        pen.lineWidth = major ? 1.3 : .8;
        pen.beginPath();
        pen.moveTo(0, 159);
        pen.lineTo(0, 193);
        pen.moveTo(0, 234);
        pen.lineTo(0, length);
        pen.stroke();
        stamp(i % 4 ? 5 : 13, i % 4 ? 0 : 1, 0, 215, i % 4 ? 6 : 9, .88, pen);
        stamp(i % 3 ? 2 : 5, 0, 0, length + 8, 7, .82, pen);
        if (!major) continue;
        pen.strokeStyle = gold;
        pen.fillStyle = ground;
        pen.globalAlpha = .9;
        pen.beginPath();
        pen.moveTo(0, 242);
        pen.lineTo(9, 298);
        pen.lineTo(0, 344);
        pen.lineTo(-9, 298);
        pen.closePath();
        pen.fill();
        pen.stroke();
        stamp(14, 3, 0, 298, 13, 1, pen);
        stamp(6, 1, 0, 282, 8, 1, pen);
      }
      for (let i = 0; i < 24; i++) {
        pen.rotate(TAU / 24);
        pen.globalAlpha = .53;
        pen.lineWidth = .9;
        pen.beginPath();
        pen.ellipse(0, 186, 36, 83, 0, 0, TAU);
        pen.stroke();
      }
    });
  }

  function aureole(radius, turn, opacity) {
    if (opacity <= 0) return;
    ctx.save();
    ctx.rotate(turn);
    ctx.globalAlpha = opacity;
    ctx.drawImage(wheel, -radius, -radius, 2 * radius, 2 * radius);
    for (let i = 0; i < 12; i++) {
      ctx.rotate(TAU / 12);
      star(0, .745 * radius, (i % 3 ? 9 : 20) * radius / 400, opacity);
    }
    ctx.restore();
  }

  // Coordinates from the engraving projected onto the 600-unit square.
  // The downcast lid is below and left of the halo's centre.
  const tip = { x: 125.5 - 300, y: 594 - 300 };
  const eye = { x: 175 - 300, y: 147 - 300, angle: -.81 };
  const approach = t => ease(.138, .302, t);
  const closeUp = t => Math.exp(3.77 * approach(t));
  const tilt = t => eye.angle * (1 - ease(.195, .305, t));

  function awakening(t) {
    if (t <= 0 || t >= .304) return;
    const rise = ease(.014, .12, t);
    const contact = ease(.097, .12, t) * (1 - ease(.128, .163, t));
    const lock = ease(.138, .228, t);
    const x = mix(tip.x, eye.x, rise) * (1 - lock);
    const y = mix(tip.y, eye.y, rise) * (1 - lock);

    // Keep the face visible all the way to impact. Use the same point as
    // the camera pivot and gradually level the closed lid for the next shot.
    if (t >= .117 && t < .284) {
      const zoom = closeUp(t);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(tilt(t) - eye.angle);
      ctx.scale(zoom, zoom);
      const alpha = ease(.117, .136, t) * (1 - ease(.215, .284, t));
      const detail = ease(.236, .246, t);
      if (detail < 1) {
        ctx.globalAlpha = alpha * (1 - detail);
        ctx.drawImage(engravingPrint, -300 - eye.x, -300 - eye.y, 600, 600);
      }
      if (detail > 0) {
        ctx.globalAlpha = alpha * detail;
        ctx.drawImage(portrait, -60, -60, 120, 120);
      }
      ctx.restore();
    }

    // A single straight flight, with a short, tapered wake of gold type.
    if (t < .143) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(Math.atan2(eye.x - tip.x, tip.y - eye.y));
      const trail = Math.sin(Math.PI * rise);
      const length = Math.min((tip.y - eye.y) * rise, 142 * trail);
      const light = ctx.createLinearGradient(0, 0, 0, Math.max(1, length));
      light.addColorStop(0, ink);
      light.addColorStop(1, gold + '00');
      ctx.fillStyle = light;
      ctx.fillRect(-1.35, 0, 2.7, length);
      for (let i = 1; i < 32; i++) {
        const f = i / 32;
        stamp(i % 3 ? 5 : 6, i % 2, Math.sin(17 * i) * (3 + 9 * f), f * length, 11 - 5 * f, (1 - f) * trail);
      }
      ctx.restore();
    }
    const intensity = ease(0, .012, t) * (1 - ease(.245, .304, t));
    const radius = 44 + 21 * Math.sin(Math.PI * rise) + 35 * contact - 25 * lock;
    glow(x, y, radius * 2, gold, intensity * (.14 + .26 * contact));
    star(x, y, radius, intensity);
    if (contact > 0) {
      ctx.save();
      ctx.translate(x, y);
      ring(ctx, 9 + 56 * ease(.109, .163, t), gold, 1, contact * .8);
      ctx.restore();
    }
  }

  function lids(open, alpha) {
    // At rest both eyelids follow the same curve.
    const edge = (x, top) => {
      const bulge = (1 - x * x) * (1 - .3 * x * x);
      return bulge * (29 - (top ? 157 : -74) * open);
    };
    const outline = new Path2D();
    for (const top of [true, false]) {
      const sign = top ? -1 : 1;
      for (let i = -54; i <= 54; i++) {
        const u = -sign * i / 54;
        const y = edge(u, top);
        const x = u * 259;
        outline.lineTo(x, y);
        const depth = 1 - u * u;
        const length = (top ? 28 : 18) * depth + (i % 6 === 0 ? 34 : 5) * open;
        ctx.globalAlpha = alpha * .65;
        ctx.strokeStyle = gold;
        ctx.lineWidth = i % 6 ? .7 : 1.25;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(x + u * length * .5, y + sign * length * .5, x + u * length, y + sign * length);
        ctx.stroke();
        stamp(i % 2 ? 10 : 14, 1, x, y + sign * 2, 8, alpha);
        stamp(i % 3 ? 7 : 12, 0, x, y + sign * (6 + 9 * depth), 8, alpha);
        if (i % 6 === 0) stamp(6, 1, x + u * length, y + sign * (length + 4), 12, alpha);
      }
    }
    outline.closePath();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = gold;
    ctx.lineWidth = 2;
    ctx.stroke(outline);
    ctx.clip(outline);
  }

  const dilation = t => 55 - 18 * ease(.318, .392, t) + 29 * ease(.406, .53, t);
  const dolly = t => Math.exp(2.4 * Math.pow(ease(.417, .636, t), 1.4));

  function vision(t) {
    if (t < .21 || t >= .637) return;
    const alpha = ease(.21, .285, t) * (1 - ease(.565, .637, t));
    const open = ease(.284, .379, t);
    const focus = ease(.417, .636, t);
    const zoom = dolly(t);
    const gaze = 35 * (1 - ease(.315, .405, t)) - 14 * Math.sin(Math.PI * ease(.39, .475, t));
    ctx.save();
    // A 12-unit lash line becomes the 518-unit celestial eyelid.
    const span = Math.min(1, 12 * closeUp(t) / 518);
    ctx.rotate(tilt(t));
    ctx.scale(zoom * span, zoom * span);
    ctx.translate(0, -29 * (1 - open));
    ctx.translate(-gaze * focus, 7 * (1 - 1 / zoom));
    glow(0, 0, 322, gold, .15 * alpha);
    aureole(410, 2.8 * (t - .39), alpha * .9);
    aureole(270, -3.4 * (t - .39), alpha * .55);
    star(-261, 0, 35, alpha);
    star(261, 0, 35, alpha);
    lids(open, alpha);
    ctx.fillStyle = ground;
    ctx.fillRect(-265, -148, 530, 276);
    glow(0, 0, 239, enamel, alpha * .23);
    for (const side of [-1, 1]) {
      for (let i = 0; i < 48; i++) {
        ctx.globalAlpha = alpha * (.22 + .27 * Math.cos(i * 1.32) ** 2);
        ctx.strokeStyle = gold;
        ctx.lineWidth = .85;
        ctx.beginPath();
        const y = (i - 24) * 5;
        ctx.moveTo(side * 68, y);
        ctx.quadraticCurveTo(side * 166, y * .86, side * 251, y * .08);
        ctx.stroke();
      }
    }
    ctx.translate(gaze, -7);
    ctx.save();
    ctx.rotate(3.2 * (t - .33) + focus);
    ctx.globalAlpha = alpha;
    ctx.drawImage(iris, -128, -128, 256, 256);
    ctx.restore();
    const pupil = dilation(t);
    ring(ctx, pupil + 5, gold, 1.1, alpha);
    ring(ctx, pupil, ink, 3, alpha);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = ground;
    ctx.fill();
    const glint = alpha * open * (1 - ease(.425, .53, t));
    star(-31, -34, 32, glint);
    star(-44, -15, 9, glint);
    star(50, 37, 12, glint);
    ctx.restore();
  }

  // Look down the axis of the pupil. Letters follow a helix in depth,
  // each leaving a longer trail as it comes close to the camera.
  function passage(t, points) {
    if (t <= .414 || t >= .837) return;
    const alpha = ease(.414, .526, t) * (1 - ease(.69, .837, t));
    const travel = (t - .47) * 8;
    const aperture = (dilation(t) - 2) * dolly(t);
    ctx.save();
    ctx.translate(0, -7);
    if (aperture < 670) {
      ctx.beginPath();
      ctx.arc(0, 0, aperture, 0, TAU);
      ctx.clip();
    }
    const burst = ease(.485, .612, t) * (1 - ease(.616, .76, t));
    glow(0, 0, 260, enamel, .54 * burst);
    for (let k = 0; k < 4; k++) {
      const z = .72 + k * .5 - travel;
      if (z < .11) continue;
      const r = 147 / z;
      if (r > 960) continue;
      aureole(r, .56 * k - travel * .82, burst * .58 * (1 - ease(480, 960, r)));
    }
    for (let i = 0; i < points.length; i++) {
      const g = points[i];
      const z = g.radius * 3.2 + .1 - travel;
      if (z < .09) continue;
      const r = (38 + (i % 7) * 9) / z;
      if (r > aperture || r > 488) continue;
      const a = g.phase + z * .68 - travel * .36;
      const x = r * Math.cos(a);
      const y = r * Math.sin(a);
      const light = alpha * Math.min(.95, .7 / z) * (1 - ease(.8, 1, r / Math.min(488, aperture)));
      if (z < .6) {
        ctx.globalAlpha = light * .58;
        ctx.strokeStyle = i % 4 ? gold : gleam;
        ctx.lineWidth = .4 / z;
        ctx.beginPath();
        ctx.moveTo(x, y);
        const speed = 1 - .085 / z;
        ctx.lineTo(x * speed, y * speed);
        ctx.stroke();
      }
      stamp(g.index, i % 4 ? g.tone : 3, x, y, 7.5 / z, light);
    }
    star(0, 0, 12 + burst * 96, alpha);
    ctx.restore();
  }

  // A single curved quill, drawn in rows of progressively lighter type.
  // The gold shaft, blue vanes and tiny eye repeat at three different scales.
  function makeFeather() {
    const sheet = document.createElement('canvas');
    sheet.width = 720;
    sheet.height = 240;
    const pen = sheet.getContext('2d');
    pen.scale(2.25, 2.25);
    pen.translate(8, 31);
    const y = u => 47 * Math.sin(u * Math.PI);
    const w = u => 21 * Math.pow(Math.sin(u * Math.PI), .75);
    // Knock out the quills behind this one to keep the barbs legible.
    pen.fillStyle = ground;
    pen.beginPath();
    for (let i = 0; i <= 50; i++) pen.lineTo(6 * i, y(i / 50) - w(i / 50));
    for (let i = 50; i >= 0; i--) pen.lineTo(6 * i, y(i / 50) + w(i / 50));
    pen.fill();
    for (let i = 0; i <= 65; i++) {
      const u = i / 65;
      const edge = w(u);
      for (let k = -4; k <= 4; k++) {
        const d = Math.abs(k);
        if (d * 1.9 > edge) continue;
        const x = 300 * u + d * 1.9;
        const index = [14, 12, 17, 7, 5][d];
        const tone = d === 0 || (k === -1 && u > .39) || (k === -3 && u > .62) ? 1 :
          k > 1 && u < .67 ? 2 : 0;
        stamp(index, tone, x, y(u) + k * edge * .249, 7.6 + (i % 2), .97 - .06 * d, pen);
      }
    }
    pen.translate(237, y(.79));
    pen.rotate(-.38);
    pen.scale(1.7, 1);
    ring(pen, 7.3, gold, 1, 1);
    pen.fillStyle = ground;
    pen.fill();
    ring(pen, 5, enamel, 2, 1);
    stamp(6, 3, 0, 0, 10, 1, pen);
    return sheet;
  }

  // Pairs open from the shoulders in sequence. Each primary has a
  // separate hinge and a foreshortened length as it swings towards us.
  function fans(t, side) {
    ctx.save();
    ctx.scale(side, 1);
    for (const pair of [0, 2, 1]) {
      const up = pair === 0;
      const down = pair === 2;
      const count = up ? 12 : 15;
      for (let i = 0; i < count; i++) {
        const f = i / (count - 1);
        const delay = pair * .034 + f * .038;
        const opening = ease(.588 + delay, .863 + delay, t);
        if (!opening) continue;
        const bend = Math.sin(f * Math.PI);
        const x = up ? 132 - 61 * f + 48 * bend :
          down ? 97 - 37 * f + 77 * bend : 300 - 186 * f + 65 * bend;
        const y = up ? -270 + 238 * f :
          down ? 289 - 239 * f : -100 + 180 * f;
        const lift = (1 - opening) * (down ? -.7 : up ? 1.68 : 1.2);
        const angle = Math.atan2(y, x) + lift - .17 * Math.sin(opening * Math.PI);
        const length = Math.hypot(x, y) * (1 - .028 * (i % 2));
        const projection = .2 + .8 * Math.sin(opening * Math.PI / 2);
        ctx.save();
        ctx.translate(14 + 9 * bend, (down ? 11 : up ? -11 : 0));
        ctx.rotate(angle);
        ctx.scale(length / 300 * projection, (down ? -1 : 1) * (.8 + .33 * bend) * projection);
        ctx.globalAlpha = ease(0, .56, opening);
        ctx.drawImage(feather, -8, -31, 320, 240 / 2.25);
        const fire = Math.max(0, 1 - 19 * Math.abs(t - (.833 + delay)));
        if (fire > 0) star(289, 5, 28, fire);
        ctx.restore();
      }
      // Coverts form a smaller, overlapping fan at the shoulder.
      for (let i = 0; i < 10; i++) {
        const f = i / 9;
        const open = ease(.65 + .09 * f, .86 + .07 * f, t);
        if (!open) continue;
        ctx.save();
        ctx.rotate((up ? -1.27 : down ? .62 : -.33) + f * .77 + .48 * (1 - open));
        ctx.scale((.43 - .2 * f) * open, (down ? -1 : 1) * open * .34);
        ctx.globalAlpha = open;
        ctx.drawImage(feather, -8, -31, 320, 240 / 2.25);
        ctx.restore();
      }
    }
    ctx.restore();
  }

  function sword(t) {
    const reveal = ease(.578, .681, t);
    ctx.save();
    ctx.scale(1.18, 1);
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
    ring(ctx, 14, gold, 1, reveal);
    ctx.fillStyle = enamel;
    ctx.fill();
    ctx.globalAlpha = reveal;
    ctx.drawImage(iris, -14, -14, 28, 28);
    ring(ctx, 5, ink, 1, reveal);
    ctx.fillStyle = ground;
    ctx.fill();
    star(-4, -5, 13, reveal);
    star(0, -124, 26, reveal);
    const fire = ease(.8, .88, t) * (1 - ease(.93, 1, t));
    star(0, 306 * ease(.831, .962, t), 61, fire);
    ctx.restore();
  }

  const hiltY = t => -7 - 17 * ease(.56, .749, t);

  function seraph(t, points) {
    if (t <= .56) return;
    const reveal = ease(.56, .749, t);
    const size = .03 + .97 * ease(.564, .809, t) + .055 * Math.sin(Math.PI * ease(.638, .93, t));
    ctx.save();
    ctx.translate(0, hiltY(t));
    ctx.scale(size, size);
    glow(0, 0, 344, gold, .15 * reveal);
    aureole(380, (t - 1) * 2.7, .74 * reveal);
    aureole(234, (1 - t) * 4, .94 * reveal);
    // A wave of loose characters travels out with the opening feathers.
    const scatter = ease(.685, .825, t) * (1 - ease(.865, 1, t));
    const wave = ease(.68, 1, t);
    for (let i = 0; scatter > 0 && i < points.length; i += 4) {
      const g = points[i];
      const a = g.phase + (1 - wave) * .66;
      const r = (122 + 288 * wave) * (.41 + .69 * g.radius);
      stamp(g.index, g.tone, r * Math.cos(a), r * Math.sin(a), 5 + g.radius * 8, scatter * .84);
    }
    fans(t, -1);
    fans(t, 1);
    glow(0, 0, 132, gold, .62 * reveal);
    sword(t);
    star(0, 0, 84, reveal * (1 - ease(.76, .895, t)));
    ctx.restore();
  }

  // Continue the revolving aureoles beyond the masked square of the print.
  // This layer follows the hilt in screen coordinates, even during pullback.
  function firmament(t, scene, points) {
    if (!scene || t <= .535 || scene.p >= .68) {
      if (field.width) field.width = 0;
      return;
    }
    const { x, y, width, p } = scene;
    const w = camera.axis * 2, h = camera.height;
    const ratio = Math.min(devicePixelRatio, 1.5, Math.sqrt(2200000 / (w * h)));
    const columns = Math.round(w * ratio), rows = Math.round(h * ratio);
    if (field.width !== columns) field.width = columns;
    if (field.height !== rows) field.height = rows;
    sky.setTransform(1, 0, 0, 1, 0, 0);
    sky.clearRect(0, 0, columns, rows);
    sky.setTransform(ratio, 0, 0, ratio, x * ratio, y * ratio);

    const r = Math.hypot(w, h) / 2;
    const light = ease(.535, .64, t) * (1 - ease(.02, .68, p));
    const spread = ease(.54, .83, t);
    const turn = (Math.min(t, .9) - .54) * 1.7 + p * .87;
    const flare = Math.sin(Math.PI * ease(.57, .92, t));
    const radius = r * (.46 + .8 * spread - .52 * p);
    glow(0, 0, r * 1.3, enamel, light * (.11 + .16 * flare), sky);
    glow(0, 0, radius, gold, light * (.18 + .19 * flare), sky);
    sky.save();
    sky.rotate(-turn);
    sky.globalAlpha = light * .52;
    sky.drawImage(wheel, -radius, -radius, 2 * radius, 2 * radius);
    sky.restore();

    // Two tilted orbits open out along the long axis of the screen.
    const major = radius * .85;
    const minor = Math.min(w, h) * (.13 + .22 * spread);
    for (const side of [-1, 1]) {
      sky.save();
      sky.rotate((h > w ? Math.PI / 2 : 0) + side * (.72 - .49 * spread + p * .44));
      sky.strokeStyle = gold;
      sky.lineWidth = .85;
      sky.globalAlpha = light * .55;
      sky.beginPath();
      sky.ellipse(0, 0, major, minor, 0, 0, TAU);
      sky.stroke();
      for (let i = 0; i < 144; i++) {
        const a = i * TAU / 144 + side * turn;
        const u = Math.cos(a) * major, v = Math.sin(a) * minor;
        if (i % 18 === 0) star(u, v, 14 + 9 * flare, light * .95, sky);
        else stamp(i % 3 ? 5 : 6, i % 3 ? 0 : 3, u * 1.035, v * 1.035, 8, light * .77, sky);
      }
      sky.restore();
    }

    // Stagger the flight of the original engraved letters in depth.
    // The second wave reaches the corners as the wings finish opening.
    const flight = (Math.min(t, .9) - .54) * 2.45 + p * 1.14;
    for (let i = 0; i < points.length; i++) {
      const g = points[i];
      const z = (g.radius + flight * (.8 + g.delay * 3)) % 1;
      const d = z * z * r * 1.24;
      const a = g.phase + turn * (.8 - z);
      const u = d * Math.cos(a), v = d * Math.sin(a);
      if (x + u < -40 || x + u > w + 40 || y + v < -40 || y + v > h + 40) continue;
      const opacity = light * ease(width * .29, width * .58, d) * (1 - ease(.92, 1, z));
      if (!opacity) continue;
      if (i % 4 === 0) {
        const tail = .96 - .19 * flare * z;
        sky.globalAlpha = opacity * (.16 + .28 * flare);
        sky.strokeStyle = i % 12 ? gold : gleam;
        sky.lineWidth = z;
        sky.beginPath();
        sky.moveTo(u * tail, v * tail);
        sky.lineTo(u, v);
        sky.stroke();
      }
      if (i % 23 === 0) star(u, v, z * 17, opacity, sky);
      else stamp(g.index, i % 5 ? g.tone : 3, u, v, 4 + z * z * 13, opacity * .83, sky);
    }
  }

  // On the way through the pupil the sword takes centre stage. Then a
  // single pullback carries its tip and the actual project heading together.
  // Read the untransformed sticky parent, so the button can leave its column
  // without changing the document flow or the position of the Projects link.
  function frameProjects(t, y, offset) {
    let scene;
    const { turn, land, top, seal, stage, target } = camera;
    const p = Math.max(0, Math.min(1, (y - turn) / (land - turn)));
    const centre = ease(.48, .77, t);
    const zoom = ease(0, 1, p);
    const box = centre ? art.getBoundingClientRect() : null;
    const intro = mobile.matches ? 1 : 1 - ease(.44, .605, t);
    copy.style.setProperty('--intro', intro);
    if (copy.inert !== (intro === 0)) copy.inert = intro === 0;
    art.style.setProperty('--lens', 1 - ease(.45, .61, t));
    if (engraving.inert !== (t >= .61)) {
      engraving.inert = t >= .61;
      engraving.setAttribute('aria-pressed', 'false');
    }

    if (!box) {
      art.style.removeProperty('--camera');
    } else {
      const dx = (camera.axis - box.left - box.width / 2) * centre;
      // Choose the exponent so the last pixel of the zoom travels at
      // exactly one pixel per pixel of scroll, matching normal page flow.
      const follow = (land - turn) / Math.max(1, stage - target);
      const cy = mix(stage, target, Math.pow(p, follow)) - Math.max(0, y - land);
      const dy = (cy - box.top - box.height / 2) * centre;
      const width = mix(box.width * magnification, seal, zoom);
      const scale = width / (box.width * magnification);
      art.style.setProperty('--camera', `translate(${dx}px, ${dy}px) scale(${scale})`);

      scene = {
        x: box.left + box.width / 2 + dx,
        y: box.top + box.height / 2 + dy + (offset * box.width * scale + hiltY(t) * width) / 600,
        width, p
      };

      if (p > 0 && p < 1) {
        const shift = cy + width / 2 - (top - y);
        const textScale = 1 + (mobile.matches ? .11 : .38) * (1 - zoom);
        opening.style.setProperty('--perspective', `translateY(${shift}px) scale(${textScale})`);
      }
    }
    if (!p || p === 1) opening.style.removeProperty('--perspective');
    const title = ease(.06, .55, p);
    opening.style.setProperty('--orbit-light', .225 * ease(.01, .53, p));
    opening.style.setProperty('--orbit-scale', 1.35 - .35 * zoom);
    opening.style.setProperty('--title-light', title);
    opening.style.setProperty('--focus', title > 0 && title < 1 ? `blur(${(1 - title) * 4}px)` : 'none');
    opening.style.setProperty('--project-light', ease(.24, .73, p));
    return scene;
  }

  function paint() {
    frame = 0;
    if (!plates || motion.matches) return;
    const y = window.scrollY;
    const position = Math.max(start, Math.min(camera.land, y));
    if (previous === position) return;
    const t = Math.min(1, (position - start) / (end - start));
    // On a tall phone, centre the eye between the navigation and the fold.
    const offset = mobile.matches ? 77 * ease(.17, .313, t) * (1 - ease(.48, .77, t)) : 0;
    const points = plates[document.documentElement.dataset.theme];
    const scene = frameProjects(t, y, offset);
    firmament(t, scene, points);
    const redraw = previous === null || previous < end || position < end;
    previous = position;
    // Once the wings open we move the finished print as one surface.
    if (!redraw) return;
    ctx.clearRect(-180, -180, 960, 960);
    art.style.setProperty('--ink-opacity', 1 - ease(.117, .136, t));
    art.style.setProperty('--turn', t * 90 + 'deg');
    art.style.setProperty('--sky', .78 - .74 * ease(.115, .196, t));
    if (!t) return;
    const scale = mix(1, magnification, ease(.18, .334, t));
    ctx.save();
    ctx.translate(300, 300 + offset);
    ctx.scale(scale, scale);
    awakening(t);
    vision(t);
    passage(t, points);
    seraph(t, points);
    ctx.restore();
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(paint);
  }

  function layout() {
    if (!plates || motion.matches) return;
    const travel = parseFloat(getComputedStyle(inner, '::after').height);
    const pin = parseFloat(getComputedStyle(art).top);
    const entry = inner.getBoundingClientRect().top + scrollY + copy.offsetTop + copy.offsetHeight;
    const width = art.offsetWidth;
    magnification = mobile.matches ? Math.min(1.17, innerWidth * .88 / width) : 1;
    start = mobile.matches ? Math.max(0, entry - Math.min(innerHeight * .61, 510, innerHeight - width - 32)) : 0;
    end = mobile.matches ? entry - pin + travel : travel;
    const top = hero.getBoundingClientRect().bottom + scrollY;
    const nav = parseFloat(getComputedStyle(hero).paddingTop);
    const seal = Math.min(172, Math.max(96, innerHeight * .17));
    const turn = mix(start, end, .90);
    const target = nav + 20 + seal / 2;
    const stage = Math.min((innerHeight + nav) / 2, top - turn - width * .59);
    camera = { axis: hero.clientWidth / 2, height: innerHeight, turn, land: top - target - seal / 2, top, seal, stage, target };
    const size = Math.round(width * 1.6 * Math.min(devicePixelRatio, 2));
    if (canvas.width !== size) canvas.width = canvas.height = size;
    const scale = size / 960;
    ctx.setTransform(scale, 0, 0, scale, size * 3 / 16, size * 3 / 16);
    previous = null;
    schedule();
  }

  function activate() {
    if (!plates) return;
    hero.classList.toggle('has-scene', !motion.matches);
    if (motion.matches) {
      window.removeEventListener('scroll', schedule);
      field.width = 0;
      copy.inert = engraving.inert = false;
      ctx.clearRect(-180, -180, 960, 960);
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
      plates = { dark, light };
      canvas.setAttribute('aria-hidden', 'true');
      const gilding = document.createElement('span');
      gilding.className = 'gilding';
      gilding.setAttribute('aria-hidden', 'true');
      gilding.addEventListener('animationend', () => gilding.remove(), { once: true });
      image.after(gilding, canvas);
      field.className = 'celestial-field';
      field.setAttribute('aria-hidden', 'true');
      hero.before(field);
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
