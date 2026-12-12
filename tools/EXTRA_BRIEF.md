# Brief: add-ons for the UGC NET Commerce study app

App: static SPA in `app/`. Notes live in `app/data/p1_notes.js`, `p1_notes_b.js` (Paper 1), `p2_notes_a.js`, `p2_notes_b.js` (Paper 2 Commerce) as `UNITS.push({id:'p2u10', sections:[{h, hy, html}], ...})`.
The learner is a first-time candidate (a CA by profession), exam 26 Dec 2026. They asked for three things for EVERY section of your units:

1. **Everyday examples** – 1 to 3 simple, day-to-day, Indian-life examples (chai stall, kirana shop, cricket, family, WhatsApp, Swiggy, train, salary, rent, EMI, school, mobile recharge…) shown under the notes. Each example must be self-explanatory and make the concept click: say the concept, the situation, and what it shows. Where it helps, use a small worked number example. 2–5 sentences each.
2. **Difficult words, made simple** – every technical/difficult term in that section explained in plain English in one line (aim 4–10 terms per section). Include Latin/legal/statistical jargon.
3. **Audio teacher scripts** – `en` (simple spoken English) and `hi` (simple Hindi in Devanagari, technical keywords kept in English/Latin script). NOT reading the notes: explain like a friendly teacher, short sentences, analogies, a memory trick, and end with what UGC asks / the trap. 220–380 words each. No markdown, no symbols that read badly aloud (write "percent", "rupees", "section 80C", "greater than"); avoid "→", "≥", "/", brackets. Look at `app/data/audio_p1a.js` for the exact tone and length to copy.

Also: **fill syllabus gaps**. Compare your units with the official NTA syllabus (below) and the PYQs (`app/data/pyq.js`, fields p, u, c, n, q, o, a, e). Where a syllabus topic is missing or too thin, ADD a new section with NEW(). Each new section: rich but crisp exam notes (tables, flows, boxes) + examples + words + audio. Content must be genuine and accurate. Use only facts you are sure of; for figures that change by year (tax slabs, limits, TDS rates), state the law as of FY 2025-26 / Finance Act 2025 and say so; when unsure, leave the number out rather than guess. Don't contradict the existing notes; if you find an error in an existing note, do NOT edit those files, just list it in your final report.

## File you write
One file per unit: `app/data/x_<unitId>.js` (e.g. `x_p2u10.js`). Only write your own files. Format:

```js
/* add-ons for p2u10 */
X('p2u10:0', {
  ex: [['Title of example', 'Text…'], ['…','…']],
  w:  [['Previous year', 'The financial year in which you earn the income.'], …],
  en: `…spoken English…`,
  hi: `…हिंदी + English keywords…`
});
// …one X() per existing section, index = position in unit.sections (0-based)…

NEW('p2u10', { h: 'Tax rates and the two regimes (FY 2025-26)', hy: 1, html: `…HTML…` }, {
  ex: [...], w: [...], en: `...`, hi: `...`
});
```
Use backtick strings; never write `${` inside them. HTML may use: `<p> <ul><li> <table><tr><th><td> <b>`, and these classes:
- `<div class="box tip"><b>Title</b><p>…</p></div>` (also `box trick`, `box trap`, `box pyq`, `box ex`)
- `<div class="flow"><div>Step<small>detail</small></div>…</div>` (arrow flow)
- `<div class="vs"><div><h4>A</h4><p class="small">…</p></div><div><h4>B</h4><p class="small">…</p></div></div>` (side-by-side)
- `<div class="mini-grid"><div><b>Term</b>meaning</div>…</div>`
- `<div class="formula">…</div>`
Keep tables ≤ 4 columns (phone screens). New sections are appended at the end of the unit in the order you call NEW(), so order them sensibly.

**Units P1 U1–U5 already have audio for their existing sections** in `audio_p1a.js` – for those existing sections write only `ex` and `w` (omit en/hi). New sections you add there still need en/hi.

## Tools
- See a unit's current section text: `cd app && node ../tools/dump_sections.js p2u10`
- Validate your file: `cd app && node ../tools/check_extra.js p2u10` → must print ALL OK (every section has examples, words, audio).
- See PYQs for a unit: `cd app && node -e "global.window=global;require('./data/pyq.js');PYQ.q.filter(q=>q.p==2&&q.u==10).forEach(q=>console.log(q.c,q.n,q.q.slice(0,200),'=>',q.o[q.a]))"`

Final report (short): sections covered, new sections added (titles), any errors spotted in existing notes, anything you were unsure about.

## Official syllabus (UGC NET Commerce, code 08)
U1 Business Environment & IB: concepts & elements of business environment (economic, political-legal, technological, socio-cultural); economic systems & policies (monetary, fiscal, industrial, trade); scope & importance of IB; globalisation & drivers; modes of entry; theories of international trade; government intervention, tariff & non-tariff barriers; India's foreign trade policy; FDI & FPI: types, costs & benefits to home & host, trends, India's FDI policy; BoP: importance, components, disequilibrium; regional economic integration: levels, trade creation & diversion, RTAs (EU, ASEAN, SAARC, NAFTA); IMF, World Bank, UNCTAD; WTO: functions, TRIPS, TRIMs, GATS, dispute settlement, dumping & anti-dumping; international monetary system; forex market; exchange-rate determination; forex risk exposure.
U2 Accounting & Auditing: principles, concepts, postulates; partnership: admission, retirement, death, dissolution, insolvency; corporate: issue, forfeiture, reissue of shares; liquidation; acquisition, merger, amalgamation, reconstruction; holding company accounts; cost & management accounting: marginal costing & BEP, standard costing, budgetary control, process costing, ABC, costing for decision-making, life-cycle, target, kaizen costing, JIT; ratio, funds-flow, cash-flow analysis; HR accounting, inflation accounting, environmental accounting; Ind AS & IFRS; auditing: independent financial audit, vouching, verification & valuation of assets & liabilities, audit of FS & audit report, cost audit; recent trends: management, energy, environment, systems, safety audit.
U3 Business Economics: meaning & scope; objectives of firms; demand analysis: law of demand, elasticity & its measurement, relation between AR and MR; consumer behaviour: utility & indifference curves; law of variable proportions, returns to scale; cost: short & long run; price determination: perfect competition, monopolistic competition, oligopoly (price leadership), monopoly, price discrimination; pricing strategies: skimming, penetration, peak-load.
U4 Business Finance: scope & sources of finance; lease financing; cost of capital & TVM; capital structure; capital budgeting (conventional & scientific); working capital; dividend theories & policies; risk & return; asset securitisation; international monetary system; forex market; exchange-rate risk & hedging; international financial markets & instruments (euro-currency, GDR, ADR); international arbitrage; multinational capital budgeting.
U5 Statistics & Research Methods: central tendency, dispersion, skewness; correlation & regression of two variables; probability approaches, Bayes; binomial, Poisson, normal; research concept & types, designs; data collection & classification; sampling & estimation: methods, sampling distribution, central limit theorem, standard error, estimation; hypothesis testing: z, t, ANOVA, chi-square, Mann-Whitney U, Kruskal-Wallis H, rank correlation; report writing.
U6 Management & HRM: principles & functions; organisation structure, formal/informal, span of control; responsibility, authority, delegation, decentralisation; motivation & leadership theories; corporate governance & business ethics; HRM role & functions; HR planning; recruitment & selection; training & development; succession planning; compensation: job evaluation, incentives, fringe benefits; performance appraisal incl. 360°; collective bargaining & workers' participation in management; personality, perception, attitudes, emotions, group dynamics, power & politics, conflict & negotiation, stress management; organisational culture, OD and change.
U7 Banking & FIs: Indian financial system; types of banks: commercial, RRBs, foreign, cooperative; RBI functions, monetary policy; banking reforms: Basel norms, risk management, NPA management; financial markets: money, capital, government securities; DFIs, NBFCs, mutual funds, pension funds; financial regulators; insurance principles, life & non-life, IRDAI; financial inclusion; digital banking & payments.
U8 Marketing: concept & approaches; marketing mix; STP; product decisions: mix, PLC, NPD, branding & packaging; pricing: factors, policies, strategies; promotion: advertising, personal selling, publicity, sales promotion, promotion mix; distribution: channels, channel management; consumer behaviour & buying process; services marketing; trends: social, online, green, direct, rural marketing, CRM; logistics.
U9 Legal Aspects: Contract Act 1872: valid contract, capacity, free consent, discharge, breach & remedies, quasi contracts; special contracts: indemnity, guarantee, bailment, pledge, agency; Sale of Goods Act 1930: sale vs agreement to sell, caveat emptor, unpaid seller, buyer's rights; NI Act 1881: types, negotiation vs assignment, dishonour & discharge; Companies Act 2013: nature & types, formation, MoA & AoA, prospectus, allotment & capital, membership, borrowing powers, management & meetings, accounts & audit, compromise/arrangement/reconstruction, oppression & mismanagement, winding up; LLP formation; Competition Act 2002; IT Act 2000 & cyber crimes; RTI Act 2005; IPR: patents, trademarks, copyrights, emerging issues; GST: objectives, main provisions, benefits, implementation, working of dual GST.
U10 Income Tax & Corporate Tax Planning: basic concepts; residential status & incidence; exempted incomes; agricultural income; computation under each head; deductions from GTI; assessment of individuals; clubbing; international taxation: double taxation relief, transfer pricing; corporate tax planning: concept, avoidance vs evasion, techniques, tax considerations in make or buy, own or lease, retain/renew/replace, shut down or continue; TDS, TCS, advance tax; e-filing.

Paper 1 syllabus (10 units): Teaching aptitude; Research aptitude; Comprehension; Communication; Mathematical reasoning & aptitude (types of reasoning, number/letter series, codes, relationships incl. blood relations, fractions, time & distance, ratio-proportion-percentage, profit & loss, interest & discounting, averages); Logical reasoning (structure of arguments, deductive & inductive, analogies, Venn diagrams, Indian logic: pramanas, structure & kinds of anumana, vyapti, hetvabhasas); Data interpretation (sources, acquisition, classification of data, quantitative & qualitative data, graphical representation, mapping, data & governance); ICT (terminology, internet, intranet, email, audio/video conferencing, digital initiatives in HE, ICT & governance); People, development & environment (MDGs & SDGs, human-environment interaction, pollution & health, natural & energy resources, natural hazards & disaster mitigation, Environment Protection Act 1986, NAPCC, international agreements: Montreal, Rio, CBD, Kyoto, Paris, ISA); Higher education system (ancient institutions, post-independence evolution, oriental/conventional/non-conventional programmes, professional/technical/skill-based education, value & environmental education, policies, governance, polity & administration).
