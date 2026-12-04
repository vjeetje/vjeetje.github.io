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
    const card = el('article', 'exp-card');

    const header = el('div', 'exp-header');
    const left = el('div');

    const companyRow = el('div', 'exp-company-row');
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
      const card = el('div', 'edu-card');
      const top = el('div', 'edu-top');
      top.appendChild(el('span', 'edu-school', edu.school));
      top.appendChild(el('span', 'edu-year', edu.year));
      card.appendChild(top);
      card.appendChild(el('div', 'edu-degree', edu.degree));
      if (edu.thesis) {
        card.appendChild(el('div', 'edu-thesis', edu.thesis));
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
      card.appendChild(el('div', 'cert-name', cert.name));
      card.appendChild(el('div', 'cert-issuer', cert.issuer));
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

  const buttons = Array.from(wrap.querySelectorAll('.portrait-fx-btn'));
  const validModes = new Set(['halo', 'tilt', 'orbital', 'signature']);

  function setMode(mode, persist = true) {
    const next = validModes.has(mode) ? mode : 'signature';
    wrap.setAttribute('data-portrait-fx', next);
    buttons.forEach((btn) => {
      const isActive = btn.dataset.fx === next;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-checked', isActive ? 'true' : 'false');
    });
    if (next !== 'tilt' && next !== 'signature') {
      wrap.style.setProperty('--tilt-x', '0deg');
      wrap.style.setProperty('--tilt-y', '0deg');
      wrap.style.setProperty('--sheen-opacity', '0');
    }
    if (persist) {
      try {
        window.localStorage.setItem('xr_portrait_fx', next);
      } catch (_) {
        // Ignore storage errors in private browsing
      }
    }
  }

  let saved = 'signature';
  try {
    const stored = window.localStorage.getItem('xr_portrait_fx');
    if (stored && validModes.has(stored)) saved = stored;
  } catch (_) {
    // Ignore storage errors
  }
  setMode(saved, false);

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => setMode(btn.dataset.fx || 'signature', true));
  });

  const prefersReduced =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReduced) {
    ring.addEventListener('pointermove', (ev) => {
      const mode = wrap.getAttribute('data-portrait-fx');
      if (mode !== 'tilt' && mode !== 'signature') return;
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
}

function init() {
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  initHeroCanvas(document.getElementById('hero-canvas'));
  initPortraitEffects();
  initGalleries();
  initProjectTabs();
  initExperienceFilters();
  initSkillFilters();
  renderEducationAndCerts();
  initCommandPalette();
  initScrollAndNav();
}

document.addEventListener('DOMContentLoaded', init);
