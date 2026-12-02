/**
 * Multi-View Router & Interactive Behaviors
 * - Dedicated view switching (Home / About / Projects / Contact) with hash routing & scroll reset
 * - Instant TR | EN language switch
 * - Filterable CV sections (All / Education / Leadership / Skills) + Print/PDF trigger
 * - One-click email copy with clipboard fallback + toast feedback
 * - Message form with validation and clear submission confirmation
 */
window.PortfolioApp = window.PortfolioApp || {};

(function (app) {
  let toastTimer = null;
  let copyTimer = null;

  app.showToast = function (message) {
    const toast = document.getElementById('toast');
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add('is-visible');

    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2600);
  };

  function closeMobileMenu() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileNav = document.getElementById('mobile-nav');
    if (!menuBtn || !mobileNav) return;
    menuBtn.setAttribute('aria-expanded', 'false');
    mobileNav.hidden = true;
  }

  app.navigateToView = function (viewName, options) {
    const opts = options || {};
    const targetView = app.isValidView(viewName) ? viewName : 'home';
    app.state.activeView = targetView;

    // Show only the dedicated target page view
    document.querySelectorAll('.page-view').forEach(function (viewEl) {
      const isMatch = viewEl.getAttribute('data-view') === targetView;
      viewEl.hidden = !isMatch;
      viewEl.classList.remove('is-active');
      if (isMatch) {
        // Trigger clean entrance animation on view transition
        void viewEl.offsetWidth;
        viewEl.classList.add('is-active');
      }
    });

    // Update active state across header, mobile nav, and footer links
    document.querySelectorAll('[data-view-link]').forEach(function (link) {
      const isMatch = link.getAttribute('data-view-link') === targetView;
      const isNavLink =
        link.classList.contains('nav-link') ||
        link.classList.contains('mobile-nav-link') ||
        link.closest('.footer-links');

      if (isNavLink) {
        link.classList.toggle('is-active', isMatch);
        if (isMatch) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
      }
    });

    // Sync URL hash cleanly without jumping scroll
    if (opts.updateHash !== false) {
      const desiredHash = '#/' + targetView;
      if (window.location.hash !== desiredHash) {
        try {
          window.history.pushState(null, '', desiredHash);
        } catch (_) {
          window.location.hash = desiredHash;
        }
      }
    }

    app.updateDocumentTitle();
    closeMobileMenu();

    if (app.effects && typeof app.effects.onViewEnter === 'function') {
      app.effects.onViewEnter(targetView);
    }

    // Reset scroll cleanly to the top of the newly opened page/view
    if (opts.scrollTop !== false) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  function initViewRouter() {
    // Delegate all [data-view-link] clicks across static and dynamically rendered elements
    document.addEventListener('click', function (event) {
      const trigger = event.target.closest('[data-view-link]');
      if (!trigger) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      const targetView = trigger.getAttribute('data-view-link');
      app.navigateToView(targetView, { updateHash: true, scrollTop: true });
    });

    window.addEventListener('hashchange', function () {
      const nextView = app.parseHashToView(window.location.hash);
      if (nextView !== app.state.activeView) {
        app.navigateToView(nextView, { updateHash: false, scrollTop: true });
      }
    });

    window.addEventListener('popstate', function () {
      const nextView = app.parseHashToView(window.location.hash);
      if (nextView !== app.state.activeView) {
        app.navigateToView(nextView, { updateHash: false, scrollTop: true });
      }
    });

    // Render initial route without pushing an extra history entry
    const initialView = app.parseHashToView(window.location.hash);
    app.navigateToView(initialView, { updateHash: false, scrollTop: false });
  }

  function initLanguageToggle() {
    document.querySelectorAll('[data-lang-choice]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const nextLang = btn.getAttribute('data-lang-choice');
        if (nextLang === app.state.lang) return;
        app.setLang(nextLang);
        const copyBtn = document.getElementById('copy-email-btn');
        if (copyBtn) copyBtn.classList.remove('is-copied');
        app.renderAll(nextLang);
        app.applyCvFilter(app.state.activeCvFilter, false);
        if (app.effects && typeof app.effects.restartTyped === 'function') {
          app.effects.restartTyped();
        }
      });
    });
  }

  function initMobileMenu() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileNav = document.getElementById('mobile-nav');
    if (!menuBtn || !mobileNav) return;

    menuBtn.addEventListener('click', function () {
      const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!isExpanded));
      mobileNav.hidden = isExpanded;
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        closeMobileMenu();
        menuBtn.focus();
      }
    });
  }

  app.applyCvFilter = function (filterKey, shouldFocus) {
    const tabs = Array.prototype.slice.call(document.querySelectorAll('[data-cv-filter]'));
    const blocks = Array.prototype.slice.call(document.querySelectorAll('[data-cv-section]'));
    if (!tabs.length) return;

    app.state.activeCvFilter = filterKey;

    tabs.forEach(function (tab) {
      const isSelected = tab.getAttribute('data-cv-filter') === filterKey;
      tab.classList.toggle('is-active', isSelected);
      tab.setAttribute('aria-selected', String(isSelected));
      tab.setAttribute('tabindex', isSelected ? '0' : '-1');
      if (isSelected && shouldFocus) {
        tab.focus();
      }
    });

    blocks.forEach(function (block) {
      const sectionKey = block.getAttribute('data-cv-section');
      block.hidden = filterKey !== 'all' && sectionKey !== filterKey;
    });
  };

  function initCvFilters() {
    const tabs = Array.prototype.slice.call(document.querySelectorAll('[data-cv-filter]'));
    if (!tabs.length) return;

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        app.applyCvFilter(tab.getAttribute('data-cv-filter'), false);
      });

      tab.addEventListener('keydown', function (event) {
        let nextIndex = null;
        if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
        if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
        if (event.key === 'Home') nextIndex = 0;
        if (event.key === 'End') nextIndex = tabs.length - 1;

        if (nextIndex !== null) {
          event.preventDefault();
          app.applyCvFilter(tabs[nextIndex].getAttribute('data-cv-filter'), true);
        }
      });
    });

    app.applyCvFilter(app.state.activeCvFilter, false);
  }

  function initPrintCv() {
    const printBtn = document.getElementById('print-cv-btn');
    if (!printBtn) return;

    printBtn.addEventListener('click', function () {
      window.print();
    });
  }

  function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }

    return new Promise(function (resolve, reject) {
      try {
        const tempInput = document.createElement('textarea');
        tempInput.value = text;
        tempInput.setAttribute('readonly', '');
        tempInput.style.position = 'fixed';
        tempInput.style.opacity = '0';
        tempInput.style.pointerEvents = 'none';
        document.body.appendChild(tempInput);
        tempInput.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(tempInput);
        if (ok) resolve();
        else reject(new Error('Copy command failed'));
      } catch (err) {
        reject(err);
      }
    });
  }

  function initCopyEmail() {
    const copyBtn = document.getElementById('copy-email-btn');
    const copyLabel = document.getElementById('copy-email-label');
    if (!copyBtn || !copyLabel) return;

    copyBtn.addEventListener('click', function () {
      const email = window.PortfolioData.profile.email;

      copyTextToClipboard(email).then(function () {
        copyBtn.classList.add('is-copied');
        copyLabel.textContent = app.getTranslation('contact.copiedBtn');
        app.showToast(app.getTranslation('contact.copyToast'));

        if (copyTimer) window.clearTimeout(copyTimer);
        copyTimer = window.setTimeout(function () {
          copyBtn.classList.remove('is-copied');
          copyLabel.textContent = app.getTranslation('contact.copyBtn');
        }, 2200);
      });
    });
  }

  function initContactForm() {
    const form = document.getElementById('contact-form');
    const errorEl = document.getElementById('form-error');
    const confirmationEl = document.getElementById('form-confirmation');
    const mailtoLink = document.getElementById('confirmation-mailto');
    const resetBtn = document.getElementById('confirmation-reset');
    if (!form || !confirmationEl) return;

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      const name = (form.elements.name.value || '').trim();
      const email = (form.elements.email.value || '').trim();
      const message = (form.elements.message.value || '').trim();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!name || !emailValid || !message) {
        if (errorEl) {
          errorEl.textContent = app.getTranslation('contact.errorRequired');
          errorEl.hidden = false;
        }
        return;
      }

      if (errorEl) errorEl.hidden = true;

      if (mailtoLink) {
        const subject = encodeURIComponent('Portfolio Contact — ' + name);
        const body = encodeURIComponent('From: ' + name + ' (' + email + ')\n\n' + message);
        mailtoLink.setAttribute(
          'href',
          'mailto:' + window.PortfolioData.profile.email + '?subject=' + subject + '&body=' + body
        );
      }

      form.hidden = true;
      confirmationEl.hidden = false;
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        form.reset();
        if (errorEl) errorEl.hidden = true;
        confirmationEl.hidden = true;
        form.hidden = false;
        if (form.elements.name) form.elements.name.focus();
      });
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const btn = document.getElementById('theme-toggle');
    if (btn) btn.setAttribute('aria-pressed', String(theme === 'dark'));
    if (app.effects && typeof app.effects.redrawHeroField === 'function') {
      app.effects.redrawHeroField();
    }
  }

  function initThemeToggle() {
    applyTheme(app.state.theme);
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      const next = app.state.theme === 'dark' ? 'light' : 'dark';
      app.setTheme(next);
      applyTheme(next);
    });
  }

  function applyTrailState(enabled) {
    const btn = document.getElementById('trail-toggle');
    if (btn) {
      btn.setAttribute('aria-pressed', String(enabled));
      btn.classList.toggle('is-active', enabled);
    }
    if (!enabled && app.effects && typeof app.effects.clearTrail === 'function') {
      app.effects.clearTrail();
    }
  }

  function initTrailToggle() {
    applyTrailState(app.state.trailEnabled);
    const btn = document.getElementById('trail-toggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      const next = !app.state.trailEnabled;
      app.setTrailEnabled(next);
      applyTrailState(next);
    });
  }

  app.initInteractions = function () {
    initThemeToggle();
    initTrailToggle();
    initViewRouter();
    initLanguageToggle();
    initMobileMenu();
    initCvFilters();
    initPrintCv();
    initCopyEmail();
    initContactForm();
  };
})(window.PortfolioApp);
