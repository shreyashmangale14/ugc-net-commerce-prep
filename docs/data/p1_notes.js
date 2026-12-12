window.UNITS = window.UNITS || [];
/* ================= PAPER 1 · UNIT 1 · TEACHING APTITUDE ================= */
UNITS.push({
  id: 'p1u1', paper: 1, no: 1, title: 'Teaching Aptitude', color: '#3b5bdb', weight: '≈5 Qs',
  tagline: 'Levels of teaching, learner traits, methods, Bloom\'s taxonomy and evaluation. The most predictable unit.',
  intro: `<p>UGC asks about <b>how teaching works</b>: its levels, what affects it, which methods are teacher-centred or learner-centred, and how we evaluate learning. Recent papers love <b>Bloom's taxonomy order, assessment types (formative/summative, CRT/NRT), metacognition and SWAYAM channels</b>.</p>`,
  strategy: [
    'Learn the three ladders by heart: levels of teaching (Memory → Understanding → Reflective), Bloom\'s cognitive order and the affective/psychomotor orders.',
    'Make a two-column table: teacher-centred vs learner-centred methods. Half the statement questions test this.',
    'Remember the definitions of formative, summative, diagnostic, CRT and NRT. One of these appears in almost every paper.',
    'Revise SWAYAM / SWAYAM PRABHA / NDL / e-PG Pathshala basics (ICT in teaching overlaps with Unit 10).',
    'For statement questions, look for words like "only", "always", "never". They usually make a statement false.'
  ],
  favourites: [
    'Revised Bloom\'s taxonomy order (asked Jun 2025) and the affective domain levels (Dec 2025).',
    'Simpson\'s psychomotor taxonomy sequence (Dec 2025).',
    'Teacher-centred vs learner-centred (Dec 2023): the facilitator role belongs to learner-centred teaching.',
    'Convergent vs divergent thinking (Dec 2023).',
    'Criterion-referenced vs norm-referenced testing (Dec 2025).',
    'Reliability / validity / objectivity reduce which type of error (Dec 2025).',
    'Memory span, chunking, schemas, metacognition (Jun 2024, Dec 2023, Dec 2025).',
    'SWAYAM PRABHA channel themes, portfolio, pedagogical analysis.'
  ],
  tricks: [
    ['Bloom (revised) — "RUA AEC"', 'Remember → Understand → Apply → Analyse → Evaluate → Create. Say it as “<b>R</b>ead <b>U</b>p <b>A</b>nd <b>A</b>sk <b>E</b>very <b>C</b>lass”.'],
    ['Affective domain — "RRVOC"', 'Receiving → Responding → Valuing → Organisation → Characterisation. Trick: “<b>R</b>ahul <b>R</b>arely <b>V</b>alues <b>O</b>ld <b>C</b>ars”.'],
    ['Psychomotor (Simpson) — "PSG MCAO"', 'Perception → Set → Guided response → Mechanism → Complex overt response → Adaptation → Origination. “<b>P</b>lease <b>S</b>it, <b>G</b>et <b>M</b>edals, <b>C</b>ome <b>A</b>gain <b>O</b>ften”.'],
    ['Levels of teaching — "MUR"', 'Memory (Herbart) → Understanding (Morrison) → Reflective (Hunt). Herbart–Morrison–Hunt = “<b>H</b>e <b>M</b>et <b>H</b>im”.'],
    ['Error each quality removes', 'Reliability → Variable error · Validity → Constant error · Objectivity → Personal error · Norms → Interpretive error. (“<b>R-V, V-C, O-P, N-I</b>”)'],
    ['CRT vs NRT', '<b>C</b>RT = <b>C</b>riterion = <b>C</b>an you do it? (mastery). <b>N</b>RT = <b>N</b>eighbour comparison (rank in group).'],
    ['Convergent vs divergent', '<b>Con</b>vergent = one correct answer (logic). <b>Di</b>vergent = <b>di</b>fferent creative answers.'],
    ['Formative vs summative', '<b>F</b>ormative = <b>F</b>eedback during the course. <b>S</b>ummative = <b>S</b>um at the end (grade).']
  ],
  sections: [
    { h: 'Teaching: meaning, objectives and levels', hy: 1, html: `
      <div class="def"><b>Definition</b><p>Teaching is a planned, interactive process in which a teacher helps learners change their behaviour (knowledge, skills, attitudes). Teaching → learning → change in behaviour.</p></div>
      <h3>Three variables of teaching</h3>
      <div class="flow"><div>Independent variable<small>Teacher (plans & acts)</small></div><div>Intervening variable<small>Content, method, environment</small></div><div>Dependent variable<small>Student (learning outcome)</small></div></div>
      <h3>Levels of teaching</h3>
      <div class="pyramid"><div style="width:52%">Reflective level · Hunt (1971) · problem-centred, highest</div><div style="width:70%">Understanding level · Morrison (1931) · meaning & principles</div><div style="width:88%">Memory level · Herbart · rote recall, lowest (thoughtless)</div></div>
      <table><tr><th>Level</th><th>Focus</th><th>Teacher role</th><th>Evaluation</th></tr>
      <tr><td>Memory</td><td>Facts, recall</td><td>Dominant</td><td>Recall/recognition items</td></tr>
      <tr><td>Understanding</td><td>Insight, relationships</td><td>Explains, examples</td><td>Objective + essay</td></tr>
      <tr><td>Reflective</td><td>Problem solving, critical thinking</td><td>Democratic, facilitator</td><td>Essay, problem tasks</td></tr></table>
      <h3>Phases of teaching (Jackson)</h3>
      <div class="flow"><div>Pre-active<small>planning: objectives, content, method</small></div><div>Interactive<small>classroom delivery</small></div><div>Post-active<small>evaluation & feedback</small></div></div>
      <div class="box pyq"><b>PYQ pattern</b><p>"Components of pedagogical analysis" (Dec 2023) = objective formulation + content analysis + method/material selection + evaluation devices. <b>All four.</b></p></div>` },
    { h: 'Bloom\'s taxonomy: the three domains', hy: 1, html: `
      <p>Benjamin Bloom (1956) classified learning objectives into three domains. Anderson & Krathwohl revised the cognitive one in 2001 (nouns → verbs, and "Create" became the top level).</p>
      <div class="grid g3">
      <div class="tree" style="margin:0"><span class="root">Cognitive · head</span><ol class="small mt"><li>Remembering</li><li>Understanding</li><li>Applying</li><li>Analysing</li><li>Evaluating</li><li>Creating (top)</li></ol><p class="small muted">Old 1956 order: Knowledge → Comprehension → Application → Analysis → Synthesis → Evaluation</p></div>
      <div class="tree" style="margin:0"><span class="root">Affective · heart</span><ol class="small mt"><li>Receiving</li><li>Responding</li><li>Valuing</li><li>Organisation</li><li>Characterisation</li></ol><p class="small muted">Krathwohl (1964)</p></div>
      <div class="tree" style="margin:0"><span class="root">Psychomotor · hand</span><ol class="small mt"><li>Perception</li><li>Set</li><li>Guided response</li><li>Mechanism</li><li>Complex overt response</li><li>Adaptation</li><li>Origination</li></ol><p class="small muted">Simpson (1972); Dave (1970): Imitation → Manipulation → Precision → Articulation → Naturalisation</p></div></div>
      <div class="box trap"><b>Trap</b><p>"Evaluation" and "Synthesis" are cognitive. "Characterisation" is affective. "Skilled movements" is psychomotor. Dec 2025 asked which belongs to the affective domain → <b>Characterisation</b>.</p></div>` },
    { h: 'The learner: characteristics and individual differences', html: `
      <ul><li><b>Adolescent learners</b> (12–18): identity formation, peer influence, abstract thinking begins (Piaget's formal operational stage at 11+).</li>
      <li><b>Adult learners</b> (Andragogy, Malcolm Knowles): self-directed, experience-rich, problem-centred, ready to learn when the need is felt.</li>
      <li><b>Individual differences</b> arise from heredity + environment: intelligence, aptitude, interest, attitude, learning style, socio-economic background.</li></ul>
      <div class="vs"><div><h4>Pedagogy</h4><p class="small">Teaching children; teacher decides what and how; dependent learner.</p></div><div><h4>Andragogy</h4><p class="small">Teaching adults; learner self-directed; uses life experience. (Heutagogy = self-determined learning.)</p></div></div>
      <h3>Memory & thinking terms UGC asks</h3>
      <div class="mini-grid">
        <div><b>Memory span</b>Number of items recalled correctly after one presentation (Miller: 7±2).</div>
        <div><b>Chunking</b>Grouping items into meaningful units to remember more.</div>
        <div><b>Schema</b>Organised knowledge structure that shapes how new information is interpreted and recalled.</div>
        <div><b>Metacognition</b>"Thinking about thinking" (Flavell): planning, monitoring, evaluating one's own learning.</div>
        <div><b>Convergent thinking</b>One correct answer, logic-based (Guilford).</div>
        <div><b>Divergent thinking</b>Many unusual yet appropriate answers, i.e. creativity.</div>
      </div>
      <h3>Cognitive biases (Jun 2024)</h3>
      <table><tr><th>Term</th><th>Meaning</th></tr><tr><td>Confirmation bias</td><td>Seeking only information that supports our view</td></tr><tr><td>Belief perseverance</td><td>Holding a belief despite contrary evidence</td></tr><tr><td>Overconfidence bias</td><td>More confidence than evidence justifies</td></tr><tr><td>Decision making</td><td>Evaluating alternatives and choosing</td></tr></table>` },
    { h: 'Factors affecting teaching', html: `
      <div class="tree"><span class="root">Factors affecting teaching–learning</span><div class="branches">
      <div><b>Teacher</b>Knowledge, communication, personality, attitude, motivation</div>
      <div><b>Learner</b>Ability, motivation, prior knowledge, health, background</div>
      <div><b>Support material</b>Textbooks, AV aids, ICT, labs, library</div>
      <div><b>Institution</b>Infrastructure, class size, policies, administration</div>
      <div><b>Environment</b>Physical (light, seating) + social-emotional climate</div></div></div>
      <div class="box tip"><b>Remember</b><p>The teacher is the <b>independent</b> variable, the learner the <b>dependent</b> variable and the methods/materials the <b>intervening</b> variables.</p></div>` },
    { h: 'Methods of teaching: teacher-centred vs learner-centred', hy: 1, html: `
      <div class="vs"><div><h4>Teacher-centred (traditional)</h4><ul class="small"><li>Lecture, demonstration, team teaching</li><li>Teacher is the authority; one-way</li><li>Good for large groups, content coverage</li></ul></div>
      <div><h4>Learner-centred (constructivist)</h4><ul class="small"><li>Discussion, project, problem-solving, case study, role play, brainstorming, inquiry, flipped classroom, experiential learning</li><li>Teacher = <b>facilitator, coach, mentor</b>; empathetic</li><li>Active participation; Carl Rogers' facilitation</li></ul></div></div>
      <h3>Offline vs online methods</h3>
      <table><tr><th>Offline</th><th>Online</th></tr><tr><td>Classroom lecture, tutorials, labs, seminars</td><td>SWAYAM MOOCs, webinars, LMS (Moodle), flipped classroom, blended learning</td></tr></table>
      <div class="mini-grid"><div><b>Kolb's experiential cycle</b>Concrete experience → Reflective observation → Abstract conceptualisation → Active experimentation</div><div><b>Flipped classroom</b>Watch content at home, do activities in class</div><div><b>Blended learning</b>Mix of face-to-face + online</div><div><b>Portfolio</b>Collection of a student's work showing growth & reflection</div></div>
      <div class="box pyq"><b>PYQ pattern</b><p>"Teacher gives up decision-making and becomes a facilitator" describes <b>learner-centred</b> teaching, not teacher-centred (Dec 2023). In experiential learning a teacher can be coach, mentor or tutor, but never "technology" (Jun 2025).</p></div>` },
    { h: 'Teaching support system and ICT tools', html: `
      <div class="mini-grid"><div><b>Traditional</b>Blackboard, charts, models, textbooks</div><div><b>Modern</b>Projector, OHP, smart board, audio-video</div><div><b>ICT-based</b>LMS, MOOCs, simulations, e-content, Prezi, Flipgrid</div></div>
      <h3>Edgar Dale's Cone of Experience</h3>
      <div class="pyramid"><div style="width:30%">Verbal symbols (most abstract)</div><div style="width:45%">Visual symbols · recordings · pictures</div><div style="width:60%">Motion pictures · TV · exhibits</div><div style="width:75%">Field trips · demonstrations</div><div style="width:92%">Dramatised · contrived · direct purposeful experience (most concrete)</div></div>
      <h3>National ICT initiatives in education</h3>
      <table><tr><th>Initiative</th><th>What</th></tr>
      <tr><td>SWAYAM (2017)</td><td>MOOC platform; 4 quadrants: e-tutorial, e-content, self-assessment, discussion forum</td></tr>
      <tr><td>SWAYAM PRABHA</td><td>DTH channels (now 200+). Ch 01 Vagda (Language & Literature), 02 Sanskriti (History, Culture & Philosophy), <b>03 Prabodh</b> (Social & Behavioural Sciences), <b>04 Saaraswat</b> (Education & Home Science), <b>05 Prabandhan</b> (Information, Communication & Management), <b>06 Vidhik</b> (Law & Legal Studies)</td></tr>
      <tr><td>e-PG Pathshala</td><td>PG e-content by UGC (INFLIBNET)</td></tr><tr><td>NDLI</td><td>National Digital Library (IIT Kharagpur)</td></tr><tr><td>DIKSHA</td><td>School teachers' platform</td></tr><tr><td>Prezi</td><td>Zooming presentation, good for interactive timelines</td></tr></table>` },
    { h: 'Evaluation systems', hy: 1, html: `
      <div class="tree"><span class="root">Types of evaluation</span><div class="branches">
      <div><b>Placement</b>Before teaching: where to place a learner</div>
      <div><b>Formative</b>During teaching: feedback, improvement (Scriven, 1967)</div>
      <div><b>Diagnostic</b>Find causes of persistent learning difficulty</div>
      <div><b>Summative</b>End of course: grading, certification</div></div></div>
      <div class="vs"><div><h4>Norm-referenced test (NRT)</h4><p class="small">Compares a learner with others; relative position/rank; percentiles; selection tests.</p></div><div><h4>Criterion-referenced test (CRT)</h4><p class="small">Compares with a fixed standard; also called domain- or objective-referenced; used in mastery tests.</p></div></div>
      <h3>Qualities of a good test</h3>
      <table><tr><th>Quality</th><th>Meaning</th><th>Reduces</th></tr>
      <tr><td>Reliability</td><td>Consistency of scores (test–retest, split-half)</td><td>Variable (random) error</td></tr>
      <tr><td>Validity</td><td>Measures what it claims to measure (content, criterion, construct)</td><td>Constant (systematic) error</td></tr>
      <tr><td>Objectivity</td><td>Same score whoever marks it</td><td>Personal error</td></tr>
      <tr><td>Norms</td><td>Reference standard to interpret scores</td><td>Interpretive error</td></tr>
      <tr><td>Usability</td><td>Practical: time, cost, ease</td><td>–</td></tr></table>
      <div class="box tip"><b>Key facts</b><ul><li>A valid test is always reliable, but a reliable test need not be valid.</li><li>CBCS (Choice Based Credit System), introduced by UGC in 2015, allows grading and credit transfer.</li><li>Continuous and Comprehensive Evaluation (CCE) covers scholastic + co-scholastic areas.</li><li>Assessment instruments: tests, exams, quizzes, worksheets. A <b>rubric</b> is a scoring guide.</li></ul></div>` }
  ],
  flash: [
    ['Who gave the memory level of teaching?', 'Herbart'], ['Understanding level of teaching?', 'Morrison'], ['Reflective level of teaching?', 'Hunt (most thoughtful, problem-centred)'],
    ['Highest level in revised Bloom\'s cognitive domain?', 'Creating'], ['Highest level of affective domain?', 'Characterisation (by a value)'], ['First level of Simpson\'s psychomotor domain?', 'Perception'],
    ['Formative evaluation is done…', 'During instruction, to give feedback and improve learning'], ['CRT compares a learner with…', 'A fixed criterion/standard (mastery)'], ['NRT is useful for…', 'Finding relative position/rank in a group'],
    ['Reliability minimises which error?', 'Variable (random) error'], ['Validity minimises which error?', 'Constant (systematic) error'], ['"Thinking about thinking"', 'Metacognition (Flavell)'],
    ['Unusual yet appropriate responses = ?', 'Divergent thinking'], ['Andragogy was popularised by…', 'Malcolm Knowles'], ['SWAYAM PRABHA Ch-04 Saaraswat covers…', 'Education & Home Science'],
    ['Teacher as facilitator belongs to…', 'Learner-centred approach'], ['Three phases of teaching (Jackson)', 'Pre-active, interactive, post-active'], ['Collection of student work showing growth', 'Portfolio']
  ]
});

/* ================= PAPER 1 · UNIT 2 · RESEARCH APTITUDE ================= */
UNITS.push({
  id: 'p1u2', paper: 1, no: 2, title: 'Research Aptitude', color: '#0d7c74', weight: '≈5 Qs',
  tagline: 'Types, methods, steps, sampling, hypothesis, thesis writing and research ethics.',
  intro: `<p>Research questions test <b>vocabulary</b> (positivism, inductive, cross-sectional), <b>sequence</b> (steps of research) and <b>tools</b> (sampling types, tests, scales). They are very scoring once you know the terms.</p>`,
  strategy: ['Memorise the steps of research and the parts of a thesis/article in order.', 'Learn probability vs non-probability sampling with two examples each.', 'Know which test to use when: t, z, F (ANOVA), chi-square, non-parametric.', 'Learn the paradigms: positivism vs interpretivism, inductive vs deductive.', 'Learn APA referencing basics and plagiarism/ethics terms (fabrication, falsification).'],
  favourites: ['Positivism definition (Dec 2023).', 'Inductive vs deductive: which treats theory as an outcome (Jun 2024).', 'Probability sampling methods (Jun 2024) and probability sampling + bias (Dec 2025).', 'Cross-sectional design and its validity (Jun 2024, Dec 2025).', 'Scales of measurement NOIR (Dec 2025).', 'p-value ordering (Dec 2025).', 'Uses of t-test (Jun 2024) and open-source software R (Dec 2023).', 'Criteria for a good hypothesis (Jun 2025).', 'Covariance = r × Sx × Sy (Jun 2025).'],
  tricks: [
    ['Steps of research — "I Read Five Huge Dusty Books, Then Reported"', 'Identify problem → Review literature → Formulate hypothesis → Research design → Data collection → Analysis → Interpretation/Testing → Report.'],
    ['NOIR scales', '<b>N</b>ominal (names) → <b>O</b>rdinal (order) → <b>I</b>nterval (equal gaps, no true zero) → <b>R</b>atio (true zero, so ratios possible). "NOIR" = black in French.'],
    ['Inductive vs deductive', '<b>In</b>ductive = <b>in</b>to theory (data → theory, bottom-up). <b>De</b>ductive = <b>de</b>scend from theory (theory → hypothesis → test).'],
    ['Probability sampling = "SSSC"', '<b>S</b>imple random, <b>S</b>ystematic, <b>S</b>tratified, <b>C</b>luster (and multistage). Everything else (snowball, quota, convenience, purposive/judgement) is non-probability.'],
    ['p-value', 'Smaller p = stronger significance. 0.0001 is more significant than 0.05.'],
    ['Type I vs II error', 'Type <b>I</b> = <b>I</b>nnocent convicted (reject a true H₀, α). Type II = guilty set free (accept a false H₀, β).'],
    ['Plagiarism levels (UGC 2018)', 'Up to 10% similarity: no penalty · 10–40%: Level 1 · 40–60%: Level 2 · above 60%: Level 3.']
  ],
  sections: [
    { h: 'Research: meaning, characteristics, types', hy: 1, html: `
      <div class="def"><b>Definition</b><p>Research is a systematic, objective and replicable inquiry to discover new facts, verify old ones or solve problems. Knowledge from common sense, belief or accumulated experience is <b>not</b> research.</p></div>
      <div class="chips"><span>Systematic</span><span>Objective</span><span>Empirical</span><span>Replicable</span><span>Logical</span><span>Controlled</span><span>Verifiable evidence</span></div>
      <h3>Types of research</h3>
      <table><tr><th>Basis</th><th>Types</th></tr>
      <tr><td>Purpose</td><td><b>Fundamental/pure</b> (theory building) · <b>Applied</b> (solve practical problems) · <b>Action research</b> (teacher/practitioner solves an immediate local problem, Stephen Corey) · Evaluation research</td></tr>
      <tr><td>Method</td><td>Historical (past) · Descriptive (present, survey) · Experimental (future, cause-effect) · Ex-post facto (cause traced after the effect) · Case study · Ethnography</td></tr>
      <tr><td>Data</td><td>Quantitative · Qualitative · Mixed methods</td></tr>
      <tr><td>Time</td><td>Cross-sectional (one point in time) · Longitudinal (same units over time: panel, cohort, trend)</td></tr></table>
      <div class="box tip"><b>Cross-sectional design</b><p>With random sampling it has <b>strong external validity</b> but <b>weak internal validity</b>, because one-time data cannot prove cause and effect (Jun 2024).</p></div>` },
    { h: 'Paradigms: positivism, interpretivism and more', hy: 1, html: `
      <div class="vs"><div><h4>Positivism (Auguste Comte)</h4><p class="small">Apply natural-science methods to social reality. Objective, measurable, quantitative, deductive, generalisable.</p></div><div><h4>Interpretivism / Constructivism</h4><p class="small">Reality is socially constructed and constantly shifting. Seeks meaning (Verstehen, Max Weber). Qualitative and inductive.</p></div></div>
      <table><tr><th>Feature</th><th>Quantitative</th><th>Qualitative</th></tr>
      <tr><td>Approach</td><td>Deductive, theory testing</td><td>Inductive, theory generation</td></tr><tr><td>Data</td><td>Numbers, statistics</td><td>Words, observation, interviews</td></tr><tr><td>Emphasis</td><td>Generalisation</td><td>Contextual understanding</td></tr><tr><td>Sample</td><td>Large, random</td><td>Small, purposive</td></tr></table>
      <div class="box pyq"><b>PYQ</b><p>Common to BOTH quantitative and qualitative research: data reduction, concern with variation in data, and answering research questions (Dec 2023).</p></div>` },
    { h: 'Steps of research and hypothesis', hy: 1, html: `
      <div class="flow"><div>Identify problem</div><div>Review literature</div><div>Formulate hypothesis</div><div>Research design</div><div>Sampling & data collection</div><div>Analysis</div><div>Interpretation</div><div>Report</div></div>
      <h3>Literature review: why</h3><ul><li>Know what is already known; find the gap.</li><li>Develop a theoretical/analytic framework.</li><li>Help interpret findings and suggest new questions (Dec 2023: all four reasons correct).</li></ul>
      <h3>Hypothesis</h3><p>A tentative, testable statement about the relationship between variables.</p>
      <div class="mini-grid"><div><b>Null (H₀)</b>No relationship/difference</div><div><b>Alternative (H₁)</b>There is a relationship/difference</div><div><b>Directional</b>States direction (one-tailed)</div><div><b>Good hypothesis</b>One issue, specific, names variables, empirically testable</div></div>
      <h3>Variables</h3><table><tr><td><b>Independent</b></td><td>Cause; manipulated by researcher (experimental treatment)</td></tr><tr><td><b>Dependent</b></td><td>Effect; measured</td></tr><tr><td><b>Intervening/mediating</b></td><td>Explains the link between IV and DV</td></tr><tr><td><b>Moderating</b></td><td>Changes the strength of the IV–DV relation</td></tr><tr><td><b>Extraneous</b></td><td>Uncontrolled outside variable</td></tr></table>` },
    { h: 'Sampling', hy: 1, html: `
      <div class="tree"><span class="root">Sampling methods</span><div class="branches">
      <div><b>Probability (random)</b>Simple random · Systematic (every k-th) · Stratified (divide into strata, then random) · Cluster (random whole groups) · Multistage</div>
      <div><b>Non-probability</b>Convenience · Purposive/Judgement · Quota · Snowball (referral chain, for hidden populations) · Volunteer</div></div></div>
      <ul><li><b>Population</b> = all units of interest; <b>sampling frame</b> = actual list from which the sample is drawn.</li><li><b>Sampling error</b> = difference between sample statistic and population parameter; it falls as sample size rises.</li><li>Online survey problems: people use several emails/ISPs, several users share one computer, and internet users are a biased sample (Dec 2023).</li></ul>` },
    { h: 'Tools, scales and statistical tests', html: `
      <div class="mini-grid"><div><b>Questionnaire</b>Self-administered, large samples</div><div><b>Schedule</b>Filled in by the interviewer</div><div><b>Interview</b>Structured / semi / unstructured</div><div><b>Observation</b>Participant / non-participant</div><div><b>Likert scale</b>5-point agree–disagree (summated)</div><div><b>Thurstone, Guttman, Semantic differential</b>Other attitude scales</div></div>
      <table><tr><th>Scale</th><th>Property</th><th>Example</th></tr><tr><td>Nominal</td><td>Categories only</td><td>Gender, roll no.</td></tr><tr><td>Ordinal</td><td>Rank order</td><td>Class rank</td></tr><tr><td>Interval</td><td>Equal distance, no true zero</td><td>Temperature °C, IQ</td></tr><tr><td>Ratio</td><td>True zero, proportions</td><td>Height, income</td></tr></table>
      <h3>Which test when?</h3>
      <table><tr><th>Purpose</th><th>Test</th></tr><tr><td>Compare 2 means (small sample)</td><td>t-test (also tests significance of r and regression coefficient)</td></tr><tr><td>Compare 2 means (large sample, n>30)</td><td>z-test</td></tr><tr><td>Compare 3+ means</td><td>ANOVA (F-test)</td></tr><tr><td>Association of attributes / goodness of fit</td><td>Chi-square (non-parametric)</td></tr><tr><td>Non-parametric equivalents</td><td>Mann-Whitney U (2 groups), Kruskal-Wallis (3+), Wilcoxon (paired)</td></tr></table>
      <div class="formula">Covariance = r × S(X) × S(Y)  ·  r = Cov / (Sx·Sy)</div>
      <p>Open-source analysis software: <b>R</b>, Python, PSPP, JASP. Commercial: SPSS, SAS, MATLAB, Minitab, STATA.</p>` },
    { h: 'Thesis writing, articles and referencing', html: `
      <div class="flow v"><div>Preliminary pages: title, certificate, declaration, acknowledgement, contents, list of tables, abstract</div><div>Main body: introduction → review of literature → methodology → results → discussion → conclusion</div><div>End matter: references/bibliography, appendices</div></div>
      <table><tr><th>Section of an article</th><th>Tells you…</th></tr><tr><td>Abstract</td><td>Summary of whole study (150–250 words)</td></tr><tr><td>Introduction</td><td>Background, theory and WHY the study was done</td></tr><tr><td>Method</td><td>How it was done</td></tr><tr><td>Results</td><td>What was found</td></tr><tr><td>Discussion</td><td>What it means, limitations</td></tr></table>
      <ul><li><b>APA style</b>: Author, A. A. (Year). <i>Title</i>. Publisher. (Author–date system; APA 7th ed.)</li><li><b>MLA</b>: humanities, author–page. <b>Chicago</b>: footnotes/bibliography.</li><li><b>Ibid.</b> = same source as previous note; <b>op. cit.</b> = work already cited; <b>et al.</b> = and others.</li></ul>` },
    { h: 'Research ethics', html: `
      <div class="mini-grid"><div><b>Fabrication</b>Making up data</div><div><b>Falsification</b>Manipulating/altering data</div><div><b>Plagiarism</b>Using others' work without credit</div><div><b>Informed consent</b>Participants agree knowing the risks</div><div><b>Confidentiality & anonymity</b>Protect identity</div><div><b>Self-plagiarism</b>Reusing own published work without citation</div></div>
      <p>UGC (Promotion of Academic Integrity and Prevention of Plagiarism in HEIs) Regulations 2018: similarity up to 10% = no penalty; Level 1 (10–40%), Level 2 (40–60%), Level 3 (>60%). Tools: INFLIBNET's ShodhShuddhi programme supplies the software (DrillBit now; earlier Urkund/Ouriginal); Turnitin is a commercial tool.</p>` }
  ],
  flash: [
    ['Positivism was founded by…', 'Auguste Comte'], ['Approach where theory is the outcome', 'Inductive'], ['Research to solve an immediate classroom problem', 'Action research (Stephen Corey)'],
    ['Cross-sectional design is strong in which validity?', 'External validity (weak internal validity)'], ['Snowball sampling is…', 'Non-probability (referral chain)'], ['Scale with a true zero', 'Ratio scale'],
    ['Compare means of 3+ groups', 'ANOVA (F-test)'], ['Test for association of attributes', 'Chi-square'], ['Rejecting a true null hypothesis', 'Type I error (α)'],
    ['Section explaining WHY a study was conducted', 'Introduction'], ['Open-source statistical software', 'R (also Python, PSPP)'], ['Making up data is called…', 'Fabrication'],
    ['Smallest p-value means…', 'Highest significance'], ['Covariance formula', 'r × Sx × Sy'], ['Survey at one point in time', 'Cross-sectional design'], ['UGC plagiarism: up to 10% similarity', 'No penalty']
  ]
});

/* ================= PAPER 1 · UNIT 3 · COMPREHENSION ================= */
UNITS.push({
  id: 'p1u3', paper: 1, no: 3, title: 'Comprehension', color: '#c2417f', weight: '5 Qs (1 passage)',
  tagline: 'One passage, five questions, usually the easiest 10 marks in the paper.',
  intro: `<p>Every Paper 1 has <b>one passage with 5 questions</b>. Answers are always inside the passage. Do not use outside knowledge. Recent topics: value education (Dec 2023), A.K. Ramanujan (Jun 2024), capitalism (Jun 2025), learning styles (Dec 2025).</p>`,
  strategy: ['Read the 5 questions FIRST, then read the passage with those questions in mind.', 'Underline (mentally) names, numbers, "because", "however", "therefore".', 'Answer strictly from the passage, even if you personally disagree.', 'For "inference" questions, pick the option the passage supports most directly, not the extreme one.', 'Do the passage at the start of the exam when your mind is fresh. It takes about 8 minutes for 10 marks.'],
  favourites: ['Main idea / best title of the passage.', 'Author\'s attitude or tone (critical, biased, optimistic).', 'Vocabulary in context (e.g., "seamlessly" = smoothly, Dec 2025).', 'Fact-based "who/what/which" questions.', 'Which statements are correct as per the passage (multi-select).', 'Inference about what the author implies.'],
  tricks: [['Q → P → A method', 'Read <b>Q</b>uestions → read <b>P</b>assage → <b>A</b>nswer by locating keywords. It saves a second reading.'], ['Extreme words', 'Options with "always, never, only, all" are usually wrong unless the passage says so.'], ['Title question', 'The best title covers the WHOLE passage, not one paragraph. It is often linked to the first and last lines.'], ['Tone words', 'Critical, appreciative, sarcastic, neutral, optimistic, pessimistic, biased. Look at adjectives the author uses.']],
  sections: [
    { h: 'How UGC builds a comprehension set', hy: 1, html: `
      <div class="flow"><div>Passage<small>300–500 words, social/educational theme</small></div><div>Q1–2<small>direct facts</small></div><div>Q3<small>inference / tone</small></div><div>Q4<small>vocabulary or statement check</small></div><div>Q5<small>main idea / title</small></div></div>
      <table><tr><th>Question type</th><th>How to crack</th></tr>
      <tr><td>Factual (who/what)</td><td>Scan for the exact name or keyword; answer is nearly verbatim.</td></tr>
      <tr><td>Inference</td><td>Choose what MUST be true from the text, not what might be true.</td></tr>
      <tr><td>Vocabulary</td><td>Replace the word in the sentence with each option and keep the one that fits.</td></tr>
      <tr><td>Main idea / title</td><td>Broad enough for the whole passage, but not too general.</td></tr>
      <tr><td>Multi-statement</td><td>Mark each statement T/F from the passage, then match with the options.</td></tr></table>` },
    { h: 'Worked example from a real PYQ (Dec 2025)', html: `
      <div class="box ex"><b>The passage said</b><p>Conventional wisdom claims each person has a unique "learning style", but research shows this myth becomes an excuse to avoid learning new things. The ability to switch between contradictory idea sets ("ideational fluency") and to apply varied strategies ("micromastery") matters more in a fast-changing world.</p></div>
      <table><tr><th>Question</th><th>Answer</th><th>Why</th></tr>
      <tr><td>What becomes an excuse not to learn?</td><td>"Each person has a unique learning style"</td><td>Stated directly</td></tr>
      <tr><td>Ideational fluency means?</td><td>Ability to switch between contradictory idea sets</td><td>Definition in text</td></tr>
      <tr><td>Another word for "seamlessly"?</td><td>Smoothly</td><td>Vocabulary in context</td></tr>
      <tr><td>Best skill in a fast-changing environment?</td><td>Ideational fluency</td><td>Author's conclusion</td></tr></table>
      <p>Practise all 4 real passages in the <a href="#unit-p1u3-pyq">PYQs tab</a>.</p>` }
  ],
  flash: [['First step in a comprehension set', 'Read the questions before the passage'], ['Source of the answers', 'Only the passage, never outside knowledge'], ['Best-title rule', 'Covers the entire passage'], ['Questions per passage in Paper 1', '5 (10 marks)']]
});

/* ================= PAPER 1 · UNIT 4 · COMMUNICATION ================= */
UNITS.push({
  id: 'p1u4', paper: 1, no: 4, title: 'Communication', color: '#c97a06', weight: '≈5 Qs',
  tagline: 'Types, models, barriers, verbal/non-verbal, mass media and classroom communication.',
  intro: `<p>UGC likes <b>models and their authors</b>, <b>types of noise/barriers</b>, <b>proxemics/kinesics</b>, Jakobson's functions, Grice's maxims, Hymes' SPEAKING and Indian media facts.</p>`,
  strategy: ['Learn each model with its author and its one-line idea (Shannon-Weaver, Berlo SMCR, Lasswell, Osgood-Schramm).', 'Make a table of barriers/noise with examples.', 'Learn the non-verbal branches: kinesics, proxemics, chronemics, haptics, oculesics, paralanguage.', 'Revise the levels of communication from intrapersonal to mass.', 'Skim Indian media bodies (PCI, RNI/PRGI, ABC, BARC, Prasar Bharati) and landmark films/years (current-affairs type).'],
  favourites: ['Jakobson\'s referential function (Dec 2023).', 'Grice\'s maxims: quantity = right amount of information (Dec 2023).', 'Proxemics: personal space, territoriality, crowding (Dec 2023).', 'Hymes\' SPEAKING model (Jun 2024).', 'Elements of mass communication (Jun 2024).', 'Barrier at the encoder (Jun 2025).', 'Types of noise: physiological, physical, psychological, semantic (Dec 2025).', 'Levels of communication sequence (Dec 2025).', 'Selective perception, viral advertising (Dec 2025).'],
  tricks: [
    ['Lasswell — "5 Ws"', '<b>Who</b> says <b>What</b> in which <b>Channel</b> to <b>Whom</b> with what <b>Effect</b>.'],
    ['Berlo — SMCR', '<b>S</b>ource · <b>M</b>essage · <b>C</b>hannel · <b>R</b>eceiver (1960).'],
    ['Grice — "QQRM"', '<b>Q</b>uantity (right amount) · <b>Q</b>uality (truth) · <b>R</b>elation (relevance) · <b>M</b>anner (clarity).'],
    ['Jakobson — "RECPMP"', '<b>R</b>eferential (information) · <b>E</b>motive (feelings) · <b>C</b>onative (influence receiver) · <b>P</b>hatic (keep contact) · <b>M</b>etalingual (code) · <b>P</b>oetic (form).'],
    ['Hymes — SPEAKING', '<b>S</b>etting · <b>P</b>articipants · <b>E</b>nds · <b>A</b>ct sequence · <b>K</b>ey (tone) · <b>I</b>nstrumentalities (channels) · <b>N</b>orms · <b>G</b>enre.'],
    ['Non-verbal "K-P-C-H-O"', '<b>K</b>inesics (body) · <b>P</b>roxemics (space) · <b>C</b>hronemics (time) · <b>H</b>aptics (touch) · <b>O</b>culesics (eyes) + paralanguage (tone, pitch).'],
    ['Hall\'s distances', 'Intimate 0–1.5 ft · Personal 1.5–4 ft · Social 4–12 ft · Public 12+ ft.']
  ],
  sections: [
    { h: 'Meaning, elements and process', hy: 1, html: `
      <p>Communication (from Latin <i>communis</i>, "common") is sharing meaning. It is a two-way, dynamic process.</p>
      <div class="flow"><div>Sender<small>idea</small></div><div>Encoding</div><div>Message + Channel</div><div>Decoding</div><div>Receiver</div><div>Feedback</div></div>
      <div class="mini-grid"><div><b>Noise</b>Anything that distorts the message, at any stage</div><div><b>Context</b>Physical setting, participants, preceding events</div><div><b>Feedback</b>Makes communication two-way</div></div>
      <div class="box tip"><b>Principles</b><p>Communication is inevitable ("one cannot not communicate"), irreversible, both verbal and non-verbal, intentional or unintentional, and involves mutual influence.</p></div>` },
    { h: 'Models of communication', hy: 1, html: `
      <table><tr><th>Model</th><th>Author/Year</th><th>Key idea</th></tr>
      <tr><td>Linear rhetorical</td><td>Aristotle</td><td>Speaker–Speech–Audience–Occasion–Effect</td></tr>
      <tr><td>Lasswell</td><td>Harold Lasswell, 1948</td><td>Who says what, in which channel, to whom, with what effect (no feedback)</td></tr>
      <tr><td>Mathematical</td><td>Shannon & Weaver, 1949</td><td>Information source → transmitter → channel (noise) → receiver → destination; "mother of all models"</td></tr>
      <tr><td>SMCR</td><td>David Berlo, 1960</td><td>Source, Message, Channel, Receiver (no feedback/noise)</td></tr>
      <tr><td>Circular</td><td>Osgood & Schramm, 1954</td><td>Both parties encode, decode and interpret; field of experience</td></tr>
      <tr><td>Helical</td><td>Frank Dance, 1967</td><td>Communication evolves like a spiral</td></tr>
      <tr><td>Transactional</td><td>Barnlund, 1970</td><td>Simultaneous sending and receiving</td></tr>
      <tr><td>Westley & MacLean</td><td>1957</td><td>Mass communication with gatekeepers</td></tr></table>` },
    { h: 'Types and levels of communication', hy: 1, html: `
      <div class="pyramid"><div style="width:35%">Mass</div><div style="width:47%">Institutional / organisational</div><div style="width:59%">Intergroup</div><div style="width:71%">Intragroup (small group)</div><div style="width:83%">Interpersonal (two persons)</div><div style="width:95%">Intrapersonal (self-talk, thinking, dreaming)</div></div>
      <div class="vs"><div><h4>Verbal</h4><p class="small">Oral and written words. Includes discourse = actual words/images used to tell a story.</p></div><div><h4>Non-verbal</h4><p class="small">Kinesics (gestures, facial expressions), proxemics (space), chronemics, haptics, oculesics, paralanguage, artifacts.</p></div></div>
      <div class="mini-grid"><div><b>Formal</b>Official channels: downward, upward, horizontal</div><div><b>Informal</b>Grapevine</div><div><b>Mass communication needs</b>Technological medium, large audience, professional communicators, organisational structure</div><div><b>Rhetorical structures</b>Clusters, form, genre, narrative</div></div>` },
    { h: 'Barriers and noise', hy: 1, html: `
      <table><tr><th>Noise/Barrier</th><th>Examples</th></tr>
      <tr><td>Physical / environmental</td><td>Loud sounds, bright lights, poor seating</td></tr>
      <tr><td>Physiological</td><td>Fatigue, hunger, illness, hearing problem</td></tr>
      <tr><td>Psychological</td><td>Prejudice, bias, stress, emotions</td></tr>
      <tr><td>Semantic</td><td>Words not understood, jargon, ambiguity</td></tr>
      <tr><td>Cultural</td><td>Different values, gestures, languages</td></tr>
      <tr><td>Organisational</td><td>Hierarchy, rigid rules, information overload</td></tr></table>
      <div class="box pyq"><b>PYQ</b><p>If the sender fails to formulate the idea properly, the barrier is at the <b>encoder</b> (Jun 2025). Recasting a message to fit one's beliefs = <b>selective perception</b> (Dec 2025).</p></div>` },
    { h: 'Classroom, effective and Indian-thought communication', html: `
      <ul><li><b>7 Cs of effective communication</b>: Clear, Concise, Concrete, Correct, Coherent, Complete, Courteous.</li><li>Classroom communication should be learner-centred, two-way, with eye contact, examples and feedback.</li><li><b>Buddhist view</b>: speech should take a moral stance (Right Speech); critical introspection is encouraged (Dec 2023).</li><li>Sadharanikaran (Indian theory, Bharata's Natyashastra) = common understanding between sahridaya (sender and receiver).</li></ul>
      <h3>Media organisations in India</h3>
      <table><tr><td>Press Council of India (1966/1978)</td><td>Self-regulator for print media</td></tr><tr><td>RNI → Press Registrar General of India (2023)</td><td>Registers newspapers</td></tr><tr><td>Audit Bureau of Circulations (1948)</td><td>Certifies circulation</td></tr><tr><td>BARC (2015)</td><td>TV ratings</td></tr><tr><td>Prasar Bharati (1997)</td><td>Public broadcaster (DD + AIR)</td></tr></table>` }
  ],
  flash: [['SMCR model', 'David Berlo (1960)'], ['"Mother of all models"', 'Shannon & Weaver (1949)'], ['Grice: quantity maxim means…', 'Right amount of information'], ['Jakobson: conveying information', 'Referential function'], ['Study of space in communication', 'Proxemics (Edward T. Hall)'], ['Study of body movements', 'Kinesics'], ['Talking to oneself', 'Intrapersonal communication'], ['Fatigue is which noise?', 'Physiological'], ['Prejudice is which noise?', 'Psychological'], ['Jargon/unknown words?', 'Semantic noise'], ['Informal communication network', 'Grapevine'], ['Spreads by word of mouth/social media', 'Viral advertising'], ['Hymes\' model acronym', 'SPEAKING']]
});

/* ================= PAPER 1 · UNIT 5 · MATHEMATICAL REASONING ================= */
UNITS.push({
  id: 'p1u5', paper: 1, no: 5, title: 'Mathematical Reasoning & Aptitude', color: '#7048e8', weight: '≈5 Qs',
  tagline: 'Series, coding, percentages, interest, time–speed–distance, work, averages and ratios.',
  intro: `<p>Five quick arithmetic questions. You only need <b>class 8–10 maths and a formula sheet</b>. Learn the formulas below, then practise the 20 real PYQs.</p>`,
  strategy: ['Memorise the formula sheet (one page). Most PYQs are one-formula questions.', 'For series: check differences, ratios, alternating operations, squares/cubes (n³+1 appeared in Dec 2025).', 'For coding: write the alphabet positions A=1…Z=26 and opposite pairs (A–Z, B–Y…).', 'Use options: plug values back to verify (backsolving).', 'Keep these to 1 minute each in the exam.'],
  favourites: ['Number & letter series (every paper).', 'Coding–decoding by letter shifts (Jun 2024, Jun 2025).', 'Simple & compound interest (Dec 2023, Jun 2025).', 'Train / speed problems (all four papers!).', 'Successive discounts, average speed, work–time.', 'Fractions ordering, ratios, AP sum.'],
  tricks: [['Alphabet positions — "EJOTY"', 'E=5, J=10, O=15, T=20, Y=25. Opposite letter: sum = 27 (A↔Z, M↔N).'], ['Average speed (same distance)', '2xy/(x+y). 50 and 75 km/h → 60 km/h.'], ['km/h ↔ m/s', 'km/h × 5/18 = m/s · m/s × 18/5 = km/h.'], ['Successive % changes', 'Net = a + b + ab/100. Two discounts of 30%: −30 −30 + 9 = −51%. Three: price = 0.7³ = 0.343 → 65.7% discount.'], ['Doubling time (CI)', 'Rule of 72: years ≈ 72/rate. (1+r)ⁿ = 2.'], ['Work formula', 'M₁D₁H₁ = M₂D₂H₂ (men × days × hours).']],
  sections: [
    { h: 'Formula sheet (must know)', hy: 1, html: `
      <table><tr><th>Topic</th><th>Formula</th></tr>
      <tr><td>Percentage change</td><td>(New − Old)/Old × 100</td></tr>
      <tr><td>Profit %</td><td>Profit/CP × 100 · SP = CP × (100 + P%)/100</td></tr>
      <tr><td>Simple interest</td><td>SI = P × R × T/100</td></tr>
      <tr><td>Compound interest</td><td>A = P(1 + R/100)ⁿ · CI = A − P</td></tr>
      <tr><td>CI − SI (2 years)</td><td>P(R/100)²</td></tr>
      <tr><td>Speed</td><td>Distance/Time · train crossing pole: length/speed · platform: (train + platform)/speed</td></tr>
      <tr><td>Relative speed</td><td>Same direction: S₁ − S₂ · opposite: S₁ + S₂</td></tr>
      <tr><td>Work</td><td>A does in a days, B in b days → together ab/(a+b)</td></tr>
      <tr><td>Average</td><td>Sum/Number · AP sum = n/2 × (first + last)</td></tr>
      <tr><td>Sum of first n natural numbers</td><td>n(n+1)/2 · squares n(n+1)(2n+1)/6 · cubes [n(n+1)/2]²</td></tr>
      <tr><td>x² + y² from sum & difference</td><td>[(x+y)² + (x−y)²]/2</td></tr></table>` },
    { h: 'Series and coding–decoding', hy: 1, html: `
      <div class="mini-grid"><div><b>Difference series</b>2, 5, 10, 17 (+3, +5, +7)</div><div><b>Ratio series</b>3, 12, 36, 144 (×4, ×3 alternate)</div><div><b>Square/cube ± 1</b>65, 126, 344 = n³ + 1</div><div><b>Product series</b>4, 36, 252, 1260 (×9, ×7, ×5, ×3)</div></div>
      <h3>Letter series example (Dec 2023)</h3><p>AM, GJ, MG, SD, ? → first letters +6 (A, G, M, S, <b>Y</b>), second letters −3 (M, J, G, D, <b>A</b>) → <b>YA</b>.</p>
      <h3>Coding example (Jun 2024)</h3><p>STORK → VQRON is +3, −3, +3, −3, +3. So TIRED → <b>WFUBG</b>.</p>
      <div class="box tip"><b>Tip</b><p>Always write the positions under the letters first. Most UGC codes are simple shifts (+1, +2, ±3) or the opposite-letter rule.</p></div>` },
    { h: 'Interest, percentages and discounts', html: `
      <div class="box ex"><b>Example: CI doubling (Dec 2023)</b><p>Money doubles in 4 years at CI → (1 + r)⁴ = 2 → 1 + r = 2^(1/4) = 1.1892 → r ≈ <b>18.9%</b>.</p></div>
      <div class="box ex"><b>Example: SI comparison (Jun 2025)</b><p>SI on 8000 for 2 yrs @7% = 1120 = half of SI on P for 5 yrs → P × 0.35 = 2240 → <b>P = 6400</b>.</p></div>
      <div class="box ex"><b>Example: partial repayment (Jun 2025)</b><p>Loan 5000 @5% SI, repay 3000 after a year. Due at year 2 = 5500 − (3000 + 150) = <b>₹2350</b>.</p></div>` },
    { h: 'Speed, time, distance and work', hy: 1, html: `
      <div class="box ex"><b>Train & platform (Dec 2023)</b><p>63 km/h = 17.5 m/s. In 20 s it covers 350 m = train (100) + platform → platform = <b>250 m</b>.</p></div>
      <div class="box ex"><b>Train passing a man (Dec 2025)</b><p>Relative speed 54 − 6 = 48 km/h = 40/3 m/s × 15 s = 200 m (train). Platform: 15 m/s × 20 = 300 → <b>100 m</b>.</p></div>
      <div class="box ex"><b>Work (Jun 2024)</b><p>12 persons × 9 h × 25 days = 2700 person-hours ÷ (15 × 6) = <b>30 days</b>.</p></div>
      <div class="box trap"><b>Trap</b><p>At 5/6 of usual speed, time becomes 6/5 of usual, so extra time = 1/5 of usual time. If late by 10 min → usual time = 50 min, not 40.</p></div>` }
  ],
  flash: [['km/h to m/s', 'Multiply by 5/18'], ['Average speed for equal distances', '2xy/(x+y)'], ['CI amount formula', 'P(1+R/100)ⁿ'], ['AP sum', 'n/2 × (first + last)'], ['Three 30% discounts =', '65.7% single discount'], ['Opposite letter rule', 'Positions add to 27'], ['Work formula', 'M₁D₁H₁ = M₂D₂H₂'], ['Same-direction relative speed', 'Difference of speeds']]
});
