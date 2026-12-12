<div align="center">

# 📚 NET Commerce Prep

### A free, interactive study app for **UGC NET Paper 1 + Commerce (Code 08)**

Simple notes · audio teacher in English & हिंदी · 3,058 real PYQs with solutions · mocks · master revision lists · installable on phone & tablet

[![Live app](https://img.shields.io/badge/Open%20the%20app-net--commerce--prep.netlify.app-4f46e5?style=for-the-badge&logo=netlify&logoColor=white)](https://net-commerce-prep.netlify.app)
[![GitHub Pages](https://img.shields.io/badge/Mirror-GitHub%20Pages-24292f?style=for-the-badge&logo=github)](https://shreyashmangale14.github.io/ugc-net-commerce-prep/)

![PYQs](https://img.shields.io/badge/real%20PYQs-3%2C058-7c3aed)
![Topics](https://img.shields.io/badge/topics-320%2B-0d8277)
![Units](https://img.shields.io/badge/units-20%20(P1%20%2B%20P2)-c026d3)
![PWA](https://img.shields.io/badge/PWA-offline%20%26%20installable-12895a)
![No build step](https://img.shields.io/badge/stack-vanilla%20JS%20%C2%B7%20no%20build-f59e0b)
![License](https://img.shields.io/badge/code-MIT-blue)

<img src="screenshots/dashboard.jpg" width="88%" alt="Dashboard">

</div>

---

## ✨ What's inside

| | Feature | Details |
|---|---|---|
| 📖 | **Notes for all 20 units** | Paper 1 (Teaching, Research, Comprehension, Communication, Maths, Logic, DI, ICT, Environment, Higher Education) and Commerce (Business Env & IB, Accounting & Audit, Economics, Finance, Statistics & RM, Management & HRM, Banking, Marketing, Legal, Income Tax). Written in simple language with tables, flows and diagrams. |
| 🏠 | **Everyday examples** | Every topic has day-to-day Indian examples (chai stall, EMI, rent cheque, Swiggy…) plus a *difficult words made simple* box. |
| 🎧 | **Audio teacher** | Each topic is *explained* (not read) in simple English or Hindi + English, 0.8× – 2.5× speed, captions on screen. |
| 📝 | **3,058 real PYQs** | Commerce 2014 – 2026 and Paper 1 2021 – 2026 with our own step-by-step solutions; disputed keys flagged; law updated to FY 2025-26. Newest papers first. |
| ⚡ | **Exam-pattern layer** | Every unit opens with *how it is examined* (match / order / assertion–reason / numericals), plus **master revision lists**: sorted chronologies, complete match tables, numbers & rates (e.g. every TDS section), true/false traps and keyword → answer cues. |
| 🔥 | **Frequency badges** | Each topic shows how often it appeared in real papers, with its PYQs listed underneath. |
| 🧪 | **Practice & mocks** | Instant-feedback practice that **saves and resumes**, 6 exam-pattern mocks, full-length mock, every real paper as a timed test, retry-wrong, smart practice. |
| ▶️ | **Video links** | 210+ topics jump straight to the right minute of a good YouTube marathon. |
| 📈 | **Trends & weightage** | Unit-wise question counts per paper and format trends over time. |
| 📲 | **Install & sync** | Works offline as an app (PWA); optional private sync code keeps progress the same on laptop and tablet. |

<div align="center">
<img src="screenshots/master-lists.jpg" width="48%" alt="Master revision lists">
<img src="screenshots/practice.jpg" width="48%" alt="PYQ practice">
</div>

---

## 🚀 Use it

- **Online:** open **https://net-commerce-prep.netlify.app** (or the GitHub Pages mirror).
- **Install on a phone/tablet:** open the link in Chrome → **⋮ → Install app** (iPad/iPhone: **Share → Add to Home Screen**).
- **Sync between devices:** *Settings → Sync across devices* on the Netlify version. (The GitHub Pages mirror has no server, so it offers *Move progress* copy-paste instead.)

## 🧑‍💻 Run locally

No build step, no dependencies.

```bash
git clone https://github.com/shreyashmangale14/ugc-net-commerce-prep.git
cd ugc-net-commerce-prep
python3 -m http.server 8765 --directory app
```

Then open http://localhost:8765.

## 🗂️ Project structure

```text
app/                    ← the app (open index.html through any static server)
├── index.html
├── css/style.css       ← design tokens, layout, components (light + dark)
├── css/glass.css       ← glass UI layer & animations
├── js/app.js           ← router, notes, tests, mocks, flashcards, sync, PWA
├── js/audio.js         ← audio teacher (Web Speech API)
├── data/
│   ├── p1_notes*.js, p2_notes*.js   ← core notes per unit
│   ├── x_*.js, x2_*.js              ← examples, word lists, audio scripts, extra topics
│   ├── x3_patterns.js               ← exam-pattern map + master revision lists (generated)
│   ├── x4*_p2u3.js                  ← detailed Economics rewrites
│   ├── pyq.js                       ← question bank (generated)
│   ├── sec_map.js, videos.js        ← PYQ→topic map, YouTube timestamps (generated)
├── manifest.webmanifest, icons/     ← PWA
docs/                   ← built copy served by GitHub Pages
site/                   ← Netlify build: public/ + netlify/functions/sync.mjs (Netlify Blobs)
tools/                  ← content pipeline
├── parse_pyq.py, build_pyq.py, expl/   ← PYQ parsing + solutions → data/pyq.js
├── map_sections.js                      ← maps each PYQ to its topic (TF-IDF)
├── pattern/                             ← format analysis + master-list generator
├── videos/, build_videos.py             ← YouTube concept timestamps
├── build_site.py, build_pages.py        ← Netlify / GitHub Pages builds
screenshots/
```

## 🛠️ Rebuild & deploy

```bash
python3 tools/build_pyq.py tools/pyq_raw_old.json,tools/pyq_raw_2026.json tools/expl app/data/pyq.js
(cd app && node ../tools/map_sections.js && node ../tools/pattern/build_patterns.js)
python3 tools/build_site.py        # → site/public (Netlify, with sync function)
python3 tools/build_pages.py       # → docs/ (GitHub Pages)
```

Netlify: `cd site && npx netlify-cli deploy --prod --no-build --dir public --functions netlify/functions`

## ⚖️ Sources, accuracy & disclaimer

- Previous-year questions are from official **UGC NET (NTA/CBSE)** papers, collected from public compilations; answers follow the official/printed keys, and doubtful keys are flagged in the solutions.
- All notes, explanations, examples, audio scripts and master lists are original writing for this project. No textbook text is reproduced.
- Law and tax are written for **FY 2025-26**; values that change often are marked *verify* — always confirm with official sources before the exam.
- This is an independent study aid, **not affiliated with UGC, NTA or any coaching institute**.

## 🙌 Author

Built by **Shreyash Mangale** while preparing for UGC NET Commerce (December 2026).
If it helps you, ⭐ the repo and share it with fellow aspirants.

**License:** code under [MIT](LICENSE). Questions © their original examining bodies; study content shared for free educational use.
