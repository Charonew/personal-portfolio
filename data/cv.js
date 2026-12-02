/**
 * Interactive CV Data Module
 * Supported tones: 'sage' | 'mauve' | 'cocoa'
 */
window.PortfolioData = window.PortfolioData || {};

window.PortfolioData.cv = {
  education: [
    {
      id: 'ostim-tech',
      period: {
        tr: '2024 — Devam Ediyor',
        en: '2024 — Present',
      },
      institution: {
        tr: 'Ostim Teknik Üniversitesi',
        en: 'Ostim Technical University',
      },
      role: {
        tr: 'Yazılım Mühendisliği · 2. Sınıf',
        en: 'B.Sc. in Software Engineering · 2nd Year',
      },
      location: {
        tr: 'Ankara',
        en: 'Ankara, Turkey',
      },
      description: {
        tr: 'Yazılım mühendisliği temelleri, nesne yönelimli programlama, veri yapıları ve ekip odaklı geliştirme süreçleri üzerine lisans eğitimi.',
        en: 'Undergraduate program centered on software engineering fundamentals, object-oriented programming, data structures, and team-based development.',
      },
      tags: {
        tr: ['Yazılım Mühendisliği', 'OOP', 'Veri Yapıları', 'Algoritmalar'],
        en: ['Software Engineering', 'OOP', 'Data Structures', 'Algorithms'],
      },
    },
  ],

  leadership: [
    {
      id: 'hsd-ostim',
      period: {
        tr: 'Kurucu Dönem — Devam Ediyor',
        en: 'Founding Era — Present',
      },
      institution: {
        tr: 'Huawei Student Developers (HSD) · Ostim Teknik Üniversitesi',
        en: 'Huawei Student Developers (HSD) · Ostim Technical University',
      },
      role: {
        tr: 'Başkan Yardımcısı & Kurucu Dönem Üyesi',
        en: 'Vice President & Founding-Era Member',
      },
      location: {
        tr: 'Ankara',
        en: 'Ankara, Turkey',
      },
      description: {
        tr: 'Üniversitedeki HSD öğrenci geliştirici topluluğunun kuruluş ve büyüme döneminde aktif görev aldım. Inspire Day hackathonu dahil teknik etkinliklerin planlanması, ekip koordinasyonu ve öğrenci geliştiricilerin bir araya getirilmesinde sorumluluk üstlendim.',
        en: 'Part of the founding-era team establishing Huawei Student Developers at Ostim Technical University. Helped plan and run technical events including the Inspire Day hackathon while coordinating student developer teams.',
      },
      tags: {
        tr: ['Başkan Yardımcısı', 'Inspire Day Hackathon', 'Topluluk Yönetimi', 'Etkinlik Organizasyonu'],
        en: ['Vice President', 'Inspire Day Hackathon', 'Community Leadership', 'Event Operations'],
      },
    },
    {
      id: 'teknofest-rocket',
      period: {
        tr: 'Önceki Deneyim',
        en: 'Previous Experience',
      },
      institution: {
        tr: 'Teknofest Roket Yarışması Takımı',
        en: 'Teknofest Rocket Competition Team',
      },
      role: {
        tr: 'Takım Kaptanı',
        en: 'Team Captain',
      },
      location: {
        tr: 'Türkiye',
        en: 'Turkey',
      },
      description: {
        tr: 'Teknofest roket takımında kaptan olarak görev dağılımı, teknik raporlama takvimi, ekip içi koordinasyon ve yarışma teslim süreçlerini yönettim.',
        en: 'As captain of a Teknofest rocket team, managed task allocation, technical reporting milestones, team coordination, and competition deliverables.',
      },
      tags: {
        tr: ['Takım Kaptanı', 'Teknofest', 'Proje Koordinasyonu', 'Sistem Tasarımı'],
        en: ['Team Captain', 'Teknofest', 'Project Coordination', 'Systems Thinking'],
      },
    },
  ],

  skills: [
    {
      id: 'frontend-ui',
      tone: 'sage',
      category: {
        tr: 'Frontend & Arayüz Geliştirme',
        en: 'Frontend & UI Development',
      },
      summary: {
        tr: 'Duyarlı web düzenleri, erişilebilir bileşenler ve düzenli kullanıcı arayüzleri.',
        en: 'Responsive web layouts, accessible components, and structured user interfaces.',
      },
      items: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Layout', 'UI Architecture'],
    },
    {
      id: 'languages-core',
      tone: 'mauve',
      category: {
        tr: 'Programlama Dilleri & Oyun Sistemleri',
        en: 'Languages & Game Systems',
      },
      summary: {
        tr: 'Nesne yönelimli yazılım, problem çözme ve oyun mekanikleri prototipleme.',
        en: 'Object-oriented engineering, problem solving, and gameplay systems prototyping.',
      },
      items: ['C#', 'Python', 'C++ Fundamentals', 'OOP', 'Game Dev'],
    },
    {
      id: 'tools-workflow',
      tone: 'cocoa',
      category: {
        tr: 'Araçlar & Geliştirme Süreci',
        en: 'Tools & Engineering Workflow',
      },
      summary: {
        tr: 'Versiyon kontrolü, modüler proje yapısı ve ekip içi iş birliği.',
        en: 'Version control, modular project structure, and collaborative delivery.',
      },
      items: ['Git & GitHub', 'VS Code', 'Team Collaboration', 'Prototyping'],
    },
  ],
};
