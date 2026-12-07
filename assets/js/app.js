import { CERTIFICATIONS, COMMANDS, EDUCATION, EXPERIENCE, SKILL_GROUPS } from './data.js';
import { initHeroCanvas } from './hero-canvas.js';

/**
 * Helper to create an element with className and textContent safely (zero innerHTML).
 */
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (typeof text === 'string') node.textContent = text;
  return node;
}

function initGalleries() {
  document.querySelectorAll('.project-media[data-gallery]').forEach((gallery) => {
    const mainImg = gallery.querySelector('.gallery-main-img');
    const captionEl = gallery.querySelector('.gallery-caption-text');
    const thumbs = gallery.querySelectorAll('.thumb-btn');
    if (!mainImg || !captionEl || !thumbs.length) return;

    thumbs.forEach((btn) => {
      btn.addEventListener('click', () => {
        const src = btn.getAttribute('data-src');
        const alt = btn.getAttribute('data-alt');
        const caption = btn.getAttribute('data-caption');
        if (!src) return;

        thumbs.forEach((t) => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');

        mainImg.setAttribute('src', src);
        if (alt) mainImg.setAttribute('alt', alt);
        if (caption) captionEl.textContent = caption;
      });
    });
  });
}

function initProjectTabs() {
  document.querySelectorAll('.project-tabs').forEach((group) => {
    const buttons = group.querySelectorAll('.tab-btn');
    const panels = group.querySelectorAll('.tab-panel');

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-tab');
        if (!targetId) return;

        buttons.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        panels.forEach((p) => p.classList.remove('active'));

        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        const targetPanel = document.getElementById(targetId);
        if (targetPanel) targetPanel.classList.add('active');
      });
    });
  });
}

function renderExperience(filter = 'all') {
  const container = document.getElementById('experience-list');
  if (!container) return;

  const items = filter === 'all'
    ? EXPERIENCE
    : EXPERIENCE.filter((item) => item.domains.includes(filter));

  const fragment = document.createDocumentFragment();

  items.forEach((item) => {
    const isGoogle = item.company === 'Google';
    const card = el('article', isGoogle ? 'exp-card exp-card-current' : 'exp-card');

    const header = el('div', 'exp-header');
    const left = el('div');

    const companyRow = el('div', 'exp-company-row');
    if (item.icon) {
      const cLogo = document.createElement('img');
      cLogo.src = item.icon;
      cLogo.alt = item.company;
      cLogo.className = 'exp-company-logo';
      cLogo.width = 24;
      cLogo.height = 24;
      cLogo.loading = 'lazy';
      companyRow.appendChild(cLogo);
    }
    companyRow.appendChild(el('h3', 'exp-company', item.company));
    if (item.badge) {
      companyRow.appendChild(el('span', 'exp-badge', item.badge));
    }
    left.appendChild(companyRow);
    left.appendChild(el('p', 'exp-role', item.role));

    const meta = el('div', 'exp-meta');
    meta.appendChild(el('span', '', item.dates));
    meta.appendChild(el('span', 'exp-location', item.location));

    header.appendChild(left);
    header.appendChild(meta);
    card.appendChild(header);

    card.appendChild(el('p', 'exp-summary', item.summary));

    if (item.highlight) {
      card.appendChild(el('div', 'exp-highlight', item.highlight));
    }

    if (item.bullets && item.bullets.length) {
      const ul = el('ul', 'exp-bullets');
      item.bullets.forEach((b) => ul.appendChild(el('li', '', b)));
      card.appendChild(ul);
    }

    const tags = el('div', 'tech-tags');
    item.skills.forEach((skill) => tags.appendChild(el('span', 'tag', skill)));
    card.appendChild(tags);

    fragment.appendChild(card);
  });

  container.replaceChildren(fragment);
}

function initExperienceFilters() {
  const bar = document.getElementById('experience-filters');
  if (!bar) return;

  const pills = bar.querySelectorAll('.filter-pill');
  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const filter = pill.getAttribute('data-filter') || 'all';
      pills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      renderExperience(filter);
    });
  });

  renderExperience('all');
}

function renderSkills(category = 'all') {
  const container = document.getElementById('skills-grid');
  if (!container) return;

  const groups = category === 'all'
    ? SKILL_GROUPS
    : SKILL_GROUPS.filter((g) => g.category === category);

  const fragment = document.createDocumentFragment();

  groups.forEach((group) => {
    const card = el('div', 'skill-group-card');
    const title = el('h3', 'skill-group-title');
    title.appendChild(el('span', '', group.title));
    title.appendChild(el('span', 'skill-group-count', `${group.items.length} skills`));
    card.appendChild(title);

    const chips = el('div', 'skill-chips');
    group.items.forEach((skill) => {
      const cls = skill.core ? 'skill-chip skill-chip-core' : 'skill-chip';
      chips.appendChild(el('span', cls, skill.name));
    });
    card.appendChild(chips);
    fragment.appendChild(card);
  });

  container.replaceChildren(fragment);
}

function initSkillFilters() {
  const bar = document.getElementById('skills-filters');
  if (!bar) return;

  const pills = bar.querySelectorAll('.filter-pill');
  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const cat = pill.getAttribute('data-skill-cat') || 'all';
      pills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      renderSkills(cat);
    });
  });

  renderSkills('all');
}

function renderEducationAndCerts() {
  const eduContainer = document.getElementById('education-list');
  if (eduContainer) {
    const frag = document.createDocumentFragment();
    EDUCATION.forEach((edu) => {
      const card = el('div', edu.isAiMaster ? 'edu-card edu-card-ai' : 'edu-card');
      const top = el('div', 'edu-top');
      const schoolWrap = el('span', 'edu-school-wrap');
      if (edu.icon) {
        const logo = document.createElement('img');
        logo.src = edu.icon;
        logo.alt = edu.alt || '';
        logo.className = 'edu-logo';
        logo.width = 26;
        logo.height = 26;
        logo.loading = 'lazy';
        schoolWrap.appendChild(logo);
      }
      schoolWrap.appendChild(el('span', 'edu-school', edu.school));
      top.appendChild(schoolWrap);

      const metaRight = el('div', 'edu-top-meta');
      if (edu.badge) {
        metaRight.appendChild(el('span', 'edu-ai-badge', edu.badge));
      }
      metaRight.appendChild(el('span', 'edu-year', edu.year));
      top.appendChild(metaRight);

      card.appendChild(top);
      card.appendChild(el('div', edu.isAiMaster ? 'edu-degree edu-degree-ai' : 'edu-degree', edu.degree));
      if (edu.focus) {
        card.appendChild(el('p', 'edu-focus', edu.focus));
      }
      if (edu.thesis) {
        card.appendChild(el('div', edu.isAiMaster ? 'edu-thesis edu-thesis-box' : 'edu-thesis', edu.thesis));
      }
      if (edu.courses && edu.courses.length) {
        const coursesBlock = el('div', 'edu-courses-block');
        coursesBlock.appendChild(el('div', 'edu-courses-label', 'Core AI Coursework'));
        const courseList = el('div', 'edu-courses');
        edu.courses.forEach((course) => {
          courseList.appendChild(el('span', 'edu-course-chip', course));
        });
        coursesBlock.appendChild(courseList);
        card.appendChild(coursesBlock);
      }
      frag.appendChild(card);
    });
    eduContainer.replaceChildren(frag);
  }

  const certContainer = document.getElementById('certifications-list');
  if (certContainer) {
    const frag = document.createDocumentFragment();
    CERTIFICATIONS.forEach((cert) => {
      const card = el('div', 'cert-card');
      if (cert.icon) {
        const icon = document.createElement('img');
        icon.src = cert.icon;
        icon.alt = cert.alt || '';
        icon.className = 'cert-icon';
        icon.width = 36;
        icon.height = 36;
        icon.loading = 'lazy';
        card.appendChild(icon);
      }
      const body = el('div', 'cert-body');
      body.appendChild(el('div', 'cert-name', cert.name));
      body.appendChild(el('div', 'cert-issuer', cert.issuer));
      card.appendChild(body);
      frag.appendChild(card);
    });
    certContainer.replaceChildren(frag);
  }
}

function initCommandPalette() {
  const modal = document.getElementById('cmd-modal');
  const trigger = document.getElementById('cmd-palette-trigger');
  const backdrop = document.getElementById('cmd-backdrop');
  const closeBtn = document.getElementById('cmd-close-btn');
  const input = document.getElementById('cmd-input');
  const resultsEl = document.getElementById('cmd-results');
  if (!modal || !input || !resultsEl) return;

  let filtered = [...COMMANDS];
  let selectedIdx = 0;

  function executeCommand(cmd) {
    closeModal();
    if (cmd.action === 'scroll') {
      const target = document.querySelector(cmd.target);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    } else if (cmd.action === 'url') {
      window.open(cmd.target, '_blank', 'noopener,noreferrer');
    }
  }

  function renderList() {
    const frag = document.createDocumentFragment();
    if (!filtered.length) {
      const empty = el('li', 'cmd-item', 'No matching commands');
      frag.appendChild(empty);
      resultsEl.replaceChildren(frag);
      return;
    }

    filtered.forEach((cmd, idx) => {
      const li = el('li', idx === selectedIdx ? 'cmd-item selected' : 'cmd-item');
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', idx === selectedIdx ? 'true' : 'false');
      li.appendChild(el('span', '', cmd.label));
      li.appendChild(el('span', 'cmd-item-tag', cmd.tag));
      li.addEventListener('click', () => executeCommand(cmd));
      li.addEventListener('mouseenter', () => {
        selectedIdx = idx;
        renderList();
      });
      frag.appendChild(li);
    });
    resultsEl.replaceChildren(frag);
  }

  function openModal() {
    modal.classList.remove('hidden');
    input.value = '';
    filtered = [...COMMANDS];
    selectedIdx = 0;
    renderList();
    window.requestAnimationFrame(() => input.focus());
  }

  function closeModal() {
    modal.classList.add('hidden');
  }

  if (trigger) trigger.addEventListener('click', openModal);
  if (backdrop) backdrop.addEventListener('click', closeModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    filtered = COMMANDS.filter(
      (c) => c.label.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q)
    );
    selectedIdx = 0;
    renderList();
  });

  document.addEventListener('keydown', (e) => {
    const isCmdK = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k';
    if (isCmdK) {
      e.preventDefault();
      if (modal.classList.contains('hidden')) {
        openModal();
      } else {
        closeModal();
      }
      return;
    }

    if (modal.classList.contains('hidden')) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      closeModal();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filtered.length) {
        selectedIdx = (selectedIdx + 1) % filtered.length;
        renderList();
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filtered.length) {
        selectedIdx = (selectedIdx - 1 + filtered.length) % filtered.length;
        renderList();
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filtered[selectedIdx]) {
        executeCommand(filtered[selectedIdx]);
      }
    }
  });
}

function initScrollAndNav() {
  const progressBar = document.getElementById('scroll-progress');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  function onScroll() {
    const scrollTop = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (progressBar) {
      progressBar.style.width = `${Math.min(100, (scrollTop / maxScroll) * 100)}%`;
    }

    let activeId = '';
    for (const sec of sections) {
      const top = sec.offsetTop - 130;
      if (scrollTop >= top) {
        activeId = sec.id;
      }
    }

    navLinks.forEach((link) => {
      const target = link.getAttribute('data-section');
      link.classList.toggle('active', target === activeId);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', () => {
      const isHidden = mobileNav.classList.toggle('hidden');
      menuBtn.setAttribute('aria-expanded', isHidden ? 'false' : 'true');
    });
    mobileNav.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        mobileNav.classList.add('hidden');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Reveal observer
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    reveals.forEach((node) => observer.observe(node));
  } else {
    reveals.forEach((node) => node.classList.add('is-visible'));
  }
}

function initPortraitEffects() {
  const wrap = document.getElementById('hero-portrait-wrap');
  const ring = document.getElementById('hero-portrait-ring');
  if (!wrap || !ring) return;

  const prefersReduced =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  ring.addEventListener('pointermove', (ev) => {
    const rect = ring.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = Math.max(-1, Math.min(1, ((ev.clientX - rect.left) / rect.width) * 2 - 1));
    const ny = Math.max(-1, Math.min(1, ((ev.clientY - rect.top) / rect.height) * 2 - 1));
    wrap.style.setProperty('--tilt-x', `${(-ny * 12).toFixed(2)}deg`);
    wrap.style.setProperty('--tilt-y', `${(nx * 12).toFixed(2)}deg`);
    wrap.style.setProperty('--sheen-x', `${(((nx + 1) / 2) * 100).toFixed(1)}%`);
    wrap.style.setProperty('--sheen-y', `${(((ny + 1) / 2) * 100).toFixed(1)}%`);
    wrap.style.setProperty('--sheen-opacity', '1');
  });

  ring.addEventListener('pointerleave', () => {
    wrap.style.setProperty('--tilt-x', '0deg');
    wrap.style.setProperty('--tilt-y', '0deg');
    wrap.style.setProperty('--sheen-opacity', '0');
  });
}

function initAmbientMarginCanvas() {
  const canvas = document.getElementById('ambient-margin-canvas');
  if (!canvas || typeof canvas.getContext !== 'function') return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const prefersReduced =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let w = 0;
  let h = 0;
  let dpr = 1;
  let rafId = null;
  const nodes = [];

  function isNarrowViewport() {
    return window.innerWidth <= 1280;
  }

  function resize() {
    if (isNarrowViewport()) {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      nodes.length = 0;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    nodes.length = 0;
    const gutterW = Math.max(120, (w - 1180) * 0.5);
    const count = Math.min(56, Math.max(24, Math.floor((gutterW * h) / 14000)));
    for (let i = 0; i < count; i++) {
      const onLeft = i % 2 === 0;
      const x = onLeft
        ? Math.random() * Math.min(gutterW + 40, w * 0.24)
        : w - Math.random() * Math.min(gutterW + 40, w * 0.24);
      nodes.push({
        x,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: 1.3 + Math.random() * 1.6,
        hue: i % 3 === 0 ? '56, 189, 248' : i % 3 === 1 ? '52, 211, 153' : '129, 140, 248',
        depth: 0.12 + Math.random() * 0.22,
      });
    }
    if (rafId === null) {
      rafId = window.requestAnimationFrame(drawFrame);
    }
  }

  function drawFrame() {
    rafId = null;
    if (isNarrowViewport()) return;
    ctx.clearRect(0, 0, w, h);
    const sy = window.scrollY || 0;
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      if (!prefersReduced) {
        a.x += a.vx;
        a.y += a.vy;
        if (a.y < -20) a.y = h + 20;
        if (a.y > h + 20) a.y = -20;
      }
      a._dy = ((a.y - sy * a.depth) % (h + 40) + (h + 40)) % (h + 40) - 20;
    }

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dist = Math.hypot(a.x - b.x, a._dy - b._dy);
        if (dist < 135) {
          const alpha = (1 - dist / 135) * 0.24;
          ctx.strokeStyle = `rgba(${a.hue}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a._dy);
          ctx.lineTo(b.x, b._dy);
          ctx.stroke();
        }
      }
    }

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      ctx.fillStyle = `rgba(${a.hue}, 0.65)`;
      ctx.beginPath();
      ctx.arc(a.x, a._dy, a.r, 0, Math.PI * 2);
      ctx.fill();
    }
    if (!isNarrowViewport()) {
      rafId = window.requestAnimationFrame(drawFrame);
    }
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });
}

function init() {
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  initHeroCanvas(document.getElementById('hero-canvas'));
  initPortraitEffects();
  initAmbientMarginCanvas();
  initGalleries();
  initProjectTabs();
  initExperienceFilters();
  initSkillFilters();
  renderEducationAndCerts();
  initCommandPalette();
  initScrollAndNav();
}

document.addEventListener('DOMContentLoaded', init);
