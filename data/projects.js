/**
 * Projects & Growing Lab Data Module
 * Append a new object to `items` to publish additional builds or experiments.
 * Supported statusTone values: 'sage' | 'mauve' | 'cocoa'
 */
window.PortfolioData = window.PortfolioData || {};

window.PortfolioData.projects = {
  items: [
    {
      id: 'coop-game-dev',
      index: '01 · BUILD',
      statusTone: 'mauve',
      status: {
        tr: 'Devam Ediyor',
        en: 'In Progress',
      },
      title: {
        tr: 'Ortak Oyun Geliştirme Projesi',
        en: 'Co-op Game Development Project',
      },
      summary: {
        tr: 'Bir ekip arkadaşımla birlikte aktif olarak geliştirdiğimiz oyun projesi. Temel oynanış mekanikleri, sistem mimarisi ve düzenli prototip testleri üzerine odaklanıyoruz.',
        en: 'An active game project built collaboratively with a teammate, focusing on core gameplay mechanics, clean systems architecture, and iterative playtesting.',
      },
      tags: ['C#', 'Game Dev', 'Systems Design', 'Team Build'],
      linkType: 'private',
      url: '',
    },
    {
      id: 'personal-portfolio-cv',
      index: '02 · WEB APP',
      statusTone: 'sage',
      status: {
        tr: 'Yayında',
        en: 'Live',
      },
      title: {
        tr: 'Kişisel Portfolyo & CV Web Uygulaması',
        en: 'Personal Portfolio & Interactive CV',
      },
      summary: {
        tr: 'Çok sayfalı görünüm yönlendirmesi, anlık TR/EN dil geçişi, modüler veri katmanı, filtrelenebilir özgeçmiş ve PDF yazdırma desteğiyle geliştirdiğim kişisel web uygulaması.',
        en: 'A multi-view personal web application featuring dedicated page routing, instant TR/EN language switching, modular data files, filterable CV sections, and print-to-PDF export.',
      },
      tags: ['HTML5', 'CSS3', 'JavaScript', 'TR/EN i18n', 'Print CSS'],
      linkType: 'live',
      url: '#/home',
    },
    {
      id: 'code-csharp-python-lab',
      index: '03 · LAB',
      statusTone: 'cocoa',
      status: {
        tr: 'Sürekli Güncelleniyor',
        en: 'Continuously Updated',
      },
      title: {
        tr: 'C#, Python & Ders Uygulamaları Laboratuvarı',
        en: 'C#, Python & Coursework Code Lab',
      },
      summary: {
        tr: 'Yazılım mühendisliği ders uygulamaları, C# alıştırmaları, Python betikleri ve temel algoritma denemelerini topladığım açık geliştirme alanı.',
        en: 'Coursework implementations, C# practice modules, Python scripts, and core software engineering experiments maintained as an open learning log.',
      },
      tags: ['C#', 'Python', 'C++', 'Coursework', 'GitHub'],
      linkType: 'github',
      url: 'https://github.com/Charonew',
    },
  ],
};
