/**
 * Interactive Hero Systems-Topology Canvas & Savage DRX Tactical Radar Canvas.
 * Respects prefers-reduced-motion and scales cleanly for HiDPI displays.
 */

const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initHeroCanvas(canvas) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let nodes = [];
  let rafId = null;
  const pointer = { x: -9999, y: -9999, active: false };

  function isMobileViewport() {
    return window.matchMedia('(max-width: 760px)').matches;
  }

  function resize() {
    if (isMobileViewport()) {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }
    const rect = canvas.getBoundingClientRect();
    width = Math.max(320, rect.width);
    height = Math.max(320, rect.height);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetCount = Math.min(72, Math.max(28, Math.floor((width * height) / 18000)));
    nodes = Array.from({ length: targetCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      r: i % 7 === 0 ? 2.6 : 1.5,
      accent: i % 5 === 0,
    }));
    if (!REDUCED_MOTION && rafId === null) {
      rafId = window.requestAnimationFrame(drawFrame);
    }
  }

  function drawFrame() {
    rafId = null;
    if (isMobileViewport()) return;
    ctx.clearRect(0, 0, width, height);

    // Subtle architectural coordinate grid
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.045)';
    ctx.lineWidth = 1;
    const grid = 64;
    ctx.beginPath();
    for (let x = 0; x < width; x += grid) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
    }
    for (let y = 0; y < height; y += grid) {
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
    }
    ctx.stroke();

    const maxDist = 148;
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      if (!REDUCED_MOTION) {
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        if (pointer.active) {
          const dx = pointer.x - n.x;
          const dy = pointer.y - n.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 1 && dist < 170) {
            const force = (170 - dist) / 170;
            n.x -= (dx / dist) * force * 0.9;
            n.y -= (dy / dist) * force * 0.9;
          }
        }
      }

      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const dist = Math.hypot(n.x - m.x, n.y - m.y);
        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.24;
          ctx.strokeStyle = n.accent
            ? `rgba(52, 211, 153, ${alpha.toFixed(3)})`
            : `rgba(56, 189, 248, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.stroke();
        }
      }

      if (pointer.active) {
        const pDist = Math.hypot(n.x - pointer.x, n.y - pointer.y);
        if (pDist < 190) {
          const alpha = (1 - pDist / 190) * 0.38;
          ctx.strokeStyle = `rgba(56, 189, 248, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = n.accent ? 'rgba(52, 211, 153, 0.85)' : 'rgba(56, 189, 248, 0.75)';
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!REDUCED_MOTION && !isMobileViewport()) {
      rafId = window.requestAnimationFrame(drawFrame);
    }
  }

  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
    pointer.active = pointer.y >= 0 && pointer.y <= rect.height;
  });
  window.addEventListener('mouseleave', () => {
    pointer.active = false;
  });

  resize();
  drawFrame();
}

export function initSavageRadarCanvas(canvas) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let angle = 0;
  const cursor = { x: 0.5, y: 0.5, active: false };

  const units = [
    { x: 0.22, y: 0.34, faction: 'human', label: 'STRONGHOLD' },
    { x: 0.28, y: 0.42, faction: 'human', label: 'ARMORY' },
    { x: 0.34, y: 0.48, faction: 'human', label: 'SQUAD-1' },
    { x: 0.45, y: 0.52, faction: 'neutral', label: 'GOLD MINE' },
    { x: 0.56, y: 0.38, faction: 'neutral', label: 'REDSTONE' },
    { x: 0.78, y: 0.66, faction: 'beast', label: 'LAIR' },
    { x: 0.71, y: 0.59, faction: 'beast', label: 'SUBLAIR' },
    { x: 0.64, y: 0.53, faction: 'beast', label: 'STALKERS' },
  ];

  function resize() {
    const rect = canvas.getBoundingClientRect();
    width = Math.max(280, rect.width);
    height = Math.max(260, rect.height);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function render() {
    ctx.clearRect(0, 0, width, height);

    const cx = width * 0.5;
    const cy = height * 0.5;
    const radius = Math.min(width, height) * 0.42;

    // Topographic contour rings
    for (let i = 1; i <= 4; i++) {
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.12)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, (radius * i) / 4, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Crosshairs
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.09)';
    ctx.beginPath();
    ctx.moveTo(cx - radius, cy);
    ctx.lineTo(cx + radius, cy);
    ctx.moveTo(cx, cy - radius);
    ctx.lineTo(cx, cy + radius);
    ctx.stroke();

    // River ford path
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.28)';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(width * 0.12, height * 0.76);
    ctx.bezierCurveTo(width * 0.36, height * 0.62, width * 0.58, height * 0.38, width * 0.88, height * 0.24);
    ctx.stroke();

    // Radar sweep cone
    const sweepAngle = cursor.active
      ? Math.atan2(cursor.y * height - cy, cursor.x * width - cx)
      : angle;

    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
    grad.addColorStop(0, 'rgba(251, 191, 36, 0.24)');
    grad.addColorStop(1, 'rgba(251, 191, 36, 0.02)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, sweepAngle - 0.38, sweepAngle);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = 'rgba(251, 191, 36, 0.65)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(sweepAngle) * radius, cy + Math.sin(sweepAngle) * radius);
    ctx.stroke();

    // Plot battlefield entities
    ctx.font = '600 10px ui-monospace, SFMono-Regular, Menlo, monospace';
    for (const u of units) {
      const ux = u.x * width;
      const uy = u.y * height;
      const color =
        u.faction === 'human'
          ? '#38bdf8'
          : u.faction === 'beast'
            ? '#f87171'
            : '#fbbf24';

      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(ux, uy, 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = color;
      ctx.globalAlpha = 0.32;
      ctx.beginPath();
      ctx.arc(ux, uy, 9, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;

      ctx.fillStyle = 'rgba(226, 232, 240, 0.8)';
      ctx.fillText(u.label, ux + 10, uy + 3);
    }

    if (!REDUCED_MOTION) {
      angle += 0.014;
      window.requestAnimationFrame(render);
    }
  }

  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    cursor.x = (e.clientX - rect.left) / rect.width;
    cursor.y = (e.clientY - rect.top) / rect.height;
    cursor.active = true;
  });

  canvas.addEventListener('mouseleave', () => {
    cursor.active = false;
  });

  window.addEventListener('resize', resize);
  resize();
  render();
}
