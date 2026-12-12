/* second-round gap sections for p2u5 (Business Statistics & Research Methods) */

NEW('p2u5', { h: 'Averages and dispersion: formulas with worked numbers', hy: 1, html: `
<p>The existing note lists properties. This section gives the <b>working formulas</b> UGC uses in numerical questions.</p>
<h4>Grouped data: median and mode</h4>
<div class="formula">Median = L + [(N/2 − cf) ÷ f] × h · Mode = L + [(f₁ − f₀) ÷ (2f₁ − f₀ − f₂)] × h</div>
<p class="small">L = lower limit of the median (or modal) class, cf = cumulative frequency before it, f = its frequency, h = class width; f₁ = modal class frequency, f₀ = class before, f₂ = class after.</p>
<table><tr><th>Class</th><th>f</th><th>cf</th></tr>
<tr><td>0–10</td><td>5</td><td>5</td></tr>
<tr><td>10–20</td><td>8</td><td>13</td></tr>
<tr><td>20–30</td><td>12</td><td>25</td></tr>
<tr><td>30–40</td><td>10</td><td>35</td></tr>
<tr><td>40–50</td><td>5</td><td>40</td></tr></table>
<div class="box ex"><b>Worked</b><p>N = 40, N/2 = 20 → median class 20–30. Median = 20 + (20 − 13)/12 × 10 = <b>25.83</b>. Modal class 20–30: Mode = 20 + (12 − 8)/(24 − 8 − 10) × 10 = 20 + 4/6 × 10 = <b>26.67</b>.</p></div>
<div class="formula">Empirical relation (moderately skewed data): Mode = 3 Median − 2 Mean</div>
<h4>Combined mean and combined SD</h4>
<div class="formula">x̄₁₂ = (n₁x̄₁ + n₂x̄₂)/(n₁ + n₂) · σ₁₂² = [n₁(σ₁² + d₁²) + n₂(σ₂² + d₂²)]/(n₁ + n₂), where d₁ = x̄₁ − x̄₁₂, d₂ = x̄₂ − x̄₁₂</div>
<div class="box ex"><b>Worked</b><p>40 boys: mean 60, SD 8. 60 girls: mean 70, SD 6. Combined mean = (2,400 + 4,200)/100 = <b>66</b>. d₁ = −6, d₂ = 4. σ² = [40(64 + 36) + 60(36 + 16)]/100 = (4,000 + 3,120)/100 = 71.2 → σ = <b>8.44</b>.</p></div>
<h4>GM, HM, weighted mean</h4>
<table><tr><th>Mean</th><th>Formula</th><th>Best for</th></tr>
<tr><td>Geometric</td><td>n-th root of the product</td><td>Growth rates, ratios, index numbers</td></tr>
<tr><td>Harmonic</td><td>n ÷ Σ(1/x)</td><td>Speeds over equal distance, price per unit with equal spend</td></tr>
<tr><td>Weighted</td><td>Σwx ÷ Σw</td><td>Items of unequal importance</td></tr></table>
<div class="mini-grid"><div><b>GM example</b>Growth 2× and 8× → GM = √16 = 4×</div><div><b>HM example</b>Go at 40 km/h, return at 60 km/h → average speed = 2/(1/40 + 1/60) = 48 km/h, not 50</div><div><b>Two numbers</b>GM² = AM × HM</div><div><b>Order</b>AM ≥ GM ≥ HM; equal only when all values are equal</div></div>
<div class="box pyq"><b>PYQ (Jun 2025)</b><p>AM = 30, GM = 24 → HM = 24²/30 = 576/30 = <b>19.2</b>.</p></div>
<h4>Quartiles, deciles, percentiles and spread</h4>
<table><tr><th>Measure</th><th>Formula / position</th></tr>
<tr><td>Q₁, Q₃ (ungrouped)</td><td>(n + 1)/4 th and 3(n + 1)/4 th item</td></tr>
<tr><td>Grouped Q₁</td><td>L + [(N/4 − cf)/f] × h (Q₃ uses 3N/4)</td></tr>
<tr><td>Coefficient of range</td><td>(L − S)/(L + S)</td></tr>
<tr><td>Coefficient of QD</td><td>(Q₃ − Q₁)/(Q₃ + Q₁)</td></tr>
<tr><td>Coefficient of MD</td><td>MD ÷ the average used (mean or median)</td></tr>
<tr><td>Variance rule</td><td>Var(aX + b) = a² Var(X): adding b changes nothing, multiplying by a multiplies SD by |a|</td></tr></table>
<div class="box pyq"><b>PYQ (Dec 2025)</b><p>Q₁ = 48, QD = 6 → Q₃ − Q₁ = 12 → Q₃ = 60. Symmetric → median = (48 + 60)/2 = <b>54</b>.</p></div>
<div class="box trick"><b>Normal distribution shortcuts</b><p>QD ≈ ⅔σ (exactly 0.6745σ) and MD ≈ ⅘σ (about 0.7979σ). So QD &lt; MD &lt; SD. Example: σ = 15 → QD ≈ 10, MD ≈ 12.</p></div>
<h4>Moments (link to skewness and kurtosis)</h4>
<div class="mini-grid"><div><b>μ₁</b>First central moment = 0 always</div><div><b>μ₂</b>= variance = μ₂′ − (μ₁′)²</div><div><b>μ₃</b>Sign shows direction of skewness</div><div><b>β₂ = μ₄/μ₂²</b>= 3 mesokurtic, &gt; 3 leptokurtic, &lt; 3 platykurtic; γ₂ = β₂ − 3</div></div>
<div class="box trap"><b>Trap</b><p>Average speed for equal distances is HM, not AM. Mode = 3 Median − 2 Mean (not 3 Mean − 2 Median). Coefficients (of range, QD, variation) are unit-free; absolute measures carry units.</p></div>` }, {
  ex: [
    ['Average speed on a trip to the village', 'You drive to your native village at 40 km per hour and come back on the same road at 60 km per hour. The average speed is not 50. Time matters: for 120 km each way you take 3 hours and 2 hours, so 240 km in 5 hours is 48 km per hour. That is the harmonic mean.'],
    ['Combined class average', 'Section A has 40 students with average 60 and Section B has 60 students with average 70. The school average is not 65, because B is bigger. Weighted by size it is 6,600 divided by 100, which is 66.'],
    ['Investment growth and the GM', 'An investment doubles in year one (factor 2) and grows 8 times in year two (factor 8), so it becomes 16 times in two years. The steady yearly factor that gives the same result is the GM, square root of 16, which is 4. The AM of 5 would wrongly give 25 times.']
  ],
  w: [
    ['Median class', 'The class in which the N/2-th item falls.'],
    ['Modal class', 'The class with the highest frequency.'],
    ['Empirical relation', 'An observed rule, not a proof: Mode = 3 Median − 2 Mean.'],
    ['Combined mean', 'Mean of two or more groups taken together, weighted by group size.'],
    ['Geometric mean', 'n-th root of the product of n values; used for rates of growth.'],
    ['Harmonic mean', 'Reciprocal of the mean of reciprocals; used for speeds and rates.'],
    ['Quartile deviation', 'Half the gap between the third and first quartile; also called semi-interquartile range.'],
    ['Central moment', 'Average of a power of deviations from the mean.'],
    ['Coefficient', 'A relative, unit-free measure used to compare groups.']
  ],
  en: `Today let us do the numbers that UGC actually asks. First, median and mode for grouped data. For the median, find N by two, locate the class where the cumulative frequency crosses it, and use L plus N by two minus cf, divided by f, times the class width. For the mode, take the class with the highest frequency, and use L plus f one minus f zero, divided by two f one minus f zero minus f two, times the width. If you remember that the mode formula compares the modal class with its two neighbours, you will never forget it.
Next, the empirical relation. Mode equals three median minus two mean. Three M D minus two mean. Do not flip it.
Combined mean is just a weighted average. Forty boys averaging sixty and sixty girls averaging seventy give sixty six, not sixty five, because the girls' group is bigger. For combined standard deviation, add each group's variance and the square of its distance from the combined mean, weight by size, and take the square root.
Now the three means. Geometric mean for growth rates. Harmonic mean for speeds over the same distance. Going at forty and returning at sixty gives forty eight, not fifty. And for any two numbers, GM squared equals AM times HM. A recent question gave AM thirty and GM twenty four, so HM is five hundred seventy six divided by thirty, which is nineteen point two.
For quartiles, if the distribution is symmetric, the median sits exactly between Q one and Q three. Q one forty eight and quartile deviation six gives Q three sixty, and median fifty four.
In a normal curve, quartile deviation is about two thirds of sigma and mean deviation about four fifths of sigma.
Finally, adding a constant does not change SD, but multiplying by a constant multiplies SD by that constant.
The trap: average speed is HM, and mode is three median minus two mean.`,
  hi: `आज वो numbers करते हैं जो UGC सच में पूछता है। पहले grouped data में median और mode। Median के लिए N by two निकालिए, वो class ढूंढिए जहां cumulative frequency इसे cross करती है, और formula लगाइए: L plus, N by two minus cf, divided by f, गुणा class width। Mode के लिए सबसे ज़्यादा frequency वाली class लीजिए, और formula: L plus, f one minus f zero, divided by two f one minus f zero minus f two, गुणा width। याद रखिए, mode formula modal class को उसके दोनों पड़ोसियों से compare करता है।
अब empirical relation। Mode बराबर three median minus two mean। इसे उल्टा मत कीजिए।
Combined mean बस weighted average है। चालीस boys का average साठ और साठ girls का average सत्तर, तो combined छियासठ होगा, पैंसठ नहीं, क्योंकि girls का group बड़ा है। Combined standard deviation में हर group का variance और combined mean से उसकी दूरी का square जोड़िए, size से weight कीजिए, और square root लीजिए।
अब तीन means। Geometric mean growth rates के लिए। Harmonic mean same distance पर speeds के लिए। चालीस पर जाना और साठ पर लौटना, average अड़तालीस, पचास नहीं। और किसी भी दो numbers के लिए GM का square बराबर AM गुणा HM। हाल का सवाल था AM तीस और GM चौबीस, तो HM है पांच सौ छिहत्तर divided by तीस, यानी उन्नीस दशमलव दो।
Quartiles में, अगर distribution symmetric है, तो median ठीक Q one और Q three के बीच होता है। Q one अड़तालीस और quartile deviation छह, तो Q three साठ और median चौवन।
Normal curve में quartile deviation लगभग sigma का दो तिहाई और mean deviation लगभग sigma का चार पंचमांश होता है।
आखिर में, constant जोड़ने से SD नहीं बदलता, पर constant से गुणा करने पर SD भी उसी से गुणा हो जाता है।
Trap: average speed HM है, और mode three median minus two mean है।`
});

NEW('p2u5', { h: 'Karl Pearson\'s r and regression lines: full worked example', hy: 1, html: `
<div class="formula">r = Σdxdy ÷ √(Σdx² × Σdy²) = Cov(X,Y) ÷ (σx σy) · byx = Σdxdy/Σdx² = r σy/σx · bxy = Σdxdy/Σdy² = r σx/σy</div>
<p class="small">dx = X − x̄ and dy = Y − ȳ (deviations from actual means).</p>
<h4>Five shops: advertising (X, ₹ thousand) and sales (Y, ₹ lakh)</h4>
<table><tr><th>X, Y</th><th>dx, dy</th><th>dx², dy²</th><th>dxdy</th></tr>
<tr><td>1, 2</td><td>−2, −2</td><td>4, 4</td><td>4</td></tr>
<tr><td>2, 4</td><td>−1, 0</td><td>1, 0</td><td>0</td></tr>
<tr><td>3, 5</td><td>0, 1</td><td>0, 1</td><td>0</td></tr>
<tr><td>4, 4</td><td>1, 0</td><td>1, 0</td><td>0</td></tr>
<tr><td>5, 5</td><td>2, 1</td><td>4, 1</td><td>2</td></tr>
<tr><td><b>Totals</b></td><td>x̄ = 3, ȳ = 4</td><td>10, 6</td><td>6</td></tr></table>
<div class="flow"><div>r<small>6/√60 = 0.775</small></div><div>byx<small>6/10 = 0.6</small></div><div>bxy<small>6/6 = 1</small></div><div>Check<small>√(0.6 × 1) = 0.775</small></div></div>
<div class="vs"><div><h4>Y on X (predict Y)</h4><p class="small">Y − 4 = 0.6(X − 3) → <b>Y = 2.2 + 0.6X</b>. At X = 6, Y = 5.8.</p></div><div><h4>X on Y (predict X)</h4><p class="small">X − 3 = 1(Y − 4) → <b>X = Y − 1</b>. At Y = 6, X = 5.</p></div></div>
<p>r² = 0.6: 60% of the variation in sales is explained by advertising.</p>
<h4>Which equation is which? (two lines given)</h4>
<div class="box ex"><b>Worked</b><p>Lines: x + 2y = 5 and 2x + 3y = 8. <b>Means</b>: solve together → x̄ = 1, ȳ = 2.<br>Try first as Y on X: y = 2.5 − 0.5x → byx = −0.5. Second as X on Y: x = 4 − 1.5y → bxy = −1.5. Product 0.75 ≤ 1 ✓. So r = −√0.75 = <b>−0.866</b> (negative, as both b's are negative).<br>The reverse guess gives bxy = −2 and byx = −2/3, product 1.33 &gt; 1 ✗, so it is rejected.</p></div>
<div class="mini-grid"><div><b>Angle between lines</b>r = ±1 → lines coincide; r = 0 → lines perpendicular (parallel to the axes)</div><div><b>Change of origin and scale</b>r is unaffected by both (sign flips only if one scale factor is negative); b's change with scale</div><div><b>Covariance</b>Cov = Σdxdy/n; here 6/5 = 1.2</div><div><b>Means</b>Both lines pass through (x̄, ȳ)</div></div>
<div class="box trap"><b>Trap</b><p>byx is the coefficient of X in the Y-on-X equation (Y = a + bX). Product of the two b's can never exceed 1. Correlation does not prove causation; regression is used for prediction and is not symmetric (Y on X ≠ X on Y).</p></div>` }, {
  ex: [
    ['Advertising and kirana sales', 'Five kirana shops spend 1 to 5 thousand rupees on local ads. Sales rise from 2 to 5 lakh rupees. The worked table gives r = 0.775, a strong positive link, and Y = 2.2 + 0.6X tells the owner that each extra thousand on ads goes with 0.6 lakh more sales, on average.'],
    ['Study hours and marks', 'If marks on Y depend on study hours on X, use Y on X to predict marks for 6 hours. To guess how many hours a student studied from her marks, use the other line, X on Y. Using the wrong line gives a wrong answer.'],
    ['Petrol price and bike trips', 'When petrol price goes up, weekend bike trips go down. Both regression coefficients are negative and so is r. The two signs always match.']
  ],
  w: [
    ['Deviation', 'Distance of a value from the mean, X minus x̄.'],
    ['Covariance', 'Average of the products of paired deviations; shows joint movement.'],
    ['Regression coefficient', 'Slope: change in one variable for a unit change in the other.'],
    ['byx', 'Slope of the line of Y on X; used to predict Y.'],
    ['bxy', 'Slope of the line of X on Y; used to predict X.'],
    ['Coefficient of determination', 'r squared; share of variation explained.'],
    ['Change of origin', 'Adding or subtracting a constant from every value.'],
    ['Change of scale', 'Multiplying or dividing every value by a constant.']
  ],
  en: `Let me walk you through one complete example, because UGC loves to give five pairs and ask for r or a regression line.
Five shops. Advertising X is one, two, three, four, five. Sales Y is two, four, five, four, five. Step one, find the means. X bar is three, Y bar is four. Step two, write deviations from the means. Step three, square them and multiply them pairwise. The totals are: sum of dx squared ten, sum of dy squared six, and sum of dx dy six.
Now r is six divided by the square root of ten times six, which is six divided by about seven point seven five, giving zero point seven seven five. Strong positive.
The slope of Y on X is sum dx dy divided by sum dx squared, so six by ten, zero point six. The slope of X on Y is six by six, one. Check: the square root of zero point six times one is again zero point seven seven five. This check is a lifesaver in the exam.
So the line of Y on X is Y minus four equals zero point six times X minus three, which simplifies to Y equals two point two plus zero point six X.
Second common question: two equations are given, and you must decide which is which. Solve them together to get the means. Then guess one as Y on X and the other as X on Y, find the two slopes, and multiply. If the product is not more than one, your guess is right. If it is more than one, swap. Then r is the square root of the product, with the common sign of the slopes.
Memory trick: the product of the b's can never cross one, because it equals r squared.
Also remember, r does not change with change of origin or scale, but regression coefficients change with scale.
The trap: correlation is not causation, and Y on X is not the same line as X on Y.`,
  hi: `चलिए एक complete example करते हैं, क्योंकि UGC पांच pairs देकर r या regression line पूछना पसंद करता है।
पांच दुकानें। Advertising X है एक, दो, तीन, चार, पांच। Sales Y है दो, चार, पांच, चार, पांच। Step one, means निकालिए। X bar तीन, Y bar चार। Step two, means से deviations लिखिए। Step three, उन्हें square कीजिए और pair में multiply कीजिए। Totals हैं: sum of dx square दस, sum of dy square छह, और sum of dx dy छह।
अब r है छह divided by square root of दस गुणा छह, यानी छह divided by लगभग सात दशमलव सात पांच, जो zero point सात सात पांच है। Strong positive।
Y on X का slope है sum dx dy divided by sum dx square, यानी छह by दस, zero point छह। X on Y का slope छह by छह, यानी एक। Check: zero point छह गुणा एक का square root फिर से zero point सात सात पांच। Exam में यह check जान बचाता है।
तो Y on X की line है Y minus चार बराबर zero point छह गुणा X minus तीन, यानी Y बराबर दो दशमलव दो plus zero point छह X।
दूसरा common सवाल: दो equations दी हैं, और बताना है कौन सी कौन है। दोनों को साथ solve कीजिए, means मिल जाएंगे। फिर एक को Y on X और दूसरी को X on Y मानिए, दोनों slopes निकालिए और multiply कीजिए। अगर product एक से ज़्यादा नहीं है, तो guess सही है। अगर ज़्यादा है, तो swap कीजिए। फिर r है product का square root, slopes के common sign के साथ।
Memory trick: b's का product कभी एक cross नहीं करता, क्योंकि वो r square के बराबर है।
यह भी याद रखिए, r change of origin या scale से नहीं बदलता, पर regression coefficients scale से बदलते हैं।
Trap: correlation causation नहीं है, और Y on X वाली line X on Y वाली line जैसी नहीं होती।`
});

NEW('p2u5', { h: 'Probability approaches, types of events and worked Bayes, binomial, Poisson', hy: 1, html: `
<h4>Four approaches to probability</h4>
<table><tr><th>Approach</th><th>Idea</th><th>Limitation</th></tr>
<tr><td>Classical (a priori), Laplace</td><td>Favourable ÷ total equally likely outcomes</td><td>Needs equally likely, finite outcomes</td></tr>
<tr><td>Relative frequency (empirical), von Mises</td><td>Limit of f/n over many trials</td><td>Needs repeatable trials</td></tr>
<tr><td>Subjective (personal)</td><td>Degree of belief of a person</td><td>Differs from person to person</td></tr>
<tr><td>Axiomatic, Kolmogorov (1933)</td><td>Built on three axioms</td><td>Does not say how to find the value</td></tr></table>
<div class="formula">Axioms: P(A) ≥ 0 · P(S) = 1 · If A, B mutually exclusive, P(A ∪ B) = P(A) + P(B)</div>
<h4>Types of events</h4>
<div class="mini-grid"><div><b>Mutually exclusive</b>Cannot happen together: P(A∩B) = 0</div><div><b>Exhaustive</b>Together cover the whole sample space</div><div><b>Equally likely</b>Same chance (head/tail of a fair coin)</div><div><b>Independent</b>P(A∩B) = P(A) × P(B)</div><div><b>Complementary</b>P(A′) = 1 − P(A)</div><div><b>Odds</b>Odds in favour a : b → P = a/(a + b)</div></div>
<div class="formula">Conditional: P(A|B) = P(A∩B)/P(B) · Multiplication: P(A∩B) = P(A) × P(B|A)</div>
<div class="box ex"><b>Bayes worked: two machines</b><p>Machine A makes 60% of bolts with 2% defective; machine B makes 40% with 5% defective. A bolt is found defective. Joint: A 0.6 × 0.02 = 0.012; B 0.4 × 0.05 = 0.020; total 0.032. Posterior: P(A|D) = 0.012/0.032 = <b>0.375</b>, P(B|D) = <b>0.625</b>. B is more likely to blame though it makes fewer bolts.</p></div>
<h4>Binomial: P(X = r) = ⁿCᵣ pʳ qⁿ⁻ʳ</h4>
<div class="box ex"><b>Worked</b><p>4 tosses of a fair coin, exactly 2 heads: ⁴C₂ (½)⁴ = 6/16 = <b>0.375</b>. Mean np = 2, variance npq = 1, SD = 1. Mean &gt; variance always (because q &lt; 1). Symmetric when p = ½; positively skewed when p &lt; ½.</p></div>
<h4>Poisson: P(X = r) = e⁻ᵐ mʳ / r!</h4>
<div class="box ex"><b>Worked</b><p>A helpline gets on average m = 2 calls a minute. P(no call) = e⁻² = <b>0.1353</b>; P(one call) = 2 × 0.1353 = <b>0.2707</b>. Mean = variance = 2. Used as a limit of binomial when n is large, p small and np = m (e.g. 1,000 items, p = 0.002 → m = 2).</p></div>
<div class="mini-grid"><div><b>Expected value</b>E(X) = Σ x·p(x); a ₹100 prize with chance 0.1 is worth ₹10 on average</div><div><b>Discrete vs continuous</b>Binomial and Poisson are discrete; normal is continuous</div><div><b>Binomial conditions</b>Fixed n, two outcomes, constant p, independent trials</div><div><b>Poisson parameter</b>Only one: m (or λ)</div></div>
<div class="box trap"><b>Trap</b><p>Mutually exclusive events (with non-zero probability) are NOT independent: if one happens the other cannot. Binomial variance npq is less than its mean; in Poisson they are equal. Odds 1 : 3 means P = 1/4, not 1/3.</p></div>` }, {
  ex: [
    ['Cricket toss and classical probability', 'Before an India match the coin toss has two equally likely outcomes, so P(India wins the toss) = 1/2. That is the classical approach. A bowler who has taken a wicket in 30 of his last 100 overs has an empirical, relative-frequency chance of 0.3 per over.'],
    ['Faulty phone chargers and Bayes', 'A shop buys 60 percent of chargers from supplier A (2 percent faulty) and 40 percent from B (5 percent faulty). A customer returns a faulty charger. Bayes says the chance it came from B is 0.625, so the shopkeeper should first complain to B.'],
    ['Helpline calls and Poisson', 'A bank helpline gets 2 calls a minute on average. The chance of a completely quiet minute is e to the power minus 2, about 13.5 percent. Rare, independent arrivals like this follow Poisson.']
  ],
  w: [
    ['A priori', 'Known before trying, from logic alone; the classical approach.'],
    ['Axiom', 'A basic rule accepted without proof.'],
    ['Sample space', 'The set of all possible outcomes of an experiment.'],
    ['Mutually exclusive', 'Events that cannot occur together.'],
    ['Exhaustive', 'Events that between them include every possible outcome.'],
    ['Conditional probability', 'Probability of A given that B has happened.'],
    ['Posterior probability', 'Revised probability after new evidence, found by Bayes.'],
    ['Odds', 'Ratio of chances for to chances against.'],
    ['Expected value', 'Long-run average outcome, sum of value times probability.']
  ],
  en: `The syllabus says probability approaches, so learn four names. Classical, also called a priori, from Laplace. You divide favourable outcomes by total equally likely outcomes, like one by two for a coin toss. Relative frequency, or empirical, linked to von Mises. You repeat the trial many times and see the proportion. Subjective, which is simply a person's degree of belief, like a fan saying India has a seventy percent chance. And axiomatic, from Kolmogorov in nineteen thirty three, built on three axioms: probability is never negative, the whole sample space has probability one, and for mutually exclusive events you can add.
Now types of events. Mutually exclusive means they cannot happen together. Independent means one does not affect the other, so you multiply. A very common trap: mutually exclusive events are not independent. If one happens, the other is impossible, so they clearly affect each other.
Odds in favour of one to three means a probability of one by four. Add the two parts for the denominator.
Bayes, with numbers. Machine A makes sixty percent of bolts, two percent faulty. Machine B makes forty percent, five percent faulty. Multiply each share by its fault rate: zero point zero one two and zero point zero two. Total zero point zero three two. Divide. The chance a faulty bolt came from B is zero point six two five. Prior times likelihood, then divide by the total. That is all Bayes is.
Binomial: four coin tosses, exactly two heads, is six by sixteen. Mean n p, variance n p q, so variance is always less than mean.
Poisson: rare events, one parameter m. Mean equals variance. Probability of zero is e to the minus m.
The trap again: in binomial mean is greater than variance, in Poisson they are equal.`,
  hi: `Syllabus में probability approaches लिखा है, तो चार नाम याद कीजिए। Classical, जिसे a priori भी कहते हैं, Laplace से। Favourable outcomes को total equally likely outcomes से divide करते हैं, जैसे coin toss में एक by दो। Relative frequency या empirical, von Mises से जुड़ा। Trial को बहुत बार repeat करके proportion देखते हैं। Subjective, यानी किसी व्यक्ति का degree of belief, जैसे कोई fan कहे India के जीतने का सत्तर percent chance है। और axiomatic, Kolmogorov, उन्नीस सौ तैंतीस, तीन axioms पर: probability कभी negative नहीं, पूरे sample space की probability एक, और mutually exclusive events को जोड़ सकते हैं।
अब events के types। Mutually exclusive मतलब साथ नहीं हो सकते। Independent मतलब एक दूसरे को affect नहीं करता, इसलिए multiply करते हैं। बहुत common trap: mutually exclusive events independent नहीं होते। एक हुआ तो दूसरा impossible, तो वो साफ़ एक दूसरे को affect करते हैं।
Odds in favour एक अनुपात तीन मतलब probability एक by चार। Denominator के लिए दोनों parts जोड़िए।
Bayes, numbers के साथ। Machine A साठ percent bolts बनाती है, दो percent faulty। Machine B चालीस percent, पांच percent faulty। हर share को उसके fault rate से गुणा कीजिए: zero point zero एक दो और zero point zero दो। Total zero point zero तीन दो। Divide कीजिए। Faulty bolt के B से आने का chance zero point छह दो पांच। Prior गुणा likelihood, फिर total से divide। Bayes बस इतना ही है।
Binomial: चार coin tosses में exactly दो heads, छह by सोलह। Mean n p, variance n p q, तो variance हमेशा mean से कम।
Poisson: rare events, एक ही parameter m। Mean बराबर variance। Zero की probability e to the minus m।
Trap फिर से: binomial में mean variance से बड़ा, Poisson में दोनों बराबर।`
});

NEW('p2u5', { h: 'Z, t and F tests: step-by-step procedures with worked numbers', hy: 1, html: `
<h4>Critical values to memorise</h4>
<table><tr><th>α</th><th>Two-tailed Z</th><th>One-tailed Z</th></tr>
<tr><td>10%</td><td>±1.645</td><td>1.28</td></tr>
<tr><td>5%</td><td>±1.96</td><td>1.645</td></tr>
<tr><td>1%</td><td>±2.576</td><td>2.33</td></tr></table>
<p class="small">H₁: μ ≠ μ₀ → two-tailed. H₁: μ &gt; μ₀ → right tail. H₁: μ &lt; μ₀ → left tail. Decision: reject H₀ if |calculated| &gt; critical, or if p-value &lt; α.</p>
<div class="box pyq"><b>PYQ (Jun 2024)</b><p>H₁: μ₁ &gt; μ₂, α = 0.10, large n → right-tailed → reject if <b>Z &gt; 1.28</b>.</p></div>
<h4>1. Z test for a mean (large sample or σ known)</h4>
<div class="box ex"><b>Worked</b><p>A biscuit packet claims 500 g. n = 64, x̄ = 495, σ = 16. SE = 16/8 = 2. Z = (495 − 500)/2 = <b>−2.5</b>. |Z| &gt; 1.96 → reject H₀ at 5%: packets are underweight.</p></div>
<h4>2. Z test for a proportion</h4>
<div class="box ex"><b>Worked</b><p>Claim: 50% of users prefer UPI. n = 400, sample proportion 0.56. SE = √(0.5 × 0.5/400) = 0.025. Z = 0.06/0.025 = <b>2.4</b> &gt; 1.96 → reject H₀.</p></div>
<h4>3. One-sample t (small n, σ unknown)</h4>
<div class="formula">t = (x̄ − μ)/(s/√n), s uses (n − 1), df = n − 1</div>
<div class="box ex"><b>Worked</b><p>n = 10, x̄ = 52, s = 3, μ₀ = 50. t = 2/(3/√10) = 2/0.949 = <b>2.11</b>. Table t at df 9, 5% two-tailed = 2.262 → 2.11 &lt; 2.262 → do not reject H₀.</p></div>
<h4>4. Two independent samples t (pooled)</h4>
<div class="formula">s² = [(n₁ − 1)s₁² + (n₂ − 1)s₂²]/(n₁ + n₂ − 2) · t = (x̄₁ − x̄₂)/[s√(1/n₁ + 1/n₂)] · df = n₁ + n₂ − 2</div>
<div class="box ex"><b>Worked</b><p>Method A: n = 10, mean 25, s² = 9. Method B: n = 10, mean 22, s² = 7. Pooled s² = (81 + 63)/18 = 8 → s = 2.83. SE = 2.83 × √0.2 = 1.265. t = 3/1.265 = <b>2.37</b> &gt; 2.101 (df 18) → reject H₀.</p></div>
<h4>5. Paired t (same people before and after)</h4>
<div class="formula">t = d̄/(s_d/√n), df = n − 1</div>
<div class="box ex"><b>Worked</b><p>Score gains of 5 trainees: 2, 3, 1, 4, 0. d̄ = 2; Σ(d − d̄)² = 10 → s_d = √(10/4) = 1.58. t = 2/(1.58/2.236) = <b>2.83</b> &gt; 2.776 (df 4) → training works.</p></div>
<h4>6. F test for equality of two variances</h4>
<div class="formula">F = larger s² ÷ smaller s², df = (n₁ − 1, n₂ − 1)</div>
<div class="box ex"><b>Worked</b><p>s₁² = 18 (n₁ = 11), s₂² = 8 (n₂ = 9). F = <b>2.25</b>. Table F(10, 8) at 5% ≈ 3.35 → do not reject: variances equal. (This check comes before a pooled t test.)</p></div>
<h4>Degrees of freedom cheat-sheet</h4>
<table><tr><th>Test</th><th>df</th></tr>
<tr><td>One-sample / paired t</td><td>n − 1</td></tr>
<tr><td>Two-sample t</td><td>n₁ + n₂ − 2</td></tr>
<tr><td>Significance of r</td><td>n − 2</td></tr>
<tr><td>F (variances)</td><td>(n₁ − 1, n₂ − 1)</td></tr>
<tr><td>ANOVA</td><td>between k − 1; within N − k</td></tr>
<tr><td>Chi-square contingency</td><td>(r − 1)(c − 1)</td></tr>
<tr><td>Chi-square goodness of fit</td><td>k − 1 − parameters estimated</td></tr></table>
<div class="box trap"><b>Trap</b><p>t is used when σ is unknown and n is small (often n &lt; 30); t has fatter tails, so its critical value is larger than Z and approaches Z as df rises. t was given by W. S. Gosset under the pen-name "Student". F ≥ 0 always; putting the larger variance on top makes F ≥ 1. "Do not reject" is the correct wording, not "prove H₀".</p></div>` }, {
  ex: [
    ['Underweight biscuit packets', 'A consumer forum weighs 64 packets of a brand that says 500 grams. The average is 495 grams with SD 16. Z comes to minus 2.5, beyond minus 1.96, so the forum has statistical proof that packets are underfilled.'],
    ['Coaching before and after', 'Five students take a mock test, join a crash course, and take another mock. Because the same students are tested twice, we use the paired t test on their score gains, not the two-sample t test.'],
    ['Two delivery apps', 'Delivery times of 10 orders from app A average 25 minutes and of 10 orders from app B average 22 minutes. First an F test checks that the spreads are similar; then a pooled t test says the 3-minute gap is significant.']
  ],
  w: [
    ['Critical value', 'Table value that marks the edge of the rejection region.'],
    ['One-tailed test', 'Rejection region on only one side, when H₁ has a direction.'],
    ['p-value', 'Smallest α at which H₀ would be rejected for the given data.'],
    ['Degrees of freedom', 'Number of values free to vary after constraints are fixed.'],
    ['Pooled variance', 'A combined estimate of variance from two samples.'],
    ['Paired samples', 'Two sets of readings on the same units, like before and after.'],
    ['Variance ratio', 'The F statistic: one sample variance divided by another.'],
    ['Student', 'Pen-name of W. S. Gosset, who developed the t distribution.']
  ],
  en: `Every test follows the same five steps: state H zero and H one, pick alpha, pick the test, find the critical value, then compute and decide. What changes is only the formula.
First, memorise the critical values. Two tailed at five percent is one point nine six. One tailed at five percent is one point six four five. One tailed at ten percent is one point two eight, which came in a recent paper. At one percent, two point five seven six two tailed and two point three three one tailed.
If H one says not equal, it is two tailed. If it says greater than or less than, it is one tailed.
Z test for a mean. A packet claims five hundred grams. Sixty four packets average four ninety five with sigma sixteen. Standard error is sixteen by eight, two. Z is minus five by two, minus two point five. Beyond one point nine six, so reject.
t test when the sample is small and sigma unknown. Same idea, but use the sample s with n minus one, and read the t table at n minus one degrees of freedom. The t critical value is bigger than Z because t has fatter tails, and it shrinks towards Z as the sample grows.
For two separate groups, pool the variances and use n one plus n two minus two degrees of freedom. For the same people measured before and after, use the paired t test on the differences.
F test compares two variances. Put the larger variance on top. F can never be negative.
A useful memory line for degrees of freedom: one sample, n minus one. Two samples, n one plus n two minus two. Correlation, n minus two. Chi square table, rows minus one times columns minus one.
The trap: we never prove H zero. We only fail to reject it. And t was developed by Gosset, who wrote as Student.`,
  hi: `हर test के same पांच steps हैं: H zero और H one लिखिए, alpha चुनिए, test चुनिए, critical value निकालिए, फिर compute करके decide कीजिए। बदलता सिर्फ़ formula है।
पहले critical values याद कीजिए। Two tailed पांच percent पर एक दशमलव नौ छह। One tailed पांच percent पर एक दशमलव छह चार पांच। One tailed दस percent पर एक दशमलव दो आठ, जो हाल के paper में आया था। एक percent पर two tailed दो दशमलव पांच सात छह और one tailed दो दशमलव तीन तीन।
अगर H one कहता है not equal, तो two tailed। अगर greater than या less than कहता है, तो one tailed।
Mean के लिए Z test। Packet पर लिखा है पांच सौ gram। चौंसठ packets का average चार सौ पचानवे, sigma सोलह। Standard error सोलह by आठ, यानी दो। Z है minus पांच by दो, minus दो दशमलव पांच। एक दशमलव नौ छह से आगे, तो reject।
t test तब जब sample छोटा हो और sigma पता न हो। Idea same, पर sample का s n minus one से लीजिए, और t table n minus one degrees of freedom पर पढ़िए। t का critical value Z से बड़ा होता है क्योंकि t की tails मोटी हैं, और sample बढ़ने पर Z की तरफ़ घटता है।
दो अलग groups के लिए variances pool कीजिए और n one plus n two minus two degrees of freedom लीजिए। Same लोगों को पहले और बाद में measure किया हो तो differences पर paired t test।
F test दो variances compare करता है। बड़ा variance ऊपर रखिए। F कभी negative नहीं होता।
Degrees of freedom की memory line: one sample, n minus one। Two samples, n one plus n two minus two। Correlation, n minus two। Chi square table, rows minus one गुणा columns minus one।
Trap: हम H zero कभी prove नहीं करते, सिर्फ़ reject करने में fail होते हैं। और t Gosset ने दिया, जो Student नाम से लिखते थे।`
});

NEW('p2u5', { h: 'Chi-square test and one-way ANOVA: worked tables', hy: 1, html: `
<h4>Chi-square test of independence (association of attributes)</h4>
<div class="formula">χ² = Σ (O − E)²/E · E = (row total × column total)/N · df = (r − 1)(c − 1)</div>
<table><tr><th>200 customers</th><th>Tea</th><th>Coffee</th><th>Total</th></tr>
<tr><td>Men</td><td>60</td><td>40</td><td>100</td></tr>
<tr><td>Women</td><td>40</td><td>60</td><td>100</td></tr>
<tr><td>Total</td><td>100</td><td>100</td><td>200</td></tr></table>
<div class="box ex"><b>Worked</b><p>Each E = 100 × 100/200 = 50. Each (O − E)²/E = 10²/50 = 2. χ² = 4 × 2 = <b>8</b>. df = 1; table value at 5% = 3.841 → 8 &gt; 3.841 → reject H₀: drink choice is associated with gender.<br>2×2 shortcut: χ² = N(ad − bc)²/[(a + b)(c + d)(a + c)(b + d)] = 200 × (3,600 − 1,600)²/100⁴ = <b>8</b> ✓.</p></div>
<div class="mini-grid"><div><b>Goodness of fit</b>Do observed counts match a theory (e.g. a fair die)? df = k − 1</div><div><b>Expected ≥ 5</b>If a cell's E &lt; 5, pool classes; in 2×2 use Yates' correction (subtract 0.5 from |O − E|)</div><div><b>Shape</b>χ² ≥ 0, right-skewed; mean = df, variance = 2 df</div><div><b>Contingency coefficient</b>C = √[χ²/(χ² + N)] = √(8/208) ≈ 0.20</div></div>
<h4>One-way ANOVA (are 3 or more means equal?)</h4>
<table><tr><th>Brand</th><th>Weekly sales in 3 shops</th><th>Mean</th></tr>
<tr><td>A</td><td>5, 7, 9</td><td>7</td></tr>
<tr><td>B</td><td>8, 10, 12</td><td>10</td></tr>
<tr><td>C</td><td>11, 13, 15</td><td>13</td></tr></table>
<p>Grand mean = 10, k = 3, N = 9.</p>
<div class="flow"><div>SSB<small>3[(−3)² + 0² + 3²] = 54</small></div><div>SSW<small>8 + 8 + 8 = 24</small></div><div>SST<small>54 + 24 = 78</small></div><div>F<small>27 ÷ 4 = 6.75</small></div></div>
<table><tr><th>Source</th><th>SS, df</th><th>MS</th><th>F</th></tr>
<tr><td>Between groups</td><td>54, 2</td><td>27</td><td rowspan="2">6.75</td></tr>
<tr><td>Within groups</td><td>24, 6</td><td>4</td></tr>
<tr><td>Total</td><td>78, 8</td><td></td><td></td></tr></table>
<div class="box ex"><b>Decision</b><p>Table F(2, 6) at 5% = 5.14 → 6.75 &gt; 5.14 → reject H₀: at least one brand's mean sales differ.</p></div>
<div class="vs"><div><h4>Assumptions of ANOVA</h4><p class="small">Normal populations · independent random samples · equal variances (homoscedasticity) · interval/ratio data</p></div><div><h4>Two-way ANOVA</h4><p class="small">Two factors (e.g. brand and city); with replication it can test interaction too. Developed by R. A. Fisher; F is named in his honour.</p></div></div>
<div class="box trap"><b>Trap</b><p>Chi-square is non-parametric and works on frequencies (counts), not on means or percentages. ANOVA tests means but works through variances. F = MS between ÷ MS within, never SS ÷ SS. Doing many t tests instead of one ANOVA inflates the Type I error.</p></div>` }, {
  ex: [
    ['Tea or coffee at the office canteen', 'The canteen asks 100 men and 100 women. If gender did not matter, we would expect 50 tea drinkers in each group. We see 60 and 40. Chi-square adds up how far observed is from expected and gets 8, more than 3.841, so preference really depends on gender.'],
    ['Three brands of detergent', 'A distributor sells three detergent brands in three shops each. Average weekly sales are 7, 10 and 13 cartons. ANOVA compares the spread between the brand averages with the spread inside each brand and gets F = 6.75, larger than 5.14, so the brands genuinely differ.'],
    ['Is the Ludo die fair?', 'Roll the die 60 times; each face should appear about 10 times. Chi-square goodness of fit with 5 degrees of freedom tells whether the gaps are just luck or the die is biased.']
  ],
  w: [
    ['Observed frequency', 'Count actually seen in the data.'],
    ['Expected frequency', 'Count we would see if H₀ were true.'],
    ['Contingency table', 'Cross-table of counts for two attributes.'],
    ['Yates\' correction', 'Adjustment for small expected counts in a 2×2 table.'],
    ['SSB', 'Sum of squares between groups; variation due to the factor.'],
    ['SSW', 'Sum of squares within groups; error or chance variation.'],
    ['Mean square', 'Sum of squares divided by its degrees of freedom.'],
    ['Homoscedasticity', 'Equal variances across groups.'],
    ['Interaction', 'When the effect of one factor depends on the level of another.']
  ],
  en: `Two tests that appear almost every year: chi square and ANOVA.
Chi square first. Think of the office canteen. A hundred men and a hundred women. If gender did not matter, the expected count in each cell is row total times column total divided by grand total. Here every cell expects fifty. But we observe sixty and forty. For each cell, take observed minus expected, square it, divide by expected. Ten squared is a hundred, divided by fifty is two. Four cells, so chi square is eight. Degrees of freedom are rows minus one times columns minus one, so one. The table value at five percent for one degree of freedom is three point eight four one. Eight is bigger, so we reject independence. Gender and drink choice are associated.
Remember three things about chi square. It is non parametric. It works on counts, not means. And expected count in each cell should be at least five, otherwise combine classes or use Yates correction.
Now ANOVA. Three brands, three shops each. Means seven, ten and thirteen, grand mean ten. Between groups sum of squares: each brand mean minus ten, squared, times three shops, gives fifty four. Within groups: spread inside each brand, eight each, total twenty four. Divide by degrees of freedom: fifty four by two is twenty seven, and twenty four by six is four. F is twenty seven by four, six point seven five. Table F at two and six degrees of freedom is five point one four, so reject. Brands differ.
Memory trick: F is signal divided by noise. Between is the signal, within is the noise.
Why not three separate t tests? Because many tests increase the chance of a Type One error.
The trap: F is mean square divided by mean square, not sum of squares divided by sum of squares, and F can never be negative.`,
  hi: `दो tests जो लगभग हर साल आते हैं: chi square और ANOVA।
पहले chi square। Office canteen सोचिए। सौ men और सौ women। अगर gender से फ़र्क न पड़े, तो हर cell का expected count है row total गुणा column total divided by grand total। यहां हर cell में पचास expected है। पर observed साठ और चालीस है। हर cell के लिए observed minus expected, square कीजिए, expected से divide कीजिए। दस का square सौ, पचास से divide, दो। चार cells, तो chi square आठ। Degrees of freedom: rows minus one गुणा columns minus one, यानी एक। एक degree of freedom पर पांच percent table value तीन दशमलव आठ चार एक है। आठ बड़ा है, तो independence reject। Gender और drink choice associated हैं।
Chi square की तीन बातें याद रखिए। यह non parametric है। यह counts पर काम करता है, means पर नहीं। और हर cell का expected count कम से कम पांच होना चाहिए, वरना classes combine कीजिए या Yates correction लगाइए।
अब ANOVA। तीन brands, हर एक की तीन दुकानें। Means सात, दस और तेरह, grand mean दस। Between groups sum of squares: हर brand mean minus दस, square, गुणा तीन दुकानें, कुल चौवन। Within groups: हर brand के अंदर का spread, आठ आठ, total चौबीस। Degrees of freedom से divide: चौवन by दो सत्ताईस, और चौबीस by छह चार। F है सत्ताईस by चार, छह दशमलव सात पांच। दो और छह degrees of freedom पर table F पांच दशमलव एक चार है, तो reject। Brands अलग हैं।
Memory trick: F है signal divided by noise। Between signal है, within noise।
तीन अलग t tests क्यों नहीं? क्योंकि ज़्यादा tests से Type One error का chance बढ़ता है।
Trap: F है mean square divided by mean square, sum of squares by sum of squares नहीं, और F कभी negative नहीं होता।`
});

NEW('p2u5', { h: 'Non-parametric tests: Mann-Whitney U and Kruskal-Wallis H worked', hy: 1, html: `
<p>Non-parametric (distribution-free) tests do not assume a normal population. They work on <b>ranks or signs</b>, so they suit ordinal data, small samples and outliers.</p>
<h4>Parametric test and its non-parametric twin</h4>
<table><tr><th>Situation</th><th>Parametric</th><th>Non-parametric</th></tr>
<tr><td>Two independent groups</td><td>Two-sample t</td><td>Mann-Whitney U (Wilcoxon rank-sum)</td></tr>
<tr><td>Two related / paired</td><td>Paired t</td><td>Wilcoxon signed-rank; sign test</td></tr>
<tr><td>3+ independent groups</td><td>One-way ANOVA</td><td>Kruskal-Wallis H</td></tr>
<tr><td>3+ related (same subjects)</td><td>Two-way / repeated ANOVA</td><td>Friedman test</td></tr>
<tr><td>Association</td><td>Pearson r</td><td>Spearman rank / Kendall tau; chi-square</td></tr></table>
<div class="mini-grid"><div><b>Runs test</b>Is a sequence random?</div><div><b>Kolmogorov-Smirnov</b>Goodness of fit to a distribution</div><div><b>McNemar</b>Before-after on yes/no (nominal) data</div><div><b>Kendall's W</b>Agreement among 3+ judges (concordance)</div></div>
<h4>Mann-Whitney U: steps and worked example</h4>
<div class="flow"><div>Pool<small>both samples</small></div><div>Rank<small>smallest = 1; ties get average rank</small></div><div>Sum ranks<small>R₁ for sample 1</small></div><div>U<small>take the smaller U</small></div><div>Compare<small>reject if U ≤ table value</small></div></div>
<div class="formula">U₁ = n₁n₂ + n₁(n₁ + 1)/2 − R₁ · U₂ = n₁n₂ − U₁ · Large samples: Z = (U − n₁n₂/2) ÷ √[n₁n₂(n₁ + n₂ + 1)/12]</div>
<div class="box ex"><b>Worked</b><p>Daily sales, shop A: 12, 15, 18 (n₁ = 3); shop B: 14, 20, 22, 25 (n₂ = 4). Pooled ranks: 12→1, 14→2, 15→3, 18→4, 20→5, 22→6, 25→7. R₁ = 1 + 3 + 4 = 8. U₁ = 12 + 6 − 8 = 10; U₂ = 12 − 10 = 2. Test statistic U = <b>2</b>. (Check: U₁ + U₂ = n₁n₂ = 12.) Unlike t and F, a <b>smaller</b> U means a bigger difference.</p></div>
<h4>Kruskal-Wallis H: steps and worked example</h4>
<div class="formula">H = [12 ÷ N(N + 1)] × Σ(Rᵢ²/nᵢ) − 3(N + 1) · compare with χ² at df = k − 1</div>
<div class="box ex"><b>Worked</b><p>Three call-centre teams, calls closed: X 10, 12, 14; Y 16, 11, 18; Z 20, 22, 19. Ranks of all 9: X = 1, 3, 4 (R = 8); Y = 5, 2, 6 (R = 13); Z = 8, 9, 7 (R = 24). Check: total 45 = N(N + 1)/2 ✓.<br>Σ R²/n = (64 + 169 + 576)/3 = 269.67. H = (12/90) × 269.67 − 30 = 35.96 − 30 = <b>5.96</b>. χ² at df 2, 5% = 5.991 → 5.96 &lt; 5.991 → just fails to reject H₀.</p></div>
<div class="box pyq"><b>PYQ angle</b><p>Jun 2026: Mann-Whitney U is the analogue of the <b>two independent sample t test</b>. Jun 2023: Kruskal-Wallis ↔ one-way ANOVA, Wilcoxon ↔ paired t, Friedman ↔ two-way ANOVA. Dec 2019 and Dec 2024 match tests with situations.</p></div>
<div class="box trap"><b>Trap</b><p>Non-parametric does not mean "no assumptions": samples must still be random and independent, and data at least ordinal. These tests are less powerful than parametric ones when parametric assumptions do hold. Kruskal-Wallis H follows chi-square, not F.</p></div>` }, {
  ex: [
    ['Two chai stalls and customer ratings', 'Customers rate two chai stalls on a 1 to 5 star scale. Stars are ranks, not true measurements, so a t test is not ideal. Mann-Whitney pools all ratings, ranks them and checks whether one stall\'s ranks are consistently higher.'],
    ['Three teams at a call centre', 'A manager compares calls closed by three small teams. With only three people per team and possible outliers, she uses Kruskal-Wallis. H comes to 5.96, a hair below 5.991, so she cannot yet claim the teams differ.'],
    ['Same students, three teachers', 'If the same 10 students rate three teachers, the ratings are related, not independent. The right rank test is Friedman, the cousin of two-way ANOVA.']
  ],
  w: [
    ['Non-parametric', 'A test that does not assume a particular population distribution.'],
    ['Distribution-free', 'Another name for non-parametric.'],
    ['Rank', 'Position of a value when data are arranged in order.'],
    ['Tied ranks', 'Equal values given the average of the positions they occupy.'],
    ['Rank sum', 'Total of the ranks belonging to one sample.'],
    ['Analogue', 'A test that does the same job as another under different assumptions.'],
    ['Power of a test', 'Chance of correctly rejecting a false H₀.'],
    ['Concordance', 'Agreement among several judges, measured by Kendall\'s W.']
  ],
  en: `Non parametric tests are the tests you use when your data refuse to be normal. Think of star ratings on Swiggy. Four stars is not exactly twice two stars. Those are ranks, not real measurements. So instead of using actual values, non parametric tests use ranks or signs.
First learn the pairs, because UGC asks matching questions every year. Two independent groups: t test, and its twin is Mann Whitney U. Two paired readings: paired t, and its twin is Wilcoxon signed rank. Three or more independent groups: one way ANOVA, and its twin is Kruskal Wallis H. Three or more related readings on the same people: two way ANOVA, and its twin is Friedman.
Memory trick: Mann and Whitney are two men, so two groups. Kruskal and Wallis plus H for "huge", many groups. Friedman for friends rating the same things again and again, related samples.
Mann Whitney steps. Pool both samples, rank from smallest, sum the ranks of sample one, and compute U. In our example shop A has ranks one, three and four, sum eight. U one is twelve plus six minus eight, ten. U two is twelve minus ten, two. We take the smaller, two. Here, a small U means the groups are very different, which is the opposite of t and F.
Kruskal Wallis. Rank all values together, sum ranks for each group, plug into the formula: twelve over N into N plus one, times sum of R squared by n, minus three into N plus one. Our three teams gave H equal to five point nine six. Compare with chi square at k minus one, so two degrees of freedom, five point nine nine one. Just short, so we do not reject.
The trap: Kruskal Wallis is compared with chi square, not F, and non parametric tests still need random independent samples.`,
  hi: `Non parametric tests वो हैं जो तब use होते हैं जब data normal होने से मना कर दे। Swiggy की star ratings सोचिए। चार stars ठीक दो stars का double नहीं है। ये ranks हैं, real measurement नहीं। इसलिए actual values की जगह non parametric tests ranks या signs use करते हैं।
पहले pairs सीखिए, क्योंकि UGC हर साल matching पूछता है। दो independent groups: t test, और उसका twin Mann Whitney U। दो paired readings: paired t, और twin Wilcoxon signed rank। तीन या ज़्यादा independent groups: one way ANOVA, और twin Kruskal Wallis H। Same लोगों पर तीन या ज़्यादा related readings: two way ANOVA, और twin Friedman।
Memory trick: Mann और Whitney दो लोग, तो दो groups। Kruskal Wallis plus H यानी "huge", बहुत groups। Friedman यानी friends जो same चीज़ों को बार बार rate करते हैं, related samples।
Mann Whitney steps। दोनों samples pool कीजिए, सबसे छोटे से rank दीजिए, sample one के ranks जोड़िए, और U निकालिए। हमारे example में shop A के ranks एक, तीन और चार, sum आठ। U one है बारह plus छह minus आठ, यानी दस। U two है बारह minus दस, यानी दो। छोटा वाला लेते हैं, दो। यहां छोटा U मतलब groups बहुत अलग हैं, जो t और F से उल्टा है।
Kruskal Wallis। सारी values एक साथ rank कीजिए, हर group के ranks जोड़िए, formula में डालिए: बारह over N into N plus one, गुणा sum of R square by n, minus तीन into N plus one। हमारी तीन teams का H आया पांच दशमलव नौ छह। Chi square से compare कीजिए, k minus one यानी दो degrees of freedom पर, पांच दशमलव नौ नौ एक। थोड़ा कम, तो reject नहीं करते।
Trap: Kruskal Wallis chi square से compare होता है, F से नहीं, और non parametric tests में भी random independent samples ज़रूरी हैं।`
});

NEW('p2u5', { h: 'Types of research, hypotheses and variables', hy: 1, html: `
<h4>Classification of research</h4>
<table><tr><th>Basis</th><th>Type</th><th>Key idea</th></tr>
<tr><td rowspan="2">Purpose</td><td>Basic / pure / fundamental</td><td>Adds to knowledge; no immediate commercial use</td></tr>
<tr><td>Applied</td><td>Solves a practical problem (e.g. why sales fell)</td></tr>
<tr><td rowspan="2">Method</td><td>Descriptive</td><td>Describes the state of affairs as it exists ("ex post facto" in social science); researcher has no control over variables</td></tr>
<tr><td>Analytical</td><td>Uses facts already available and critically evaluates them</td></tr>
<tr><td rowspan="2">Data</td><td>Quantitative</td><td>Numbers, measurement, statistics; objective and replicable</td></tr>
<tr><td>Qualitative</td><td>Meanings, words, behaviour; depth interviews, focus groups</td></tr>
<tr><td rowspan="2">Basis of knowledge</td><td>Conceptual</td><td>Abstract ideas or theory; used by philosophers and thinkers</td></tr>
<tr><td>Empirical</td><td>Based on observation or experiment; data-driven</td></tr>
<tr><td rowspan="2">Time</td><td>Cross-sectional</td><td>One point in time</td></tr>
<tr><td>Longitudinal</td><td>Same units over a period (panel, trend studies)</td></tr>
<tr><td>Other</td><td>Action, evaluation, historical, problem-oriented</td><td>Action research: researcher and practitioners solve a problem while studying it</td></tr></table>
<h4>Main qualitative designs</h4>
<div class="mini-grid"><div><b>Phenomenology</b>How people experience an event (e.g. survivors of a disaster)</div><div><b>Ethnography</b>Describing the culture of a group by living among them</div><div><b>Case study</b>In-depth study of one or a few units</div><div><b>Grounded theory</b>Inductive: theory emerges from data (Glaser and Strauss)</div><div><b>Historical</b>Past records explain present issues</div><div><b>Narrative</b>Life stories of individuals</div></div>
<h4>Hypothesis</h4>
<p>A <b>hypothesis</b> is a tentative, testable statement about the relationship between two or more variables.</p>
<div class="mini-grid"><div><b>Null (H₀)</b>No difference / no relationship; the one actually tested</div><div><b>Alternative (H₁)</b>What the researcher hopes to support</div><div><b>Directional</b>States the direction (A &gt; B) → one-tailed test</div><div><b>Non-directional</b>Only "differs" → two-tailed test</div><div><b>Descriptive vs relational</b>Describes one variable vs links two</div><div><b>Working hypothesis</b>Provisional guide at the start of the study</div></div>
<div class="box tip"><b>A good hypothesis is</b><p>Clear and precise · testable (empirically verifiable) · states a relationship between variables · specific · consistent with known facts · simple (parsimonious) · testable within available time and resources.</p></div>
<h4>Variables</h4>
<table><tr><th>Variable</th><th>Role</th><th>Example (training → productivity)</th></tr>
<tr><td>Independent (IV)</td><td>Presumed cause; manipulated</td><td>Hours of training</td></tr>
<tr><td>Dependent (DV)</td><td>Presumed effect; measured</td><td>Output per worker</td></tr>
<tr><td>Moderating</td><td>Changes the strength or direction of IV → DV</td><td>Worker's experience</td></tr>
<tr><td>Intervening / mediating</td><td>Comes between IV and DV; explains how</td><td>Skill learned</td></tr>
<tr><td>Extraneous / confounding</td><td>Outside factor that can distort results; must be controlled</td><td>New machines bought at the same time</td></tr></table>
<div class="vs"><div><h4>Deductive</h4><p class="small">Theory → hypothesis → data → confirm/reject. Typical of quantitative research.</p></div><div><h4>Inductive</h4><p class="small">Observations → patterns → theory. Typical of qualitative research and grounded theory.</p></div></div>
<div class="box trap"><b>Trap</b><p>Basic research can still be empirical; "applied" is about purpose, "empirical" is about method. A moderator changes the relationship; a mediator carries it. Exploratory research usually generates hypotheses; causal research tests them.</p></div>` }, {
  ex: [
    ['Phone company losing customers', 'A telecom company sees subscribers fall 25 percent. Studying why, and fixing it, is applied research. A professor studying how people form brand loyalty in general, with no client, is doing basic research.'],
    ['Training and productivity at a factory', 'Training hours are the independent variable and output per worker is the dependent variable. The skill learned is the mediating variable that explains how training helps. Years of experience is a moderator: training may help freshers more than veterans.'],
    ['Living with a tribal community', 'A researcher stays six months in a tribal village to understand how they trade forest produce. This is ethnography, a qualitative design. She starts with no fixed hypothesis and lets the pattern emerge, which is inductive.']
  ],
  w: [
    ['Basic research', 'Research to expand knowledge without immediate practical use.'],
    ['Applied research', 'Research to solve a specific practical problem.'],
    ['Empirical', 'Based on observation or experiment rather than pure theory.'],
    ['Longitudinal', 'Study of the same units over a long time.'],
    ['Ethnography', 'Study of a group\'s culture from the inside.'],
    ['Grounded theory', 'Building theory from data, step by step.'],
    ['Hypothesis', 'A tentative, testable statement about variables.'],
    ['Moderating variable', 'Variable that changes the strength or direction of a relationship.'],
    ['Mediating variable', 'Variable through which the cause produces the effect.'],
    ['Parsimony', 'Preferring the simplest explanation that works.']
  ],
  en: `The syllabus says research concept and types, so let us sort research by different bases.
By purpose: basic research and applied research. Basic, also called pure or fundamental, simply adds to knowledge. Applied research solves a real problem, like why a phone company lost a quarter of its customers.
By method: descriptive research describes what exists, and the researcher cannot control variables. Analytical research takes facts already available and critically evaluates them.
By data: quantitative works with numbers and statistics, and qualitative works with words, meanings and behaviour, through depth interviews and focus groups.
By knowledge: conceptual is about ideas and theory, empirical is about observation and experiment.
By time: cross sectional is one snapshot, longitudinal follows the same people over years.
Qualitative designs have five favourite names. Phenomenology, how people experience something. Ethnography, studying a culture by living in it. Case study, depth on one unit. Grounded theory, where theory grows from the data. And historical research.
Now hypothesis. It is a tentative and testable statement about a relationship. The null hypothesis says no difference, and that is the one we test. If your hypothesis states a direction, like A is greater than B, you need a one tailed test.
A good hypothesis is clear, testable, specific, simple, and consistent with known facts.
Variables. Independent is the cause, dependent is the effect. A mediator sits in between and explains how. A moderator changes the strength of the link. Memory trick: mediator is the middleman, moderator is the volume knob.
Finally, deductive goes from theory to data, inductive goes from data to theory.
The trap: applied versus basic is about purpose, empirical versus conceptual is about method. Do not mix them.`,
  hi: `Syllabus में research concept और types लिखा है, तो research को अलग अलग bases पर बांटते हैं।
Purpose से: basic research और applied research। Basic, जिसे pure या fundamental भी कहते हैं, बस knowledge बढ़ाती है। Applied research असली problem solve करती है, जैसे phone company के एक चौथाई customers क्यों चले गए।
Method से: descriptive research जो है उसे describe करती है, और researcher variables control नहीं कर सकता। Analytical research पहले से available facts लेकर उनका critical evaluation करती है।
Data से: quantitative numbers और statistics से काम करती है, और qualitative words, meanings और behaviour से, depth interviews और focus groups के ज़रिए।
Knowledge से: conceptual ideas और theory के बारे में, empirical observation और experiment पर।
Time से: cross sectional एक snapshot, longitudinal same लोगों को सालों तक follow करती है।
Qualitative designs के पांच favourite नाम। Phenomenology, लोग किसी चीज़ को कैसे experience करते हैं। Ethnography, culture में रहकर उसे study करना। Case study, एक unit पर depth। Grounded theory, जहां theory data से उगती है। और historical research।
अब hypothesis। यह relationship के बारे में tentative और testable statement है। Null hypothesis कहता है कोई difference नहीं, और वही test होता है। अगर hypothesis direction बताता है, जैसे A, B से बड़ा है, तो one tailed test चाहिए।
अच्छा hypothesis clear, testable, specific, simple और known facts से consistent होता है।
Variables। Independent cause है, dependent effect। Mediator बीच में बैठकर बताता है कैसे। Moderator link की strength बदलता है। Memory trick: mediator बिचौलिया है, moderator volume knob है।
आखिर में, deductive theory से data की तरफ़, inductive data से theory की तरफ़।
Trap: applied versus basic purpose की बात है, empirical versus conceptual method की बात है। इन्हें mix मत कीजिए।`
});

NEW('p2u5', { h: 'Measurement and scaling, reliability and validity, questionnaire design', hy: 1, html: `
<h4>Scaling techniques</h4>
<table><tr><th>Type</th><th>Scale</th><th>How it works</th></tr>
<tr><td rowspan="3">Comparative</td><td>Paired comparison</td><td>Choose between two at a time; n objects give n(n − 1)/2 pairs (5 brands → 10 pairs)</td></tr>
<tr><td>Rank order</td><td>Rank all objects 1, 2, 3…</td></tr>
<tr><td>Constant sum</td><td>Divide a fixed total (e.g. 100 points) among attributes</td></tr>
<tr><td rowspan="5">Non-comparative</td><td>Likert (summated)</td><td>Agree–disagree on statements, usually 5 points; item scores are added (Rensis Likert)</td></tr>
<tr><td>Semantic differential</td><td>Bipolar adjectives at two ends, usually 7 points (cheap … expensive); Osgood</td></tr>
<tr><td>Stapel</td><td>One adjective in the middle, rated −5 to +5, no zero</td></tr>
<tr><td>Thurstone</td><td>Equal-appearing intervals; judges first rate the statements</td></tr>
<tr><td>Guttman (scalogram)</td><td>Cumulative: agreeing with a strong item implies agreeing with milder ones</td></tr></table>
<div class="mini-grid"><div><b>Graphic rating</b>Mark a point on a continuous line</div><div><b>Bogardus</b>Social distance scale (acceptance of groups)</div><div><b>Q-sort</b>Sort many cards into piles, from most to least agreeable</div><div><b>Multidimensional scaling</b>Maps brands on perceptual dimensions</div></div>
<h4>Reliability and validity</h4>
<div class="vs"><div><h4>Reliability = consistency</h4><p class="small"><b>Test-retest</b> (stability over time) · <b>parallel / alternate forms</b> (equivalence) · <b>split-half</b> and <b>Cronbach's alpha</b> (internal consistency; about 0.7 or more is usually acceptable) · <b>inter-rater</b></p></div><div><h4>Validity = accuracy</h4><p class="small"><b>Content / face</b> (covers the topic) · <b>criterion-related</b>: concurrent and predictive · <b>construct</b>: convergent and discriminant · also internal vs external validity of a study</p></div></div>
<div class="box trick"><b>Dartboard trick</b><p>Darts tightly grouped but off-centre = reliable, not valid. Grouped on the bull's-eye = reliable and valid. A valid measure must be reliable; a reliable one need not be valid. Third test of a sound measure: <b>practicality</b> (economy, convenience, interpretability).</p></div>
<h4>Questionnaire design</h4>
<div class="flow"><div>Information needed<small>objectives</small></div><div>Method<small>personal, mail, online</small></div><div>Question content &amp; wording</div><div>Response format<small>open or closed</small></div><div>Sequence &amp; layout</div><div>Pilot test<small>revise</small></div></div>
<table><tr><th>Question type</th><th>Use</th></tr>
<tr><td>Open-ended</td><td>Free answers; rich but hard to code</td></tr>
<tr><td>Dichotomous / multiple choice</td><td>Closed; easy to tabulate</td></tr>
<tr><td>Filter (screening)</td><td>Checks whether the respondent is qualified or familiar before detailed questions</td></tr>
<tr><td>Pivot / branching</td><td>Routes respondents to different questions ("If yes, go to Q8")</td></tr>
<tr><td>Funnel sequence</td><td>Broad questions first, then narrow ones; reduces order bias</td></tr></table>
<div class="box trap"><b>Mistakes to avoid</b><p><b>Leading</b> ("Don't you agree…?") · <b>loaded</b> (emotional words) · <b>double-barrelled</b> (two issues in one question) · <b>ambiguous</b> or jargon words · <b>assumptions</b> about the respondent · long recall periods · double negatives. Sensitive and demographic questions go near the end. Filter questions are NOT a mistake (PYQ Jun 2026).</p></div>` }, {
  ex: [
    ['Rating a food delivery app', '"The app delivers on time: strongly disagree, disagree, neutral, agree, strongly agree" is a Likert item. "Slow ... Fast" with seven boxes between is a semantic differential. Asking a user to share 100 points among price, speed and taste is a constant sum scale.'],
    ['Bathroom weighing scale', 'If your scale shows 2 kg extra every single morning, it is reliable (consistent) but not valid (not accurate). Only when it shows your true weight consistently is it both.'],
    ['A bad survey question', '"Are you happy with the price and taste of our biscuits?" is double-barrelled. A person who likes the taste but hates the price cannot answer. Split it into two questions.']
  ],
  w: [
    ['Scaling', 'Assigning numbers to responses to measure attitudes.'],
    ['Likert scale', 'Agree-to-disagree scale whose item scores are summed.'],
    ['Semantic differential', 'Scale with opposite adjectives at the two ends.'],
    ['Stapel scale', 'Single-adjective scale from minus 5 to plus 5.'],
    ['Reliability', 'Consistency of a measure on repetition.'],
    ['Validity', 'Extent to which a tool measures what it claims to measure.'],
    ['Cronbach\'s alpha', 'Statistic for internal consistency of a set of items.'],
    ['Construct validity', 'How well a tool reflects the abstract concept behind it.'],
    ['Double-barrelled question', 'One question that asks about two things at once.'],
    ['Pilot test', 'Small trial run of a questionnaire to find problems.']
  ],
  en: `Attitudes are invisible, so researchers use scales to turn feelings into numbers.
Two families. Comparative scales make you compare objects. Paired comparison shows two at a time; with five brands you get five into four by two, ten pairs. Rank order asks you to rank them. Constant sum asks you to divide a hundred points.
Non comparative scales rate one thing at a time. Likert is the famous agree to disagree scale, usually five points, and the scores are added, so it is called a summated scale. Semantic differential puts opposite adjectives at two ends, like cheap and expensive, usually seven points. Stapel uses one adjective in the middle, with minus five to plus five and no zero. Thurstone uses judges to build equal appearing intervals. Guttman is cumulative: if you agree with the strongest statement, you also agree with the milder ones.
Now reliability and validity. Reliability is consistency. Validity is accuracy. Think of a bathroom scale that always shows two kilos extra. Consistent, so reliable. But wrong, so not valid. A valid tool must be reliable, but a reliable tool need not be valid.
Types of reliability: test retest, parallel forms, split half and Cronbach's alpha. An alpha of about zero point seven or more is usually fine. Types of validity: content, criterion, which can be concurrent or predictive, and construct, which has convergent and discriminant parts.
Questionnaire design. Decide information needed, choose the method, write the questions, pick open or closed answers, set the sequence, and always pilot test. Use a funnel, broad to narrow. Filter questions screen people and are perfectly fine.
Avoid leading questions, loaded words, double barrelled questions that ask two things at once, jargon, and double negatives.
The trap: filter questions are not a mistake, and reliability alone does not guarantee validity.`,
  hi: `Attitudes दिखती नहीं हैं, इसलिए researchers scales से feelings को numbers में बदलते हैं।
दो families। Comparative scales में objects को compare करते हैं। Paired comparison में एक समय पर दो; पांच brands हों तो पांच into चार by दो, यानी दस pairs। Rank order में rank देना होता है। Constant sum में सौ points बांटने होते हैं।
Non comparative scales एक समय पर एक चीज़ को rate करते हैं। Likert मशहूर agree से disagree वाला scale है, आमतौर पर पांच points, और scores जोड़े जाते हैं, इसलिए इसे summated scale कहते हैं। Semantic differential दोनों सिरों पर opposite adjectives रखता है, जैसे cheap और expensive, आमतौर पर सात points। Stapel बीच में एक adjective रखता है, minus पांच से plus पांच, zero नहीं। Thurstone judges की मदद से equal appearing intervals बनाता है। Guttman cumulative है: अगर आप सबसे strong statement से agree करते हैं, तो हल्के वालों से भी agree करेंगे।
अब reliability और validity। Reliability मतलब consistency। Validity मतलब accuracy। ऐसा bathroom scale सोचिए जो हमेशा दो kilo ज़्यादा दिखाता है। Consistent है, तो reliable। पर गलत है, तो valid नहीं। Valid tool reliable होना ही चाहिए, पर reliable tool valid हो ज़रूरी नहीं।
Reliability के types: test retest, parallel forms, split half और Cronbach alpha। लगभग zero point सात या ज़्यादा alpha आमतौर पर ठीक माना जाता है। Validity के types: content, criterion, जो concurrent या predictive हो सकती है, और construct, जिसके convergent और discriminant parts हैं।
Questionnaire design। ज़रूरी information तय कीजिए, method चुनिए, questions लिखिए, open या closed answers चुनिए, sequence तय कीजिए, और हमेशा pilot test कीजिए। Funnel use कीजिए, broad से narrow। Filter questions लोगों को screen करते हैं और बिल्कुल ठीक हैं।
Leading questions, loaded words, double barrelled questions जो एक साथ दो चीज़ें पूछें, jargon और double negatives से बचिए।
Trap: filter questions गलती नहीं हैं, और सिर्फ़ reliability से validity guarantee नहीं होती।`
});

NEW('p2u5', { h: 'Sampling methods in detail and sources of error', hy: 1, html: `
<div class="mini-grid"><div><b>Population (universe)</b>All units of interest; its measures are <b>parameters</b> (μ, σ)</div><div><b>Sample</b>Part studied; its measures are <b>statistics</b> (x̄, s)</div><div><b>Sampling frame</b>The actual list from which units are drawn</div><div><b>Sampling unit</b>The unit selected (household, shop, student)</div></div>
<h4>Probability methods</h4>
<table><tr><th>Method</th><th>How</th><th>Note</th></tr>
<tr><td>Simple random</td><td>Lottery or random number table; every unit has an equal chance</td><td>Needs a complete frame; with or without replacement</td></tr>
<tr><td>Systematic</td><td>Interval k = N/n, random start, then every k-th</td><td>N = 1,000, n = 50 → k = 20; start 7 → 7, 27, 47…; risky if the list has a periodic pattern</td></tr>
<tr><td>Stratified</td><td>Split into homogeneous strata; sample from each</td><td>Proportional: nᵢ = n × Nᵢ/N; Neyman (optimum) also weights by stratum SD</td></tr>
<tr><td>Cluster</td><td>Divide into clusters (villages, schools); select whole clusters</td><td>Cheap for scattered populations; less precise</td></tr>
<tr><td>Multistage</td><td>Random selection in stages: state → district → village → household</td><td>Used in large national surveys</td></tr></table>
<div class="box ex"><b>Worked: proportional stratified sample</b><p>Firm with 1,000 staff: 600 workers, 300 clerks, 100 managers; sample of 50. Workers 50 × 600/1,000 = <b>30</b>, clerks <b>15</b>, managers <b>5</b>.</p></div>
<div class="vs"><div><h4>Stratified</h4><p class="small">Homogeneous <b>within</b> strata, different <b>between</b> strata · units drawn from every stratum · raises precision</p></div><div><h4>Cluster</h4><p class="small">Heterogeneous <b>within</b> clusters (each is a mini-population), similar <b>between</b> · only some clusters chosen · cuts cost</p></div></div>
<h4>Non-probability methods</h4>
<div class="mini-grid"><div><b>Convenience / accidental / incidental</b>Whoever is handy (mall intercept)</div><div><b>Judgement / purposive</b>Researcher picks "typical" or expert units</div><div><b>Quota</b>Fix numbers per category, then pick conveniently: non-random cousin of stratified</div><div><b>Snowball</b>Respondents refer others; for hidden or rare groups</div></div>
<p class="small">Non-probability samples are quick and cheap but sampling error cannot be measured and results cannot be safely generalised.</p>
<h4>Sources of error</h4>
<table><tr><th>Sampling error</th><th>Non-sampling error</th></tr>
<tr><td>Arises because only a part is studied; chance fluctuation</td><td>Arises in any survey, including a census</td></tr>
<tr><td>Faulty selection, substitution of units, wrong demarcation of units</td><td>Frame (coverage) error, non-response, respondent bias, interviewer bias, wrong questions</td></tr>
<tr><td>Falls as sample size rises (∝ 1/√n)</td><td>May rise with size (more staff, more mistakes)</td></tr>
<tr><td>Measurable by SE in probability samples</td><td>Hard to measure; reduce by training, pilot tests, checks</td></tr></table>
<div class="box trap"><b>Trap</b><p>A census has <b>no sampling error</b> but does have non-sampling error. Quota sampling looks like stratified but is non-probability. In cluster sampling the variety should be inside each cluster; in stratified sampling the variety is between strata. Sample size depends on population variability, desired precision, confidence level and budget, much more than on population size.</p></div>` }, {
  ex: [
    ['Survey of a housing society', 'A society has 1,000 flats and you want 50. Pick a random number from 1 to 20, say 7, then flat 7, 27, 47 and so on. That is systematic sampling with interval 20.'],
    ['Exit poll in a big state', 'Polling every district is costly, so the agency picks some constituencies, then some booths in each, then some voters at each booth. That is multistage sampling, built from clusters.'],
    ['Finding home bakers on Instagram', 'There is no list of home bakers. You interview one and ask her to refer two friends who also bake. The sample grows like a snowball, which is useful for hidden groups but not random.']
  ],
  w: [
    ['Parameter', 'A measure describing the whole population.'],
    ['Statistic', 'A measure computed from a sample.'],
    ['Sampling frame', 'The list of units from which the sample is drawn.'],
    ['Stratum', 'A homogeneous sub-group of the population (plural strata).'],
    ['Cluster', 'A natural group, like a village, chosen as a whole.'],
    ['Proportional allocation', 'Sample from each stratum in proportion to its size.'],
    ['Quota sampling', 'Fixing numbers per category and filling them non-randomly.'],
    ['Non-response', 'Selected people who do not answer.'],
    ['Coverage error', 'Error from a frame that leaves out or double-counts units.']
  ],
  en: `Sampling is like tasting dal. You do not drink the whole pot; one spoon tells you the salt, if the dal is well stirred.
First, two words. Population measures are parameters, sample measures are statistics. P for population and parameter, S for sample and statistic.
Probability methods give every unit a known chance. Simple random is like a lottery. Systematic picks every k th unit after a random start; with a thousand flats and a sample of fifty, k is twenty. Stratified splits the population into similar groups called strata and samples from each. If a firm has six hundred workers, three hundred clerks and a hundred managers, a sample of fifty becomes thirty, fifteen and five. Cluster picks whole groups like villages or schools. Multistage does this in steps, state, district, village, household.
The most common confusion is stratified versus cluster. In stratified, each group is internally similar and the groups differ from each other, and you take some from every group. In cluster, each group is a small copy of the population, and you take only a few whole groups. Stratified buys precision, cluster saves money.
Non probability methods: convenience, judgement, quota and snowball. Quota looks like stratified, but the final choice is not random, so it is non probability. Snowball is for hidden groups, where each respondent refers the next.
Now errors. Sampling error happens because we studied only a part. It falls as the sample grows. Non sampling error comes from bad lists, non response, biased interviewers, wrong questions and data entry mistakes. It can happen even in a census, and it may grow with a bigger survey.
The trap: a census has zero sampling error but not zero non sampling error, and quota sampling is non probability.`,
  hi: `Sampling दाल चखने जैसा है। पूरा पतीला नहीं पीते; अगर दाल अच्छे से हिलाई गई है, तो एक चम्मच नमक बता देता है।
पहले दो शब्द। Population के measures parameters हैं, sample के measures statistics। P से population और parameter, S से sample और statistic।
Probability methods हर unit को known chance देते हैं। Simple random lottery जैसा है। Systematic random start के बाद हर k th unit उठाता है; हज़ार flats और पचास का sample हो तो k बीस। Stratified population को similar groups यानी strata में बांटकर हर एक से sample लेता है। अगर firm में छह सौ workers, तीन सौ clerks और सौ managers हैं, तो पचास का sample बनेगा तीस, पंद्रह और पांच। Cluster पूरे groups उठाता है, जैसे villages या schools। Multistage यह steps में करता है, state, district, village, household।
सबसे common confusion stratified versus cluster है। Stratified में हर group अंदर से similar होता है और groups आपस में अलग, और हर group से कुछ लेते हैं। Cluster में हर group population की छोटी copy होता है, और कुछ पूरे groups ही लेते हैं। Stratified precision देता है, cluster पैसा बचाता है।
Non probability methods: convenience, judgement, quota और snowball। Quota stratified जैसा दिखता है, पर final choice random नहीं, इसलिए non probability है। Snowball hidden groups के लिए, जहां हर respondent अगले को refer करता है।
अब errors। Sampling error इसलिए होता है क्योंकि हमने सिर्फ़ हिस्सा study किया। Sample बढ़ने पर घटता है। Non sampling error आता है खराब lists, non response, biased interviewers, गलत questions और data entry mistakes से। यह census में भी हो सकता है, और बड़े survey में बढ़ भी सकता है।
Trap: census में sampling error zero होता है पर non sampling error zero नहीं, और quota sampling non probability है।`
});
