window.UNITS = window.UNITS || [];
/* ================= PAPER 1 · UNIT 6 · LOGICAL REASONING ================= */
UNITS.push({
  id: 'p1u6', paper: 1, no: 6, title: 'Logical Reasoning', color: '#1971c2', weight: '≈5 Qs',
  tagline: 'Propositions, square of opposition, syllogism, fallacies, Indian logic (Nyaya) and analogies.',
  intro: `<p>This unit looks hard but it is pure rules. UGC asks the same five things again and again: <b>square of opposition, immediate inference (conversion/obversion/contraposition), syllogism rules & mood-figure, informal fallacies and Nyaya pramanas/hetvabhasa</b>.</p>`,
  strategy: ['Learn A, E, I, O and which terms each distributes. This single table solves half the questions.', 'Draw the square of opposition once a day until you can draw it from memory.', 'Learn the conversion/contraposition validity table.', 'Learn 10 informal fallacies with one example each.', 'Learn the 6 pramanas and the 5 hetvabhasas of Nyaya.'],
  favourites: ['Contradictory pairs on the square of opposition (Dec 2023, Jun 2024).', 'Sub-contraries I & O: cannot both be false (Jun 2025).', 'Logically equivalent propositions via conversion/obversion (all papers).', 'Syllogism rules & mood-figure (Jun 2024, Dec 2025).', 'Fallacies: false cause, composition, ad hominem (Dec 2023, Jun 2024, Jun 2025).', 'Nyaya: asadharana hetu, inference (anumana), hetvabhasa (all papers).', 'Order of increasing denotation (Jun 2025).'],
  tricks: [
    ['Distribution — "Ase Ipo"', '<b>A</b> distributes <b>S</b>ubject only · <b>E</b> distributes both · <b>I</b> distributes none · <b>O</b> distributes <b>P</b>redicate only. Remember: "<b>A</b>S, <b>E</b>B, <b>I</b>N, <b>O</b>P".'],
    ['Square of opposition', 'A–O and E–I = <b>contradictory</b> (exactly one true). A–E = <b>contrary</b> (both can be false, not both true). I–O = <b>sub-contrary</b> (both can be true, not both false). A→I, E→O = <b>subalternation</b>.'],
    ['Conversion & contraposition', 'Conversion valid for <b>E & I</b> ("EI"). Contraposition valid for <b>A & O</b> ("AO"). Obversion valid for all four.'],
    ['Figures by position of M', 'Fig 1: M–P, S–M · Fig 2: P–M, S–M (M predicate twice) · Fig 3: M–P, M–S (M subject twice) · Fig 4: P–M, M–S. Trick: "1 slash, 2 right, 3 left, 4 backslash".'],
    ['Nyaya pramanas', 'Pratyaksha (perception) · Anumana (inference) · Upamana (comparison) · Shabda (testimony). Mimamsa adds Arthapatti (postulation) and Anupalabdhi (non-apprehension). Charvaka accepts only perception.'],
    ['Five hetvabhasa', '<b>S</b>avyabhichara (irregular) · <b>V</b>iruddha (contradictory) · <b>S</b>atpratipaksha (counter-balanced) · <b>A</b>siddha (unproved) · <b>B</b>adhita (contradicted). "<b>S</b>ome <b>V</b>ery <b>S</b>mart <b>A</b>nts <b>B</b>ite".']
  ],
  sections: [
    { h: 'Categorical propositions (A, E, I, O)', hy: 1, html: `
      <table><tr><th>Type</th><th>Form</th><th>Quantity/Quality</th><th>Distributes</th></tr>
      <tr><td><b>A</b></td><td>All S are P</td><td>Universal affirmative</td><td>S only</td></tr>
      <tr><td><b>E</b></td><td>No S is P</td><td>Universal negative</td><td>S and P</td></tr>
      <tr><td><b>I</b></td><td>Some S are P</td><td>Particular affirmative</td><td>None</td></tr>
      <tr><td><b>O</b></td><td>Some S are not P</td><td>Particular negative</td><td>P only</td></tr></table>
      <h3>Square of opposition</h3>
      <div class="svgwrap"><svg viewBox="0 0 520 300" width="520" role="img" aria-label="Square of opposition">
        <rect x="70" y="40" width="380" height="210" fill="none" stroke="var(--line)" stroke-width="2"/>
        <line x1="70" y1="40" x2="450" y2="250" stroke="var(--primary)" stroke-width="2"/><line x1="450" y1="40" x2="70" y2="250" stroke="var(--primary)" stroke-width="2"/>
        <circle cx="70" cy="40" r="22" fill="var(--primary)"/><text x="70" y="46" text-anchor="middle" style="fill:#fff;font-weight:800">A</text>
        <circle cx="450" cy="40" r="22" fill="var(--primary)"/><text x="450" y="46" text-anchor="middle" style="fill:#fff;font-weight:800">E</text>
        <circle cx="70" cy="250" r="22" fill="var(--primary)"/><text x="70" y="256" text-anchor="middle" style="fill:#fff;font-weight:800">I</text>
        <circle cx="450" cy="250" r="22" fill="var(--primary)"/><text x="450" y="256" text-anchor="middle" style="fill:#fff;font-weight:800">O</text>
        <text x="260" y="30" text-anchor="middle" font-size="14">Contrary (not both true)</text>
        <text x="260" y="285" text-anchor="middle" font-size="14">Sub-contrary (not both false)</text>
        <text x="260" y="150" text-anchor="middle" font-size="14" font-weight="700">Contradictory</text>
        <text x="30" y="150" text-anchor="middle" font-size="13" transform="rotate(-90 30 150)">Subalternation ↓</text>
        <text x="492" y="150" text-anchor="middle" font-size="13" transform="rotate(90 492 150)">Subalternation ↓</text>
      </svg></div>
      <div class="box pyq"><b>PYQ logic</b><p>If "Some birds are not mammals" (O) is TRUE, then its contradictory "All birds are mammals" (A) is FALSE. The rest are undetermined. This pattern was asked in Dec 2023 and Jun 2024.</p></div>` },
    { h: 'Immediate inference: conversion, obversion, contraposition', hy: 1, html: `
      <table><tr><th>Operation</th><th>How</th><th>Valid for</th></tr>
      <tr><td>Conversion</td><td>Swap S and P</td><td>E, I (A only "by limitation" → I)</td></tr>
      <tr><td>Obversion</td><td>Change quality + replace P by non-P</td><td>A, E, I, O (all)</td></tr>
      <tr><td>Contraposition</td><td>Swap S and P + replace both by complements</td><td>A, O (E only by limitation)</td></tr></table>
      <div class="box ex"><b>Equivalents of "No soaps are writing-tools" (E)</b><p>Converse: No writing-tools are soaps ✔ · Obverse: All soaps are non-writing-tools ✔ (Jun 2025: A, B, D equivalent).</p></div>` },
    { h: 'Syllogism: rules, mood and figure', hy: 1, html: `
      <p>A categorical syllogism has 3 terms: major (P, predicate of conclusion), minor (S, subject of conclusion) and middle (M, appears only in the premises).</p>
      <ol><li>The middle term must be distributed at least once (else: undistributed middle).</li><li>A term distributed in the conclusion must be distributed in its premise (illicit major/minor).</li><li>Two negative premises give no conclusion (exclusive premises).</li><li>A negative premise needs a negative conclusion, and vice versa.</li><li>Two universal premises cannot give a particular conclusion (existential fallacy, Boolean view).</li><li>Exactly three terms (else: four-term fallacy).</li></ol>
      <table><tr><th>Figure</th><th>Major premise</th><th>Minor premise</th></tr><tr><td>1</td><td>M – P</td><td>S – M</td></tr><tr><td>2</td><td>P – M</td><td>S – M</td></tr><tr><td>3</td><td>M – P</td><td>M – S</td></tr><tr><td>4</td><td>P – M</td><td>M – S</td></tr></table>
      <div class="box tip"><b>Valid forms worth knowing</b><p>AAA-1 (Barbara), EAE-1 (Celarent), AII-1 (Darii), EIO-1 (Ferio), EAE-2, AEE-2, AII-3, EIO-3 (Ferison). <b>AAA-2 is invalid</b>: undistributed middle (Dec 2025).</p></div>` },
    { h: 'Informal fallacies', hy: 1, html: `
      <table><tr><th>Fallacy</th><th>Meaning</th></tr>
      <tr><td>Ad hominem</td><td>Attacking the person, not the argument</td></tr><tr><td>False cause (post hoc)</td><td>Assuming that because B followed A, A caused B</td></tr>
      <tr><td>Composition</td><td>Parts have a property → the whole has it (molecules move → Qutub Minar moves)</td></tr><tr><td>Division</td><td>Whole has a property → each part has it</td></tr>
      <tr><td>Hasty generalisation</td><td>Conclusion from too few cases</td></tr><tr><td>Slippery slope</td><td>One step will lead to a chain of disasters</td></tr>
      <tr><td>Straw man</td><td>Distorting the opponent's view, then attacking it</td></tr><tr><td>Red herring</td><td>Bringing in an irrelevant issue</td></tr>
      <tr><td>Begging the question (petitio principii)</td><td>Conclusion assumed in a premise (circular)</td></tr><tr><td>Equivocation</td><td>Same word used in two senses</td></tr>
      <tr><td>Ad populum / Ad verecundiam / Ad ignorantiam</td><td>Appeal to people / authority / ignorance</td></tr></table>` },
    { h: 'Indian logic: Nyaya pramanas and anumana', hy: 1, html: `
      <div class="tree"><span class="root">Pramanas (valid means of knowledge)</span><div class="branches"><div><b>Pratyaksha</b>Perception; nirvikalpa (indeterminate) and savikalpa (determinate)</div><div><b>Anumana</b>Inference: from smoke to fire; svarthanumana (for self) and pararthanumana (for others)</div><div><b>Upamana</b>Comparison/analogy (gavaya is like a cow)</div><div><b>Shabda</b>Verbal testimony of a reliable person (apta-vakya)</div><div><b>Arthapatti</b>Postulation (fat man who doesn't eat by day eats at night), accepted by Mimamsa/Vedanta</div><div><b>Anupalabdhi</b>Non-apprehension, accepted by Bhatta Mimamsa & Advaita</div></div></div>
      <h3>Five-membered syllogism (pararthanumana)</h3>
      <div class="flow"><div>Pratijna<small>hill has fire</small></div><div>Hetu<small>because it has smoke</small></div><div>Udaharana<small>wherever smoke, there fire (kitchen)</small></div><div>Upanaya<small>hill has such smoke</small></div><div>Nigamana<small>so hill has fire</small></div></div>
      <p>Terms: <b>paksha</b> = minor (hill), <b>sadhya</b> = major (fire), <b>hetu/linga</b> = middle (smoke), <b>vyapti</b> = invariable concomitance.</p>
      <h3>Hetvabhasa (fallacies of the middle term)</h3>
      <table><tr><td>Savyabhichara (anaikantika)</td><td>Irregular: <b>sadharana</b> (too wide), <b>asadharana</b> (too narrow: "sound is eternal because audible"), anupasamhari</td></tr><tr><td>Viruddha</td><td>Hetu proves the opposite</td></tr><tr><td>Satpratipaksha</td><td>Counter-balanced by another inference</td></tr><tr><td>Asiddha</td><td>Unproved: ashrayasiddha, svarupasiddha, vyapyatvasiddha</td></tr><tr><td>Badhita</td><td>Contradicted by stronger evidence</td></tr></table>
      <div class="box pyq"><b>PYQ</b><p>"Sound is eternal because it is audible" is fallacious, but the middle term is too NARROW (asadharana), not too wide (Dec 2023). "World is an effect, so it has an intelligent cause (God)" uses inference (Jun 2025).</p></div>` },
    { h: 'Denotation, connotation, analogies and Venn diagrams', html: `
      <div class="vs"><div><h4>Denotation (extension)</h4><p class="small">The number of objects a term applies to. Chess → board games → indoor games → sports = <b>increasing</b> denotation.</p></div><div><h4>Connotation (intension)</h4><p class="small">The qualities implied. It moves the opposite way: as denotation increases, connotation decreases.</p></div></div>
      <p><b>Analogy</b> questions test relationships: cause–effect, part–whole, worker–tool, synonym/antonym. <b>Venn diagrams</b> check syllogisms visually: shade empty regions for universal propositions and put an × for particular ones.</p>` }
  ],
  flash: [['Proposition that distributes only predicate', 'O (Some S are not P)'], ['A and O are…', 'Contradictories'], ['I and O are…', 'Sub-contraries (cannot both be false)'], ['A and E are…', 'Contraries (cannot both be true)'], ['Conversion valid for', 'E and I'], ['Contraposition valid for', 'A and O'], ['Middle term must be distributed…', 'At least once'], ['Two negative premises', 'No valid conclusion (exclusive premises)'], ['AAA-1 is called', 'Barbara (valid)'], ['Part → whole fallacy', 'Composition'], ['Attacking the person', 'Ad hominem'], ['Smoke → fire is…', 'Anumana (inference)'], ['Hetu too narrow', 'Asadharana savyabhichara'], ['Charvaka accepts only', 'Pratyaksha (perception)'], ['Invariable concomitance', 'Vyapti']]
});

/* ================= PAPER 1 · UNIT 7 · DATA INTERPRETATION ================= */
UNITS.push({
  id: 'p1u7', paper: 1, no: 7, title: 'Data Interpretation', color: '#2b8a3e', weight: '5 Qs (1 table/chart)',
  tagline: 'One table or chart, five calculations: percentages, ratios, averages and growth.',
  intro: `<p>Paper 1 always opens with a <b>DI set of 5 questions</b>. Recent sets were all <b>tables</b> (company profit/loss, students passed by school, admissions by programme). The maths is just percentage, ratio, average and growth.</p>`,
  strategy: ['First fill in the missing values of the table, then answer the questions.', 'Use approximation and options. You rarely need exact decimals.', 'Learn % ↔ fraction equivalents (1/8 = 12.5%, 1/6 = 16.67%, 1/7 ≈ 14.28%).', 'Read units carefully (thousands, lakhs, millions, %).', 'Time: about 8 minutes for the full set.'],
  favourites: ['Profit % and loss % from income/expenditure (Dec 2023).', 'Boys/girls from total and % girls (Jun 2025).', 'Year-on-year growth ratios (Dec 2025).', 'Average of a row/column and "how many years" type counts.', 'Percentage more/less comparisons.'],
  tricks: [['Profit % formula in DI', 'Profit % = (Income − Expenditure)/Expenditure × 100 → Income = Expenditure × (1 + P%).'], ['"A is x% more than B"', 'x = (A − B)/B × 100. The base is always the "than" quantity.'], ['Fraction table', '1/2=50 · 1/3=33.3 · 1/4=25 · 1/5=20 · 1/6=16.7 · 1/7=14.3 · 1/8=12.5 · 1/9=11.1 · 1/11=9.1 · 1/12=8.3'], ['Growth ratio shortcut', 'Ratio > 1.5 means growth above 50%. Compare ratios instead of computing exact %.']],
  sections: [
    { h: 'Core calculations', hy: 1, html: `
      <table><tr><th>Need</th><th>Formula</th></tr><tr><td>Percentage of total</td><td>Part/Total × 100</td></tr><tr><td>Percentage change</td><td>(New − Old)/Old × 100</td></tr><tr><td>Ratio</td><td>A : B → simplify by HCF</td></tr><tr><td>Average</td><td>Sum/count</td></tr><tr><td>CAGR</td><td>(End/Start)^(1/n) − 1</td></tr><tr><td>Profit %</td><td>(Income − Exp)/Exp × 100</td></tr></table>
      <div class="box ex"><b>Real PYQ (Dec 2023)</b><p>Expenditure 2018 = 192 at 15% profit → profit 28.8, income 220.8. 2020: 210 at 20% → profit 42, income 252. "Profit 2020 is ___% more than 2018" = (42 − 28.8)/28.8 = <b>45.83%</b>.</p></div>` },
    { h: 'Chart types and how to read them', html: `
      <div class="mini-grid"><div><b>Table</b>Rows × columns. Calculate missing cells first.</div><div><b>Bar chart</b>Compare heights; watch the axis scale.</div><div><b>Line graph</b>Trends; the slope shows the rate of change.</div><div><b>Pie chart</b>Share of 360° or 100%: value = % × total.</div><div><b>Mixed</b>Combine two charts; units can differ.</div></div>
      <div class="formula">Pie: degree = (value / total) × 360 · value = degree/360 × total</div>` }
  ],
  flash: [['Profit % base is…', 'Expenditure (cost)'], ['"x% more than B" uses base', 'B'], ['1/8 as %', '12.5%'], ['1/7 as %', '≈14.28%'], ['Pie value from angle', 'angle/360 × total']]
});

/* ================= PAPER 1 · UNIT 8 · ICT ================= */
UNITS.push({
  id: 'p1u8', paper: 1, no: 8, title: 'Information & Communication Technology', color: '#d9480f', weight: '≈5 Qs',
  tagline: 'Computer basics, memory, number systems, internet, networks, security and e-governance.',
  intro: `<p>ICT questions are factual and repeat: <b>memory types, number-system conversions, storage arithmetic, networking (IPv4/IPv6, topology), malware types, file formats and abbreviations</b>.</p>`,
  strategy: ['Memorise memory hierarchy and RAM vs ROM.', 'Practise binary/octal/hex conversions (two questions in recent papers).', 'Learn malware types and network topologies with one-line definitions.', 'Learn 30 common abbreviations (URL, HTTP, HTTPS, OCR, OMR, MICR, RFID…).', 'Know Indian e-governance schemes (DigiLocker, UMANG, Aadhaar, BHIM).'],
  favourites: ['Primary vs secondary storage (Dec 2023).', 'Storage calculation in GB (Dec 2023).', 'Number base conversions (Dec 2023, Jun 2024).', 'IPv4 vs IPv6; IP vs MAC (Dec 2023).', 'Malware matching: Trojan, worm, logic bomb, rootkit (Jun 2024).', 'Generations of computers (Jun 2024).', 'Mesh topology; RFID; MICR/OCR/OMR (Jun 2025).', 'File formats, scripting languages, keyboard keys, computer types (Dec 2025).'],
  tricks: [['Storage units', '8 bits = 1 byte · 1 KB = 1024 B · KB → MB → GB → TB → PB → EB → ZB → YB ("Kids May Get Toys, Play Every Zoo Yearly").'], ['Generations', '1 Vacuum tubes · 2 Transistors · 3 ICs · 4 Microprocessors (VLSI) · 5 AI (ULSI). "Very Tall Indians Make AI".'], ['IP sizes', 'IPv4 = 32 bits (4 octets) · IPv6 = 128 bits (8 groups of hex) → 4× bigger. MAC = 48 bits.'], ['Computer power', 'Super > Mainframe > Mini > Micro.'], ['Recognition devices', 'MICR → cheques · OMR → bubble sheets · OCR → printed text/number plates · Barcode → products · RFID → tags read by radio waves.']],
  sections: [
    { h: 'Computer basics and memory', hy: 1, html: `
      <div class="flow"><div>Input<small>keyboard, mouse, scanner</small></div><div>CPU<small>ALU + CU + registers</small></div><div>Memory<small>primary/secondary</small></div><div>Output<small>monitor, printer</small></div></div>
      <div class="pyramid"><div style="width:30%">Registers (fastest)</div><div style="width:45%">Cache</div><div style="width:60%">RAM (primary, volatile)</div><div style="width:75%">SSD / HDD (secondary)</div><div style="width:92%">Optical / tape / cloud (cheapest, slowest)</div></div>
      <table><tr><th>RAM</th><th>ROM</th></tr><tr><td>Volatile, read/write, temporary</td><td>Non-volatile, holds BIOS/boot-up program</td></tr><tr><td>SRAM (cache), DRAM (main)</td><td>PROM, EPROM, EEPROM, Flash</td></tr></table>
      <p>Primary storage is <b>faster, costlier per unit and not persistent</b> compared to secondary storage. The CPU is the "brain"; speed is measured in Hertz (GHz). Pentium and Core i7 are Intel CPUs.</p>
      <div class="box ex"><b>Storage PYQ (Dec 2023)</b><p>180 MB/min × 120 min = 21,600 MB ÷ 1024 = <b>≈21.1 GB</b>.</p></div>` },
    { h: 'Number systems', hy: 1, html: `
      <table><tr><th>System</th><th>Base</th><th>Digits</th></tr><tr><td>Binary</td><td>2</td><td>0–1</td></tr><tr><td>Octal</td><td>8</td><td>0–7</td></tr><tr><td>Decimal</td><td>10</td><td>0–9</td></tr><tr><td>Hexadecimal</td><td>16</td><td>0–9, A–F</td></tr></table>
      <div class="box ex"><b>Examples</b><p>(144)₈ = 64 + 32 + 4 = 100. (175)₈ = 125. Sum 225 = (341)₈.<br>127.125 = (1111111.001)₂ = (177.1)₈ = (7F.2)₁₆ = (1333.02)₄.</p></div>
      <p>Group 3 binary digits for octal and 4 for hex: 1111111₂ → 001 111 111 = 177₈ → 0111 1111 = 7F₁₆.</p>` },
    { h: 'Internet, networks and the web', html: `
      <div class="mini-grid"><div><b>LAN / MAN / WAN</b>Building / city / country-world</div><div><b>Star</b>Central hub</div><div><b>Bus</b>Single backbone cable</div><div><b>Ring</b>Closed loop</div><div><b>Mesh</b>Every device linked to every other</div><div><b>IP vs MAC</b>IP = logical location; MAC = physical device ID</div></div>
      <table><tr><td>HTTP / HTTPS</td><td>Web transfer; HTTPS is encrypted (SSL/TLS)</td></tr><tr><td>FTP, SMTP, POP3, IMAP</td><td>File transfer; send mail; receive mail</td></tr><tr><td>DNS</td><td>Converts domain names to IP addresses</td></tr><tr><td>Blog / Wiki / Podcast / RSS</td><td>Chronological posts by an author / collaborative editing / audio-video episodes / subscription feed</td></tr><tr><td>Browsers</td><td>Chrome, Firefox, Safari, Edge, Opera (Google is a search engine)</td></tr></table>` },
    { h: 'Security, malware and file formats', hy: 1, html: `
      <table><tr><th>Malware</th><th>Behaviour</th></tr><tr><td>Virus</td><td>Attaches to files, needs a host to spread</td></tr><tr><td>Worm</td><td>Self-replicates across networks, no host needed</td></tr><tr><td>Trojan horse</td><td>Looks useful, has a hidden covert effect</td></tr><tr><td>Logic bomb</td><td>Triggers when a condition occurs</td></tr><tr><td>Rootkit</td><td>Hooks OS calls to hide malware</td></tr><tr><td>Ransomware / Spyware / Adware</td><td>Encrypts for ransom / steals info / shows ads</td></tr><tr><td>Phishing</td><td>Fake messages to steal credentials</td></tr></table>
      <p>Cookies store browsing information. Sandboxing is a malware-detection method. Images: .jpg, .png, .gif, .bmp, .tiff. Audio: .mp3, .wav. Video: .mp4, .avi.</p>` },
    { h: 'ICT in governance and education', html: `
      <table><tr><td>Digital India (2015)</td><td>Umbrella programme</td></tr><tr><td>DigiLocker</td><td>Cloud document wallet</td></tr><tr><td>UMANG</td><td>Single app for government services</td></tr><tr><td>BHIM / UPI</td><td>NPCI digital payments</td></tr><tr><td>e-Pathshala / DIKSHA / SWAYAM / NDLI</td><td>Education platforms</td></tr><tr><td>Shodhganga / Shodhgangotri</td><td>Theses / synopses repository (INFLIBNET)</td></tr></table>` }
  ],
  flash: [['First-generation computers used', 'Vacuum tubes'], ['RAM is…', 'Volatile primary memory'], ['ROM holds…', 'Boot-up program (BIOS)'], ['IPv6 size', '128 bits'], ['Every node linked to every other', 'Mesh topology'], ['Self-replicating malware over networks', 'Worm'], ['Hides malware by hooking OS calls', 'Rootkit'], ['Reads cheque numbers', 'MICR'], ['1 KB =', '1024 bytes'], ['(341)₈ in decimal', '225'], ['.wav is…', 'Audio file'], ['HTTPS vs HTTP', 'HTTPS is more secure (encrypted)']]
});

/* ================= PAPER 1 · UNIT 9 · PEOPLE, DEVELOPMENT & ENVIRONMENT ================= */
UNITS.push({
  id: 'p1u9', paper: 1, no: 9, title: 'People, Development & Environment', color: '#5f3dc4', weight: '≈5 Qs',
  tagline: 'Sustainable development, pollution, energy, disasters and international conventions.',
  intro: `<p>Expect <b>pollutants and their effects, water/waste-water treatment steps, energy (nuclear, solar, biomass), climate agreements and SDGs</b>. Recent papers also asked Mission LiFE and state-wise solar capacity.</p>`,
  strategy: ['Learn the timeline of environmental conferences (Stockholm 1972 → Rio 1992 → Kyoto 1997 → Paris 2015).', 'Learn pollutants with their sources and diseases (blue baby, Minamata, Itai-itai).', 'Learn water-treatment sequence and waste-water processes.', 'Know India\'s targets (500 GW non-fossil by 2030, Net zero 2070, NDCs) and Mission LiFE.', 'MDGs (8 goals, 2000–15) vs SDGs (17 goals, 169 targets, 2015–30).'],
  favourites: ['CBD / Earth Summit / Agenda 21 (Dec 2023, Jun 2024).', 'Water treatment & waste-water processes (Dec 2023, Jun 2025).', 'Bioaccumulation of DDT (Dec 2023).', 'Breeder reactor, uranium enrichment order (Jun 2024, Jun 2025).', 'Blue baby syndrome sequence (Jun 2025).', 'Electrostatic precipitator → fly ash (Jun 2025).', 'Criteria pollutant + GHG = ozone (Dec 2025).', 'Leachate, Mission LiFE, sustainable development traits (Dec 2025).'],
  tricks: [['Conferences timeline', '<b>S</b>tockholm 1972 (UNEP) → <b>M</b>ontreal 1987 (ozone) → <b>R</b>io 1992 (Agenda 21, CBD, UNFCCC) → <b>K</b>yoto 1997 → <b>P</b>aris 2015 (1.5–2°C). "<b>S</b>he <b>M</b>et <b>R</b>ahul <b>K</b>apoor in <b>P</b>aris".'], ['Water treatment', 'Screening → Coagulation → Sedimentation → Filtration → Disinfection ("<b>S</b>ome <b>C</b>ats <b>S</b>leep <b>F</b>or <b>D</b>ays").'], ['Trophic status', 'Oligo (poor nutrients) < Meso < Eu (rich, algal blooms). Dystrophic = brown, acidic (humus).'], ['Diseases', 'Minamata → mercury · Itai-itai → cadmium · Blue baby → nitrate · Fluorosis → fluoride · Black-foot → arsenic.'], ['Criteria air pollutants (NAAQS)', 'PM10, PM2.5, SO₂, NO₂, CO, O₃, Pb, NH₃, benzene, benzo(a)pyrene, arsenic, nickel (12 in India).']],
  sections: [
    { h: 'Development and sustainability', hy: 1, html: `
      <div class="def"><b>Sustainable development (Brundtland Report "Our Common Future", 1987)</b><p>Development that meets the needs of the present without compromising the ability of future generations to meet their own needs.</p></div>
      <div class="chips"><span>Intergenerational equity</span><span>Intragenerational equity</span><span>Reduce non-renewables</span><span>Polluter pays</span><span>Precautionary principle</span></div>
      <div class="vs"><div><h4>MDGs (2000–2015)</h4><p class="small">8 goals, mainly for developing/poor countries.</p></div><div><h4>SDGs (2015–2030)</h4><p class="small">17 goals, 169 targets, for ALL countries (Agenda 2030).</p></div></div>` },
    { h: 'Pollution: air, water, soil, noise', hy: 1, html: `
      <table><tr><th>Pollutant</th><th>Source</th><th>Effect</th></tr>
      <tr><td>PM2.5 / PM10</td><td>Vehicles, dust, burning</td><td>Lung disease</td></tr><tr><td>SO₂, NOx</td><td>Coal plants, vehicles</td><td>Acid rain, smog</td></tr><tr><td>CO</td><td>Incomplete combustion</td><td>Carboxy-haemoglobin</td></tr><tr><td>Ground ozone (O₃)</td><td>Secondary (NOx + VOC + sunlight)</td><td>Criteria pollutant AND GHG</td></tr><tr><td>Nitrate in water</td><td>Fertilisers</td><td>Blue baby (methaemoglobinaemia)</td></tr><tr><td>DDT</td><td>Pesticide</td><td>Bioaccumulates (fat-soluble), biomagnifies</td></tr></table>
      <ul><li><b>Electrostatic precipitator</b> removes fly ash (particulates) in thermal plants; scrubbers remove gases.</li><li><b>Leachate</b> = liquid draining from a landfill carrying dissolved matter.</li><li><b>BOD</b> high = more organic pollution. DO matters in rivers, lakes, ponds.</li></ul>
      <h3>Waste-water treatment</h3><table><tr><td>Screening</td><td>Removes large solids</td></tr><tr><td>Flocculation/Coagulation</td><td>Fine particles clustered (alum)</td></tr><tr><td>Aeration</td><td>Removes Fe, Mn, gases</td></tr><tr><td>Ozonation / Chlorination</td><td>Disinfection</td></tr></table>` },
    { h: 'Energy: renewable and nuclear', html: `
      <div class="mini-grid"><div><b>Solar</b>India target 500 GW non-fossil by 2030. Top states: Rajasthan, Gujarat, Maharashtra, TN.</div><div><b>Biomass</b>Producer gas: gasification at HIGH temperature with limited air; heating value from H₂, CO, CH₄.</div><div><b>Nuclear</b>Fissile U-235, Pu-239; fertile U-238, Th-232. Breeder reactor makes more fuel than it uses.</div><div><b>U-235 content</b>Ore < natural (0.7%) < reactor grade (3–5%) < weapon grade (90%)</div></div>` },
    { h: 'Climate change, disasters and international agreements', hy: 1, html: `
      <table><tr><th>Year</th><th>Event</th></tr><tr><td>1972</td><td>Stockholm Conference → UNEP; 5 June = World Environment Day</td></tr><tr><td>1985/1987</td><td>Vienna Convention / Montreal Protocol (ozone, CFCs)</td></tr><tr><td>1988</td><td>IPCC set up (WMO + UNEP)</td></tr><tr><td>1992</td><td>Rio Earth Summit: Agenda 21, UNFCCC, CBD (opened for signature)</td></tr><tr><td>1997</td><td>Kyoto Protocol (binding cuts for developed nations)</td></tr><tr><td>2002</td><td>Johannesburg (Rio+10)</td></tr><tr><td>2012</td><td>Rio+20 "The Future We Want"</td></tr><tr><td>2015</td><td>Paris Agreement (NDCs, 1.5–2°C) · SDGs · Sendai Framework (disaster risk, 2015–30)</td></tr><tr><td>2021</td><td>COP26 Glasgow: India's Panchamrit, net zero 2070; Mission LiFE announced</td></tr></table>
      <p>GCM = General Circulation Model / Global Climate Model. Disaster management in India: DM Act 2005, NDMA chaired by the PM.</p>` }
  ],
  flash: [['Brundtland Report year', '1987'], ['Earth Summit (Rio)', '1992: Agenda 21, CBD, UNFCCC'], ['Montreal Protocol is about', 'Ozone-depleting substances'], ['Blue baby syndrome cause', 'Nitrate in drinking water'], ['Minamata disease', 'Mercury'], ['Itai-itai disease', 'Cadmium'], ['Fly ash removed by', 'Electrostatic precipitator'], ['Low-nutrient lake', 'Oligotrophic'], ['Pollutant + GHG both', 'Ozone (O₃)'], ['SDGs count', '17 goals, 169 targets'], ['India net-zero year', '2070'], ['Liquid from a landfill', 'Leachate']]
});

/* ================= PAPER 1 · UNIT 10 · HIGHER EDUCATION SYSTEM ================= */
UNITS.push({
  id: 'p1u10', paper: 1, no: 10, title: 'Higher Education System', color: '#0b7285', weight: '≈5 Qs',
  tagline: 'Ancient centres, commissions, regulators, NEP 2020, value education and governance.',
  intro: `<p>UGC asks <b>history of education (Nalanda, Hunter Commission, first universities), commissions and their key recommendations, NEP 2020 facts, regulators and value education</b>. These are pure memory questions.</p>`,
  strategy: ['Make a timeline: ancient → colonial → post-independence commissions → NEP 2020.', 'Learn each commission with year, chairman and one key recommendation.', 'Learn NEP 2020 numbers: 5+3+3+4, GER 50% by 2035, 4-year UG, ABC, HECI and its four verticals.', 'Know regulators and their acts (UGC 1956, AICTE 1987, NCTE Act 1993 (body set up 1995), NAAC 1994, NIRF 2015).', 'Value education and constitutional values: Articles 21A, 45, 51A.'],
  favourites: ['Hunter Commission (Dec 2023), Punjab University and Calcutta (Dec 2023).', 'Five-Year Plan initiatives of UGC (Dec 2023, Jun 2024).', 'Ancient multidisciplinary universities: Takshashila, Nalanda, Vallabhi, Vikramshila (Jun 2024, Jun 2025).', 'NEP 2020: knowledge hubs, STEM + humanities, five pillars, principles (Jun 2024, Jun 2025, Dec 2025).', 'AICTE full form (Jun 2025); NCrF 1 credit = 30 hours (Dec 2025).', 'Commission → recommendation matching (Dec 2025).', 'Chronology: correspondence → distance → open → SWAYAM → ABC (Dec 2025).'],
  tricks: [['First universities 1857', 'Calcutta (Jan), Bombay (July), Madras (Sept), all on the London University model. 4th: Punjab (Lahore, 1882). 5th: Allahabad (1887).'], ['Commissions timeline', 'Hunter 1882 → Raleigh 1902 → Sadler 1917 → Radhakrishnan 1948 → Mudaliar 1952 → Kothari 1964 → NPE 1968/1986 (POA 1992) → NKC 2005 → Yash Pal 2009 → NEP 2020.'], ['NEP pillars "AEQAA"', '<b>A</b>ccess, <b>E</b>quity, <b>Q</b>uality, <b>A</b>ffordability, <b>A</b>ccountability.'], ['HECI four verticals', '<b>N</b>HERC (regulation) · <b>N</b>AC (accreditation) · <b>H</b>EGC (grants) · <b>G</b>EC (standards). "Never Neglect Higher Goals".'], ['NEP numbers', '5+3+3+4 schooling · GER 50% by 2035 · 6% GDP on education · multiple entry–exit UG (certificate/diploma/degree/honours with research).']],
  sections: [
    { h: 'Ancient and medieval centres of learning', hy: 1, html: `
      <table><tr><th>Centre</th><th>Where / when</th><th>Known for</th></tr><tr><td>Takshashila</td><td>Gandhara (now Pakistan), ~6th c. BCE</td><td>Chanakya, Panini, Charaka; medicine, politics</td></tr><tr><td>Nalanda</td><td>Bihar, 5th c. CE (Gupta, Kumaragupta I)</td><td>Students from China, Korea, Tibet; Xuanzang; destroyed 1193 by Bakhtiyar Khilji</td></tr><tr><td>Vikramshila</td><td>Bihar, Dharmapala (Pala), 8th c.</td><td>Tantric Buddhism</td></tr><tr><td>Vallabhi</td><td>Gujarat (Maitraka)</td><td>Hinayana Buddhism, administration</td></tr><tr><td>Odantapuri, Somapura</td><td>Bihar, Bengal</td><td>Buddhist mahaviharas</td></tr></table>
      <p>Gurukul system (Vedic), viharas (Buddhist), maktabs and madrasas (medieval). Ancient thinkers: Shankara (commentaries on Brahma Sutras & Gita), Ramanuja (Sri Bhashya on Vedanta Sutras).</p>` },
    { h: 'Colonial-era education', html: `
      <table><tr><td>1813</td><td>Charter Act: ₹1 lakh for education</td></tr><tr><td>1835</td><td>Macaulay's Minute: English education</td></tr><tr><td>1854</td><td>Wood's Despatch, "Magna Carta of English education in India", led to the universities</td></tr><tr><td>1857</td><td>Universities of Calcutta, Bombay, Madras</td></tr><tr><td>1882</td><td>Hunter Commission: private enterprise + grants-in-aid; Punjab University to reduce Calcutta's burden</td></tr><tr><td>1904</td><td>Indian Universities Act (Curzon) after Raleigh Commission 1902</td></tr><tr><td>1917–19</td><td>Sadler (Calcutta University) Commission</td></tr></table>` },
    { h: 'Post-independence commissions and policies', hy: 1, html: `
      <table><tr><th>Commission</th><th>Year · Chair</th><th>Key recommendation</th></tr>
      <tr><td>University Education Commission</td><td>1948–49 · S. Radhakrishnan</td><td>Set up the UGC (UGC formed 1953, statutory 1956); rural universities</td></tr>
      <tr><td>Secondary Education Commission</td><td>1952–53 · A.L. Mudaliar</td><td>Restructure secondary education (+2 / one-year pre-university to be attached to universities)</td></tr>
      <tr><td>Education Commission</td><td>1964–66 · D.S. Kothari</td><td>"Destiny of India is shaped in her classrooms"; 10+2+3; Indian Educational Service; 6% GDP</td></tr>
      <tr><td>NPE</td><td>1968, 1986 (POA 1992)</td><td>Common school system; 1986 → strengthened open universities (IGNOU, set up in 1985 just before the policy), Navodaya schools</td></tr>
      <tr><td>National Knowledge Commission</td><td>2005 · Sam Pitroda</td><td>Independent Regulatory Authority for Higher Education (IRAHE)</td></tr>
      <tr><td>Yash Pal Committee</td><td>2009</td><td>NCHER as single regulator</td></tr></table>
      <p>Five-Year Plans: 2nd Plan UGC → 3-year degree course, libraries/labs, higher salaries. 3rd Plan → examination reform units. Plan-era institutes: Saha Institute of Nuclear Physics (1949), Lok Bharati (1953), Gandhigram Rural Institute (1956).</p>` },
    { h: 'NEP 2020: the facts UGC asks', hy: 1, html: `
      <div class="tree"><span class="root">NEP 2020 (Dr K. Kasturirangan Committee)</span><div class="branches">
      <div><b>Pillars</b>Access, Equity, Quality, Affordability, Accountability</div><div><b>School</b>5+3+3+4; foundational literacy & numeracy top priority; mother tongue till Grade 5</div><div><b>Higher education</b>Multidisciplinary universities/clusters = "knowledge hubs"; GER 50% by 2035</div><div><b>UG</b>4-year, multiple entry–exit; Academic Bank of Credit (ABC)</div><div><b>Regulation</b>HECI with NHERC, NAC, HEGC, GEC; NRF for research</div><div><b>Integration</b>Humanities & arts with STEM; vocational exposure</div></div></div>
      <ul><li>Principles: conceptual understanding, creativity & critical thinking, respect for diversity and local context, multilingualism, ethics, teacher at the centre.</li><li><b>National Credit Framework (2023)</b>: 1 credit = 30 notional learning hours.</li><li>Effective learning environment: appropriate curriculum → engaging pedagogy → continuous formative assessment → student support → resources.</li></ul>` },
    { h: 'Regulators, accreditation, governance and value education', html: `
      <table><tr><td>UGC</td><td>1953; statutory by UGC Act 1956; funds & standards for universities</td></tr><tr><td>AICTE</td><td>All India Council for Technical Education, 1945 (statutory 1987)</td></tr><tr><td>NCTE</td><td>Teacher education, 1993</td></tr><tr><td>NAAC</td><td>Accreditation, 1994, Bengaluru</td></tr><tr><td>NBA</td><td>Programme accreditation (technical)</td></tr><tr><td>NIRF</td><td>Ranking framework, 2015 (MoE)</td></tr><tr><td>Types of universities</td><td>Central, State, Deemed (Sec 3 UGC Act), Private, Institutions of National Importance, Institutions of Eminence</td></tr></table>
      <p><b>Value education</b>: learnt at home, school and society, especially in the formative years. Constitutional values: justice, liberty, equality, fraternity (Preamble); Fundamental Duties Art. 51A; RTE Art. 21A (6–14 years).</p>` }
  ],
  flash: [['Hunter Commission year', '1882'], ['Punjab University (1882) reduced burden of…', 'University of Calcutta'], ['Radhakrishnan Commission recommended', 'Setting up the UGC'], ['Kothari Commission', '1964–66, 10+2+3, 6% GDP'], ['NKC chairman', 'Sam Pitroda (2005)'], ['NEP 2020 GER target', '50% by 2035'], ['NEP school structure', '5+3+3+4'], ['NCrF: 1 credit =', '30 notional learning hours'], ['AICTE expands to', 'All India Council for Technical Education'], ['Nalanda destroyed by', 'Bakhtiyar Khilji (1193)'], ['Vikramshila founded by', 'Dharmapala (Pala)'], ['"Magna Carta" of English education', 'Wood\'s Despatch 1854']]
});
