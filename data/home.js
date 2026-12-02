/**
 * Home View Data Module
 * Everything shown on Anasayfa: typed phrases, profile card, stats,
 * focus explorer, "right now" list, tech marquee, and entry cards.
 * Supported tones: 'sage' | 'mauve' | 'cocoa'
 */
window.PortfolioData = window.PortfolioData || {};

window.PortfolioData.home = {
  typedPrefix: {
    tr: 'Şu an',
    en: 'Currently',
  },
  typedPhrases: {
    tr: [
      'arayüz geliştiriyorum',
      'oyun mekaniği tasarlıyorum',
      'C# ile prototip yazıyorum',
      'Python ile deneme yapıyorum',
      'HSD etkinliği planlıyorum',
    ],
    en: [
      'building interfaces',
      'designing game mechanics',
      'prototyping in C#',
      'experimenting with Python',
      'planning an HSD event',
    ],
  },

  profileCard: {
    rows: [
      {
        label: { tr: 'Üniversite', en: 'University' },
        value: { tr: 'Ostim Teknik Üniversitesi', en: 'Ostim Technical University' },
      },
      {
        label: { tr: 'Bölüm', en: 'Program' },
        value: { tr: 'Yazılım Mühendisliği · 2. Sınıf', en: 'Software Engineering · 2nd Year' },
      },
      {
        label: { tr: 'Topluluk', en: 'Community' },
        value: { tr: 'HSD Başkan Yardımcısı', en: 'HSD Vice President' },
      },
    ],
    chips: [
      { label: 'Frontend', tone: 'sage' },
      { label: 'C#', tone: 'mauve' },
      { label: 'Python', tone: 'cocoa' },
      { label: 'Game Dev', tone: 'espresso' },
    ],
  },

  stats: [
    {
      value: 2,
      suffix: { tr: '.', en: 'nd' },
      tone: 'sage',
      label: { tr: 'Sınıf', en: 'Year' },
      note: { tr: 'Yazılım Mühendisliği', en: 'Software Engineering' },
    },
    {
      value: 3,
      suffix: { tr: '', en: '' },
      tone: 'mauve',
      label: { tr: 'Aktif Proje', en: 'Active Projects' },
      note: { tr: 'Oyun · Web · Kod Lab', en: 'Game · Web · Code Lab' },
    },
    {
      value: 4,
      suffix: { tr: '', en: '' },
      tone: 'cocoa',
      label: { tr: 'Programlama Dili', en: 'Languages' },
      note: { tr: 'C# · Python · C++ · JS', en: 'C# · Python · C++ · JS' },
    },
    {
      value: 1,
      suffix: { tr: '', en: '' },
      tone: 'espresso',
      label: { tr: 'Kurucu Topluluk', en: 'Founded Community' },
      note: { tr: 'Huawei Student Developers', en: 'Huawei Student Developers' },
    },
  ],

  explorer: {
    heading: { tr: 'Odak Alanları', en: 'Focus Areas' },
    hint: { tr: 'Bir alan seçin', en: 'Pick an area' },
    relatedLabel: { tr: 'İlgili', en: 'Related' },
    linkLabel: { tr: 'Projelerde gör', en: 'See in Projects' },
    items: [
      {
        id: 'frontend',
        label: 'Frontend',
        tone: 'sage',
        title: { tr: 'Web Arayüzleri', en: 'Web Interfaces' },
        description: {
          tr: 'Duyarlı sayfa düzenleri, bileşen yapısı ve kullanıcı etkileşimleri üzerine çalışıyorum. Bu portfolyo da bu alandaki projelerimden biri.',
          en: 'I work on responsive layouts, component structure, and user interactions. This portfolio is one of my projects in this area.',
        },
        tools: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Layout'],
        related: { tr: 'Portfolyo & CV Web Uygulaması', en: 'Portfolio & CV Web App' },
      },
      {
        id: 'csharp',
        label: 'C#',
        tone: 'mauve',
        title: { tr: 'C# & Nesne Yönelimli Tasarım', en: 'C# & Object-Oriented Design' },
        description: {
          tr: 'Nesne yönelimli programlama pratiklerimi ve ortak oyun projemizdeki oynanış sistemlerini C# ile geliştiriyorum.',
          en: 'I practice object-oriented programming and build gameplay systems for our co-op game project in C#.',
        },
        tools: ['C#', 'OOP', 'Game Systems'],
        related: { tr: 'Ortak Oyun Projesi', en: 'Co-op Game Project' },
      },
      {
        id: 'python',
        label: 'Python',
        tone: 'cocoa',
        title: { tr: 'Python Denemeleri', en: 'Python Experiments' },
        description: {
          tr: 'Ders uygulamaları, küçük yardımcı betikler ve algoritma denemeleri için Python kullanıyorum.',
          en: 'I use Python for coursework, small utility scripts, and algorithm experiments.',
        },
        tools: ['Python', 'Scripting', 'Algorithms'],
        related: { tr: 'C#, Python & Kod Laboratuvarı', en: 'C#, Python & Code Lab' },
      },
      {
        id: 'gamedev',
        label: 'Game Dev',
        tone: 'espresso',
        title: { tr: 'Oyun Geliştirme', en: 'Game Development' },
        description: {
          tr: 'Bir ekip arkadaşımla geliştirdiğimiz oyunda temel mekanikler, sistem tasarımı ve düzenli prototip testleri üzerine çalışıyoruz.',
          en: 'With a teammate, we are building a game focused on core mechanics, systems design, and regular prototype playtests.',
        },
        tools: ['Game Mechanics', 'Systems Design', 'Co-op Build'],
        related: { tr: 'Ortak Oyun Projesi', en: 'Co-op Game Project' },
      },
    ],
  },

  now: {
    heading: { tr: 'Şu An', en: 'Right Now' },
    hint: { tr: 'Aralık 2026', en: 'December 2026' },
    items: [
      {
        tone: 'mauve',
        title: { tr: 'Ortak Oyun Projesi', en: 'Co-op Game Project' },
        detail: { tr: 'Temel mekanikler ve sistem tasarımı', en: 'Core mechanics and systems design' },
        status: { tr: 'Devam ediyor', en: 'In progress' },
      },
      {
        tone: 'sage',
        title: { tr: 'HSD · Ostim Teknik', en: 'HSD · Ostim Tech' },
        detail: { tr: 'Öğrenci geliştirici etkinlikleri', en: 'Student developer events' },
        status: { tr: 'Başkan Yardımcısı', en: 'Vice President' },
      },
      {
        tone: 'cocoa',
        title: { tr: 'C# & Python Lab', en: 'C# & Python Lab' },
        detail: { tr: 'Ders uygulamaları ve denemeler', en: 'Coursework and experiments' },
        status: { tr: 'Güncelleniyor', en: 'Updating' },
      },
    ],
  },

  marquee: [
    'HTML5', 'CSS3', 'JavaScript', 'C#', 'Python', 'C++',
    'Git', 'GitHub', 'VS Code', 'OOP', 'Game Dev', 'Responsive UI',
  ],

  entryCards: [
    {
      view: 'about',
      index: '01',
      tone: 'sage',
      title: { tr: 'Hakkımda & CV', en: 'About & CV' },
      description: { tr: 'Eğitim, HSD, Teknofest ve teknik yetenekler.', en: 'Education, HSD, Teknofest, and technical skills.' },
    },
    {
      view: 'projects',
      index: '02',
      tone: 'mauve',
      title: { tr: 'Projeler', en: 'Projects' },
      description: { tr: 'Ortak oyun projesi ve GitHub geliştirme alanı.', en: 'Co-op game build and GitHub code lab.' },
    },
    {
      view: 'contact',
      index: '03',
      tone: 'cocoa',
      title: { tr: 'İletişim', en: 'Contact' },
      description: { tr: 'E-posta, GitHub ve mesaj formu.', en: 'Email, GitHub, and contact form.' },
    },
  ],
};
