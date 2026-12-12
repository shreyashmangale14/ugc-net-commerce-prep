/* add-ons for p1u3 Comprehension */
X('p1u3:0', {
  ex: [
    ['Reading a WhatsApp forward like a UGC passage', 'Your uncle forwards a long message saying "drinking hot water cures all diseases". A factual question asks "What does the message claim?" (cures all diseases). An inference question asks "What must be true?" Only that the sender believes it, not that it is true. Comprehension means answering from the text, not from your own opinion.'],
    ['Scanning like a train timetable', 'At the station you do not read the whole timetable; you scan for "12951 Rajdhani" and read that line. Factual questions work the same way: pick the keyword from the question (a name, a year, a term) and scan the passage for it. The answer is usually in the same sentence.'],
    ['Choosing a title like naming a family WhatsApp group', 'A group only for cousins planning one wedding should not be called "Family" (too broad) or "Mehendi Night" (too narrow). "Riya\'s Wedding Planning" covers everything. A passage title must likewise cover the whole passage, not one paragraph and not the whole world.']
  ],
  w: [
    ['Comprehension', 'Understanding a written passage well enough to answer questions only from it.'],
    ['Inference', 'A conclusion that must follow from what the passage says, even if not stated in words.'],
    ['Main idea', 'The one central point the whole passage is trying to make.'],
    ['Tone', 'The attitude of the author: critical, neutral, hopeful, sarcastic, etc.'],
    ['Scanning', 'Running your eyes quickly over the text to find a specific word or fact.'],
    ['Skimming', 'Reading quickly to get the general idea and structure, not the details.'],
    ['Verbatim', 'Word for word, exactly as written.'],
    ['Multi-statement question', 'A question listing statements A, B, C… where you mark each as true or false from the passage.']
  ]
});

X('p1u3:1', {
  ex: [
    ['"Learning style" myth at home', 'A child says "I am a visual learner, so I cannot learn tables by reciting." The passage would call this an excuse not to learn something new. The right answer quotes this idea almost directly, which is why factual questions are the easy marks.'],
    ['Ideational fluency in the kitchen', 'A home cook who can switch between a Punjabi recipe (lots of ghee) and a diet recipe (almost none), even though the two ideas contradict each other, shows ideational fluency: moving between opposite sets of ideas smoothly.'],
    ['Vocabulary in context: "seamlessly"', 'A Metro card that lets you move from the Blue Line to the Yellow Line without buying a new ticket gives a seamless journey. Put each option in place of "seamlessly" in the sentence; only "smoothly" keeps the meaning.']
  ],
  w: [
    ['Conventional wisdom', 'An idea most people accept as true without checking it.'],
    ['Learning style', 'The popular belief that each person learns best through one channel (seeing, hearing, doing).'],
    ['Myth', 'A widely believed idea that is not supported by evidence.'],
    ['Ideational fluency', 'The ability to switch between contradictory sets of ideas.'],
    ['Micromastery', 'The ability to experiment with and apply many small learning strategies.'],
    ['Seamlessly', 'Smoothly, without any visible break or difficulty.'],
    ['Contradictory', 'Opposite to each other; both cannot be fully true at the same time.']
  ]
});

NEW('p1u3', { h: 'Full method + original practice passage (5 Qs solved)', hy: 1, html: `
<p>The comprehension set gives <b>5 questions × 2 marks = 10 marks</b>. It is the most scoring block of Paper 1 if you follow a fixed routine and answer <b>only from the passage</b>.</p>
<div class="flow"><div>Read the 5 question stems<small>not the options yet (1 min)</small></div><div>Skim the passage<small>topic + what each paragraph does (2 min)</small></div><div>Read actively<small>underline names, numbers, "but / however / therefore"</small></div><div>Answer factual Qs first<small>scan for the keyword</small></div><div>Then inference, tone, title<small>eliminate options</small></div></div>
<table><tr><th>Option looks like…</th><th>Usually</th></tr>
<tr><td>Uses "always, never, only, all"</td><td>Too extreme – reject unless the passage says so</td></tr>
<tr><td>True in real life but not in the passage</td><td>Outside knowledge – reject</td></tr>
<tr><td>Copies words from the passage but changes the relation</td><td>Distortion trap – read carefully</td></tr>
<tr><td>Covers one paragraph only</td><td>Too narrow for a "main idea / title" Q</td></tr></table>
<div class="box trick"><b>Signal words</b><p><b>However / but / yet</b> = the author's real view follows. <b>Therefore / thus / the lesson is</b> = conclusion (main idea). <b>For example</b> = support, rarely the main idea.</p></div>

<div class="box ex"><b>Practice passage (original)</b><p>In many Indian towns, the small kirana shop has survived the arrival of large supermarkets and online grocery apps. Observers once predicted that such shops would disappear within a decade. That prediction has not come true, and the reasons are worth examining. The kirana owner knows his customers by name. He extends informal credit to families he trusts, sends a packet of milk at short notice, and stocks the particular brand of tea a regular customer prefers. These services are hard to measure, but they create a loyalty that a discount alone cannot buy. At the same time, the kirana shop has not stood still. Many owners now accept payments through QR codes, take orders on WhatsApp and keep stock records on a phone. In other words, they have adopted technology selectively, choosing only those tools that strengthen the personal relationship rather than replace it. The lesson is not that big retailers will fail; they too have the strengths of scale and price. The lesson is that size is not the only source of competitive advantage. A business that understands its customers deeply, and adapts without losing its identity, can hold its ground against far larger rivals.</p></div>

<p><b>Q1.</b> What did observers once predict about kirana shops? (1) They would turn into supermarkets (2) They would disappear within a decade (3) They would go fully online (4) They would stop giving credit<br><b>Ans (2)</b> – factual; stated in sentence 2.</p>
<p><b>Q2.</b> Which service of the kirana owner is NOT mentioned? (1) Informal credit (2) Milk at short notice (3) Stocking a preferred tea brand (4) Loyalty discount cards<br><b>Ans (4)</b> – the passage says loyalty comes from service, which "a discount alone cannot buy"; discount cards are never mentioned. A "NOT" question: tick each option against the text.</p>
<p><b>Q3.</b> "Adopted technology selectively" means the owners (1) rejected all technology (2) used every new app available (3) used only tools that support the customer relationship (4) let technology replace personal service<br><b>Ans (3)</b> – the next phrase explains it: tools "that strengthen the personal relationship rather than replace it".</p>
<p><b>Q4.</b> The author's attitude towards big retailers is (1) hostile (2) balanced – acknowledges their strengths (3) admiring (4) indifferent<br><b>Ans (2)</b> – "they too have the strengths of scale and price". Not hostile; the author only says size is not the <i>only</i> advantage.</p>
<p><b>Q5.</b> The most suitable title is (1) The Death of Supermarkets (2) Digital Payments in India (3) Why the Kirana Shop Survives (4) Small Business<br><b>Ans (3)</b> – (1) contradicts the passage, (2) is one detail (too narrow), (4) is too broad.</p>
<div class="box trap"><b>Trap</b><p>Option "Big retailers will fail" sounds pro-kirana but the passage directly says "The lesson is not that big retailers will fail". Always check the exact wording of "not".</p></div>
`}, {
  ex: [
    ['Reading questions first = checking the menu', 'At a Udupi hotel you look at the menu before entering the kitchen queue, so you know what to pick. Reading the five question stems first tells you what to look for, so while reading you already mark "decade", "credit", "selectively".'],
    ['Extreme words trap at a cricket chat', 'A friend says "Kohli always scores in chases." One duck proves "always" wrong. In a passage, an option with "always", "never" or "only" is usually wrong unless the author used that same strong word.'],
    ['Outside knowledge trap', 'You know UPI is hugely popular in India. But if a question asks "What does the passage say about UPI?" and the passage only mentions "QR codes", you must answer from the passage. Real-life truth is not the test; the text is.']
  ],
  w: [
    ['Skim', 'Read fast for the overall topic and structure.'],
    ['Stem', 'The question part, without the answer options.'],
    ['Distortion', 'An option that uses passage words but twists their meaning.'],
    ['Elimination', 'Removing clearly wrong options until one remains.'],
    ['Signal words', 'Linking words like however, therefore, for example that show the direction of thought.'],
    ['Competitive advantage', 'A strength that lets a business do better than its rivals.'],
    ['Selectively', 'Choosing carefully, only some and not all.'],
    ['Balanced tone', 'The author admits points on both sides without taking an extreme view.']
  ],
  en: `Comprehension is free marks if you follow a routine. Five questions, two marks each, ten marks in total. Let me give you a simple five step method.
Step one. Read the five questions first, only the questions, not the options. It is like reading the menu before you order. Now your brain knows what to look for.
Step two. Skim the passage in about two minutes. Just ask, what is the topic, and what is each paragraph doing? Is it giving a problem, an example, or a conclusion?
Step three. Read actively. Underline names, numbers and signal words. However, but and yet tell you the author's real opinion is coming. Therefore and the lesson is tell you the conclusion, which is usually the main idea.
Step four. Do the factual questions first. Pick a keyword from the question and scan for it, the way you scan a train timetable for your train number.
Step five. Then do inference, tone and title questions by elimination. Throw out options with extreme words like always, never and only. Throw out options that are true in real life but not written in the passage. And for a title, reject one that is too narrow, covering one detail, or too broad, covering the whole world.
In our practice passage about the kirana shop, the title Why the Kirana Shop Survives is perfect. The Death of Supermarkets is wrong because the author clearly says big retailers will not necessarily fail. That is the trap. The author's tone is balanced, because he admits that big stores have strengths of scale and price.
Memory trick: Q S A F E. Questions first, Skim, Active reading, Factual first, Eliminate. Play it SAFE.
What does UGC ask? Factual, inference, vocabulary, multi statement and title questions. The biggest trap is using your own knowledge instead of the passage. Stay inside the text.`,
  hi: `Comprehension में marks लगभग free हैं, बस एक routine follow कीजिए। पाँच questions, हर एक के दो marks, यानी कुल दस marks.
Step one. पहले पाँचों questions पढ़िए, सिर्फ questions, options नहीं। जैसे होटल में order करने से पहले menu देखते हैं। अब दिमाग को पता है कि passage में क्या ढूँढना है।
Step two. Passage को दो minute में skim कीजिए। बस इतना पूछिए, topic क्या है, और हर paragraph क्या कर रहा है? Problem बता रहा है, example दे रहा है, या conclusion?
Step three. Active reading कीजिए। नाम, numbers और signal words underline कीजिए। However, but, yet का मतलब है author की असली राय आने वाली है। Therefore और the lesson is का मतलब है conclusion, जो अक्सर main idea होता है।
Step four. Factual questions पहले कीजिए। Question से एक keyword उठाइए और passage में scan कीजिए, जैसे station पर timetable में अपनी train का number ढूँढते हैं।
Step five. फिर inference, tone और title वाले questions elimination से कीजिए। जिन options में always, never, only जैसे extreme words हों, उन्हें हटाइए। जो बात real life में सच है लेकिन passage में लिखी नहीं, उसे भी हटाइए। Title के लिए, बहुत narrow या बहुत broad option reject कीजिए।
हमारे kirana shop वाले passage में, Why the Kirana Shop Survives सबसे सही title है। The Death of Supermarkets गलत है, क्योंकि author साफ कहता है कि big retailers ज़रूरी नहीं कि fail हों। यही trap है। Author का tone balanced है, क्योंकि वह मानता है कि बड़े stores के पास scale और price की strength है।
Memory trick: Q S A F E. Questions first, Skim, Active reading, Factual first, Eliminate. यानी play it SAFE.
UGC क्या पूछता है? Factual, inference, vocabulary, multi statement और title questions. सबसे बड़ा trap है passage की जगह अपनी general knowledge लगाना। हमेशा text के अंदर रहिए।`
});
