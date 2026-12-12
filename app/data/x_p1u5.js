/* add-ons for p1u5 Mathematical Reasoning & Aptitude */
X('p1u5:0', {
  ex: [
    ['Percentage change on petrol', 'Petrol goes from 100 to 105 rupees a litre. Change = (105 − 100)/100 × 100 = 5%. If it then falls back from 105 to 100, the fall is 5/105 × 100 = 4.76%, not 5%, because the base (old value) has changed.'],
    ['CI vs SI on a fixed deposit', 'You put ₹10,000 in an FD at 10% for 2 years. SI = 10,000 × 10 × 2/100 = ₹2,000. CI = 10,000 × 1.1² − 10,000 = ₹2,100. The ₹100 gap = P(R/100)² = 10,000 × 0.01, the shortcut in the sheet.'],
    ['Work formula with two painters', 'Ramesh paints a room in 6 days, Suresh in 3 days. Together: 6 × 3/(6 + 3) = 18/9 = 2 days. Check: in one day they finish 1/6 + 1/3 = 1/2 of the room, so 2 days.']
  ],
  w: [
    ['Base value', 'The old or original value used as the denominator in percentage change.'],
    ['CP / SP', 'Cost price (what you paid) and selling price (what you received).'],
    ['Principal (P)', 'The original amount borrowed or invested.'],
    ['Compounding', 'Interest earned also earns interest in the next period.'],
    ['Relative speed', 'Speed of one moving object as seen from another moving object.'],
    ['Arithmetic progression (AP)', 'A series with a constant difference between terms, e.g. 3, 7, 11.'],
    ['Average', 'Sum of values divided by the number of values.']
  ]
});

X('p1u5:1', {
  ex: [
    ['Number series like a salary', 'A fresher earns 20, then 25, then 31, then 38 thousand: gaps 5, 6, 7, so next is 38 + 8 = 46 thousand. Growing gaps = a difference series. Always write the gaps under the numbers first.'],
    ['Letter shift like a secret note in school', 'Children write "IFMMP" for "HELLO" by moving each letter one step forward (H→I, E→F, L→M, O→P). That is a +1 shift code, the simplest UGC coding pattern.'],
    ['Opposite letters trick', 'A pairs with Z, B with Y, C with X; the two positions always add to 27. So in an opposite-letter code, CAT becomes XZG. Remember the pairs with "AZ, BY, CX, DW, EV".']
  ],
  w: [
    ['Series', 'A list of numbers or letters following a rule.'],
    ['Difference series', 'Each term is formed by adding a changing or fixed gap.'],
    ['Ratio series', 'Each term is formed by multiplying (or dividing) the previous one.'],
    ['Alternate', 'Every second one; two rules taking turns.'],
    ['Coding-decoding', 'Finding the rule that converts a word into a code and applying it to another word.'],
    ['Alphabet position', 'A = 1, B = 2 … Z = 26.'],
    ['Opposite letter', 'The letter at the mirror position: position 27 minus the letter\'s position.']
  ]
});

X('p1u5:2', {
  ex: [
    ['Rule of 72 for doubling money', 'Your relative says "my LIC money doubled in 8 years". Rough CI rate = 72/8 = 9% a year. For the UGC question (doubling in 4 years) the rule gives 18%, close to the exact 18.9% from (1 + r)⁴ = 2. Use it to check options quickly.'],
    ['Part repayment of a hand loan', 'You borrow ₹5,000 from a friend at 5% SI and return ₹3,000 after a year. UGC\'s method: total due after 2 years = 5,500; your ₹3,000 also "earns" 1 year of interest = 150, so it counts as 3,150. Balance = ₹2,350.'],
    ['Festival discount', 'A shop gives 20% off a ₹2,000 kurta and then a further 10% off on card. You pay 2,000 × 0.8 × 0.9 = ₹1,440, i.e. a 28% discount, not 30%. Successive discounts never simply add up.']
  ],
  w: [
    ['Simple interest', 'Interest only on the original principal every year.'],
    ['Compound interest', 'Interest on principal plus interest already added.'],
    ['Rate per annum', 'Interest rate for one year.'],
    ['Amount (A)', 'Principal plus interest at the end of the period.'],
    ['Marked price', 'The price printed on the tag before discount.'],
    ['Successive discounts', 'One discount applied after another on the reduced price.'],
    ['Repayment', 'Paying back part or all of a loan.']
  ]
});

X('p1u5:3', {
  ex: [
    ['km/h to m/s on the highway', 'Your car speedometer shows 72 km/h. In m/s: 72 × 5/18 = 20 m/s. So in a 3-second glance at your phone you travel 60 metres blind. Multiply by 5/18 for km/h → m/s, and 18/5 for m/s → km/h.'],
    ['Local train overtaking a slow train', 'A fast local at 60 km/h overtakes a goods train at 40 km/h on the next track. Relative speed is only 20 km/h, so it takes a long time to pass. Two trains coming face to face pass quickly: relative speed 60 + 40 = 100 km/h.'],
    ['Person-hours at a wedding caterer', '10 cooks working 6 hours make the food in 3 days = 180 cook-hours. If 12 cooks work 5 hours a day, days = 180/60 = 3 days. Work = persons × hours × days stays constant.']
  ],
  w: [
    ['Speed', 'Distance covered per unit of time.'],
    ['Relative speed', 'Difference of speeds if same direction, sum if opposite direction.'],
    ['Crossing a pole', 'Train covers only its own length.'],
    ['Crossing a platform', 'Train covers its length plus the platform length.'],
    ['Person-hours', 'Number of persons × hours worked; measures total work.'],
    ['Inverse proportion', 'When one quantity rises, the other falls so that their product stays the same (speed and time).'],
    ['Usual time', 'The time taken at normal speed, before any change.']
  ]
});

/* ===================== NEW SECTIONS ===================== */

NEW('p1u5', { h: 'Types of reasoning and blood relations (family-tree method)', hy: 1, html: `
<table><tr><th>Type</th><th>Direction</th><th>Conclusion</th><th>Example</th></tr>
<tr><td>Deductive</td><td>General → particular</td><td>Certain (if premises true and form valid)</td><td>All CAs pass articleship; Ravi is a CA → Ravi passed articleship</td></tr>
<tr><td>Inductive</td><td>Particular → general</td><td>Probable</td><td>Every Monday the 8:10 local was late → it is always late on Mondays</td></tr>
<tr><td>Abductive</td><td>Effect → best explanation</td><td>Plausible guess</td><td>Road is wet → it probably rained</td></tr>
<tr><td>Analogical</td><td>Similar case → similar case</td><td>Probable</td><td>Pen : Writer :: Scalpel : Surgeon</td></tr></table>
<p class="small">In aptitude, reasoning is also grouped as <b>verbal</b> (series, coding, blood relations, analogies), <b>non-verbal</b> (figures, patterns) and <b>quantitative</b> (number-based).</p>

<div class="box tip"><b>Family-tree method (symbols)</b><p><b>+</b> male, <b>−</b> female, <b>?</b> gender unknown. Horizontal line = siblings or spouses (double line = married). Vertical line = parent–child. Keep each generation on one row.</p></div>
<div class="flow"><div>Start from the LAST person mentioned<small>"…of my grandfather"</small></div><div>Draw one relation at a time</div><div>Mark gender + / −</div><div>Count generations up/down</div><div>Read the relation of X to Y</div></div>
<table><tr><th>Generation gap</th><th>Relations</th></tr>
<tr><td>+2</td><td>Grandfather, grandmother (dada-dadi / nana-nani)</td></tr>
<tr><td>+1</td><td>Father, mother, uncle, aunt, father-in-law</td></tr>
<tr><td>0</td><td>Brother, sister, cousin, husband, wife, brother-in-law</td></tr>
<tr><td>−1</td><td>Son, daughter, nephew, niece, son-in-law</td></tr>
<tr><td>−2</td><td>Grandson, granddaughter</td></tr></table>
<div class="box ex"><b>Type 1 – Pointing (PYQ style)</b><p>Pointing to a photo, Arjun says, "She is the daughter of the only son of my grandfather." Grandfather's only son = Arjun's father. Father's daughter = <b>Arjun's sister</b>.</p></div>
<div class="box ex"><b>Type 2 – Chain</b><p>A is B's sister. C is B's mother. D is C's father. E is D's mother. How is A related to D? C is the mother of both A and B; D is C's father → A is D's <b>granddaughter</b>. And E is A's <b>great-grandmother</b>.</p></div>
<div class="box ex"><b>Type 3 – Coded</b><p>P + Q: P is father of Q; P − Q: P is mother of Q; P × Q: P is brother of Q; P ÷ Q: P is sister of Q.<br>A + B × C − D → A is father of B; B is brother of C (so A is also C's father); C is mother of D. Hence A is D's <b>maternal grandfather</b>.</p></div>
<div class="box trap"><b>Traps</b><p>(1) "Child", "sibling", "cousin", "spouse" do not give gender – if X is the child of Y and Y is Z's brother, X is Z's <b>nephew or niece</b> (cannot be decided). (2) "Only son" means no other son, but there may be daughters. (3) Do not assume gender from a name unless the question uses he/she.</p></div>
`}, {
  ex: [
    ['Deduction vs induction at the kirana shop', 'The shopkeeper knows "every Amul packet has an MRP printed" (general), so this packet must have one (deduction, certain). His son notices the milk van came late five Sundays in a row and concludes "it is always late on Sunday" (induction, only probable). One counter-example breaks induction.'],
    ['Wedding introductions as a family tree', 'At a wedding someone says "she is my mother\'s only brother\'s wife". Mother\'s only brother = your mama; his wife = your mami. Drawing a quick tree on a napkin (mother above you, her brother beside her, his wife beside him) avoids confusion.'],
    ['Gender trap in a WhatsApp family group', '"Pinky is the child of my uncle" – Pinky is your cousin. Whether Pinky is a cousin-brother or cousin-sister depends on gender, which the sentence does not give. UGC options like "cannot be determined" are correct in such cases.']
  ],
  w: [
    ['Deductive reasoning', 'Drawing a certain conclusion from general premises.'],
    ['Inductive reasoning', 'Generalising from particular cases; conclusion is only probable.'],
    ['Abductive reasoning', 'Inferring the most likely explanation of an observation.'],
    ['Analogy', 'Reasoning from a similarity between two pairs or cases.'],
    ['Premise', 'A statement given or assumed as the basis of an argument.'],
    ['Paternal / maternal', 'Related through the father / through the mother.'],
    ['Generation', 'A level in the family tree: parents one up, children one down.'],
    ['Sibling', 'Brother or sister (gender not stated).'],
    ['Spouse', 'Husband or wife.']
  ],
  en: `Let us talk about reasoning first. There are four types you should know. Deductive reasoning goes from general to particular, and the conclusion is certain. All CAs have done articleship, Ravi is a CA, so Ravi has done articleship. Inductive reasoning goes from particular cases to a general rule, and the conclusion is only probable. The 8 10 local was late five Mondays in a row, so it is always late on Mondays. One on-time Monday breaks it. Abductive reasoning is guessing the best explanation. The road is wet, so it probably rained. Analogical reasoning compares similar cases, pen is to writer as scalpel is to surgeon.
Now blood relations. Never solve these in your head. Draw a family tree. Use plus for male, minus for female, and a question mark if gender is unknown. Put each generation on one row. Grandparents on top, parents next, your generation in the middle, children below.
Golden rule: start from the last person in the sentence and move backwards. Pointing to a photo, Arjun says, she is the daughter of the only son of my grandfather. Start from grandfather. His only son is Arjun's father. The father's daughter is Arjun's sister. Done.
In coded questions, plus may mean father, minus mother, times brother, divide sister. A plus B times C minus D means A is father of B, B is brother of C, and C is mother of D. So A is D's maternal grandfather, because the link passes through D's mother.
Memory trick: Last person first, one line at a time, mark the gender.
UGC traps. Words like child, sibling, cousin and spouse do not tell gender. If X is the child of Y, and Y is Z's brother, X is Z's nephew or niece, and you cannot decide which. Only son means no other son, but daughters may exist. And never guess gender from a name.`,
  hi: `पहले reasoning की बात करते हैं। चार types याद रखिए। Deductive reasoning general से particular की तरफ जाती है, और conclusion certain होता है। सभी CAs ने articleship की है, Ravi एक CA है, तो Ravi ने articleship की है। Inductive reasoning particular cases से general rule बनाती है, और conclusion सिर्फ probable होता है। 8 10 की local लगातार पाँच Monday late आई, तो वह हमेशा Monday को late आती है। एक Monday time पर आई, तो rule टूट गया। Abductive reasoning यानी best explanation का अंदाज़ा। सड़क गीली है, तो शायद बारिश हुई। Analogical reasoning similar cases की तुलना करती है, pen is to writer as scalpel is to surgeon.
अब blood relations. इन्हें कभी दिमाग में solve मत कीजिए। Family tree बनाइए। Male के लिए plus, female के लिए minus, और gender पता न हो तो question mark. हर generation एक row में रखिए। सबसे ऊपर दादा दादी, फिर माता पिता, बीच में आपकी generation, नीचे बच्चे।
Golden rule: sentence के आखिरी व्यक्ति से शुरू कीजिए और पीछे की तरफ आइए। Photo दिखाकर Arjun कहता है, she is the daughter of the only son of my grandfather. Grandfather से शुरू कीजिए। उनका only son Arjun के पिता हैं। पिता की बेटी Arjun की बहन है। हो गया।
Coded questions में plus का मतलब father, minus mother, times brother, divide sister हो सकता है। A plus B times C minus D का मतलब, A, B के father हैं, B, C का brother है, और C, D की mother है। तो A, D के maternal grandfather यानी नाना हैं, क्योंकि रिश्ता D की माँ से होकर जाता है।
Memory trick: Last person first, एक line एक बार में, gender mark कीजिए।
UGC traps. Child, sibling, cousin और spouse जैसे words gender नहीं बताते। अगर X, Y का child है और Y, Z का brother है, तो X, Z का nephew या niece है, और तय नहीं कर सकते कौन। Only son का मतलब और कोई बेटा नहीं, लेकिन बेटियाँ हो सकती हैं। और नाम देखकर gender guess मत कीजिए।`
});

NEW('p1u5', { h: 'Ratio, proportion, averages and fractions', hy: 1, html: `
<div class="mini-grid"><div><b>Ratio a : b</b>a/b; compares two quantities of the same kind</div><div><b>Proportion</b>a : b = c : d ⇔ ad = bc</div><div><b>Fourth proportional</b>of a, b, c = bc/a</div><div><b>Third proportional</b>of a, b = b²/a</div><div><b>Mean proportional</b>of a, b = √(ab)</div><div><b>Dividing in ratio</b>share = total × part / sum of parts</div></div>
<table><tr><th>Worked example</th><th>Answer</th></tr>
<tr><td>Divide ₹1,200 among A, B, C in 2 : 3 : 5</td><td>240, 360, 600 (sum of parts 10)</td></tr>
<tr><td>a : b = 2 : 3 and b : c = 4 : 5. Find a : b : c</td><td>Make b equal: 8 : 12 and 12 : 15 → <b>8 : 12 : 15</b></td></tr>
<tr><td>Fourth proportional of 4, 6, 10</td><td>6 × 10/4 = 15</td></tr>
<tr><td>Mean proportional of 4 and 9; third proportional of 4 and 6</td><td>√36 = 6; 36/4 = 9</td></tr>
<tr><td>Ages A : B = 3 : 5; after 6 years 2 : 3</td><td>(3x+6)/(5x+6) = 2/3 → x = 6 → A 18, B 30</td></tr></table>

<div class="box tip"><b>Averages</b><p>Average = sum ÷ count. Sum = average × count – most questions are solved with this one line.</p></div>
<table><tr><th>Question</th><th>Working</th></tr>
<tr><td>Average of 5 numbers is 20; one removed, average of rest is 18. Removed number?</td><td>100 − 72 = <b>28</b></td></tr>
<tr><td>Batter's average 40 after 10 innings; scores 95 in the 11th. New average?</td><td>(400 + 95)/11 = <b>45</b></td></tr>
<tr><td>Average weight of 8 people rises by 2.5 kg when a 65 kg person is replaced. New person?</td><td>65 + 8 × 2.5 = <b>85 kg</b></td></tr>
<tr><td>2nd number = 2 × 1st = 3 × 3rd; average 55 (Dec 2025)</td><td>x + 2x + 2x/3 = 165 → x = 45 → largest <b>90</b></td></tr></table>
<p class="small">Average of first n natural numbers = (n + 1)/2. Average speed for equal distances = 2xy/(x + y), not (x + y)/2.</p>

<div class="box pyq"><b>Fractions – ordering (Dec 2025)</b><p>Arrange 2/5, 3/8, 5/13, 6/11, 4/8 in descending order. Decimals: 0.400, 0.375, 0.385, 0.545, 0.500 → <b>6/11 > 4/8 > 2/5 > 5/13 > 3/8</b> (D, E, A, C, B).</p></div>
<div class="box trick"><b>Cross-multiplication shortcut</b><p>To compare a/b and c/d, compare a × d with b × c. 2/5 vs 5/13: 26 vs 25 → 2/5 is bigger. 5/13 vs 3/8: 40 vs 39 → 5/13 is bigger. Also: fractions just above ½ (6/11) beat ½; fractions below ½ (5/13, 3/8) lose.</p></div>
<table><tr><th>Fraction</th><th>%</th><th>Fraction</th><th>%</th></tr>
<tr><td>1/2</td><td>50</td><td>1/7</td><td>14.29</td></tr>
<tr><td>1/3</td><td>33.33</td><td>1/8</td><td>12.5</td></tr>
<tr><td>1/4</td><td>25</td><td>1/9</td><td>11.11</td></tr>
<tr><td>1/5</td><td>20</td><td>1/11</td><td>9.09</td></tr>
<tr><td>1/6</td><td>16.67</td><td>1/12</td><td>8.33</td></tr></table>
<div class="box tip"><b>Percent rules that save time</b><p>Successive change a% then b%: net = a + b + ab/100 (+20 then −20 → −4%). If price rises r%, cut consumption by r/(100 + r) × 100 to keep spending same (25% rise → 20% cut). Telescoping: 1/(n(n+1)) = 1/n − 1/(n+1), so 1/(5×6) + … + 1/(24×25) = 1/5 − 1/25 = 4/25 (Dec 2025).</p></div>
`}, {
  ex: [
    ['Ratio in a partnership firm', 'Three friends start a tea franchise investing ₹2 lakh, ₹3 lakh and ₹5 lakh, i.e. 2 : 3 : 5. A first-year profit of ₹1,20,000 is shared 24,000, 36,000 and 60,000. Each share = total × own part ÷ 10.'],
    ['Average marks in a class test', 'Five friends average 20 marks. One leaves the group and the other four average 18. Total before = 100, total after = 72, so the friend who left had 28. Always convert averages to totals.'],
    ['Comparing fractions at a sale', 'Shop A gives 3 items free on 8, shop B 5 free on 13. Which gives more? 3/8 vs 5/13: cross-multiply 3 × 13 = 39 and 8 × 5 = 40, so 5/13 is the better deal, just barely.']
  ],
  w: [
    ['Ratio', 'Comparison of two quantities of the same kind by division.'],
    ['Proportion', 'Equality of two ratios.'],
    ['Mean proportional', 'The number x such that a : x = x : b; equals √(ab).'],
    ['Fourth proportional', 'The number d such that a : b = c : d.'],
    ['Numerator / denominator', 'Top and bottom numbers of a fraction.'],
    ['Cross-multiplication', 'Comparing a/b and c/d by comparing a × d and b × c.'],
    ['Telescoping series', 'A sum where middle terms cancel, leaving only first and last.'],
    ['Weighted average', 'Average where each value counts according to its weight or frequency.']
  ],
  en: `Let me make ratio, averages and fractions very easy. Start with ratio. A ratio just compares two things of the same kind. If three friends invest 2 lakh, 3 lakh and 5 lakh, the ratio is 2 is to 3 is to 5. To share a profit of 1 lakh 20 thousand, add the parts, which gives 10, and each person gets total times his part divided by 10. So 24 thousand, 36 thousand and 60 thousand.
To join two ratios, make the common term equal. If a is to b is 2 is to 3, and b is to c is 4 is to 5, make b equal to 12 in both. You get 8 is to 12 is to 15.
Proportion means two ratios are equal, and the product of the extremes equals the product of the means. The mean proportional of 4 and 9 is the square root of 36, which is 6.
Now averages. One line solves almost everything. Sum equals average times count. Five numbers average 20, so the sum is 100. After removing one, four numbers average 18, so the sum is 72. The removed number is 28. A batter averaging 40 in 10 innings has 400 runs. Add 95 and divide by 11, the new average is 45.
Fractions. In December 2025, UGC asked to arrange two by five, three by eight, five by thirteen, six by eleven and four by eight. Convert to decimals, or cross multiply. To compare two by five with five by thirteen, multiply two into thirteen, 26, and five into five, 25. 26 is bigger, so two by five is bigger. The order is six by eleven, four by eight, two by five, five by thirteen, three by eight.
Memory trick: Half is the judge. Fractions above half beat those below half, then cross multiply only the close ones.
UGC trap: plus 20 percent and then minus 20 percent is not zero, it is a 4 percent loss. And average speed for equal distances is 2 x y by x plus y, never the simple average.`,
  hi: `Ratio, averages और fractions को बहुत आसान बनाते हैं। पहले ratio. Ratio बस एक ही तरह की दो चीज़ों की तुलना है। अगर तीन दोस्त 2 lakh, 3 lakh और 5 lakh लगाते हैं, तो ratio है 2 is to 3 is to 5. 1 lakh 20 हज़ार का profit बाँटना है, तो parts जोड़िए, 10 हुए, और हर एक को total गुणा उसका part भाग 10 मिलेगा। यानी 24 हज़ार, 36 हज़ार और 60 हज़ार।
दो ratios जोड़ने के लिए common term बराबर कीजिए। a is to b, 2 is to 3, और b is to c, 4 is to 5 है, तो दोनों में b को 12 बनाइए। मिलेगा 8 is to 12 is to 15.
Proportion यानी दो ratios बराबर हैं, और extremes का product, means के product के बराबर होता है। 4 और 9 का mean proportional है 36 का square root, यानी 6.
अब averages. एक line से लगभग सब solve होता है। Sum बराबर average गुणा count. पाँच numbers का average 20, तो sum 100. एक हटाने के बाद चार का average 18, तो sum 72. हटाया गया number 28. एक batter का 10 innings में average 40 है, यानी 400 runs. 95 जोड़िए और 11 से भाग दीजिए, नया average 45.
Fractions. December 2025 में UGC ने पूछा, two by five, three by eight, five by thirteen, six by eleven और four by eight को descending order में लगाइए। Decimal में बदलिए, या cross multiply कीजिए। Two by five और five by thirteen की तुलना के लिए, दो गुणा तेरह, 26, और पाँच गुणा पाँच, 25. 26 बड़ा है, तो two by five बड़ा है। Order है six by eleven, four by eight, two by five, five by thirteen, three by eight.
Memory trick: Half is the judge. आधे से ऊपर वाले fractions आधे से नीचे वालों से बड़े, फिर सिर्फ करीबी fractions को cross multiply कीजिए।
UGC trap: पहले plus 20 percent और फिर minus 20 percent का मतलब zero नहीं, 4 percent का loss है। और equal distances पर average speed होती है 2 x y by x plus y, simple average कभी नहीं।`
});

NEW('p1u5', { h: 'Profit, loss, discount and discounting (worked examples)', hy: 1, html: `
<div class="formula">Profit = SP − CP · Profit % = Profit/CP × 100 · Loss % = Loss/CP × 100<br>SP = CP × (100 + P%)/100 · CP = SP × 100/(100 + P%)<br>Discount is on <b>Marked Price</b>: SP = MP × (100 − D%)/100</div>
<table><tr><th>Question</th><th>Working</th><th>Answer</th></tr>
<tr><td>CP ₹800, SP ₹1,000</td><td>200/800 × 100</td><td>25% profit</td></tr>
<tr><td>CP ₹500, SP ₹450</td><td>50/500 × 100</td><td>10% loss</td></tr>
<tr><td>SP ₹1,150 at 15% profit. CP?</td><td>1,150 × 100/115</td><td>₹1,000</td></tr>
<tr><td>MP ₹1,200, discount 15%, CP ₹850</td><td>SP = 1,020; profit 170/850</td><td>20% profit</td></tr>
<tr><td>SP of 12 items = CP of 15 items</td><td>(15 − 12)/12 × 100</td><td>25% profit</td></tr>
<tr><td>Shopkeeper uses 900 g weight for 1 kg, sells at CP</td><td>100/900 × 100</td><td>11.11% gain</td></tr></table>
<div class="box pyq"><b>Successive discounts (Jun 2024)</b><p>Three discounts of 30% each: pay 0.7 × 0.7 × 0.7 = 0.343 of MP → single equivalent discount = <b>65.7%</b>. Two discounts a% and b%: a + b − ab/100 (20% and 10% → 28%).</p></div>
<div class="box trap"><b>Classic trap: same SP, x% profit on one and x% loss on the other</b><p>Always a net <b>loss</b> of x²/100 %. Two phones each sold at ₹990, one at 10% profit (CP 900) and one at 10% loss (CP 1,100): total CP 2,000, total SP 1,980 → loss 20 = <b>1%</b>.</p></div>
<div class="box tip"><b>Mark-up for a target profit after discount</b><p>To earn 20% profit after giving 10% discount: MP = CP × 1.2/0.9 = 1.333 CP → mark up <b>33.33%</b> above cost.</p></div>
<p><b>Discounting (present value) – simple interest basis</b></p>
<div class="mini-grid"><div><b>Present value (PV)</b>A ÷ (1 + RT/100)</div><div><b>True discount (TD)</b>A − PV = interest on PV</div><div><b>Banker's discount (BD)</b>SI on the face value A</div><div><b>Banker's gain (BG)</b>BD − TD = SI on TD</div></div>
<div class="box ex"><b>Example</b><p>₹1,100 due after 1 year at 10% SI. PV = 1,100/1.1 = ₹1,000; TD = ₹100; BD = 10% of 1,100 = ₹110; BG = 110 − 100 = ₹10 (= 10% of TD 100 ✔).</p></div>
<div class="box trap"><b>Remember</b><p>Profit/loss % is on <b>CP</b>; discount % is on <b>MP</b>. Never take % on SP unless the question says so.</p></div>
`}, {
  ex: [
    ['Sale at a mobile shop', 'A phone has a tag (MP) of ₹12,000. The shop gives 15% off, so you pay ₹10,200. The dealer bought it for ₹8,500, so he still makes ₹1,700 = 20% profit on cost. Discount is calculated on MP; profit on CP.'],
    ['The sabziwala\'s light weight', 'A vendor uses a 900 g weight but charges for 1 kg at cost price. He gives 900 g and gets the money for 1,000 g, gaining 100 on 900 = 11.11%. The gain is always calculated on what he actually gives.'],
    ['Discounting a post-dated cheque', 'A trader holds a bill for ₹1,100 payable after a year. If money earns 10%, that bill is worth only ₹1,000 today (present value); the ₹100 difference is true discount. A bank discounting it charges 10% on the full ₹1,100 = ₹110, so the bank gains ₹10.']
  ],
  w: [
    ['Cost price (CP)', 'The price at which an item is bought.'],
    ['Selling price (SP)', 'The price at which an item is sold.'],
    ['Marked price (MP)', 'The list or tag price before discount.'],
    ['Mark-up', 'The percentage by which MP is set above CP.'],
    ['Successive discount', 'Discounts applied one after another on the reduced price.'],
    ['Present value', 'Today\'s worth of money due in the future.'],
    ['True discount', 'Difference between the amount due and its present value.'],
    ['Banker\'s discount', 'Simple interest on the face value of a bill for the remaining period.'],
    ['Banker\'s gain', 'Banker\'s discount minus true discount.']
  ],
  en: `Profit and loss is the most practical maths you will ever learn, because every shop runs on it. Three prices to remember. Cost price, what the shopkeeper paid. Selling price, what you pay him. And marked price, the price on the tag.
Golden rule. Profit and loss percent are always on cost price. Discount percent is always on marked price. Mix these up and you lose marks.
Example. A dealer buys a phone for 8,500 rupees. The tag says 12,000. He gives 15 percent off, so you pay 10,200. His profit is 1,700 on a cost of 8,500, which is 20 percent.
Going backwards. If selling price is 1,150 at 15 percent profit, then cost price is 1,150 into 100 by 115, which is 1,000 rupees.
Successive discounts never just add. Twenty percent and then ten percent is not 30 percent. Multiply: 0.8 into 0.9 is 0.72, so the real discount is 28 percent. In June 2024, UGC asked three discounts of 30 percent each. 0.7 into 0.7 into 0.7 is 0.343, so the single discount is 65.7 percent.
Now the famous trap. Two phones sold at the same price, one at 10 percent profit and the other at 10 percent loss. Most people say no profit, no loss. Wrong. It is always a loss of x square by 100, so here 1 percent. Check: cost prices 900 and 1,100, total 2,000, sales 1,980, loss 20.
The dishonest sabziwala using a 900 gram weight for one kilo gains 100 on 900, that is 11.11 percent.
Finally, discounting. Money due in future is worth less today. 1,100 rupees due after a year at 10 percent is worth 1,000 today. The 100 is true discount. A bank charges interest on the full 1,100, that is 110, called banker's discount. The extra 10 is banker's gain.
Memory trick: C for Cost, C for profit Calculation. M for Marked, M for Minus discount.
UGC trap: same selling price with equal profit and loss percent always means a loss.`,
  hi: `Profit and loss सबसे practical maths है, क्योंकि हर दुकान इसी पर चलती है। तीन prices याद रखिए। Cost price, जो दुकानदार ने चुकाया। Selling price, जो आप उसे देते हैं। और marked price, जो tag पर लिखा है।
Golden rule. Profit और loss percent हमेशा cost price पर। Discount percent हमेशा marked price पर। इन्हें mix किया तो marks गए।
Example. Dealer ने phone 8,500 rupees में खरीदा। Tag पर 12,000 लिखा है। वह 15 percent off देता है, तो आप 10,200 देते हैं। उसका profit 1,700 है, 8,500 के cost पर, यानी 20 percent.
उल्टा calculation. अगर selling price 1,150 है 15 percent profit पर, तो cost price है 1,150 गुणा 100 भाग 115, यानी 1,000 rupees.
Successive discounts कभी सीधे नहीं जुड़ते। पहले 20 percent और फिर 10 percent, कुल 30 percent नहीं है। Multiply कीजिए, 0.8 गुणा 0.9 है 0.72, तो असली discount 28 percent. June 2024 में UGC ने पूछा, तीन बार 30 percent discount. 0.7 गुणा 0.7 गुणा 0.7 है 0.343, तो single discount 65.7 percent.
अब famous trap. दो phones एक ही price पर बिके, एक पर 10 percent profit, दूसरे पर 10 percent loss. ज़्यादातर लोग कहते हैं no profit no loss. गलत। हमेशा loss होता है, x square by 100, यानी यहाँ 1 percent. Check: cost prices 900 और 1,100, total 2,000, sales 1,980, loss 20.
बेईमान सब्ज़ीवाला जो एक kilo की जगह 900 gram का बाट इस्तेमाल करता है, वह 900 पर 100 कमाता है, यानी 11.11 percent.
आखिर में discounting. भविष्य में मिलने वाले पैसे की आज कीमत कम होती है। एक साल बाद मिलने वाले 1,100 rupees, 10 percent पर, आज 1,000 के बराबर हैं। यह 100 true discount है। Bank पूरे 1,100 पर interest लेता है, यानी 110, इसे banker's discount कहते हैं। Extra 10 है banker's gain.
Memory trick: C for Cost, C for profit Calculation. M for Marked, M for Minus discount.
UGC trap: same selling price पर बराबर profit और loss percent का मतलब हमेशा loss है।`
});

NEW('p1u5', { h: 'Mixed coding patterns (GERMANY → 9, 7, 20… and more)', hy: 1, html: `
<p>First write the alphabet positions: <b>A1 B2 C3 D4 E5 F6 G7 H8 I9 J10 K11 L12 M13 N14 O15 P16 Q17 R18 S19 T20 U21 V22 W23 X24 Y25 Z26</b>. Trick for positions: <b>EJOTY</b> = 5, 10, 15, 20, 25.</p>
<div class="box pyq"><b>Jun 2025 – letters to numbers</b><p>GERMANY → 9, 7, 20, 15, 3, 16, 27. Positions G7 E5 R18 M13 A1 N14 Y25 → each code = <b>position + 2</b> (note Y gives 27: the number simply goes beyond 26, it does not wrap round). FRANCE: F6 R18 A1 N14 C3 E5 → <b>8, 20, 3, 16, 5, 7</b>.</p></div>
<table><tr><th>Pattern</th><th>Rule</th><th>Example</th></tr>
<tr><td>Fixed shift</td><td>Each letter ± k</td><td>HELLO → IFMMP (+1)</td></tr>
<tr><td>Alternate shift</td><td>+3, −3, +3… (Jun 2024)</td><td>STORK → VQRON; TIRED → WFUBG</td></tr>
<tr><td>Opposite letter</td><td>position → 27 − position</td><td>CAT → XZG; MILK → NROP</td></tr>
<tr><td>Reverse + shift</td><td>Write word backwards, then +1</td><td>PEN → NEP → OFQ</td></tr>
<tr><td>Position + k (numbers)</td><td>Letter → its position + k</td><td>GERMANY → 9, 7, 20… (k = 2)</td></tr>
<tr><td>Sum of positions</td><td>Word → one total</td><td>CAT = 3+1+20 = 24; DOG = 26</td></tr>
<tr><td>Squares of positions</td><td>Letter → n²</td><td>ACE → 1, 9, 25</td></tr></table>
<div class="box ex"><b>Letter-to-digit substitution</b><p>If ROSE = 6821, CHAIR = 73456, PREACH = 961473, then SEARCH = ? Match letter by letter: R6 O8 S2 E1 C7 H3 A4 I5 P9 → S2 E1 A4 R6 C7 H3 = <b>214673</b>. Check every letter is used consistently across words.</p></div>
<div class="box ex"><b>Word substitution</b><p>If sky is called sea, sea is called water, water is called air and air is called cloud, what do we drink? We drink water, and water is called <b>air</b>. Answer the code name, not the real name.</p></div>
<div class="flow"><div>Write positions under both word and code</div><div>Find the difference letter by letter</div><div>Look for fixed / alternate / reverse / opposite</div><div>Test the rule on ALL letters</div><div>Apply to the new word</div></div>
<div class="box trap"><b>Traps</b><p>Check the rule on every letter, not just the first two. If the code is longer or shorter than the word, think sum, square or grouping. If numbers exceed 26 (like 27), it is a "+k" number code, not a letter wrap.</p></div>
`}, {
  ex: [
    ['OTP-style number code', 'Imagine your bank turns your name into numbers by "position + 2", as in the GERMANY question. RAVI = R18 A1 V22 I9 → 20, 3, 24, 11. Once you know the rule, any word can be coded in seconds.'],
    ['Locker code with opposite letters', 'A hostel student writes her locker code as the opposite letters of "MILK" so roommates cannot read it: M→N, I→R, L→O, K→P gives NROP. Since pairs add to 27, decoding is the same operation done again.'],
    ['Nicknames in a family = word substitution', 'In a joint family, Grandpa is called "Bauji", Bauji\'s son is called "Bade Papa", and so on. If asked "what do you call Grandpa in this family?", you answer "Bauji", the code name. UGC word-substitution questions work exactly the same way.']
  ],
  w: [
    ['Code', 'The changed form of a word produced by a rule.'],
    ['Shift', 'Moving each letter forward or backward by a fixed number of places.'],
    ['Opposite letter', 'The letter at position 27 minus the original position (A↔Z).'],
    ['Substitution', 'Replacing a letter or word by another fixed letter, digit or word.'],
    ['Reverse order', 'Writing a word from the last letter to the first.'],
    ['EJOTY', 'Memory aid: E, J, O, T, Y are positions 5, 10, 15, 20, 25.'],
    ['Consistent rule', 'A rule that works for every letter, not just some.']
  ],
  en: `Coding decoding looks like a puzzle, but it is really just a rule hunt. Step one, always write the alphabet positions. A is 1, B is 2, up to Z is 26. Use the trick E J O T Y. E is 5, J is 10, O is 15, T is 20, Y is 25. From these anchors you can find any letter in a second.
Now the June 2025 question. GERMANY is coded as 9, 7, 20, 15, 3, 16, 27. Write the positions of GERMANY: G 7, E 5, R 18, M 13, A 1, N 14, Y 25. Compare: 7 became 9, 5 became 7, 18 became 20. Every number is position plus 2. Y is 25, plus 2 is 27. Notice it goes beyond 26, so this is a number code and nothing wraps around. Now FRANCE: F 6, R 18, A 1, N 14, C 3, E 5. Add 2 to each, and you get 8, 20, 3, 16, 5, 7. That is the answer.
Other common patterns. A fixed shift, like HELLO becoming IFMMP, plus one. An alternate shift, like STORK becoming VQRON, plus three, minus three. The opposite letter rule, where A pairs with Z and the two positions add to 27, so CAT becomes XZG. Reverse and shift, where PEN is written backwards as NEP and then each letter moves one step to give OFQ. And sum of positions, where CAT equals 3 plus 1 plus 20, which is 24.
In substitution codes, match letter by letter across words. If ROSE is 6821 and CHAIR is 73456, then R is 6, and so on.
In word substitution, answer with the code word. If water is called air, then we drink air.
Memory trick: Write, Compare, Test all, Apply. W C T A.
UGC trap: never decide the rule from the first two letters. Test it on every letter, because many options are built to fit only the first few.`,
  hi: `Coding decoding puzzle जैसा लगता है, लेकिन असल में यह बस एक rule ढूँढने का खेल है। Step one, हमेशा alphabet positions लिखिए। A है 1, B है 2, Z तक 26. Trick याद रखिए, E J O T Y. E है 5, J है 10, O है 15, T है 20, Y है 25. इन anchors से कोई भी letter एक second में मिल जाता है।
अब June 2025 का question. GERMANY को code किया गया 9, 7, 20, 15, 3, 16, 27. GERMANY की positions लिखिए: G 7, E 5, R 18, M 13, A 1, N 14, Y 25. Compare कीजिए: 7 बना 9, 5 बना 7, 18 बना 20. हर number है position plus 2. Y है 25, plus 2 हुआ 27. ध्यान दीजिए, यह 26 से आगे चला गया, यानी यह number code है और कुछ wrap नहीं होता। अब FRANCE: F 6, R 18, A 1, N 14, C 3, E 5. हर एक में 2 जोड़िए, मिलेगा 8, 20, 3, 16, 5, 7. यही answer है।
दूसरे common patterns. Fixed shift, जैसे HELLO बना IFMMP, plus one. Alternate shift, जैसे STORK बना VQRON, plus three, minus three. Opposite letter rule, जहाँ A की जोड़ी Z से है और दोनों positions का जोड़ 27 होता है, तो CAT बनता है XZG. Reverse and shift, जहाँ PEN को उल्टा लिखा NEP, फिर हर letter एक step आगे, तो OFQ. और sum of positions, जहाँ CAT बराबर 3 plus 1 plus 20, यानी 24.
Substitution codes में words के बीच letter by letter match कीजिए। अगर ROSE है 6821 और CHAIR है 73456, तो R है 6, और इसी तरह आगे।
Word substitution में code word से जवाब दीजिए। अगर water को air कहा जाता है, तो हम air पीते हैं।
Memory trick: Write, Compare, Test all, Apply. W C T A.
UGC trap: पहले दो letters देखकर rule तय मत कीजिए। हर letter पर test कीजिए, क्योंकि कई options ऐसे बनाए जाते हैं जो सिर्फ शुरू के letters पर fit होते हैं।`
});
