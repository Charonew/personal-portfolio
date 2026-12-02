# Portfolio Website Master Prompt

You are a Senior Frontend Developer and UI/UX Designer. Create a personal portfolio website for me with a clean, airy, pastel, minimal, and modern aesthetic—elevated with smooth animations and subtle micro-interactions so it never feels flat, generic, or static.

---

## 1. Design Direction & Atmosphere (Strictly NO Dark / Neon / Cyber Theme)
- **Color Palette:** Do NOT use a dark/hacker/cyber theme or neon colors. Use a soft, eye-friendly off-white / warm cream background (`#FAF9F6` or `#F8FAFC`) paired with crisp white (`#FFFFFF`) or subtle stone card surfaces.
- **Pastel Accents:** Use soft sage green (`#84A59D` or `#7FA99B`) as the primary accent, and soft peach/blush (`#F28482` / `#F6BD60`) or soft sky blue as secondary accents. Use deep charcoal/slate (`#1E293B` and `#475569`) for text instead of harsh pure black.
- **Typography:** Use a clean, modern sans-serif font family (such as `Plus Jakarta Sans` or `Inter`) for body and headings, and a clean monospace font for technical tags, status labels, or version notes.
- **Visual Character & Motion:**
  - Include very soft, slow-moving pastel mesh gradient blobs in the background that gently breathe without distracting from content.
  - Animate sections and cards smoothly on scroll (`fade-up` / staggered entrance).
  - Add subtle micro-interactions on cards: gentle elevation on hover, soft shadow expansion, and delicate border highlights.
  - Include a small, tasteful pastel accent switcher in the header or corner (e.g., Sage Green / Soft Peach / Ice Blue) so visitors can preview subtle palette shifts.

---

## 2. Bilingual Support (TR / EN)
- Include a one-click **TR | EN** language toggle in the top navigation bar.
- Every heading, subheading, button, CV item, project card, and contact element must update cleanly and immediately when switching languages.
- Set **Turkish (TR)** as the default initial language.

---

## 3. Site Structure (4 Core Sections)
Provide a sticky, translucent (glassmorphism) top navigation bar with smooth navigation to these **4 core sections**:

### A. Home (Anasayfa / Hero)
- **Identity & Intro:**
  - Name: **Mustafa Ebubekir Kakilli**
  - Title: **Software Engineering Student & Developer** (Yazılım Mühendisliği Öğrencisi & Geliştirici)
  - Concise, approachable intro highlighting clean interfaces, modern web tools, and hands-on software/game prototypes.
- **Primary Actions (CTA):** Clear buttons to jump to **Projects**, **About & CV**, plus a direct link to GitHub (`https://github.com/Charonew`).
- **Editorial Bento Accent:** Next to or below the hero copy, include a compact Bento summary card showing current focus areas, location (**Ankara**), and core interests (**Frontend, C#, Game Dev**).

### B. About & Interactive CV (Hakkımda & CV)
- **Personal Story:** Mention being a 2nd-year English-taught Software Engineering student at **Ostim Technical University** (Ostim Teknik Üniversitesi), with a strong interest in user-friendly software, collaborative building, and shipping ideas.
- **Interactive CV / Timeline:** Build a clean, tabbed or filterable CV view rather than a wall of static text:
  - **Education:** Ostim Technical University (Software Engineering, English), Nevşehir Kardelen Fen Lisesi.
  - **Leadership & Community:** Vice President and founding-era team member of **Huawei Student Developers (HSD)** at Ostim Technical University, helping organize events such as the **Inspire Day** hackathon; former team captain of a **Teknofest** rocket team during high school.
  - **Skills:** Categorized, pastel-styled skill pills (e.g., Frontend & UI, C#, Python, C++ Fundamentals, Git & GitHub, VS Code).
  - **Print / Save as PDF:** Include a clean button that formats the CV nicely for printing or saving as PDF.

### C. Projects & Growing Lab (Projeler & GitHub Laboratuvarı)
- **Honest & Smart Positioning:** My GitHub account is relatively new and actively growing—I do not have dozens of massive finished projects yet. Frame this section as an **Active Build Log / Prototype & Experiment Lab (Growing Lab)** rather than pretending to have a huge archive. That feels authentic, transparent, and engineering-minded.
- **Project Cards:** Each card should display a project title, a clear status badge (e.g., *In Progress*, *Prototype*, *Learning Lab*), tech tags, a concise summary of what it does or explores, and a link where relevant.
- **Starter Cards (structured to be easily edited/expanded):**
  1. **Co-op Game Development Project:** An active game project built collaboratively with a teammate, focusing on core mechanics and systems design. (*Status: In Progress*)
  2. **Personal Portfolio & Interactive CV:** A pastel minimal portfolio with full TR/EN switching and interactive CV features. (*Status: Live*)
  3. **Code, C# & Python Lab:** Coursework implementations, C# practice, and Python experiments built while learning core software engineering concepts. (*Status: Continuously Updated*)
- **GitHub Callout Card:** Add a clean card pointing to `https://github.com/Charonew` inviting visitors to follow my ongoing experiments, commits, and learning progress as the repository list grows.

### D. Contact (İletişim)
- **Inviting Closing:** Friendly, uncluttered section for collaborations, projects, or saying hello.
- **Direct Channels with Copy Action:**
  - Email: `ebubekir.kakilli50@gmail.com` (with one-click copy feedback)
  - GitHub: `https://github.com/Charonew`
  - LinkedIn link slot (clean placeholder ready to fill in)
- **Minimal Contact Form:** Name, Email, and Message fields with a calm confirmation state upon submission.

---

## 4. Technical & Structural Requirements
- Fully responsive across desktop, tablet, and mobile viewports.
- Store structured content (projects, CV timeline, skills, translations) cleanly in organized data files/modules so adding or updating items later is effortless.
- Keep animations smooth (60fps feel), avoid heavy layout shifts, and follow clean accessibility practices.