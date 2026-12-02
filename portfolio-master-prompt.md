# Portfolio Website Master Prompt

You are a Senior Frontend Developer and UI/UX Designer. Build a distinct, characterful, modern personal portfolio website for me with soft pastel tones and clean editorial structure—without looking generic, overly white, or AI-templated. Strictly NO dark/hacker/cyber themes or neon colors.

---

## 1. Multi-View / Separate Page Navigation (NOT Single-Page Scroll)
- Do NOT build a single long scrolling page where clicking navigation links merely scrolls down to anchors.
- Implement distinct views/pages or route/view transitions so clicking **Anasayfa (Home)**, **Hakkımda (About & CV)**, **Projeler (Projects)**, or **İletişim (Contact)** switches cleanly to that dedicated page/view (with smooth transition and scroll reset to top).
- Keep the top navigation bar clean and focused: **Anasayfa**, **Hakkımda**, **Projeler**, **İletişim**, plus the **TR | EN** language switch.

---

## 2. Color Palette & Visual Character (NO Color Switcher, NO Excess Blank White)
- **Remove the theme/accent color switcher completely.** Do NOT include color-picker dots or buttons that change the site's accent colors.
- **Craft a cohesive, deliberate editorial pastel palette** with real depth and warmth rather than stark white everywhere:
  - Warm linen / soft oat / muted sand-stone surfaces (e.g., `#F4EFEA`, `#ECE5DD`, `#FAF7F2`) paired with crisp editorial contrast (`#18181B` / `#27272A` for primary text, `#52525B` for secondary text).
  - A curated, harmonious pastel pairing—such as muted sage/eucalyptus (`#6E8F84`), warm terracotta/apricot (`#D98A6C`), and soft periwinkle/slate-blue (`#7C93B5`) used intentionally for subtle accents, tags, and structural blocks—so the page feels designed, layered, and alive rather than empty white.
- **Typography & Layout Rhythm:** Strong typographic hierarchy, asymmetric editorial grids, subtle borders/dividers, and balanced density so sections feel purposeful rather than sparse or overly airy.

---

## 3. Natural, Grounded Copy (NO Meta / Cliché Phrases)
- Write natural, confident, human software-engineering copy in both Turkish (TR) and English (EN).
- **Strictly avoid** meta or cliché filler phrases such as *"pastel minimal tasarım"*, *"sakin bir onay ekranı"*, *"huzurlu"*, *"sakinlik ve sadelik"* as marketing buzzwords. Let the design and work speak directly without talking about how "minimal" or "calm" the site is.
- Default language: **Turkish (TR)**, with instant **TR | EN** switching across all pages/views.

---

## 4. Core Pages & Content

### A. Anasayfa (Home)
- Name: **Mustafa Ebubekir Kakilli**
- Role: Software Engineering Student & Developer (2nd-year English-taught Software Engineering at **Ostim Technical University**).
- Clear intro focused on building interfaces, software prototypes, and games, plus quick navigation to **Projeler**, **Hakkımda**, and GitHub (`https://github.com/Charonew`).
- Structured editorial blocks/cards on the home view highlighting current focus areas (Frontend, C#, Python, Game Dev), location (**Ankara**), and quick entry points into the other pages.

### B. Hakkımda (About & CV)
- Personal background: 2nd-year Software Engineering (English) student at **Ostim Technical University**, graduate of **Nevşehir Kardelen Fen Lisesi**.
- Leadership & experience: Vice President and founding-era member of **Huawei Student Developers (HSD)** at Ostim Technical University (helping organize events like **Inspire Day** hackathon); former team captain of a **Teknofest** rocket team in high school.
- Structured skills & CV timeline with print/PDF support.

### C. Projeler (Projects & Growing Lab)
- Frame honestly as an active, growing build space rather than pretending to have a massive finished archive:
  - Co-op game development project built with a teammate (in progress).
  - Personal portfolio & interactive CV web app.
  - C#, Python, and coursework/code experiments (`https://github.com/Charonew`).
- Keep project data in structured data modules so adding new items later is straightforward.

### D. İletişim (Contact)
- Direct email copy (`ebubekir.kakilli50@gmail.com`), GitHub (`https://github.com/Charonew`), LinkedIn slot, and a clean message form with clear submission feedback.

## 5. Prompt Change Log File (`prompt-changelog.txt`)
- After **every single prompt** I give you, create (if it does not exist yet) and update a plain text file named `prompt-changelog.txt` in the project root.
- Ensure `prompt-changelog.txt` is listed in `.gitignore` (and never committed/pushed to Git) as it is a local working log rather than part of the published repository.
- Each time I send a prompt, record:
  - Date & prompt summary
  - Files created, modified, or deleted
  - Key changes made in that turn
- Preserve previous entries in `prompt-changelog.txt` without deleting history.