/**
 * Interactive Effects Module
 * - Cursor follower ring + dot (mouse / trackpad only)
 * - Cursor-following spotlight glow on cards (.spotlight)
 * - Subtle 3D tilt (.tilt) and magnetic buttons (.magnetic)
 * - Cursor-reactive dot field in the Home hero
 * - Typed rotating "currently" line
 * - Count-up stats when Home opens
 * - Focus explorer tab switching
 * All motion-heavy effects respect prefers-reduced-motion.
 */
window.PortfolioApp = window.PortfolioApp || {};

(function (app) {
  const mq = function (query) {
    return window.matchMedia ? window.matchMedia(query).matches : false;
  };
  const reduceMotion = mq('(prefers-reduced-motion: reduce)');
  const finePointer = mq('(pointer: fine)');

  const effects = {};

  /* 1. Palette-colored cursor trail ------------------------------------ */
  function initCursor() {
    if (!finePointer || reduceMotion) return;
    const canvas = document.getElementById('cursor-trail');
    if (!canvas || !canvas.getContext) return;

    const ctx = canvas.getContext('2d');
    const MAX_AGE = 4500; // ms before a point fades out completely
    const MAX_POINTS = 220;
    // Site palette stops: sage -> plum (#7C5A66) -> dusty rose (#B98F88)
    const STOPS = [
      [84, 120, 107],
      [124, 90, 102],
      [185, 143, 136],
    ];
    let points = [];
    let raf = null;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function lerpColor(t) {
      const scaled = Math.max(0, Math.min(1, t)) * (STOPS.length - 1);
      const i = Math.min(Math.floor(scaled), STOPS.length - 2);
      const f = scaled - i;
      const a = STOPS[i];
      const b = STOPS[i + 1];
      return [
        Math.round(a[0] + (b[0] - a[0]) * f),
        Math.round(a[1] + (b[1] - a[1]) * f),
        Math.round(a[2] + (b[2] - a[2]) * f),
      ];
    }

    function draw(now) {
      raf = null;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      while (points.length && now - points[0].t > MAX_AGE) {
        points.shift();
      }

      if (points.length < 2) {
        if (points.length === 1) raf = requestAnimationFrame(draw);
        return;
      }

      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      for (let i = 1; i < points.length; i++) {
        const prev = points[i - 1];
        const curr = points[i];
        const ageRatio = 1 - (now - curr.t) / MAX_AGE;
        if (ageRatio <= 0) continue;

        const posRatio = i / (points.length - 1);
        const fade = Math.pow(ageRatio, 1.15);
        const strength = fade * (0.45 + posRatio * 0.55);
        const rgb = lerpColor(1 - posRatio);

        ctx.beginPath();
        ctx.moveTo(prev.x, prev.y);
        ctx.lineTo(curr.x, curr.y);
        ctx.strokeStyle = 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + (strength * 0.56).toFixed(3) + ')';
        ctx.lineWidth = Math.max(0.7, strength * 3.2);
        ctx.stroke();
      }

      raf = requestAnimationFrame(draw);
    }

    effects.clearTrail = function () {
      points = [];
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    };

    document.addEventListener(
      'pointermove',
      function (event) {
        if (!app.state.trailEnabled) return;
        if (event.pointerType && event.pointerType !== 'mouse') return;
        const now = performance.now();
        const last = points[points.length - 1];
        if (last) {
          const dx = event.clientX - last.x;
          const dy = event.clientY - last.y;
          if (dx * dx + dy * dy < 9) return;
        }
        points.push({ x: event.clientX, y: event.clientY, t: now });
        if (points.length > MAX_POINTS) points.shift();
        if (!raf) raf = requestAnimationFrame(draw);
      },
      { passive: true }
    );

    document.documentElement.addEventListener('mouseleave', function () {
      points = [];
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    });

    window.addEventListener('resize', resize, { passive: true });
    resize();
  }

  /* 2. Spotlight glow -------------------------------------------------- */
  function initSpotlight() {
    let pending = null;
    let lastEvent = null;

    document.addEventListener(
      'pointermove',
      function (event) {
        lastEvent = event;
        if (pending) return;
        pending = requestAnimationFrame(function () {
          pending = null;
          const target = lastEvent.target;
          const el = target && target.closest ? target.closest('.spotlight') : null;
          if (!el) return;
          const rect = el.getBoundingClientRect();
          el.style.setProperty('--mx', lastEvent.clientX - rect.left + 'px');
          el.style.setProperty('--my', lastEvent.clientY - rect.top + 'px');
        });
      },
      { passive: true }
    );
  }

  /* 3. Tilt ------------------------------------------------------------ */
  function initTilt() {
    if (!finePointer || reduceMotion) return;
    const MAX_DEG = 6;
    let current = null;

    function reset(el) {
      el.classList.remove('is-tilting');
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    }

    document.addEventListener(
      'pointermove',
      function (event) {
        const el = event.target.closest ? event.target.closest('.tilt') : null;
        if (current && current !== el) reset(current);
        current = el;
        if (!el) return;

        const rect = el.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        el.classList.add('is-tilting');
        el.style.setProperty('--ry', (px * MAX_DEG).toFixed(2) + 'deg');
        el.style.setProperty('--rx', (-py * MAX_DEG).toFixed(2) + 'deg');
      },
      { passive: true }
    );

    document.documentElement.addEventListener('mouseleave', function () {
      if (current) reset(current);
      current = null;
    });
  }

  /* 4. Magnetic buttons ------------------------------------------------ */
  function initMagnetic() {
    if (!finePointer || reduceMotion) return;
    let current = null;

    document.addEventListener(
      'pointermove',
      function (event) {
        const el = event.target.closest ? event.target.closest('.magnetic') : null;
        if (current && current !== el) current.style.transform = '';
        current = el;
        if (!el) return;

        const rect = el.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        el.style.transform = 'translate3d(' + (dx * 0.18).toFixed(1) + 'px,' + (dy * 0.3).toFixed(1) + 'px,0)';
      },
      { passive: true }
    );
  }

  /* 5. Hero dot field -------------------------------------------------- */
  function initHeroField() {
    const canvas = document.getElementById('hero-field');
    const stage = document.getElementById('hero-stage');
    if (!canvas || !stage || !canvas.getContext) return;

    const ctx = canvas.getContext('2d');
    const GAP = 24;
    const RADIUS = 150;
    const PALETTE = [
      [84, 120, 107], // sage
      [124, 90, 102], // plum (#7C5A66)
      [122, 98, 88], // cocoa (#7A6258)
    ];
    const pointer = { x: -9999, y: -9999, active: false };
    let dots = [];
    let width = 0;
    let height = 0;
    let raf = null;

    function build() {
      const rect = stage.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      if (!width || !height) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots = [];
      const cols = Math.floor(width / GAP);
      const rows = Math.floor(height / GAP);
      const offX = (width - (cols - 1) * GAP) / 2;
      const offY = (height - (rows - 1) * GAP) / 2;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          dots.push({ x: offX + c * GAP, y: offY + r * GAP, s: 0, color: PALETTE[(r + c * 2) % 3] });
        }
      }
      draw();
    }

    function draw() {
      raf = null;
      ctx.clearRect(0, 0, width, height);
      let animating = false;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const dx = d.x - pointer.x;
        const dy = d.y - pointer.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const target = pointer.active ? Math.max(0, 1 - dist / RADIUS) : 0;

        d.s += (target - d.s) * (reduceMotion ? 1 : 0.14);
        if (Math.abs(target - d.s) > 0.003) animating = true;

        let x = d.x;
        let y = d.y;
        if (d.s > 0.001 && dist > 0) {
          const push = d.s * d.s * 12;
          x += (dx / dist) * push;
          y += (dy / dist) * push;
        }

        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        ctx.fillStyle =
          d.s < 0.02
            ? isDark
              ? 'rgba(242, 238, 237, 0.16)'
              : 'rgba(31, 27, 28, 0.14)'
            : 'rgba(' + d.color[0] + ',' + d.color[1] + ',' + d.color[2] + ',' + (0.28 + d.s * 0.65).toFixed(3) + ')';
        ctx.beginPath();
        ctx.arc(x, y, 1.15 + d.s * 2.8, 0, Math.PI * 2);
        ctx.fill();
      }

      if (animating) raf = requestAnimationFrame(draw);
    }

    function schedule() {
      if (!raf) raf = requestAnimationFrame(draw);
    }

    stage.addEventListener(
      'pointermove',
      function (event) {
        const rect = stage.getBoundingClientRect();
        pointer.x = event.clientX - rect.left;
        pointer.y = event.clientY - rect.top;
        pointer.active = true;
        schedule();
      },
      { passive: true }
    );

    stage.addEventListener('pointerleave', function () {
      pointer.active = false;
      schedule();
    });

    // Rebuilds when the Home view becomes visible or the window resizes
    if ('ResizeObserver' in window) {
      new ResizeObserver(build).observe(stage);
    } else {
      window.addEventListener('resize', build);
    }
    effects.redrawHeroField = draw;
    build();
  }

  /* 6. Typed rotating line --------------------------------------------- */
  let typedTimer = null;
  let typed = { phrase: 0, chars: 0, deleting: false };

  function typedPhrases() {
    const home = window.PortfolioData.home;
    return (home && home.typedPhrases[app.state.lang]) || [];
  }

  function typedTick() {
    const el = document.getElementById('typed-text');
    const phrases = typedPhrases();
    if (!el || !phrases.length) return;
    const current = phrases[typed.phrase % phrases.length];

    if (reduceMotion) {
      el.textContent = current;
      typed.phrase = (typed.phrase + 1) % phrases.length;
      typedTimer = setTimeout(typedTick, 2800);
      return;
    }

    if (!typed.deleting) {
      typed.chars += 1;
      el.textContent = current.slice(0, typed.chars);
      if (typed.chars >= current.length) {
        typed.deleting = true;
        typedTimer = setTimeout(typedTick, 1700);
        return;
      }
      typedTimer = setTimeout(typedTick, 55 + Math.random() * 45);
    } else {
      typed.chars -= 1;
      el.textContent = current.slice(0, typed.chars);
      if (typed.chars <= 0) {
        typed.deleting = false;
        typed.phrase = (typed.phrase + 1) % phrases.length;
        typedTimer = setTimeout(typedTick, 380);
        return;
      }
      typedTimer = setTimeout(typedTick, 28);
    }
  }

  effects.restartTyped = function () {
    clearTimeout(typedTimer);
    typed = { phrase: 0, chars: 0, deleting: false };
    const el = document.getElementById('typed-text');
    if (el) el.textContent = '';
    typedTick();
  };

  /* 7. Count-up stats -------------------------------------------------- */
  effects.runCountUp = function () {
    document.querySelectorAll('#home-stats [data-count]').forEach(function (el, index) {
      const target = parseInt(el.getAttribute('data-count'), 10) || 0;
      if (reduceMotion) {
        el.textContent = String(target);
        return;
      }
      el.textContent = '0';
      const duration = 900 + index * 120;
      const start = performance.now();
      function step(now) {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = String(Math.round(target * eased));
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  };

  effects.onViewEnter = function (view) {
    if (view === 'home') effects.runCountUp();
  };

  /* 8. Focus explorer -------------------------------------------------- */
  function initExplorer() {
    document.addEventListener('click', function (event) {
      const tab = event.target.closest ? event.target.closest('[data-focus-index]') : null;
      if (!tab) return;
      const index = parseInt(tab.getAttribute('data-focus-index'), 10);
      if (isNaN(index) || index === app.state.activeFocus) return;

      app.state.activeFocus = index;
      app.renderExplorer(app.state.lang);
      const next = document.querySelector('[data-focus-index="' + index + '"]');
      if (next) next.focus();
    });
  }

  app.effects = effects;

  app.initEffects = function () {
    initCursor();
    initSpotlight();
    initTilt();
    initMagnetic();
    initHeroField();
    initExplorer();
    effects.restartTyped();
  };
})(window.PortfolioApp);
