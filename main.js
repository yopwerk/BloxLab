/**
 * BloxLab Landing Page — Cinematic Animation Engine
 * Upgraded with GSAP + Lenis (Meng To Cinematic Motion System)
 * Smooth scroll, staggered reveals, parallax, magnetic hover, watermark drift
 * All animation guarded by prefers-reduced-motion.
 */

'use strict';

/* ─────────────────────────────────────────────
   MOTION PREFERENCE GUARD
───────────────────────────────────────────── */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ─────────────────────────────────────────────
   WAIT FOR GSAP + LENIS CDN SCRIPTS
   They load with defer, so we wait for DOMContentLoaded
   then check gsap is ready before running animations.
───────────────────────────────────────────── */
function waitForGSAP(cb) {
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    cb();
  } else {
    // Poll up to ~2s in case of slow CDN
    let tries = 0;
    const id = setInterval(() => {
      tries++;
      if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        clearInterval(id);
        cb();
      } else if (tries > 40) {
        clearInterval(id);
        // Fallback: show all content without animation
        initFallbackReveal();
      }
    }, 50);
  }
}

function initFallbackReveal() {
  document.querySelectorAll(
    '.reveal-up, .reveal-fade, [data-reveal], [data-reveal-item], [data-motion-text], [data-hero-eyebrow], [data-hero-h1], [data-hero-sub], [data-hero-btns], [data-hero-metrics], [data-hero-form]'
  ).forEach(el => {
    el.style.opacity = '1';
    el.style.transform = 'none';
    el.style.visibility = 'visible';
    el.classList.add('revealed');
  });
  document.querySelectorAll('.h2-inner').forEach(el => el.classList.add('revealed'));
  document.querySelectorAll('.hairline-h, .hairline-v').forEach(el => el.classList.add('drawn'));
}

/* ─────────────────────────────────────────────
   LENIS SMOOTH SCROLL
───────────────────────────────────────────── */
function initLenis() {
  if (reduceMotion || typeof Lenis === 'undefined') return null;

  const lenis = new Lenis({
    lerp: 0.08,
    smoothWheel: true,
    wheelMultiplier: 0.9,
    anchors: true,
  });

  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);

  return lenis;
}

/* ─────────────────────────────────────────────
   HERO CINEMATIC ENTRANCE
   Choreographed: bg parallax → eyebrow → h1 → sub → btns → metrics → form
───────────────────────────────────────────── */
function initHeroEntrance() {
  const eyebrow  = document.querySelector('[data-hero-eyebrow]');
  const h1Inner  = document.querySelector('.hero-h1-inner');
  const sub      = document.querySelector('[data-hero-sub]');
  const btns     = document.querySelector('[data-hero-btns]');
  const metrics  = document.querySelector('[data-hero-metrics]');
  const heroForm = document.querySelector('[data-hero-form]');

  if (reduceMotion) {
    [eyebrow, h1Inner, sub, btns, metrics, heroForm].forEach(el => {
      if (el) {
        gsap.set(el, { autoAlpha: 1, y: 0, clearProps: 'all' });
        el.classList.add('revealed');
      }
    });
    return;
  }

  // Initial state — invisible
  gsap.set([eyebrow, h1Inner, sub, btns, metrics, heroForm].filter(Boolean), {
    autoAlpha: 0,
    y: 24,
  });

  const tl = gsap.timeline({ delay: 0.15 });

  // Background scale-in
  const heroBg = document.querySelector('.hero-bg-img');
  if (heroBg) {
    gsap.fromTo(heroBg,
      { scale: 1.08, autoAlpha: 0 },
      { scale: 1.03, autoAlpha: 0.52, duration: 1.6, ease: 'power3.out' }
    );
  }

  // Eyebrow
  if (eyebrow) tl.to(eyebrow, { autoAlpha: 1, y: 0, duration: 0.75, ease: 'power4.out' }, 0.1);

  // H1 — special clip-path treatment (keep existing CSS .revealed class for clip)
  if (h1Inner) {
    tl.to(h1Inner, { autoAlpha: 1, y: 0, duration: 0.95, ease: 'power4.out' }, 0.25);
    setTimeout(() => h1Inner.classList.add('revealed'), 280);
  }

  // Subheadline
  if (sub) tl.to(sub, { autoAlpha: 1, y: 0, duration: 0.85, ease: 'power4.out' }, 0.42);

  // CTA Buttons
  if (btns) tl.to(btns, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power4.out' }, 0.56);

  // Form (right column) — slightly ahead of metrics for visual depth
  if (heroForm) tl.to(heroForm, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power4.out' }, 0.46);

  // Metrics — last, staggered children
  if (metrics) {
    tl.to(metrics, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power4.out' }, 0.65);
    // Stagger metric items
    const metricItems = metrics.querySelectorAll('.metric-item');
    if (metricItems.length) {
      gsap.set(metricItems, { autoAlpha: 0, y: 12 });
      tl.to(metricItems, {
        autoAlpha: 1,
        y: 0,
        duration: 0.65,
        ease: 'power3.out',
        stagger: 0.08,
      }, 0.75);
    }
  }

  // Hairline-h and hairline-v draws
  setTimeout(() => {
    document.querySelectorAll('.hairline-h, .hairline-v').forEach(el => el.classList.add('drawn'));
  }, 1200);
}

/* ─────────────────────────────────────────────
   HERO PARALLAX (GSAP ScrollTrigger)
   bg drifts at 0.07x scroll
───────────────────────────────────────────── */
function initHeroParallax() {
  if (reduceMotion) return;

  const heroBg = document.querySelector('.hero-bg-img');
  const hero   = document.getElementById('hero');
  if (!heroBg || !hero) return;

  gsap.to(heroBg, {
    yPercent: 12,
    ease: 'none',
    scrollTrigger: {
      trigger: hero,
      start: 'top top',
      end: 'bottom top',
      scrub: 1.2,
      invalidateOnRefresh: true,
    },
  });
}

/* ─────────────────────────────────────────────
   H2 SECTION HEADINGS — Clip-path reveal
   Keeps existing CSS .h2-inner clip system,
   but now triggered via GSAP ScrollTrigger timing.
───────────────────────────────────────────── */
function initH2Reveals() {
  if (reduceMotion) {
    document.querySelectorAll('.h2-inner').forEach(el => el.classList.add('revealed'));
    return;
  }

  document.querySelectorAll('.section-h2, .bento-h2').forEach(h2 => {
    const inner = h2.querySelector('.h2-inner');
    if (!inner) return;

    ScrollTrigger.create({
      trigger: h2,
      start: 'top 85%',
      once: true,
      onEnter: () => inner.classList.add('revealed'),
    });
  });
}

/* ─────────────────────────────────────────────
   HAIRLINE DRAWS
───────────────────────────────────────────── */
function initHairlineDraws() {
  if (reduceMotion) {
    document.querySelectorAll('.hairline-h, .hairline-v').forEach(el => el.classList.add('drawn'));
    return;
  }

  document.querySelectorAll('.hairline-h, .hairline-v').forEach(el => {
    // Skip ones already marked as pre-drawn in footer
    if (el.classList.contains('drawn')) return;

    ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      once: true,
      onEnter: () => {
        setTimeout(() => el.classList.add('drawn'), 60);
      },
    });
  });
}

/* ─────────────────────────────────────────────
   SCROLL REVEALS — data-reveal attribute system
   Presets: fade-up, blur-in, scale, slide-left, slide-right
───────────────────────────────────────────── */
const revealPresets = {
  'fade-up':    { from: { y: 32, autoAlpha: 0 },                          to: { y: 0, autoAlpha: 1 } },
  'blur-in':    { from: { y: 20, autoAlpha: 0, filter: 'blur(10px)' },    to: { y: 0, autoAlpha: 1, filter: 'blur(0px)' } },
  'scale':      { from: { scale: 0.96, autoAlpha: 0 },                    to: { scale: 1, autoAlpha: 1 } },
  'slide-left': { from: { x: 48, autoAlpha: 0 },                          to: { x: 0, autoAlpha: 1 } },
  'slide-right':{ from: { x: -48, autoAlpha: 0 },                         to: { x: 0, autoAlpha: 1 } },
};

function initScrollReveals() {
  if (reduceMotion) {
    document.querySelectorAll('[data-reveal], [data-reveal-item], .reveal-up, .reveal-fade').forEach(el => {
      gsap.set(el, { autoAlpha: 1, clearProps: 'all' });
      el.classList.add('revealed');
    });
    return;
  }

  // ── data-reveal-group: stagger children
  gsap.utils.toArray('[data-reveal-group]').forEach(group => {
    const items = group.querySelectorAll('[data-reveal-item], .portrait-card, .timeline-step, .faq-item, .arch-grid-cell, .big3-col');
    const targets = items.length ? items : Array.from(group.children);

    if (!targets.length) return;

    gsap.set(targets, { y: 36, autoAlpha: 0 });

    // On touch/tablet: immediately show portrait-card-body regardless of GSAP state
    const isTouchOrTablet = window.matchMedia('(max-width: 1023px)').matches;
    if (isTouchOrTablet) {
      targets.forEach(t => {
        const body = t.querySelector('.portrait-card-body');
        if (body) {
          body.style.cssText += '; opacity: 1 !important; transform: none !important; visibility: visible !important;';
        }
      });
    }

    ScrollTrigger.create({
      trigger: group,
      start: 'top 82%',
      once: true,
      onEnter: () => {
        gsap.to(targets, {
          y: 0,
          autoAlpha: 1,
          duration: 0.95,
          ease: 'power4.out',
          stagger: 0.075,
          onStart: () => {
            // Also trigger CSS .revealed class for any CSS transitions
            targets.forEach(t => t.classList.add('revealed'));
          },
          onComplete: () => {
            // On touch/tablet: force portrait-card-body visible via inline style
            const isTouchOrTablet = window.matchMedia('(max-width: 1023px)').matches;
            if (isTouchOrTablet) {
              targets.forEach(t => {
                const body = t.querySelector('.portrait-card-body');
                if (body) {
                  body.style.opacity = '1';
                  body.style.transform = 'none';
                  body.style.visibility = 'visible';
                }
              });
            }
          }
        });
      },
    });
  });

  // ── data-reveal: individual elements with preset
  gsap.utils.toArray('[data-reveal]:not([data-reveal-item])').forEach(el => {
    const preset  = revealPresets[el.dataset.reveal] || revealPresets['fade-up'];
    const delay   = Number(el.dataset.revealDelay || 0);

    gsap.set(el, preset.from);

    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(el, {
          ...preset.to,
          duration: 0.9,
          ease: 'power4.out',
          delay,
          onStart: () => el.classList.add('revealed'),
        });
      },
    });
  });

  // ── Fallback: .reveal-up and .reveal-fade (old CSS class system still used in HTML)
  gsap.utils.toArray('.reveal-up:not([data-reveal]), .reveal-fade:not([data-reveal])').forEach(el => {
    // Skip if already handled by data-reveal or inside a data-reveal-group
    if (el.closest('[data-reveal-group]')) return;

    gsap.set(el, { y: 28, autoAlpha: 0 });

    ScrollTrigger.create({
      trigger: el,
      start: 'top 84%',
      once: true,
      onEnter: () => {
        gsap.to(el, {
          y: 0,
          autoAlpha: 1,
          duration: 0.9,
          ease: 'power4.out',
          onStart: () => el.classList.add('revealed'),
        });
      },
    });
  });
}

/* ─────────────────────────────────────────────
   WATERMARK DRIFT (GSAP scrub)
   Each watermark drifts ±10px as parent section scrolls.
   Alternating direction for woven visual rhythm.
───────────────────────────────────────────── */
function initWatermarkDrift() {
  if (reduceMotion) return;

  document.querySelectorAll('.watermark-num, .timeline-watermark').forEach((mark, i) => {
    const parent = mark.closest('.big3-col, .timeline-step');
    if (!parent) return;

    const dir = i % 2 === 0 ? -10 : 10;

    gsap.fromTo(mark,
      { y: dir * -1 },
      {
        y: dir,
        ease: 'none',
        scrollTrigger: {
          trigger: parent,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.4,
          invalidateOnRefresh: true,
        },
      }
    );
  });
}

/* ─────────────────────────────────────────────
   SANCTUARY CORE SIMULATOR BAR ANIMATIONS
   Bars animate from 0 → target value once on viewport entry
───────────────────────────────────────────── */
function initSanctuaryBars() {
  const wrapper = document.querySelector('.simulator-wrapper');
  if (!wrapper) return;

  // Store bar targets
  const bars = wrapper.querySelectorAll('.sim-bar-fill');
  const targetWidths = [];

  bars.forEach(bar => {
    const w = parseFloat(bar.style.width) || 0;
    targetWidths.push(w);
    bar.style.width = '0%';
  });

  if (reduceMotion) {
    bars.forEach((bar, i) => { bar.style.width = `${targetWidths[i]}%`; });
    return;
  }

  ScrollTrigger.create({
    trigger: wrapper,
    start: 'top 80%',
    once: true,
    onEnter: () => {
      bars.forEach((bar, i) => {
        gsap.to(bar, {
          width: `${targetWidths[i]}%`,
          duration: 1.1,
          ease: 'power3.out',
          delay: i * 0.12,
        });
      });
    },
  });

  // Simulator toggle
  const toggleBtns = wrapper.querySelectorAll('.sim-toggle-btn');
  const simData = {
    prefab:  [22, 18, 35],
    bloxlab: [91, 88, 95],
  };

  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      toggleBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const sim    = btn.dataset.sim;
      const values = simData[sim] || simData.bloxlab;

      // Animate to new values
      bars.forEach((bar, i) => {
        const track  = bar.closest('.sim-bar-track');
        const valEl  = bar.closest('.sim-row')?.querySelector('.sim-row-val');
        const target = values[i];

        if (track) {
          track.setAttribute('aria-valuenow', String(target));
        }

        if (valEl) {
          valEl.textContent = sim === 'bloxlab'
            ? (i === 2 ? 'Premium' : `${target}%`)
            : `${target}%`;
        }

        gsap.to(bar, {
          width: `${target}%`,
          duration: 0.75,
          ease: 'power3.out',
        });
      });
    });
  });
}

/* ─────────────────────────────────────────────
   MAGNETIC HOVER — CTA Buttons
───────────────────────────────────────────── */
function initMagnetic() {
  if (reduceMotion || window.matchMedia('(pointer: coarse)').matches) return;

  gsap.utils.toArray('[data-magnetic]').forEach(element => {
    const strength = 0.22;
    const xTo = gsap.quickTo(element, 'x', { duration: 0.45, ease: 'power3.out' });
    const yTo = gsap.quickTo(element, 'y', { duration: 0.45, ease: 'power3.out' });

    element.addEventListener('pointermove', (event) => {
      const rect = element.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) * strength;
      const y = (event.clientY - rect.top - rect.height / 2) * strength;
      xTo(x);
      yTo(y);
    });

    element.addEventListener('pointerleave', () => {
      xTo(0);
      yTo(0);
    });
  });
}

/* ─────────────────────────────────────────────
   ACTIVE NAV HIGHLIGHT (IntersectionObserver)
───────────────────────────────────────────── */
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.header-nav a[href^="#"]');
  if (!sections.length || !navLinks.length) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      navLinks.forEach(link => {
        link.classList.toggle('nav-active', link.getAttribute('href') === `#${id}`);
      });
    });
  }, { threshold: 0.35 });

  sections.forEach(s => obs.observe(s));
}

/* ─────────────────────────────────────────────
   STICKY HEADER
───────────────────────────────────────────── */
function initStickyHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;

  let lastY  = 0;
  let hidden = false;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;

    header.classList.toggle('scrolled', y > 80);

    if (y > window.innerHeight * 0.5) {
      if (y > lastY + 4 && !hidden) {
        header.classList.add('header-hidden');
        hidden = true;
      } else if (y < lastY - 4 && hidden) {
        header.classList.remove('header-hidden');
        hidden = false;
      }
    } else {
      header.classList.remove('header-hidden');
      hidden = false;
    }

    lastY = y;
  }, { passive: true });
}

/* ─────────────────────────────────────────────
   MOBILE HAMBURGER
───────────────────────────────────────────── */
function initHamburger() {
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  if (!hamburger || !mobileNav) return;

  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', String(isOpen));
    mobileNav.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  mobileNav.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('click', closeMobileNav);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
      closeMobileNav();
    }
  });

  function closeMobileNav() {
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileNav.classList.remove('open');
    document.body.style.overflow = '';
  }
}

/* ─────────────────────────────────────────────
   MOBILE STICKY BOTTOM CTA
───────────────────────────────────────────── */
function initMobileStickyCTA() {
  const stickyCTA = document.querySelector('.mobile-sticky-cta');
  const heroForm  = document.querySelector('#hero .glass-form-card');

  if (!stickyCTA || !heroForm) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const show = !entry.isIntersecting;
      stickyCTA.classList.toggle('visible', show);
      stickyCTA.setAttribute('aria-hidden', String(!show));
    });
  }, { threshold: 0.05 });

  obs.observe(heroForm);

  const btn = stickyCTA.querySelector('button');
  btn?.addEventListener('click', () => {
    const scrollPos = window.scrollY;
    const heroRect  = heroForm.getBoundingClientRect();
    const heroAbs   = heroRect.top + scrollPos;
    const bentoForm = document.querySelector('#chapter-7 .bloxlab-lead-form');

    const bentoAbs  = bentoForm
      ? bentoForm.getBoundingClientRect().top + scrollPos
      : Infinity;

    const target = scrollPos > (heroAbs + bentoAbs) / 2 && bentoForm
      ? bentoForm
      : heroForm;

    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => target.querySelector('input[name="fullName"]')?.focus(), 700);
  });
}

/* ─────────────────────────────────────────────
   PILL SELECTOR
───────────────────────────────────────────── */
function initPillSelectors() {
  // ── Goal selector (Primary Project Goal) ──
  document.querySelectorAll('.goal-selector').forEach(container => {
    const form          = container.closest('form');
    const goalInput     = form?.querySelector('input[name="primaryGoal"]');
    const plotSizeField = form?.querySelector('.plot-size-field');
    const pills         = container.querySelectorAll('.pill-option');

    pills.forEach(pill => {
      pill.addEventListener('click', () => {
        pills.forEach(p => { p.classList.remove('active'); p.setAttribute('aria-pressed', 'false'); });
        pill.classList.add('active');
        pill.setAttribute('aria-pressed', 'true');
        if (goalInput) goalInput.value = pill.dataset.value;

        // Show/hide plot size sub-field
        if (plotSizeField) {
          const show = pill.dataset.value === 'Maximize Plot';
          plotSizeField.classList.toggle('hidden', !show);
        }
      });
    });

    // Set default
    const def = container.querySelector('.pill-option[data-value="Maximize Plot"]');
    if (def) { def.classList.add('active'); def.setAttribute('aria-pressed', 'true'); }
    if (goalInput) goalInput.value = 'Maximize Plot';
    if (plotSizeField) plotSizeField.classList.remove('hidden');
  });

  // ── Plot size selector ──
  document.querySelectorAll('.plot-size-selector').forEach(container => {
    const form            = container.closest('form');
    const plotInput       = form?.querySelector('input[name="estimatedPlotSize"]');
    const customWrap      = form?.querySelector('.custom-plot-input-wrap');
    const customInput     = form?.querySelector('.custom-plot-input');
    const pills           = container.querySelectorAll('.pill-option');

    pills.forEach(pill => {
      pill.addEventListener('click', () => {
        pills.forEach(p => { p.classList.remove('active'); p.setAttribute('aria-pressed', 'false'); });
        pill.classList.add('active');
        pill.setAttribute('aria-pressed', 'true');

        const isCustom = pill.dataset.value === 'Custom';
        if (customWrap) customWrap.classList.toggle('hidden', !isCustom);

        if (!isCustom) {
          if (plotInput) plotInput.value = pill.dataset.value;
          if (customInput) customInput.value = '';
        } else {
          if (customInput) customInput.focus();
        }
      });
    });

    // Sync custom input → hidden field
    if (customInput && plotInput) {
      customInput.addEventListener('input', () => {
        if (customInput.value) plotInput.value = customInput.value + ' sqm';
      });
    }

    // Default: ~100 sqm, hide custom input
    const def = container.querySelector('.pill-option[data-value="~100 sqm"]');
    if (def) { def.classList.add('active'); def.setAttribute('aria-pressed', 'true'); }
    if (plotInput) plotInput.value = '~100 sqm';
    if (customWrap) customWrap.classList.add('hidden');
  });
}

/* ─────────────────────────────────────────────
   COMPACT PLOT SECTION — blueprint tabs + CTA
───────────────────────────────────────────── */
function initCompactPlot() {
  // ── Blueprint tab toggle ──
  const tabs = document.querySelectorAll('.blueprint-tab');
  if (!tabs.length) return;

  // SVG element refs
  const svg      = document.querySelector('.blueprint-svg');
  const unitRect = svg?.querySelector('.bp-unit');
  const deckRect = svg?.querySelector('.bp-deck');
  const unitLabel    = svg?.querySelector('.bp-label-unit');
  const unitLabelSub = svg?.querySelector('.bp-label-unit-sub');
  const dimW     = svg?.querySelector('.bp-dim-w');

  // Stat value refs
  const statUnit   = document.querySelector('[data-stat="unit"]');
  const statGarden = document.querySelector('[data-stat="garden"]');
  const statTotal  = document.querySelector('[data-stat="total"]');

  // Config per plot size
  const plotConfig = {
    100: {
      unit:   { x: 28, y: 100, w: 130, h: 96 },
      deck:   { x: 158, y: 100, w: 90, h: 96 },
      unitPct: '35%', gardenPct: '65%', total: '100 sqm',
      unitSqm: '~35 SQM', dimLabel: '10 M',
    },
    150: {
      unit:   { x: 28, y: 80, w: 148, h: 110 },
      deck:   { x: 176, y: 80, w: 96, h: 110 },
      unitPct: '30%', gardenPct: '70%', total: '150 sqm',
      unitSqm: '~45 SQM', dimLabel: '10 × 15 M',
    },
  };

  let activePlot = 100; // track for CTA

  function applyPlot(size) {
    activePlot = size;
    const cfg = plotConfig[size];
    if (!cfg || !unitRect) return;

    // Animate SVG rects via CSS attrs
    unitRect.setAttribute('x',      cfg.unit.x);
    unitRect.setAttribute('y',      cfg.unit.y);
    unitRect.setAttribute('width',  cfg.unit.w);
    unitRect.setAttribute('height', cfg.unit.h);

    deckRect.setAttribute('x',      cfg.deck.x);
    deckRect.setAttribute('y',      cfg.deck.y);
    deckRect.setAttribute('width',  cfg.deck.w);
    deckRect.setAttribute('height', cfg.deck.h);

    // Update unit label position
    if (unitLabel) {
      unitLabel.setAttribute('x', cfg.unit.x + cfg.unit.w / 2);
      unitLabel.setAttribute('y', cfg.unit.y + cfg.unit.h / 2 - 5);
    }
    if (unitLabelSub) {
      unitLabelSub.setAttribute('x', cfg.unit.x + cfg.unit.w / 2);
      unitLabelSub.setAttribute('y', cfg.unit.y + cfg.unit.h / 2 + 8);
      unitLabelSub.textContent = cfg.unitSqm;
    }
    if (dimW) dimW.textContent = cfg.dimLabel;

    // Update stats
    if (statUnit)   statUnit.textContent   = cfg.unitPct;
    if (statGarden) statGarden.textContent = cfg.gardenPct;
    if (statTotal)  statTotal.textContent  = cfg.total;
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      applyPlot(Number(tab.dataset.plot));
    });
  });

  // ── CTA: scroll to hero form + pre-select fields ──
  const ctaBtn = document.querySelector('[data-plot-cta]');
  ctaBtn?.addEventListener('click', () => {
    // Set PRIMARY PROJECT GOAL → Maximize Plot on all forms
    document.querySelectorAll('.bloxlab-lead-form').forEach(form => {
      const goalInput = form.querySelector('[name="primaryGoal"]');
      const plotInput = form.querySelector('[name="estimatedPlotSize"]');

      // Activate "Maximize Plot" pill
      form.querySelectorAll('.goal-selector .pill-option').forEach(p => {
        const isTarget = p.dataset.value === 'Maximize Plot';
        p.classList.toggle('active', isTarget);
        p.setAttribute('aria-pressed', String(isTarget));
      });
      if (goalInput) goalInput.value = 'Maximize Plot';

      // Show plot size sub-field
      form.querySelector('.plot-size-field')?.classList.remove('hidden');

      // Pre-select plot size based on active tab
      const plotValue = activePlot === 150 ? '150–250 sqm' : '~100 sqm';
      form.querySelectorAll('.plot-size-selector .pill-option').forEach(p => {
        const isTarget = p.dataset.value === plotValue;
        p.classList.toggle('active', isTarget);
        p.setAttribute('aria-pressed', String(isTarget));
      });
      if (plotInput) plotInput.value = plotValue;
      form.querySelector('.custom-plot-input-wrap')?.classList.add('hidden');
    });

    // Scroll to hero form
    const heroForm = document.querySelector('#hero .glass-form-card');
    if (heroForm) {
      heroForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => heroForm.querySelector('input[name="fullName"]')?.focus(), 700);
    }
  });
}

/* ─────────────────────────────────────────────
   PORTRAIT CARD READ MORE (touch/tablet)
───────────────────────────────────────────── */
function initPortraitReadMore() {
  document.querySelectorAll('.portrait-read-more').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const body = btn.previousElementSibling;
      const expanded = btn.getAttribute('aria-expanded') === 'true';

      if (expanded) {
        body.classList.remove('expanded');
        btn.setAttribute('aria-expanded', 'false');
        btn.textContent = 'read more';
      } else {
        body.classList.add('expanded');
        btn.setAttribute('aria-expanded', 'true');
        btn.textContent = 'show less';
      }
    });
  });
}

/* ─────────────────────────────────────────────
   FAQ ACCORDION
───────────────────────────────────────────── */
function initFAQ() {
  const items = document.querySelectorAll('.faq-item');
  if (!items.length) return;

  /* ── Close a single item ── */
  function closeItem(item) {
    const answer  = item.querySelector('.faq-answer');
    const trigger = item.querySelector('.faq-trigger');
    item.classList.remove('open');
    trigger?.setAttribute('aria-expanded', 'false');
    if (answer) answer.style.maxHeight = '0px';
  }

  /* ── Open a single item ── */
  function openItem(item) {
    const answer  = item.querySelector('.faq-answer');
    const trigger = item.querySelector('.faq-trigger');
    item.classList.add('open');
    trigger?.setAttribute('aria-expanded', 'true');
    if (answer) {
      // Set to scrollHeight so CSS transition animates from 0 → real height
      answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  }

  /* ── Wire each trigger ── */
  items.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const answer  = item.querySelector('.faq-answer');
    if (!trigger || !answer) return;

    // Start collapsed (override any stale inline style)
    answer.style.maxHeight = '0px';

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Always close everything first
      items.forEach(i => closeItem(i));

      // Re-open only if it was closed before the click
      if (!isOpen) openItem(item);
    });
  });

  /* ── Open the first item by default ── */
  openItem(items[0]);
}

/* ─────────────────────────────────────────────
   HEADER NAV SCROLL-TO
───────────────────────────────────────────── */
function initNavScrollTo() {
  const btn = document.querySelector('[data-scroll-to]');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const target = document.querySelector(btn.dataset.scrollTo);
    target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => target?.querySelector('input[name="fullName"]')?.focus(), 700);
  });
}

/* ─────────────────────────────────────────────
   FORM VALIDATION & SUBMISSION
───────────────────────────────────────────── */
function validateName(val) {
  return val.trim().length >= 2;
}

function validateWA(val) {
  const digits = val.replace(/[\s\-\(\)\+]/g, '');
  return /^\d{8,15}$/.test(digits);
}

function showFieldError(input, errorEl, msg) {
  input.classList.add('error');
  if (errorEl) {
    errorEl.textContent = msg;
    errorEl.classList.add('visible');
  }
}

function clearFieldError(input, errorEl) {
  input.classList.remove('error');
  if (errorEl) errorEl.classList.remove('visible');
}

function setSubmitLoading(btn, isLoading) {
  if (isLoading) {
    btn.disabled = true;
    btn.classList.add('loading');
    btn.setAttribute('aria-label', 'Submitting your request…');
  } else {
    btn.disabled = false;
    btn.classList.remove('loading');
    btn.removeAttribute('aria-label');
  }
}

function showSubmitError(form, msg) {
  form.querySelector('.form-error-banner')?.remove();

  const banner = document.createElement('p');
  banner.className = 'form-error-banner';
  banner.setAttribute('role', 'alert');
  banner.setAttribute('aria-live', 'assertive');
  banner.textContent = msg;

  const btn = form.querySelector('.form-submit-btn');
  btn?.after(banner);
}

function clearSubmitError(form) {
  form.querySelector('.form-error-banner')?.remove();
}

function resetForm(form) {
  form.reset();
  form.querySelectorAll('.form-input.error').forEach(input => input.classList.remove('error'));
  form.querySelectorAll('.field-error.visible').forEach(el => {
    el.classList.remove('visible');
    el.textContent = '';
  });

  const pills = form.querySelectorAll('.pill-option');
  pills.forEach((pill, i) => {
    const isFirst = i === 0;
    pill.classList.toggle('active', isFirst);
    pill.setAttribute('aria-pressed', isFirst ? 'true' : 'false');
  });

  const goalInput = form.querySelector('[name="primaryGoal"]');
  if (goalInput) goalInput.value = 'Maximize Plot';

  const plotInput = form.querySelector('[name="estimatedPlotSize"]');
  if (plotInput) plotInput.value = '~100 sqm';

  // Reset goal pills
  form.querySelectorAll('.goal-selector .pill-option').forEach((p, i) => {
    p.classList.toggle('active', i === 0);
    p.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
  });

  // Reset plot size pills + show plot field
  form.querySelectorAll('.plot-size-selector .pill-option').forEach((p, i) => {
    p.classList.toggle('active', i === 0);
    p.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
  });
  form.querySelector('.plot-size-field')?.classList.remove('hidden');
  form.querySelector('.custom-plot-input-wrap')?.classList.add('hidden');
  const customInput = form.querySelector('.custom-plot-input');
  if (customInput) customInput.value = '';

  clearSubmitError(form);
}

/* ─────────────────────────────────────────────
   GOOGLE SHEETS SUBMISSION
───────────────────────────────────────────── */
async function submitToSheets(opts) {
  const { endpoint, fullName, whatsappNumber, primaryGoal, estimatedPlotSize, sourceForm } = opts;

  // Field names must match the unified Apps Script (underscore_case + target_sheet flag).
  const payload = {
    target_sheet:         'BloxLab',
    full_name:            fullName,
    whatsapp:             whatsappNumber,
    primary_goal:         primaryGoal,
    estimated_plot_size:  estimatedPlotSize || '',
  };

  // Apps Script doesn't support CORS — try JSON first, fallback to no-cors.
  // no-cors returns an opaque response (can't read status/body), assumed success if no throw.
  try {
    const res = await fetch(endpoint, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return;
  } catch (_) {
    // CORS blocked — send as no-cors (opaque, assume success)
    try {
      await fetch(endpoint, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(payload),
        mode:    'no-cors',
      });
      return;
    } catch (err) {
      const e = new Error(`Network error: ${err.message}`);
      e.userMessage = 'Network error — please check your connection and try again.';
      throw e;
    }
  }
}

/* ─────────────────────────────────────────────
   PORTFOLIO CAROUSEL
───────────────────────────────────────────── */
function initPortfolioCarousel() {
  const wrapper  = document.querySelector('.portfolio-carousel-wrap');
  const track    = document.getElementById('portfolio-track');
  const prevBtn  = document.getElementById('portfolio-prev');
  const nextBtn  = document.getElementById('portfolio-next');
  const counter  = document.getElementById('portfolio-counter');
  const specsEl  = document.getElementById('portfolio-specs');
  const dots     = document.querySelectorAll('.portfolio-dot');
  const ctaBtn   = document.getElementById('portfolio-cta-btn');

  if (!track) return;

  const slides = track.querySelectorAll('.portfolio-card');
  const total  = slides.length;

  const SLIDES_DATA = [
    { specs: ['Built in 48 Days', 'Zero Excavation', 'High-Density Acoustic Shielding'] },
    { specs: ['90% Relocatable', 'Point-Footing Base', 'Full-Height Thermal Glass'] },
    { specs: ['65% Open Garden', 'Double-Glazed Low-E', '50-Day Turnkey'] },
  ];

  function getCurrentIndex() {
    const scrollLeft = track.scrollLeft;
    const cardW = slides[0].offsetWidth;
    const gap = parseFloat(getComputedStyle(track).gap) || 20;
    return Math.round(scrollLeft / (cardW + gap));
  }

  function updateUI(index) {
    // Update dots
    dots.forEach((d, i) => {
      d.classList.toggle('active', i === index);
      d.setAttribute('aria-selected', i === index ? 'true' : 'false');
    });

    // Update counter
    if (counter) counter.textContent = `${index + 1} / ${total}`;

    // Update specs
    if (specsEl && SLIDES_DATA[index]) {
      const data = SLIDES_DATA[index];
      specsEl.innerHTML = data.specs
        .map((s, i) => {
          const divider = i < data.specs.length - 1
            ? '<span class="portfolio-spec-divider" aria-hidden="true"></span>'
            : '';
          return `<span class="portfolio-spec-item">${s}</span>${divider}`;
        })
        .join('');
    }

    // Update nav button states
    if (prevBtn) prevBtn.disabled = index === 0;
    if (nextBtn) nextBtn.disabled = index === total - 1;
  }

  function scrollToIndex(index) {
    if (index < 0 || index >= total) return;
    slides[index].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
  }

  // Listen to native scroll snap
  let scrollTimeout;
  track.addEventListener('scroll', () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
      const current = getCurrentIndex();
      updateUI(current);
    }, 100);
  }, { passive: true });

  // Nav buttons
  if (prevBtn) prevBtn.addEventListener('click', () => scrollToIndex(getCurrentIndex() - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => scrollToIndex(getCurrentIndex() + 1));

  // Dot navigation
  dots.forEach((dot, i) => dot.addEventListener('click', () => scrollToIndex(i)));

  // Keyboard support
  track.setAttribute('tabindex', '0');
  track.addEventListener('keydown', (e) => {
    const current = getCurrentIndex();
    if (e.key === 'ArrowLeft')  scrollToIndex(current - 1);
    if (e.key === 'ArrowRight') scrollToIndex(current + 1);
  });

  // Bridge CTA
  if (ctaBtn) {
    ctaBtn.addEventListener('click', () => {
      const heroGoalPills = document.querySelectorAll('#hero .goal-selector .pill-option');
      heroGoalPills.forEach(p => {
        p.classList.toggle('active', p.dataset.value === 'Maximize Plot');
      });
      const heroGoalInput = document.querySelector('#hero [name="primaryGoal"]');
      if (heroGoalInput) heroGoalInput.value = 'Maximize Plot';

      const heroPlotRow = document.querySelector('#hero .plot-size-row');
      if (heroPlotRow) heroPlotRow.removeAttribute('hidden');
      const heroPlotPills = document.querySelectorAll('#hero .plot-size-selector .pill-option');
      heroPlotPills.forEach(p => {
        p.classList.toggle('active', p.dataset.value === '~100 sqm');
      });
      const heroPlotInput = document.querySelector('#hero [name="estimatedPlotSize"]');
      if (heroPlotInput) heroPlotInput.value = '~100 sqm';

      const hero = document.getElementById('hero');
      if (hero) {
        hero.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setTimeout(() => {
          const nameInput = hero.querySelector('[name="fullName"]');
          if (nameInput) nameInput.focus({ preventScroll: true });
        }, 600);
      }
    });
  }

  // Init state
  updateUI(0);
}

function initForms() {
  document.querySelectorAll('.bloxlab-lead-form').forEach(form => {
    const nameInput  = form.querySelector('[name="fullName"]');
    const waInput    = form.querySelector('[name="whatsappNumber"]');
    const goalInput  = form.querySelector('[name="primaryGoal"]');
    const plotInput  = form.querySelector('[name="estimatedPlotSize"]');
    const submitBtn  = form.querySelector('.form-submit-btn');
    const nameErr    = form.querySelector('[data-error="fullName"]');
    const waErr      = form.querySelector('[data-error="whatsappNumber"]');

    if (!nameInput || !waInput || !submitBtn) return;

    let isSubmitting = false;
    nameInput.addEventListener('input', () => {
      if (validateName(nameInput.value)) clearFieldError(nameInput, nameErr);
    });

    waInput.addEventListener('input', () => {
      if (validateWA(waInput.value)) clearFieldError(waInput, waErr);
    });

    nameInput.addEventListener('blur', () => {
      if (nameInput.value.length > 0 && !validateName(nameInput.value)) {
        showFieldError(nameInput, nameErr, 'Please enter at least 2 characters.');
      }
    });

    waInput.addEventListener('blur', () => {
      if (waInput.value.length > 0 && !validateWA(waInput.value)) {
        showFieldError(waInput, waErr, 'Please enter a valid WhatsApp number.');
      }
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (isSubmitting) return;

      let valid = true;

      if (!validateName(nameInput.value)) {
        showFieldError(nameInput, nameErr,
          nameInput.value.trim().length === 0
            ? 'Full name is required.'
            : 'Name must be at least 2 characters.'
        );
        valid = false;
      } else {
        clearFieldError(nameInput, nameErr);
      }

      if (!validateWA(waInput.value)) {
        showFieldError(waInput, waErr,
          waInput.value.trim().length === 0
            ? 'WhatsApp number is required.'
            : 'Please enter a valid WhatsApp number (8–15 digits, e.g. +62 812 3456 7890).'
        );
        valid = false;
      } else {
        clearFieldError(waInput, waErr);
      }

      const primaryGoal      = goalInput?.value || 'Maximize Plot';
      const estimatedPlotSize = plotInput?.value  || '';

      if (!valid) {
        form.querySelector('.form-input.error')?.focus();
        return;
      }

      isSubmitting = true;
      setSubmitLoading(submitBtn, true);
      clearSubmitError(form);

      // GTM/GA4 qualify_lead push
      if (window.dataLayer) {
        window.dataLayer.push({
          event:               'qualify_lead',
          primary_goal:        primaryGoal,
          estimated_plot_size: primaryGoal === 'Maximize Plot' ? estimatedPlotSize : undefined,
          full_name:           nameInput.value.trim(),
        });
      }

      try {
        const endpoint = (window.__BLOXLAB_SCRIPT_URL__ || '').trim();

        if (!endpoint) {
          await new Promise(resolve => setTimeout(resolve, 1100));
          handleFormSuccess(form);
        } else {
          await submitToSheets({
            endpoint,
            fullName:           nameInput.value.trim(),
            whatsappNumber:     waInput.value.trim(),
            primaryGoal,
            estimatedPlotSize:  estimatedPlotSize || '',
            sourceForm:         form.closest('#hero') ? 'hero' : 'bento',
          });
          handleFormSuccess(form);
        }
      } catch (err) {
        setSubmitLoading(submitBtn, false);
        isSubmitting = false;
        showSubmitError(
          form,
          err.userMessage ||
          'Something went wrong — please try again. Your name and number are still here.'
        );
        console.warn('[BloxLab form]', err.message);
      }
    });

    form.addEventListener('bloxlab:success', () => {
      isSubmitting = false;
    });
  });
}

function handleFormSuccess(form) {
  openModal('modal-thankyou');
  setTimeout(() => resetForm(form), 150);

  const btn = form.querySelector('.form-submit-btn');
  if (btn) setSubmitLoading(btn, false);

  form.dispatchEvent(new CustomEvent('bloxlab:success', { bubbles: false }));
}

/* ─────────────────────────────────────────────
   MODALS
───────────────────────────────────────────── */
const _modalTriggers = new Map();

function openModal(id, triggerEl) {
  const modal = document.getElementById(id);
  if (!modal) return;

  if (triggerEl) _modalTriggers.set(id, triggerEl);

  modal.setAttribute('aria-hidden', 'false');
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';

  const firstFocusable = modal.querySelector('button, [href], input, [tabindex]:not([tabindex="-1"])');
  setTimeout(() => firstFocusable?.focus(), 50);
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;

  modal.setAttribute('aria-hidden', 'true');
  modal.classList.remove('open');
  document.body.style.overflow = '';

  const trigger = _modalTriggers.get(id);
  if (trigger) {
    trigger.focus();
    _modalTriggers.delete(id);
  }
}

function initModals() {
  // Privacy links
  document.querySelectorAll('[data-open-privacy]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      openModal('modal-privacy', link);
    });
  });

  // Modal close buttons
  document.querySelectorAll('.modal-close-btn, .modal-done-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal-overlay');
      if (modal) closeModal(modal.id);
    });
  });

  // Click-outside to close
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal(overlay.id);
    });
  });

  // Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const openModal = document.querySelector('.modal-overlay.open');
    if (openModal) closeModal(openModal.id);
  });
}

/* ─────────────────────────────────────────────
   FOOTER BACK TO TOP
───────────────────────────────────────────── */
function initFooter() {
  document.querySelector('.footer-back-top')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ─────────────────────────────────────────────
   BOOTSTRAP — Wait for GSAP then init everything
───────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  // Non-animation init (doesn't need GSAP)
  initHamburger();
  initNavScrollTo();
  initPillSelectors();
  initFAQ();
  initPortraitReadMore();
  initCompactPlot();
  initPortfolioCarousel();
  initForms();
  initModals();
  initFooter();
  initMobileStickyCTA();

  // Animation init — wait for GSAP CDN
  waitForGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);
    gsap.defaults({ ease: 'power3.out', duration: 0.85 });

    // Lenis smooth scroll
    const lenis = initLenis();

    // Animation system
    initHeroEntrance();
    initHeroParallax();
    initH2Reveals();
    initHairlineDraws();
    initScrollReveals();
    initWatermarkDrift();
    initSanctuaryBars();
    initMagnetic();
    initActiveNav();
    initStickyHeader();

    // Refresh ScrollTrigger after everything is laid out
    window.addEventListener('load', () => {
      ScrollTrigger.refresh();
    });
  });
});
