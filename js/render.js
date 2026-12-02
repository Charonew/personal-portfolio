/**
 * Multi-View DOM Rendering Module
 * Renders Home, About & CV, Projects, and Contact views in TR or EN.
 */
window.PortfolioApp = window.PortfolioApp || {};

(function (app) {
  const TONES = ['sage', 'mauve', 'cocoa', 'espresso'];

  function esc(value) {
    return app.escapeHtml(value);
  }

  function toneClass(tone) {
    return 'tone-' + (TONES.indexOf(tone) >= 0 ? tone : 'sage');
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  /* ---------------------------------------------------------------------
     HOME VIEW
     --------------------------------------------------------------------- */
  function renderProfileCard(lang) {
    const el = document.getElementById('home-profile-card');
    const home = window.PortfolioData.home;
    const profile = window.PortfolioData.profile;
    if (!el || !home) return;

    const rows = home.profileCard.rows
      .map(function (row) {
        return (
          '<div class="profile-row">' +
            '<span class="profile-row-label">' + esc(row.label[lang]) + '</span>' +
            '<span class="profile-row-value">' + esc(row.value[lang]) + '</span>' +
          '</div>'
        );
      })
      .join('');

    const chips = home.profileCard.chips
      .map(function (chip) {
        return '<span class="tone-chip ' + toneClass(chip.tone) + '">' + esc(chip.label) + '</span>';
      })
      .join('');

    el.innerHTML =
      '<div class="profile-top">' +
        '<span class="avatar" aria-hidden="true">' + esc(profile.initials) + '</span>' +
        '<div>' +
          '<p class="profile-name">' + esc(profile.name) + '</p>' +
          '<span class="status-line"><span class="pulse-dot" aria-hidden="true"></span>' +
            esc(profile.location[lang]) +
          '</span>' +
        '</div>' +
      '</div>' +
      '<div class="profile-rows">' + rows + '</div>' +
      '<div class="chip-row">' + chips + '</div>';
  }

  function renderStats(lang) {
    const el = document.getElementById('home-stats');
    const home = window.PortfolioData.home;
    if (!el || !home) return;

    el.innerHTML = home.stats
      .map(function (stat) {
        const suffix = stat.suffix ? stat.suffix[lang] : '';
        return (
          '<div class="stat-tile spotlight ' + toneClass(stat.tone) + '">' +
            '<div class="stat-value">' +
              '<span data-count="' + esc(stat.value) + '">' + esc(stat.value) + '</span>' +
              (suffix ? '<span class="stat-suffix">' + esc(suffix) + '</span>' : '') +
            '</div>' +
            '<div class="stat-label">' + esc(stat.label[lang]) + '</div>' +
            '<div class="stat-note">' + esc(stat.note[lang]) + '</div>' +
          '</div>'
        );
      })
      .join('');
  }

  app.renderExplorer = function (lang) {
    const el = document.getElementById('home-explorer');
    const home = window.PortfolioData.home;
    if (!el || !home) return;

    const ex = home.explorer;
    const activeIndex = Math.min(Math.max(app.state.activeFocus || 0, 0), ex.items.length - 1);
    const item = ex.items[activeIndex];

    const tabs = ex.items
      .map(function (entry, i) {
        const isActive = i === activeIndex;
        return (
          '<button type="button" role="tab" class="explorer-tab ' + toneClass(entry.tone) + (isActive ? ' is-active' : '') + '"' +
            ' data-focus-index="' + i + '" aria-selected="' + isActive + '" aria-controls="explorer-detail">' +
            '<span class="explorer-tab-dot" aria-hidden="true"></span>' + esc(entry.label) +
          '</button>'
        );
      })
      .join('');

    const tools = item.tools
      .map(function (tool) {
        return '<span class="tech-tag">' + esc(tool) + '</span>';
      })
      .join('');

    el.innerHTML =
      '<div class="home-panel-head">' +
        '<h2 class="home-panel-title">' + esc(ex.heading[lang]) + '</h2>' +
        '<span class="home-panel-hint">' + esc(ex.hint[lang]) + '</span>' +
      '</div>' +
      '<div class="explorer-tabs" role="tablist" aria-label="' + esc(ex.heading[lang]) + '">' + tabs + '</div>' +
      '<div class="explorer-detail ' + toneClass(item.tone) + '" id="explorer-detail" role="tabpanel">' +
        '<h3 class="explorer-detail-title">' + esc(item.title[lang]) + '</h3>' +
        '<p class="explorer-detail-desc">' + esc(item.description[lang]) + '</p>' +
        '<div class="explorer-tools">' + tools + '</div>' +
        '<div class="explorer-foot">' +
          '<span class="explorer-related">' + esc(ex.relatedLabel[lang]) + ': ' + esc(item.related[lang]) + '</span>' +
          '<a href="#/projects" class="explorer-link" data-view-link="projects">' +
            '<span>' + esc(ex.linkLabel[lang]) + '</span><span aria-hidden="true">→</span>' +
          '</a>' +
        '</div>' +
      '</div>';
  };

  function renderNow(lang) {
    const el = document.getElementById('home-now');
    const home = window.PortfolioData.home;
    if (!el || !home) return;

    const items = home.now.items
      .map(function (item) {
        return (
          '<li class="now-item ' + toneClass(item.tone) + '">' +
            '<span class="now-marker" aria-hidden="true"></span>' +
            '<div>' +
              '<p class="now-title">' + esc(item.title[lang]) + '</p>' +
              '<p class="now-detail">' + esc(item.detail[lang]) + '</p>' +
              '<span class="now-status">' + esc(item.status[lang]) + '</span>' +
            '</div>' +
          '</li>'
        );
      })
      .join('');

    el.innerHTML =
      '<div class="home-panel-head">' +
        '<h2 class="home-panel-title">' + esc(home.now.heading[lang]) + '</h2>' +
        '<span class="home-panel-hint">' + esc(home.now.hint[lang]) + '</span>' +
      '</div>' +
      '<ul class="now-list">' + items + '</ul>';
  }

  function renderMarquee() {
    const el = document.getElementById('home-marquee');
    const home = window.PortfolioData.home;
    if (!el || !home) return;

    const set = home.marquee
      .map(function (label, i) {
        return '<span class="marquee-item ' + toneClass(TONES[i % TONES.length]) + '">' + esc(label) + '</span>';
      })
      .join('');

    // Duplicated once so the -50% translate loops seamlessly
    el.innerHTML = set + set;
  }

  function renderEntryCards(lang) {
    const el = document.getElementById('home-entry-grid');
    const home = window.PortfolioData.home;
    if (!el || !home) return;

    el.innerHTML = home.entryCards
      .map(function (card) {
        return (
          '<a href="#/' + esc(card.view) + '" class="entry-card tilt spotlight ' + toneClass(card.tone) + '" data-view-link="' + esc(card.view) + '">' +
            '<div class="entry-head">' +
              '<span class="entry-index">' + esc(card.index) + '</span>' +
              '<span class="entry-arrow" aria-hidden="true">→</span>' +
            '</div>' +
            '<div>' +
              '<h2 class="entry-title">' + esc(card.title[lang]) + '</h2>' +
              '<p class="entry-desc">' + esc(card.description[lang]) + '</p>' +
            '</div>' +
          '</a>'
        );
      })
      .join('');
  }

  function renderHomeView(lang) {
    const profile = window.PortfolioData.profile;
    const home = window.PortfolioData.home;

    setText('hero-title', profile.title[lang]);
    setText('hero-intro', profile.intro[lang]);
    setText('print-role-title', profile.title[lang]);
    setText('print-location', profile.location[lang]);
    if (home) setText('typed-prefix', home.typedPrefix[lang]);

    renderProfileCard(lang);
    renderStats(lang);
    app.renderExplorer(lang);
    renderNow(lang);
    renderMarquee();
    renderEntryCards(lang);
  }

  /* ---------------------------------------------------------------------
     ABOUT & CV VIEW
     --------------------------------------------------------------------- */
  function renderAboutFacts(lang) {
    const container = document.getElementById('about-facts');
    if (!container) return;

    const facts = app.getTranslation('about.facts', lang) || [];
    container.innerHTML = facts
      .map(function (item) {
        return (
          '<div class="fact-row">' +
            '<span class="fact-label">' + esc(item.label) + '</span>' +
            '<span class="fact-value">' + esc(item.value) + '</span>' +
          '</div>'
        );
      })
      .join('');
  }

  function renderTimelineItems(items, lang) {
    return items
      .map(function (item) {
        const rawTags = Array.isArray(item.tags) ? item.tags : (item.tags && item.tags[lang]) || [];
        const tagsHtml = rawTags
          .map(function (tag) {
            return '<span class="tech-tag">' + esc(tag) + '</span>';
          })
          .join('');

        return (
          '<article class="timeline-item">' +
            '<div class="timeline-top">' +
              '<span class="timeline-period">' + esc(item.period[lang]) + '</span>' +
              '<span class="timeline-location">' + esc(item.location[lang]) + '</span>' +
            '</div>' +
            '<h4 class="timeline-institution">' + esc(item.institution[lang]) + '</h4>' +
            '<p class="timeline-role">' + esc(item.role[lang]) + '</p>' +
            '<p class="timeline-desc">' + esc(item.description[lang]) + '</p>' +
            '<div class="timeline-tags">' + tagsHtml + '</div>' +
          '</article>'
        );
      })
      .join('');
  }

  function renderCV(lang) {
    const cv = window.PortfolioData.cv;
    const eduEl = document.getElementById('cv-education-list');
    const leadEl = document.getElementById('cv-leadership-list');
    const skillsEl = document.getElementById('cv-skills-list');

    if (eduEl) eduEl.innerHTML = renderTimelineItems(cv.education, lang);
    if (leadEl) leadEl.innerHTML = renderTimelineItems(cv.leadership, lang);

    if (skillsEl) {
      skillsEl.innerHTML = cv.skills
        .map(function (group) {
          const pills = group.items
            .map(function (skill) {
              return '<span class="skill-pill skill-pill--' + esc(group.tone) + '">' + esc(skill) + '</span>';
            })
            .join('');

          return (
            '<div class="skill-group skill-group--' + esc(group.tone) + ' spotlight ' + toneClass(group.tone) + '">' +
              '<h4 class="skill-group-title">' + esc(group.category[lang]) + '</h4>' +
              '<p class="skill-group-summary">' + esc(group.summary[lang]) + '</p>' +
              '<div class="skill-pills">' + pills + '</div>' +
            '</div>'
          );
        })
        .join('');
    }
  }

  /* ---------------------------------------------------------------------
     PROJECTS VIEW
     --------------------------------------------------------------------- */
  function renderProjects(lang) {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    const items = window.PortfolioData.projects.items || [];

    grid.innerHTML = items
      .map(function (project) {
        const tone = project.statusTone || 'sage';
        const tagsHtml = (project.tags || [])
          .map(function (tag) {
            return '<span class="tech-tag">' + esc(tag) + '</span>';
          })
          .join('');

        let footerAction = '';
        if (project.linkType === 'github' && project.url) {
          footerAction =
            '<a href="' + esc(project.url) + '" target="_blank" rel="noopener noreferrer" class="project-link">' +
              '<span>' + esc(app.getTranslation('projects.cardLinkGithub', lang)) + '</span>' +
              '<span aria-hidden="true">↗</span>' +
            '</a>';
        } else if (project.linkType === 'live') {
          footerAction =
            '<a href="#/home" class="project-link" data-view-link="home">' +
              '<span>' + esc(app.getTranslation('projects.cardLinkLive', lang)) + '</span>' +
              '<span aria-hidden="true">→</span>' +
            '</a>';
        } else {
          footerAction =
            '<span class="project-link project-link--muted">' +
              esc(app.getTranslation('projects.cardLinkPrivate', lang)) +
            '</span>';
        }

        return (
          '<article class="project-card project-card--' + esc(tone) + ' spotlight ' + toneClass(tone) + '">' +
            '<div class="project-card-top">' +
              '<span class="project-index">' + esc(project.index) + '</span>' +
              '<span class="badge badge--' + esc(tone) + '">' + esc(project.status[lang]) + '</span>' +
            '</div>' +
            '<h2 class="project-title">' + esc(project.title[lang]) + '</h2>' +
            '<p class="project-summary">' + esc(project.summary[lang]) + '</p>' +
            '<div class="project-tags">' + tagsHtml + '</div>' +
            '<div class="project-footer">' + footerAction + '</div>' +
          '</article>'
        );
      })
      .join('');
  }

  /* ---------------------------------------------------------------------
     CONTACT VIEW
     --------------------------------------------------------------------- */
  function renderLinkedInSlot(lang) {
    const profile = window.PortfolioData.profile;
    const slotEl = document.getElementById('linkedin-slot');
    if (!slotEl) return;

    const valueEl = document.getElementById('linkedin-value');
    const pillEl = document.getElementById('linkedin-pill');

    if (profile.linkedinUrl) {
      slotEl.classList.remove('channel-item--placeholder');
      slotEl.classList.add('channel-item--link');
      if (slotEl.tagName === 'A') {
        slotEl.setAttribute('href', profile.linkedinUrl);
      }
      if (valueEl) {
        valueEl.classList.remove('channel-value--muted');
        valueEl.textContent = profile.linkedinUrl.replace(/^https?:\/\/(www\.)?/, '');
      }
      if (pillEl) pillEl.textContent = '↗';
    } else {
      if (valueEl) valueEl.textContent = app.getTranslation('contact.linkedinPlaceholder', lang);
      if (pillEl) pillEl.textContent = app.getTranslation('contact.linkedinHint', lang);
    }
  }

  /* ---------------------------------------------------------------------
     STATIC TRANSLATIONS
     --------------------------------------------------------------------- */
  function applyStaticTranslations(lang) {
    document.documentElement.lang = lang;
    app.updateDocumentTitle();

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', app.getTranslation('metaDescription', lang));

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const value = app.getTranslation(el.getAttribute('data-i18n'), lang);
      if (typeof value === 'string' && value.length > 0) el.textContent = value;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      const value = app.getTranslation(el.getAttribute('data-i18n-placeholder'), lang);
      if (typeof value === 'string' && value.length > 0) el.setAttribute('placeholder', value);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      const value = app.getTranslation(el.getAttribute('data-i18n-aria'), lang);
      if (typeof value === 'string' && value.length > 0) el.setAttribute('aria-label', value);
    });

    document.querySelectorAll('[data-i18n-title]').forEach(function (el) {
      const value = app.getTranslation(el.getAttribute('data-i18n-title'), lang);
      if (typeof value === 'string' && value.length > 0) el.setAttribute('title', value);
    });

    document.querySelectorAll('[data-lang-choice]').forEach(function (btn) {
      const isCurrent = btn.getAttribute('data-lang-choice') === lang;
      btn.classList.toggle('is-active', isCurrent);
      btn.setAttribute('aria-pressed', String(isCurrent));
    });
  }

  app.updateDocumentTitle = function () {
    const lang = app.state.lang;
    const baseTitle = app.getTranslation('metaTitle', lang);
    const view = app.state.activeView;
    if (view === 'home') {
      document.title = baseTitle;
      return;
    }
    const pageLabel = app.getTranslation('nav.' + view, lang);
    document.title = pageLabel ? pageLabel + ' — ' + window.PortfolioData.profile.name : baseTitle;
  };

  app.renderAll = function (lang) {
    const targetLang = lang || app.state.lang;
    applyStaticTranslations(targetLang);
    renderHomeView(targetLang);
    renderAboutFacts(targetLang);
    renderCV(targetLang);
    renderProjects(targetLang);
    renderLinkedInSlot(targetLang);
  };
})(window.PortfolioApp);
